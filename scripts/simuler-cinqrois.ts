/** Simule des parties 100 % IA des 5 Rois : `npm run sim:cinqrois`. Vérifie qu'aucune partie ne reste bloquée et mesure la durée. */
import { simulerC } from '../src/lib/jeux/cinqrois/simulation';

for (const nb of [2, 4, 7]) {
  let bloquees = 0, coups = 0;
  const t0 = Date.now();
  for (let i = 0; i < 10; i++) {
    const r = simulerC(nb, 'partie', `s${nb}-${i}`);
    if (r.bloquee) bloquees++; else coups += r.coups;
  }
  console.log(`${nb} joueurs : ${bloquees} partie(s) bloquée(s) sur 10, ${Math.round(coups / 10)} coups par partie, ${Math.round((Date.now() - t0) / 10)} ms par partie`);
}
