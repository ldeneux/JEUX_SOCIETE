/** Simule des parties 100 % IA du Quiz : `npm run sim:trivial`. Vérifie qu'aucune partie ne reste bloquée et mesure la durée. */
import { simulerTr } from '../src/lib/jeux/trivial/simulation';

for (const nb of [2, 4, 6, 8]) {
  const tours: number[] = [];
  let bloquees = 0;
  for (let i = 0; i < 200; i++) {
    const r = simulerTr(nb, `s${nb}-${i}`, i % 2 ? 'commun' : 'adapte', { objectif: 3 });
    if (!r.ok) bloquees++; else tours.push(r.etat.tour);
  }
  const moy = tours.reduce((a, b) => a + b, 0) / (tours.length || 1);
  console.log(`${nb} joueurs : ${bloquees} partie(s) bloquée(s) sur 200, ${moy.toFixed(1)} tours en moyenne`);
}
