// Applique l'ajout des PNJ « Ingénieur » (Tour Eiffel) et « Gardien du secret / Roi atlante » (Atlantide),
// et déplace le Grand Archiviste à Alexandrie. À lancer à la racine du projet : node appliquer_pnj.mjs
// Ne remplace aucun fichier : de simples modifications ciblées, sans toucher au reste (idempotent).
import fs from 'node:fs';
const edit = (path, fn) => {
  if (!fs.existsSync(path)) return console.log('INTROUVABLE', path);
  const o = fs.readFileSync(path, 'utf8'); const s = fn(o);
  if (s !== o) { fs.writeFileSync(path, s); console.log('modifié  ', path); } else console.log('inchangé ', path, '(déjà appliqué ou repère introuvable)');
};
const NOUVEAUX =
`  { code: 'ingenieur', nom: 'L’Ingénieur', role: 'Examine les structures et les traces matérielles : écarte artefacts et pistes de fouille.', specialite: 'artefact', confiance: 4, parole: "Je suis ingénieur, façonneur de fer et de calculs précis. Si tu as un artefact à troquer, j’affinerai mon diagnostic au plus juste." },
  { code: 'roi_atlante', nom: 'Le Gardien du secret', role: 'Roi de la cité engloutie : offre l’accès aux vérités cachées d’Atlantide.', confiance: 5, parole: "Tu as réussi à découvrir notre cité. Je suis le Gardien du secret de l’Atlantide : dis-moi ce que tu poursuis, et je te guiderai." },
`;
const poser = (s, id, code) => s.replace(new RegExp(`^(.*\\bid: '${id}',.*)$`, 'm'), (l) =>
  /pnj: '[^']*'/.test(l) ? l.replace(/pnj: '[^']*'/, `pnj: '${code}'`) : l.replace('...px', `pnj: '${code}', ...px`));

edit('src/lib/jeux/archives/donnees.ts', (s) => {
  if (!s.includes("code: 'ingenieur'")) s = s.replace(/(export const PNJS: Pnj\[\] = \[\r?\n)/, `$1${NOUVEAUX}`);
  s = poser(s, 'eiffel', 'ingenieur'); s = poser(s, 'atlantide', 'roi_atlante'); s = poser(s, 'alexandrie', 'archiviste');
  return s.replace(/· 15 PNJ\./, '· 17 PNJ.');
});
edit('src/lib/jeux/archives/regles.ts', (s) => {
  if (s.includes('INFAILLIBLES')) return s;
  s = s.replace(/export const pVrai = \(pnj: Pnj\) => \(pnj\.code === 'archiviste' \? 1 :/,
    "const INFAILLIBLES = ['archiviste', 'roi_atlante'];\nexport const pVrai = (pnj: Pnj) => (INFAILLIBLES.includes(pnj.code) ? 1 :");
  return s.replace('sur les 15 PNJ', 'sur les 17 PNJ');
});
edit('src/components/ArchivesJoueur.tsx', (s) => s.replace('</b> / 15 PNJ consultés', '</b> / {d.pnj.length} PNJ consultés').replace('Les 15 PNJ</h2>', 'Les {d.pnj.length} PNJ</h2>'));
edit('src/lib/jeux/archives/archives.test.ts', (s) => s.replace('expect(PNJS).toHaveLength(15);', 'expect(PNJS).toHaveLength(17);'));
