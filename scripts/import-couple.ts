/**
 * Génère le SQL d'import du jeu de couple depuis le tableur (comme scripts/seed-roles.ts : le SQL sort sur stdout).
 *
 *   npm i -D read-excel-file@9.3.29
 *   npx tsx scripts/import-couple.ts chemin/jeu-couple-225-cartes-v6.xlsx > supabase/seed_couple.sql
 *
 * Puis coller supabase/seed_couple.sql dans l'éditeur SQL de Supabase (rejouable : upsert).
 * Feuilles lues : « Cartes », « Lieux & Accessoires ». Si la feuille « Cartes » a une colonne « Intensité » (1 à 5),
 * elle remplace l'intensité calculée d'après « Tag limite ».
 */
import readXlsxFile from 'read-excel-file/node';
import { INTENSITE_PAR_TAG } from '../src/lib/couple/intensite';

type Ligne = unknown[];
const q = (v: unknown) => (v == null || v === '' ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const txt = (v: unknown) => (v == null ? '' : String(v).trim());

async function main() {
  const fichier = process.argv[2];
  if (!fichier) throw new Error('Usage : tsx scripts/import-couple.ts <fichier.xlsx> > supabase/seed_couple.sql');
  // read-excel-file v9 renvoie toutes les feuilles : [{ sheet, data }]
  const feuilles = (await readXlsxFile(fichier)) as unknown as { sheet: string; data: Ligne[] }[];
  const feuille = (nom: string) => feuilles.find((f) => f.sheet === nom)?.data;

  // --- Cartes
  const lignes = feuille('Cartes');
  if (!lignes?.length) throw new Error('Feuille « Cartes » introuvable');
  const entetes = new Map<string, number>(lignes[0].map((h, i) => [txt(h), i] as [string, number]));
  const col = (r: Ligne, nom: string) => txt(r[entetes.get(nom) ?? 9999]);
  const cartes: string[] = [];
  const inconnus = new Set<string>();
  for (const r of lignes.slice(1)) {
    if (!col(r, 'Code')) continue;
    const tag = col(r, 'Tag limite');
    let intensite = Number(col(r, 'Intensité')) || INTENSITE_PAR_TAG[tag];
    if (!intensite) { inconnus.add(tag); intensite = 2; }
    cartes.push(`(${[
      q(col(r, 'Code')), q(col(r, 'Catégorie')), q(col(r, 'Titre')), q(col(r, 'Durée')), Number(col(r, 'Joueurs')) || 2,
      q(col(r, 'Consentement')), q(col(r, 'Lieu suggéré')), q(col(r, 'Accessoires compatibles')), q(tag),
      q(col(r, "Qu'est-ce que c'est ?")), q(col(r, 'Installation')), q(col(r, 'Défi')), q(col(r, 'Conseils')), intensite, cartes.length + 1,
    ].join(',')})`);
  }
  if (inconnus.size) console.error(`⚠ Tags sans intensité connue (mis à 2) : ${[...inconnus].join(', ')} — ajoutez-les dans src/lib/couple/intensite.ts`);

  // --- Lieux & accessoires
  const lieux: string[] = [];
  const accs: string[] = [];
  for (const r of (feuille('Lieux & Accessoires') ?? []).slice(1)) {
    if (txt(r[0])) lieux.push(`(${q(txt(r[0]))},${lieux.length + 1})`);
    if (txt(r[2])) accs.push(`(${q(txt(r[2]))},${q(txt(r[3]))},${q(txt(r[4]))},${accs.length + 1})`);
  }

  console.log(`-- Généré par scripts/import-couple.ts depuis ${fichier.split(/[\\/]/).pop()} — ${cartes.length} cartes
insert into jeux.couple_lieux (nom, ordre) values
${lieux.join(',\n')}
on conflict (nom) do update set ordre=excluded.ordre;

insert into jeux.couple_accessoires (nom, compatibilite, consigne, ordre) values
${accs.join(',\n')}
on conflict (nom) do update set compatibilite=excluded.compatibilite, consigne=excluded.consigne, ordre=excluded.ordre;

insert into jeux.couple_cartes (code, categorie, titre, duree, joueurs, consentement, lieu, accessoires, tag_limite, definition, installation, defi, conseils, intensite, ordre) values
${cartes.join(',\n')}
on conflict (code) do update set categorie=excluded.categorie, titre=excluded.titre, duree=excluded.duree, joueurs=excluded.joueurs,
  consentement=excluded.consentement, lieu=excluded.lieu, accessoires=excluded.accessoires, tag_limite=excluded.tag_limite,
  definition=excluded.definition, installation=excluded.installation, defi=excluded.defi, conseils=excluded.conseils,
  intensite=excluded.intensite, ordre=excluded.ordre, maj_le=now();`);
}
main().catch((e) => { console.error(e); process.exit(1); });
