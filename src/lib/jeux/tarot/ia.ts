/** IA du Tarot : enchères d'après la force de la main, appel du roi, écart, poignée et jeu des plis. Elle ne regarde que ce qu'un humain voit. */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import { COULEURS, couleurDe, estAtout, estBout, estExcuse, estRoi, forceAtout, ordreRang, pointsCarte, type Couleur } from './cartes';
import type { EtatT } from './etat';
import { courant, ecartParDefaut, ecartPossible, gagnantDuPli, jouables, joueurDe, nbCartes, plusHautAtout, SEUILS_POIGNEE } from './regles';

/** Force d'une main pour les enchères (plus c'est haut, plus on prend). */
export function forceMain(main: string[]): number {
  const atouts = main.filter(estAtout);
  const bouts = main.filter(estBout).length;
  const gros = atouts.filter((a) => forceAtout(a) >= 15).length;
  const rois = main.filter(estRoi).length;
  const dames = main.filter((x) => !estAtout(x) && !estExcuse(x) && x[1] === 'D').length;
  return atouts.length + bouts * 2.5 + gros * 0.7 + rois * 1.3 + dames * 0.5;
}
const SEUILS_PRISE: Record<number, [number, number]> = { 3: [13.5, 19], 4: [11, 16.5], 5: [8.5, 13] };

function ecartIA(main: string[], k: number): string[] {
  const p = ecartPossible(main, k);
  if (p.atoutsPermis.length) return ecartParDefaut(main, k);
  // on vide les couleurs les plus courtes pour pouvoir couper
  const parCouleur = new Map<string, string[]>();
  for (const x of p.libres) parCouleur.set(x[0], [...(parCouleur.get(x[0]) ?? []), x]);
  const groupes = [...parCouleur.values()].sort((a, b) => a.length - b.length);
  const choisies: string[] = [];
  for (const g of groupes) for (const x of [...g].sort((a, b) => pointsCarte(a) - pointsCarte(b) || ordreRang(a) - ordreRang(b))) if (choisies.length < k) choisies.push(x);
  return choisies;
}

export function iaT(d: EtatT, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  const j = joueurDe(d, joueurId);
  if (!j || d.fin || d.phase === 'entre' || courant(d).id !== joueurId) return null;
  const n = d.joueurs.length;

  if (d.phase === 'encheres') {
    const f = forceMain(j.main);
    const [s1, s2] = SEUILS_PRISE[n];
    const voulu = f >= s2 ? 2 : f >= s1 ? 1 : 0;
    return { id: 'annoncer', valeur: { contrat: voulu > d.contrat ? voulu : 0 } };
  }
  if (d.phase === 'appel') {
    const sans = COULEURS.filter((s) => !j.main.includes(`${s}R`));
    const pool: readonly Couleur[] = sans.length ? sans : COULEURS;
    const longueur = (s: Couleur) => j.main.filter((x) => x[0] === s).length;
    return { id: 'appeler', valeur: { roi: [...pool].sort((a, b) => longueur(b) - longueur(a))[0] } };
  }
  if (d.phase === 'ecart') return { id: 'ecarter', valeur: { cartes: ecartIA(j.main, d.chien.length) } };

  // jeu
  const peutPoignee = !d.aJoue.includes(j.id) && !d.poignees.some((p) => p.joueur === j.id) && j.main.filter(estAtout).length >= SEUILS_POIGNEE[n][0];
  if (peutPoignee) return { id: 'poignee', valeur: {} };
  return { id: 'jouer', valeur: { carte: choisirCarte(d, joueurId, rng) } };
}

