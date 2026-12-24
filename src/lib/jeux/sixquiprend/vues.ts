/** VUES de « 6 qui prend ! » : les rangées sont publiques ; chacun ne voit que SA main et SA carte choisie. Les cartes des autres ne sont connues qu'à la révélation. */
import type { VueConsole, VueJoueur } from '../contract';
import type { BilanSix, EtatSix, GageSix, PoseSix } from './etat';
import { joueurDe, tetesManche } from './regles';

export interface JoueurSixVue { id: string; pseudo: string; ia: boolean; aChoisi: boolean; points: number; tetes: number; cartesEnMain: number; doitRamasser: boolean }
export interface InfosSix {
  joueurs: JoueurSixVue[];
  rangees: number[][];
  manche: number; tour: number; mode: string; objectif: number; phase: string;
  restant: number;
  /** Cartes révélées d'un tour (publiques une fois tous les choix faits). */
  revelees: { joueur: string; carte: number }[];
  dernierTour: PoseSix[];
  bilan: BilanSix[] | null;
  gage: GageSix | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; vainqueurs: string[]; scores: { joueur: string; pseudo: string; total: number }[] } | null;
}
export interface DonneesSixJoueur extends InfosSix { moi: { id: string; main: number[]; choix: number | null; peutChoisir: boolean; doitRamasser: boolean } }

function infos(d: EtatSix): InfosSix {
  return {
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, ia: j.ia, aChoisi: j.choix !== null, points: j.points, tetes: tetesManche(j), cartesEnMain: j.main.length, doitRamasser: d.phase === 'rangee' && d.attendRangee === j.id })),
    rangees: d.rangees, manche: d.manche, tour: d.tour, mode: d.mode, objectif: d.config.objectif, phase: d.phase,
    restant: d.phase === 'entre' ? 12 : d.config.tempsTour,
    revelees: d.phase === 'rangee' ? d.file : [],
    dernierTour: d.dernierTour, bilan: d.bilan, gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, vainqueurs: d.fin.vainqueurs, scores: d.fin.scores } : null,
  };
}

export function vueJoueurSix(d: EtatSix, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const donnees: DonneesSixJoueur = {
    ...infos(d),
    moi: { id: j.id, main: j.main, choix: j.choix, peutChoisir: !d.fin && d.phase === 'choix' && j.choix === null, doitRamasser: d.phase === 'rangee' && d.attendRangee === joueurId },
  };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return { ecran: d.fin ? 'fin' : 'jeu', titre: d.fin ? d.fin.titre : '6 qui prend !', message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined, secrets: [], actions: [], donnees: { sixquiprend: donnees } as unknown as Record<string, unknown> };
}

export function vueConsoleSix(d: EtatSix): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : '6 qui prend !',
    narration: d.narr ?? undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${j.points + tetesManche(j)} 🐂`] })),
    donnees: { sixquiprend: infos(d) } as unknown as Record<string, unknown>,
  };
}
