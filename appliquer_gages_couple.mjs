// Branche les gages du UNO (mode adulte) sur les cartes du jeu de couple (jeux.couple_cartes).
// À lancer à la racine du projet APRÈS avoir copié les nouveaux fichiers de l'add-on :  node appliquer_gages_couple.mjs
// Modifications ciblées (comme appliquer_pnj.mjs) : tolère CRLF/LF, idempotent, n'écrase aucun fichier.
// Si un repère est introuvable, le script le dit : le fichier n'est pas touché pour cette étape.
import fs from 'node:fs';

let echecs = 0;
const edit = (path, etapes) => {
  if (!fs.existsSync(path)) { console.log('INTROUVABLE', path); echecs++; return; }
  const brut = fs.readFileSync(path, 'utf8');
  const crlf = brut.includes('\r\n');
  let s = brut.replace(/\r\n/g, '\n');
  for (const [nom, deja, fn] of etapes) {
    if (deja(s)) { console.log('  déjà fait  ', path, '·', nom); continue; }
    const n = fn(s);
    if (n === s) { console.log('  ✗ REPÈRE INTROUVABLE', path, '·', nom); echecs++; continue; }
    s = n; console.log('  ✓ appliqué ', path, '·', nom);
  }
  const sortie = crlf ? s.replace(/\n/g, '\r\n') : s;
  if (sortie !== brut) fs.writeFileSync(path, sortie);
};
const rep = (s, re, par) => s.replace(re, par);

// 1. Option + tirage dans adulte.ts
edit('src/lib/jeux/cartes/adulte.ts', [
  ['option intensité', (s) => s.includes('OPTION_GAGES_INTENSITE'), (s) => rep(s, /(export interface Gage \{[^\n]*\}\n)/,
    "$1\n/** Option cachée (avec « adulte ») : intensité maximale des cartes du jeu de couple tirées comme gage (1 à 5 ★). */\nexport const OPTION_GAGES_INTENSITE: OptionDef = { code: 'gagesIntensiteMax', type: 'nombre', libelle: 'Gages : intensité maximale (★)', defaut: 3, min: 1, max: 5 };\n")],
  ['tirerGageCouple', (s) => s.includes('tirerGageCouple'), (s) => s.replace(/\s*$/, '\n') + `
/**
 * Gage tiré dans le jeu de couple (jeux.couple_cartes) : \`pool\` = codes des cartes éligibles, chargés à la création de la partie.
 * Le gage ne porte que le code ; l'écran affiche la carte complète (components/couple/GageCarte).
 * \`vus\` = indices déjà tirés dans \`pool\` ; recommence quand toutes sont passées.
 */
export function tirerGageCouple(rng: Rng, vus: number[], pool: string[]): { code: string; vus: number[] } {
  let restants = pool.map((_, i) => i).filter((i) => !vus.includes(i));
  let base = vus;
  if (!restants.length) { restants = pool.map((_, i) => i); base = []; }
  const index = restants[Math.floor(rng.suivant() * restants.length)];
  return { code: pool[index], vus: [...base, index] };
}
`],
]);

