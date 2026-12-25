/** Simule des parties 100 % IA du Blackjack : `npm run sim:blackjack`. Vérifie qu'aucune partie ne reste bloquée et donne l'avantage de la maison. */
import { simulerB } from '../src/lib/jeux/blackjack/simulation';

for (const nb of [1, 3, 7]) {
  let bloquees = 0, joueurs = 0, jetons = 0;
  for (let i = 0; i < 100; i++) {
    const r = simulerB(nb, 'partie', `s${nb}-${i}`, { mains: 20 });
    if (r.bloquee) bloquees++;
    for (const j of r.etat.joueurs) { joueurs++; jetons += j.jetons; }
  }
  console.log(`${nb} joueurs : ${bloquees} partie(s) bloquée(s) sur 100, jetons moyens en fin de partie : ${Math.round(jetons / joueurs)} (départ 1000)`);
}
