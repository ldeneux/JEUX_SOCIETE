/** Usage : npm run sim:tarot -- [parties=25] — réussite des preneurs et répartition des contrats, sur des parties 100 % IA. */
import { simuler } from '../src/lib/jeux/tarot/simulation';

const parties = Number(process.argv[2] ?? 25);
console.log(`Simulation du Tarot : ${parties} parties de 4 donnes par cas\n`);
console.log('joueurs | coups/partie | bloquées | réussite du preneur | prises / gardes');
for (const nb of [3, 4, 5]) {
  const r = Array.from({ length: parties }, (_, g) => simuler(nb, `t${g}`, { donnes: 4 }).stats);
  const donnes = r.reduce((s, x) => s + x.donnes, 0);
  const reussites = r.reduce((s, x) => s + x.reussites, 0);
  const c = [0, 0, 0, 0, 0];
  r.forEach((x) => x.contrats.forEach((v, i) => (c[i] += v)));
  console.log(`${String(nb).padStart(7)} | ${(r.reduce((s, x) => s + x.coups, 0) / parties).toFixed(0).padStart(12)} | ${String(r.filter((x) => x.bloquee).length).padStart(8)} | ${String(Math.round((reussites / Math.max(1, donnes)) * 100)).padStart(17)} % | ${c[1]} / ${c[2]} (garde sans ${c[3]}, contre ${c[4]})`);
}
