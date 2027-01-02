/**
 * Importe un ou plusieurs lots de questions (classeurs Excel du Trivial Poursuit) vers la banque du jeu.
 *
 *   npx tsx scripts/importer-trivial.ts lot1.xlsx [lot2.xlsx …] [--valides] > src/lib/jeux/trivial/data/classique.ts
 *
 * Feuille « Questions » : question_id (ex. CLA-DA-001 = édition CLA, thème DA, n° 001), ages_cibles, difficulte, question, choix_a à choix_d,
 * reponse_code, explication_orale, explication_detaillee, expl_a à expl_d, image_url, statut. Feuille « Themes » : code, nom, emoji, couleur.
 * `--valides` : n'importe que les questions au statut « valide » (par défaut : tout, brouillons compris). Les doublons d'identifiant sont refusés.
 */
import readXlsxFile from 'read-excel-file/node';
import type { Banque, QuestionTr, ThemeTr } from '../src/lib/jeux/trivial/banque';
import { validerBanque } from '../src/lib/jeux/trivial/banque';

type Ligne = unknown[];
const txt = (v: unknown) => (v == null ? '' : String(v).trim());

async function main() {
  const args = process.argv.slice(2);
  const valides = args.includes('--valides');
  const fichiers = args.filter((a) => !a.startsWith('--'));
  if (!fichiers.length) throw new Error('Usage : tsx scripts/importer-trivial.ts <lot.xlsx> [...] [--valides] > src/lib/jeux/trivial/data/classique.ts');
  const themes = new Map<string, ThemeTr>();
  const questions: QuestionTr[] = [];
  // Nom de l'édition et nom de la constante générée, d'après le début des identifiants (BAS-NBA-001 -> BAS)
  const EDITIONS: Record<string, [string, string]> = { CLA: ['Classique', 'CLASSIQUE'], BAS: ['Basketball', 'BASKET'], ECO: ['Éco Planète', 'ECO_PLANETE'], NOE: ['Noël', 'NOEL'], NAT: ['Natation', 'NATATION'], COL: ['Collège', 'COLLEGE'], LYC: ['Lycée', 'LYCEE'], PRI: ['Primaire', 'PRIMAIRE'], HP: ['Harry Potter', 'HARRY_POTTER'], RA: ['Rhône-Alpes', 'RHONE_ALPES'], SV: ['Sciences & Vie', 'SCIENCES_ET_VIE'], HAL: ['Halloween', 'HALLOWEEN'], GAS: ['Gastronomie', 'GASTRONOMIE'], VOY: ['Voyages', 'VOYAGES'], FAU: ['Faune & Mondes Sauvages', 'FAUNE_SAUVAGE'], AST: ['Astronomie', 'ASTRONOMIE'], SPJ: ['Sport & JO', 'SPORT_JO'], SNA: ['Sciences & nature', 'SCIENCES_NATURE'], HIS: ['Histoire', 'HISTOIRE'] };
  // Les lots Incollables notent la classe (CP…TLE) au lieu de la tranche d'âge du jeu
  const CLASSES: Record<string, string[]> = { CP: ['ENF'], CE1: ['ENF'], CE2: ['ENF'], CM1: ['ENF'], CM2: ['ENF', 'PREADO'], '6E': ['PREADO'], '5E': ['PREADO'], '4E': ['PREADO', 'ADO'], '3E': ['ADO'], '2DE': ['ADO'], '1RE': ['ADO'], TLE: ['ADO'], COL: ['PREADO', 'ADO'], LYC: ['ADO'] };
  const NIVEAUX: Record<string, string> = { CP: 'CP', CE1: 'CE1', CE2: 'CE2', CM1: 'CM1', CM2: 'CM2', '6E': '6ème', '5E': '5ème', '4E': '4ème', '3E': '3ème', '2DE': 'Seconde', '1RE': 'Première', TLE: 'Terminale', COL: 'Collège', LYC: 'Lycée' };
  // Collège : les thèmes des classeurs sont regroupés en 6 (une couronne de 6 joyaux)
  const LANGUES = { code: 'LV', nom: 'Langues vivantes', emoji: '💬', couleur: '#ec4899' };
  const ARTS = { code: 'CUL', nom: 'Arts & Culture générale', emoji: '🎨', couleur: '#f97316' };
  const HISTOIRE = { code: 'HGO', nom: 'Histoire-Géo & EMC', emoji: '🗺️', couleur: '#3b82f6' };
  const REGROUPES: Record<string, ThemeTr & { code: string }> = Object.fromEntries(
    Object.entries({ HGO: HISTOIRE, EMC: HISTOIRE, ANG: LANGUES, ESP: LANGUES, ART: ARTS, CG: ARTS }).map(([c, t]) => [`COL-${c}`, { ...t, id: `TH_COL_${t.code}` }]));
  let edition = { id: 'ED_CLA', nom: 'Classique' };
  let constante = 'CLASSIQUE';

  for (const f of fichiers) {
    const feuilles = (await readXlsxFile(f)) as unknown as { sheet: string; data: Ligne[] }[];
    const lire = (nom: string) => {
      const lignes = feuilles.find((x) => x.sheet === nom)?.data;
      if (!lignes?.length) return [] as Record<string, string>[];
      const ent = lignes[0].map(txt);
      return lignes.slice(1).filter((r) => r.some((c) => txt(c))).map((r) => Object.fromEntries(ent.map((h, i) => [h, txt(r[i])])));
    };
    const th = new Map(lire('Themes').map((t) => [t.code, t]));
    for (const r of lire('Questions')) {
      if (valides && r.statut !== 'valide') continue;
      const [ed, code] = r.question_id.split('-');
      const groupe = REGROUPES[`${ed}-${code}`];
      const themeId = groupe?.id ?? `TH_${ed}_${code}`;
      if (groupe) themes.set(themeId, { id: groupe.id, nom: groupe.nom, emoji: groupe.emoji, couleur: groupe.couleur });
      if (!themes.has(themeId)) {
        const t = th.get(code);
        themes.set(themeId, { id: themeId, nom: (t?.nom || code).replace(/\s*\((cp|ce1|ce2|cm1|cm2|6e|5e|4e|3e|2de|1re|terminale|collège|lycée)[^)]*\)$/i, ''), emoji: t?.emoji || '🎲', couleur: t?.couleur || '#d4af5a' });
      }
      if (r.edition_id) edition = { id: r.edition_id, nom: EDITIONS[ed]?.[0] ?? ed };
      constante = EDITIONS[ed]?.[1] ?? ed;
      const ch: Record<string, string> = { A: r.choix_a, B: r.choix_b, C: r.choix_c, D: r.choix_d };
      const ex: Record<string, string> = { A: r.expl_a, B: r.expl_b, C: r.expl_c, D: r.expl_d };
      const autres = ['A', 'B', 'C', 'D'].filter((l) => l !== r.reponse_code);
      const q: QuestionTr = {
        id: r.question_id, theme: themeId, ages: [...new Set(r.ages_cibles.split(',').flatMap((a) => CLASSES[a.trim()] ?? [a.trim()]))] as QuestionTr['ages'],
        difficulte: Number(r.difficulte) as QuestionTr['difficulte'], question: r.question, bonne: ch[r.reponse_code],
        faux: autres.map((l) => ch[l]) as QuestionTr['faux'], explFaux: autres.map((l) => ex[l]) as QuestionTr['explFaux'],
        orale: r.explication_orale, detail: r.explication_detaillee,
      };
      const niveau = NIVEAUX[r.ages_cibles.split(',')[0].trim()];
      if (niveau) q.niveau = niveau;
      if (r.image_url) q.image = r.image_url;
      questions.push(q);
    }
  }
  const banque: Banque = { edition, themes: [...themes.values()], questions };
  const err = validerBanque(banque);
  if (err.length) { console.error(`${err.length} anomalie(s) :\n- ${err.join('\n- ')}`); process.exit(1); }
  // Questions découpées en paquets : au-delà d'environ 2 000 d'un bloc, TypeScript échoue (TS2590)
  const paquets: string[] = [];
  for (let k = 0; k < questions.length; k += 500) paquets.push(`const Q${paquets.length + 1}: QuestionTr[] = ${JSON.stringify(questions.slice(k, k + 500), null, 1)};\n`);
  const liste = paquets.map((_, k) => `...Q${k + 1}`).join(', ');
  process.stdout.write(`/** Banque de questions de l’édition ${edition.nom} (générée par scripts/importer-trivial.ts depuis les classeurs Excel : ne pas modifier à la main). */\nimport type { Banque, QuestionTr } from '../banque';\n\n${paquets.join('\n')}\nexport const BANQUE_${constante}: Banque = {\n edition: ${JSON.stringify(banque.edition)},\n themes: ${JSON.stringify(banque.themes)},\n questions: [${liste}],\n};\n`);
  console.error(`${questions.length} questions, ${themes.size} thème(s).`);
}
main().catch((e) => { console.error(e); process.exit(1); });
