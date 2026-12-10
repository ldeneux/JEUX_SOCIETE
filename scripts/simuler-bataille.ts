/** Usage : npm run sim:bataille -- [parties=40] [pasSecondes=3]  — mesure l'équilibrage sur des parties 100 % IA. */
import { simuler, type StatsPartie } from '../src/lib/jeux/bataille/simulation';

const parties = Number(process.argv[2] ?? 40);
const pas = Number(process.argv[3] ?? 3);
const moy = (v: number[]) => (v.length ? v.reduce((s, x) => s + x, 0) / v.length : 0);
const cas: [number, string][] = [[2, 'individuel'], [4, 'individuel'], [6, 'individuel'], [4, 'classique'], [6, 'classique'], [6, 'decouverte']];

console.log(`Simulation : ${parties} parties par cas, pas de ${pas} s, durée 15 min\n`);
console.log('cas                  | durée moy | élimin. | tirs | coulés | restants | dépl. | répar. | ravit. | sonar | écart scores');
for (const [nb, mode] of cas) {
  const r: StatsPartie[] = [];
  const debut = Date.now();
  for (let g = 0; g < parties; g++) r.push(simuler(nb, mode, `sim${g}`, { pasSecondes: pas }).stats);
  const ecart = moy(r.map((s) => Math.max(...s.scores) - Math.min(...s.scores)));
  console.log(
    `${String(nb).padStart(2)} joueurs ${mode.padEnd(11)}| ${String(Math.round(moy(r.map((s) => s.secondes)))).padStart(7)} s | ${String(Math.round((r.filter((s) => s.finiParElimination).length / r.length) * 100)).padStart(5)} % | ${moy(r.map((s) => s.tirs)).toFixed(0).padStart(4)} | ${moy(r.map((s) => s.coules)).toFixed(1).padStart(6)} | ${moy(r.map((s) => s.naviresRestants)).toFixed(1).padStart(8)} | ${moy(r.map((s) => s.ordresDeplacement)).toFixed(0).padStart(5)} | ${moy(r.map((s) => s.reparations)).toFixed(1).padStart(6)} | ${moy(r.map((s) => s.ravitaillements)).toFixed(1).padStart(6)} | ${moy(r.map((s) => s.sonars)).toFixed(1).padStart(5)} | ${ecart.toFixed(1).padStart(8)}   (${((Date.now() - debut) / 1000).toFixed(1)} s)`,
  );
}