// 2. État, config, manifeste
edit('src/lib/jeux/uno/etat.ts', [
  ['GageU.code', (s) => /GageU \{[^\n]*code\?:/.test(s), (s) => rep(s, /(export interface GageU \{[^\n]*?)(manche: number)/, '$1/** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; $2')],
]);
edit('src/lib/jeux/uno/config.ts', [
  ['gagesCouple', (s) => s.includes('gagesCouple'), (s) => rep(s, /(\n(\s*)adulte: z\.boolean\(\)\.default\(false\),)/,
    "$1\n$2/** Gages tirés du jeu de couple : intensité maximale (★) et codes éligibles (remplis par le serveur au démarrage, pas par le menu). */\n$2gagesIntensiteMax: z.number().int().min(1).max(5).default(3),\n$2gagesCouple: z.array(z.string()).optional(),")],
]);
edit('src/lib/jeux/uno/index.ts', [
  ['import', (s) => s.includes('OPTION_GAGES_INTENSITE'), (s) => rep(s, /import \{ OPTION_ADULTE \} from ('[^']*adulte');/, "import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from $1;")],
  ['option au manifeste', (s) => /OPTION_ADULTE,\s*OPTION_GAGES_INTENSITE,/.test(s), (s) => rep(s, /^(\s*)OPTION_ADULTE,\s*$/m, '$1OPTION_ADULTE,\n$1OPTION_GAGES_INTENSITE,')],
]);

// 3. Règles du UNO : le perdant reçoit une carte du jeu de couple
edit('src/lib/jeux/uno/regles.ts', [
  ['import', (s) => s.includes('tirerGageCouple'), (s) => rep(s, /import \{ tirerGage \} from ('[^']*adulte');/, "import { tirerGage, tirerGageCouple } from $1;")],
  ['tirage', (s) => s.includes('pool?.length'), (s) => rep(s,
    /const t = tirerGage\(c\.rng, d\.gagesVus\);\s*d\.gagesVus = t\.vus;\s*d\.gage = \{[^\n]*\};/,
`const pool = d.config.gagesCouple;
      if (pool?.length) {
        // Gage = une carte du jeu de couple (affichée telle quelle sur les écrans).
        const t = tirerGageCouple(c.rng, d.gagesVus, pool);
        d.gagesVus = t.vus;
        d.gage = { pour: perdant.id, texte: \`Carte \${t.code}\`, categorie: 'couple', code: t.code, manche: d.manche };
      } else {
        const t = tirerGage(c.rng, d.gagesVus);
        d.gagesVus = t.vus;
        d.gage = { pour: perdant.id, texte: t.gage.texte, categorie: t.gage.categorie, image: t.gage.image, manche: d.manche };
      }`)],
]);

// 4. Moteur : charge la liste des cartes au démarrage
edit('src/lib/jeux/moteur.ts', [
  ['Deps.gagesCouple', (s) => s.includes('gagesCouple'), (s) => rep(s, /(pause\?: \(ms: number\) => Promise<void>;\n)(\})/,
    "$1  /** Mode adulte : codes des cartes du jeu de couple éligibles comme gages (serveur : Supabase). Absent ou vide => gages intégrés. */\n  gagesCouple?: (intensiteMax: number) => Promise<string[]>;\n$2")],
  ['demarrerPartie', (s) => s.includes('deps.gagesCouple('), (s) => rep(s, /const config = (mod\.configSchema\.parse\(optionsBrutes \?\? \{\}\);)(\s*\n\s*const joueurs = await deps\.depot\.joueurs\(salonId\);)/,
`let config = $1
  const c = config as { adulte?: boolean; gagesIntensiteMax?: number };
  if (c.adulte && deps.gagesCouple) {
    const codes = await deps.gagesCouple(c.gagesIntensiteMax ?? 3).catch(() => [] as string[]);
    if (codes.length) config = { ...(config as object), gagesCouple: codes } as typeof config;
  }$2`)],
]);

// 5. Serveur : lecture Supabase des codes
edit('src/lib/serveur/api.ts', [
  ['codesGagesCouple', (s) => s.includes('codesGagesCouple'), (s) => {
    s = rep(s, /return \{ depot: creerDepot\(sb\), diffuseur: creerDiffuseur\(sb, salon\.hote_id\), pause: \(ms: number\) => new Promise<void>\(\(r\) => setTimeout\(r, ms\)\) \};/,
`return {
    depot: creerDepot(sb),
    diffuseur: creerDiffuseur(sb, salon.hote_id),
    pause: (ms: number) => new Promise<void>((r) => setTimeout(r, ms)),
    gagesCouple: (intensiteMax: number) => codesGagesCouple(sb, intensiteMax),
  };`);
    return rep(s, /(export function creerDeps\()/, `/** Codes des cartes du jeu de couple éligibles comme gages (actives, intensité ≤ max). Vide si la table n'existe pas encore. */
async function codesGagesCouple(sb: Sb, intensiteMax: number): Promise<string[]> {
  const { data, error } = await sb.from('couple_cartes').select('code').eq('actif', true).lte('intensite', intensiteMax).order('ordre');
  if (error) return [];
  return (data ?? []).map((x: { code: string }) => x.code);
}

$1`);
  }],
]);

// 6. Menu : l'option d'intensité n'apparaît qu'avec le mode adulte (Ctrl+Maj+H)
edit('src/app/console/page.tsx', [
  ['option cachée', (s) => s.includes("o.code !== 'gagesIntensiteMax'"), (s) => s.replace("(o.code !== 'adulte' || adulteVisible)", "((o.code !== 'adulte' && o.code !== 'gagesIntensiteMax') || adulteVisible)")],
]);

// 7. Écrans : le gage s'affiche en carte (console) / version lisible (téléphone)
for (const [fichier, variante] of [['src/components/cartes/UnoConsole.tsx', 'plein'], ['src/components/cartes/UnoJoueur.tsx', 'mobile']]) {
  edit(fichier, [
    ['import', (s) => s.includes('GageCarte'), (s) => rep(s, /(import \{ useDecompte \} from '[^']*';\n)/, "$1import { GageCarte } from '@/components/couple/GageCarte';\n")],
    ['fenêtre', (s) => s.includes('u.gage.code ?'), (s) => {
      s = rep(s, /\{u\.gage\.image && [^\n]*\n(\s*)<div className=\{css\.texte\}>\{u\.gage\.texte\}<\/div>/,
        `{u.gage.code ? <GageCarte code={u.gage.code} variante="${variante}" /> : <>\n$1  {u.gage.image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={u.gage.image} alt="" />}\n$1  <div className={css.texte}>{u.gage.texte}</div>\n$1</>}`);
      return variante === 'plein'
        ? s.replace('<div className={`${css.fenetre} ${css.gage}`}>', "<div className={`${css.fenetre} ${css.gage}`} style={u.gage.code ? { maxWidth: 'min(94vw, 980px)' } : undefined}>")
        : s.replace("<div className={`${css.fenetre} ${css.gage}`} style={{ pointerEvents: 'auto' }}>", "<div className={`${css.fenetre} ${css.gage}`} style={{ pointerEvents: 'auto', ...(u.gage.code ? { maxHeight: '92vh', overflowY: 'auto' } : {}) }}>");
    }],
    ['fin de manche (carte + Fermer)', (s) => s.includes('setFinFerme'), (s) => {
      const pseudo = '{u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}';
      if (variante === 'plein') {
        s = rep(s, /^('use client';\n)/, "$1import { useEffect, useState } from 'react';\n");
        s = rep(s, /(\n  const u = \(vue\.donnees as unknown as \{ uno: InfosUno \}\)\.uno;)/, "$1\n  const [finFerme, setFinFerme] = useState(false);\n  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);");
        s = rep(s, /\{u\.fin && \(\n(\s*<div className=\{css\.voile\} role="alertdialog" aria-modal="true">\n\s*)<div className=\{css\.fenetre\}>/,
          "{u.fin && !finFerme && (\n$1<div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>");
      } else {
        s = rep(s, /(\n  const \[erreur, setErreur\] = useState\(''\);)/, "$1\n  const [finFerme, setFinFerme] = useState(false);\n  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);");
        s = rep(s, /\{fin && u\.fin && \(\n(\s*<div className=\{css\.voile\} role="alertdialog" aria-modal="true">\n\s*)<div className=\{css\.fenetre\}>/,
          "{fin && u.fin && !finFerme && (\n$1<div className={css.fenetre} style={u.gage?.code ? { maxHeight: '92vh', overflowY: 'auto' } : undefined}>");
      }
      return rep(s, /\{u\.gage && <div className=\{css\.texte\} style=\{\{ color: '#e0a1c9' \}\}>🎭 Gage pour [^\n]*<\/div>\}/,
`{u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour ${pseudo}</div><GageCarte code={u.gage.code} variante="${variante}" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour ${pseudo} : {u.gage.texte}</div>)}
            <button type="button" className={\`\${css.bouton} \${css.or}\`} onClick={() => setFinFerme(true)}>Fermer</button>`);
    }],
  ]);
}

// Vérifie que les nouveaux fichiers de l'add-on sont bien là
for (const f of ['src/components/couple/GageCarte.tsx', 'src/components/couple/CarteCouple.tsx', 'src/app/api/couple/cartes/route.ts', 'src/lib/couple/types.ts'])
  if (!fs.existsSync(f)) { console.log('MANQUANT (à copier depuis le zip) :', f); echecs++; }

console.log(echecs ? `\n${echecs} point(s) à vérifier ci-dessus.` : '\nTout est appliqué. Lancez : npx tsc --noEmit');
process.exit(echecs ? 1 : 0);
