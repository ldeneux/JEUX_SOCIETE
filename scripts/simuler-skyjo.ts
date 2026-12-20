/** Usage : npm run sim:skyjo -- [parties=60] — durée d'une partie et équité entre places, sur des parties 100 % IA. */
import { simuler } from '../src/lib/jeux/skyjo/simulation';

const parties = Number(process.argv[2] ?? 60);
const moy = (v: number[]) => v.reduce((s, x) => s + x, 0) / Math.max(1, v.length);
console.log(`Simulation du Skyjo : ${parties} parties par cas (objectif 100)\n`);
console.log('joueurs | manches | coups | bloquées | victoires par place');
for (const nb of [2, 3, 4, 6]) {
  const r = Array.from({ length: parties }, (_, g) => simuler(nb, 'partie', `s${g}`));
  const places = Array.from({ length: nb }, (_, i) => `${Math.round((r.filter((x) => x.etat.joueurs.findIndex((j) => j.id === x.etat.fin?.vainqueurs[0]) === i).length / r.length) * 100)} %`);
  console.log(`${String(nb).padStart(7)} | ${moy(r.map((x) => x.etat.manche)).toFixed(1).padStart(7)} | ${moy(r.map((x) => x.coups)).toFixed(0).padStart(5)} | ${String(r.filter((x) => x.bloquee).length).padStart(8)} | ${places.join('  ')}`);
}
