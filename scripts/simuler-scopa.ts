/** Mesure l'équité des places et la durée des parties de Scopa entre IA : npx tsx scripts/simuler-scopa.ts [parties]  (ajouter "sim:scopa" dans package.json si souhaité). */
import { simulerSc } from '../src/lib/jeux/scopa/simulation';

const parties = Number(process.argv[2]) || 200;
for (const nb of [2, 3, 4]) {
  const victoires = new Array<number>(nb).fill(0);
  let manches = 0, bloquees = 0;
  for (let i = 0; i < parties; i++) {
    const r = simulerSc(nb, `sim${nb}-${i}`, 'partie', { equipes: false });
    if (!r.ok) { bloquees++; continue; }
    manches += r.etat.manche;
    for (const id of r.etat.fin!.vainqueurs) victoires[Number(id.slice(1))]++;
  }
  console.log(`${nb} joueurs : places gagnantes ${victoires.map((v) => `${Math.round((100 * v) / parties)} %`).join(' / ')} · ${(manches / parties).toFixed(1)} manches en moyenne · ${bloquees} partie(s) bloquée(s)`);
}
