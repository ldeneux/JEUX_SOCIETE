/** Usage : npm run sim:uno -- [parties=200] — durée d'une manche et équité entre places, sur des parties 100 % IA. */
import { simuler } from '../src/lib/jeux/uno/simulation';

const parties = Number(process.argv[2] ?? 200);
const moy = (v: number[]) => v.reduce((s, x) => s + x, 0) / Math.max(1, v.length);
console.log(`Simulation du UNO : ${parties} manches par cas\n`);
console.log('cas                         | coups/manche | bloquées | victoires par place (place 1 = premier à jouer)');
for (const nb of [2, 3, 4, 6]) for (const cumul of [false, true]) {
  const r = Array.from({ length: parties }, (_, g) => simuler(nb, 'manche', `s${g}`, { cumul }).stats);
  const places = Array.from({ length: nb }, (_, i) => `${Math.round((r.filter((s) => s.vainqueur === i).length / r.length) * 100)} %`);
  console.log(`${nb} joueurs, cumul ${cumul ? 'oui' : 'non'}`.padEnd(28) + `| ${moy(r.map((s) => s.coups)).toFixed(0).padStart(12)} | ${String(r.filter((s) => s.fin !== 'ok').length).padStart(8)} | ${places.join('  ')}`);
}
