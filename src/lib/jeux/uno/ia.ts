/** IA du UNO : joue comme un joueur prudent. Elle ne regarde que ce qu'un humain voit (sa main, la défausse, le nombre de cartes des autres). */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import { COULEURS_UNO, couleurCarte, valeurCarte, type CouleurUno } from '../cartes/paquets';
import type { EtatU } from './etat';
import { courant, joueurDe, jouable, pointsCarte, suivant } from './regles';

function meilleureCouleur(main: string[], rng: Rng): CouleurUno {
  const n: Record<string, number> = { r: 0, j: 0, v: 0, b: 0 };
  for (const c of main) if (couleurCarte(c) !== 'n') n[couleurCarte(c)]++;
  const maxi = Math.max(...Object.values(n));
  const ex = COULEURS_UNO.filter((c) => n[c] === maxi);
  return rng.tirer(ex);
}

export function iaU(d: EtatU, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  const j = joueurDe(d, joueurId);
  if (!j || d.fin) return null;
  if (d.entreManches) return null;
  if (courant(d).id !== joueurId) return null;

  // Le joueur précédent a oublié UNO : on l'attrape avant de jouer.
  if (d.sansUno && d.sansUno !== joueurId && rng.suivant() < 0.7) return { id: 'contre', valeur: { cible: d.sansUno } };

  if (d.aPioche) return { id: 'jouer', valeur: { carte: d.aPioche, couleur: meilleureCouleur(j.main, rng), uno: j.main.length === 2 && rng.suivant() < 0.9 } };

  const jouables = j.main.filter((c) => jouable(d, c));
  if (!jouables.length) return { id: 'piocher', valeur: {} };

  const suivantProche = suivant(d).main.length <= 2;
  const score = (c: string): number => {
    const v = valeurCarte(c);
    let s = 0;
    const cc = couleurCarte(c);
    if (cc === 'n') s -= 25;                         // on garde les jokers pour plus tard
    else if (cc === d.couleur) s += 4;               // on reste dans la couleur
    if (v === 'P2' || v === 'P4' || v === 'S') s += suivantProche ? 18 : 6;
    s += pointsCarte(c) / 10;                        // on se débarrasse des cartes lourdes
    return s + rng.suivant();
  };
  const choix = [...jouables].sort((a, b) => score(b) - score(a))[0];
  const reste = j.main.filter((c) => c !== choix);
  const valeur: Record<string, unknown> = { carte: choix };
  if (couleurCarte(choix) === 'n') valeur.couleur = meilleureCouleur(reste, rng);
  if (j.main.length === 2 && rng.suivant() < 0.9) valeur.uno = true;
  return { id: 'jouer', valeur };
}
