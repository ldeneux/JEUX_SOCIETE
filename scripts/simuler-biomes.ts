/** Usage : npm run sim:biomes -- [parties=30] — équilibrage d'« Éveil des Biomes » sur des parties 100 % IA. */
import { simuler, type StatsBiomes } from '../src/lib/jeux/biomes/simulation';

const parties = Number(process.argv[2] ?? 30);
const moy = (v: number[]) => (v.length ? v.reduce((s, x) => s + x, 0) / v.length : 0);
console.log(`Simulation : ${parties} parties par cas, 12 tours, rythme normal\n`);
console.log('cas        | victoire | année | catastrophe | tours | Équilibre fin | territoires pris | renouv. | extractifs | écart max | actions');
for (const nb of [2, 3, 4, 5]) {
  const r: StatsBiomes[] = [];
  for (let g = 0; g < parties; g++) r.push(simuler(nb, `sim${g}`).stats);
  const pct = (t: string) => `${Math.round((r.filter((s) => s.fin === t).length / r.length) * 100)} %`.padStart(7);
  console.log(`${nb} peuples  | ${pct('victoire')}  | ${pct('annee')} | ${pct('catastrophe')}     | ${moy(r.map((s) => s.tours)).toFixed(1).padStart(5)} | ${moy(r.map((s) => s.equilibre)).toFixed(0).padStart(11)} % | ${moy(r.map((s) => s.territoires)).toFixed(1).padStart(16)} | ${moy(r.map((s) => s.renouvelables)).toFixed(1).padStart(7)} | ${moy(r.map((s) => s.extractifs)).toFixed(1).padStart(10)} | ${moy(r.map((s) => s.ecart)).toFixed(1).padStart(9)} | ${moy(r.map((s) => s.actions)).toFixed(0).padStart(6)}`);
}
