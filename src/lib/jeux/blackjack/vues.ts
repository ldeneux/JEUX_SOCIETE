/** VUES du Blackjack : toutes les cartes des joueurs sont visibles (comme à une vraie table) ; la carte cachée du croupier et le sabot ne sortent jamais avant la révélation. */
import type { VueConsole, VueJoueur } from '../contract';
import { total } from './cartes';
import type { EtatB, GageB, StatutBJ } from './etat';
import { courant, joueurDe } from './regles';

export interface JoueurBVue { id: string; pseudo: string; ia: boolean; jetons: number; mise: number | null; cartes: number[]; total: number; souple: boolean; statut: StatutBJ; gain: number | null; elimine: boolean; courant: boolean; aMise: boolean }
export interface InfosBlackjack {
  joueurs: JoueurBVue[];
  /** Cartes du croupier ; `null` = carte cachée. */
  croupier: (number | null)[];
  totalCroupier: number | null;
  phase: string; main: number; nbMains: number; mode: string; miseMin: number;
  courantId: string | null; restant: number;
  recap: { croupier: number[]; totalCroupier: number; joueurs: { id: string; pseudo: string; mise: number; gain: number; jetons: number; total: number; statut: StatutBJ }[] } | null;
  gage: GageB | null;
  journal: { n: number; texte: string }[];
  fin: NonNullable<EtatB['fin']> | null;
}
export interface DonneesBlackjackJoueur extends InfosBlackjack {
  moi: { id: string; monTour: boolean; jetons: number; mise: number | null; derniereMise: number; elimine: boolean; peutMiser: boolean; peutDoubler: boolean; presets: number[] };
}

function infos(d: EtatB): InfosBlackjack {
  const cour = d.fin || d.phase !== 'jeu' ? null : courant(d).id;
  const croupier: (number | null)[] = d.croupier.map((c, i) => (i === 1 && !d.revele ? null : c));
  const restants: Record<string, number> = { mise: d.config.tempsMise, jeu: d.config.tempsTour, entre: 12 };
  return {
    joueurs: d.joueurs.map((j) => { const t = total(j.cartes); return { id: j.id, pseudo: j.pseudo, ia: j.ia, jetons: j.jetons, mise: j.mise, cartes: j.cartes, total: t.total, souple: t.souple, statut: j.statut, gain: j.gain, elimine: j.elimine, courant: j.id === cour, aMise: j.mise !== null }; }),
    croupier,
    totalCroupier: d.revele ? total(d.croupier).total : d.croupier.length ? total([d.croupier[0]]).total : null,
    phase: d.phase, main: d.main, nbMains: d.nbMains, mode: d.mode, miseMin: d.config.miseMin, courantId: cour, restant: restants[d.phase] ?? 0,
    recap: d.recap ? { croupier: d.recap.croupier, totalCroupier: d.recap.totalCroupier, joueurs: d.recap.joueurs.map(({ id, pseudo, mise, gain, jetons, total: t, statut }) => ({ id, pseudo, mise, gain, jetons, total: t, statut })) } : null,
    gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin,
  };
}

export function mises(j: { jetons: number }, miseMin: number): number[] {
  const base = [miseMin, miseMin * 2, miseMin * 5, miseMin * 10, miseMin * 25].filter((m, i, a) => m % 5 === 0 && m <= j.jetons && a.indexOf(m) === i);
  return base;
}

export function vueJoueurB(d: EtatB, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const monTour = !d.fin && d.phase === 'jeu' && courant(d).id === joueurId;
  const donnees: DonneesBlackjackJoueur = {
    ...infos(d),
    moi: {
      id: j.id, monTour, jetons: j.jetons, mise: j.mise, derniereMise: j.derniereMise, elimine: j.elimine,
      peutMiser: !d.fin && d.phase === 'mise' && !j.elimine && j.mise === null,
      peutDoubler: monTour && j.cartes.length === 2 && j.jetons >= (j.mise ?? 0),
      presets: mises(j, d.config.miseMin),
    },
  };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return { ecran: d.fin ? 'fin' : d.phase, titre: d.fin ? d.fin.titre : 'BLACKJACK', message: d.fin ? (gagnant ? 'Victoire !' : 'Partie terminée') : undefined, secrets: [], actions: [], donnees: { blackjack: donnees } as unknown as Record<string, unknown> };
}

export function vueConsoleB(d: EtatB): VueConsole {
  return {
    ecran: d.fin ? 'fin' : d.phase, titre: d.fin ? d.fin.titre : 'BLACKJACK',
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: !j.elimine, badges: [`${j.jetons} jetons`] })),
    donnees: { blackjack: infos(d) } as unknown as Record<string, unknown>,
  };
}