function choisirCarte(d: EtatT, id: JoueurId, rng: Rng): string {
  const j = joueurDe(d, id)!;
  const legal = jouables(j.main, d.pli);
  if (legal.length === 1) return legal[0];
  const preneur = d.preneur === id;
  const partenaireSecret = d.partenaire === id && !preneur;
  const dernierPli = d.numeroPli === d.nbPlis;
  const cher = (x: string) => estExcuse(x) || x === 't1' || x === 't21';
  const sansSpeciaux = legal.filter((x) => !cher(x));
  const pool = sansSpeciaux.length ? sansSpeciaux : legal;
  const parCout = (a: string, b: string) => pointsCarte(a) - pointsCarte(b) || (estAtout(a) ? forceAtout(a) : ordreRang(a)) - (estAtout(b) ? forceAtout(b) : ordreRang(b));
  const camp = (x: JoueurId) => x === d.preneur || (d.partenaireConnu && x === d.partenaire);
  const monCampPreneur = preneur || partenaireSecret;
  const ami = (x: JoueurId) => (x === id ? true : monCampPreneur ? camp(x) || (partenaireSecret && x === d.preneur) : d.joueurs.length < 5 ? x !== d.preneur : !camp(x) && false);
  const adverse = (x: JoueurId) => (monCampPreneur ? !(camp(x) || x === d.preneur || (partenaireSecret && x === d.preneur)) && !ami(x) : camp(x));

  // Le Petit se garde pour le dernier pli ; l'Excuse sert à sauver une grosse carte.
  if (dernierPli && legal.includes('t1')) return 't1';

  if (!d.pli.cartes.length) {
    // On mène.
    const atouts = j.main.filter((x) => estAtout(x) && x !== 't21' && x !== 't1');
    const rois = pool.filter((x) => estRoi(x));
    if (preneur && atouts.length >= Math.ceil(nbCartes(d.joueurs.length) / 3)) return [...atouts].sort((a, b) => forceAtout(b) - forceAtout(a))[0];
    if (rois.length && rng.suivant() < 0.8) return rois[0];
    if (legal.includes('x') && !dernierPli && rng.suivant() < 0.12) return 'x';
    const couleurs = pool.filter((x) => !estAtout(x));
    if (couleurs.length) {
      const par = new Map<string, string[]>();
      for (const x of couleurs) par.set(x[0], [...(par.get(x[0]) ?? []), x]);
      const longue = [...par.values()].sort((a, b) => b.length - a.length)[0];
      return [...longue].sort(parCout)[0];
    }
    return [...pool].sort((a, b) => forceAtout(b) - forceAtout(a))[0];
  }

  // On suit : qui gagne pour l'instant ?
  const gagnantActuel = gagnantDuPli(d.pli);
  const valeurPli = d.pli.cartes.reduce((s, x) => s + pointsCarte(x.carte), 0);
  const gagneRaw = (carte: string) => {
    const test = { cartes: [...d.pli.cartes, { joueur: id, carte }], couleur: d.pli.couleur };
    return gagnantDuPli(test) === id;
  };
  const gagnantes = legal.filter((x) => !estExcuse(x) && gagneRaw(x));
  const dernier = d.pli.cartes.length === d.joueurs.length - 1;
  const gagnantAmi = ami(gagnantActuel);

  if (gagnantAmi && gagnantActuel !== id) {
    // On charge le pli de notre camp avec nos cartes à points (hors bouts), sinon la moins chère.
    const charges = pool.filter((x) => !estBout(x)).sort((a, b) => pointsCarte(b) - pointsCarte(a));
    return charges.length && pointsCarte(charges[0]) > 1 ? charges[0] : [...pool].sort(parCout)[0];
  }
  if (gagnantes.length && (valeurPli >= 3 || dernier || adverse(gagnantActuel))) {
    const sans = gagnantes.filter((x) => !cher(x));
    const choix = sans.length ? sans : gagnantes;
    // la carte gagnante la plus faible
    return [...choix].sort((a, b) => (estAtout(a) && estAtout(b) ? forceAtout(a) - forceAtout(b) : estAtout(a) ? 1 : estAtout(b) ? -1 : ordreRang(a) - ordreRang(b)))[0];
  }
  // On ne gagne pas : on sauve ce qu'on peut.
  const plusChere = [...pool].sort((a, b) => pointsCarte(b) - pointsCarte(a))[0];
  if (legal.includes('x') && pointsCarte(plusChere) >= 5 && valeurPli >= 3 && !dernierPli) return 'x';
  void plusHautAtout; void couleurDe;
  return [...pool].sort(parCout)[0];
}
