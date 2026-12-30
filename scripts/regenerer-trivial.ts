/**
 * Régénère TOUTES les banques du Trivial à partir des classeurs de lots/ : npm run trivial
 * Nom attendu : lots/trivial_<edition>_lot<N>_<sujet>.xlsx (l'édition est déduite du nom).
 * Écrit data/<edition>.ts et data/index.ts. En cas d'erreur, aucun fichier n'est modifié.
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';
import { EDITIONS_TR } from '../src/lib/jeux/trivial/editions';

const DATA = 'src/lib/jeux/trivial/data';
const ALIAS: Record<string, string> = { ecoplanete: 'eco-planete', faune: 'faune-sauvage' };

const tous = readdirSync('lots').filter((f) => f.endsWith('.xlsx') && !f.startsWith('~$'));
const groupes = new Map<string, string[]>();
for (const f of tous.sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))) {
  // « fichier (1).xlsx » à côté de l'original : impossible de deviner lequel est le bon
  if (/ \(\d+\)\.xlsx$/.test(f) && tous.includes(f.replace(/ \(\d+\)\.xlsx$/, '.xlsx'))) throw new Error(`Deux versions du même lot : garde une seule (${f})`);
  const m = /^trivial_([a-z0-9-]+)_/.exec(f);
  if (!m) { console.warn(`Ignoré (nom non reconnu) : ${f}`); continue; }
  const code = ALIAS[m[1]] ?? m[1];
  groupes.set(code, [...(groupes.get(code) ?? []), `lots/${f}`]);
}
if (!groupes.size) throw new Error('Aucun lot trouvé dans lots/');

const sorties: [string, string][] = [];
const banques: { code: string; constante: string }[] = [];
for (const [code, fichiers] of [...groupes].sort()) {
  console.log(`\n${code} : ${fichiers.length} lot(s)`);
  let ts: string;
  try { ts = execFileSync(process.execPath, ['--import', 'tsx', 'scripts/importer-trivial.ts', ...fichiers], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'inherit'] }); }
  catch { console.error(`\nÉCHEC sur l’édition « ${code} » (voir les anomalies ci-dessus). Aucun fichier modifié.`); process.exit(1); }
  const constante = /export const (BANQUE_\w+)/.exec(ts)?.[1];
  if (!constante) throw new Error(`Import impossible pour l'édition ${code}`);
  sorties.push([`${DATA}/${code}.ts`, ts]);
  banques.push({ code, constante });
  if (!EDITIONS_TR.some((e) => e.code === code)) console.warn(`ATTENTION : ajoute l'édition « ${code} » (nom et catégories) dans editions.ts, sinon elle n'apparaît pas au menu.`);
}

sorties.push([`${DATA}/index.ts`, [
  '/** Généré par scripts/regenerer-trivial.ts : ne pas modifier à la main. */',
  "import type { Banque } from '../banque';",
  ...banques.map((b) => `import { ${b.constante} } from './${b.code}';`),
  '',
  `export { ${banques.map((b) => b.constante).join(', ')} };`,
  `export const BANQUES: Record<string, Banque> = { ${banques.map((b) => `'${b.code}': ${b.constante}`).join(', ')} };`,
  '',
].join('\n')]);
for (const [chemin, contenu] of sorties) writeFileSync(chemin, contenu);
// Avertissement seulement (jamais bloquant) : thèmes absents de la table de la Gold Edition
Promise.all([import('../src/lib/jeux/trivial/data/index'), import('../src/lib/jeux/trivial/gold')]).then(([d, g]) => {
  for (const t of g.themesNonRanges(d.BANQUES)) console.warn(`Gold Edition : « ${t} » absent de gold.ts, rangé dans « Arts, Lettres & Culture ».`);
});
console.log('\nTerminé.');
