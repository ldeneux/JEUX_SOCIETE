// Corrige l'erreur TS2352 de archives.test.ts (conversion de VueJoueur) : ajoute « unknown » dans la conversion.
// À lancer à la racine du projet : node corriger_test.mjs
import fs from 'node:fs';
const p = 'src/lib/jeux/archives/archives.test.ts';
const o = fs.readFileSync(p, 'utf8');
const s = o.replace(/(?<!unknown )\bas(\s*)\{(\s*secrets\b)/g, 'as unknown as$1{$2');
if (s === o) console.log('inchangé : repère « as { secrets » introuvable (déjà corrigé ou formulation différente)');
else { fs.writeFileSync(p, s); console.log('corrigé :', (s.match(/as unknown as\s*\{\s*secrets/g) || []).length, 'conversion(s) dans', p); }
