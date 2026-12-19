/** VUES du UNO. Le téléphone voit sa main et la table ; la console voit la table (jamais une main). */
import type { VueConsole, VueJoueur } from '../contract';
import type { CouleurUno } from '../cartes/paquets';
import type { EtatU, GageU, Resume } from './etat';
import { courant, haut, jouable, joueurDe, pointsMain } from './regles';

export interface JoueurTable { id: string; pseudo: string; cartes: number; score: number; unoDit: boolean; courant: boolean; ia: boolean; attrapable: boolean }
export interface TableUno { haut: string; couleur: CouleurUno; sens: 1 | -1; aPiocher: number; pioche: number }
export interface InfosUno {
  table: TableUno;
  joueurs: JoueurTable[];
  courantId: string | null;
  /** Secondes laissées au joueur courant au moment de la vue. */
  restant: number;
  entreManches: boolean;
  manche: number;
  mode: string;
  objectif: number;
  cumul: boolean;
  contreUno: boolean;
  gage: GageU | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; scores: Resume[]; vainqueurs: string[] } | null;
}
export interface DonneesUnoJoueur extends InfosUno {
  moi: { id: string; pseudo: string; main: { code: string; jouable: boolean }[]; unoDit: boolean; score: number; monTour: boolean; aPioche: string | null; points: number };
}

function infos(d: EtatU): InfosUno {
  const cour = d.fin || d.entreManches ? null : courant(d).id;
  return {
    table: { haut: haut(d), couleur: d.couleur, sens: d.sens, aPiocher: d.aPiocher, pioche: d.pioche.length },
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, cartes: j.main.length, score: j.score, unoDit: j.unoDit, courant: j.id === cour, ia: j.ia, attrapable: d.sansUno === j.id })),
    courantId: cour,
    restant: d.entreManches ? 8 : d.config.tempsTour,
    entreManches: d.entreManches,
    manche: d.manche, mode: d.mode, objectif: d.config.objectif, cumul: d.config.cumul, contreUno: d.config.contreUno,
    // Le gage n'existe que si le mode adulte a été activé à la création de la partie.
    gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, scores: d.fin.scores, vainqueurs: d.fin.vainqueurs } : null,
  };
}

export function vueJoueurU(d: EtatU, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const monTour = !d.fin && !d.entreManches && courant(d).id === joueurId;
  const donnees: DonneesUnoJoueur = {
    ...infos(d),
    moi: {
      id: j.id, pseudo: j.pseudo, unoDit: j.unoDit, score: j.score, monTour, aPioche: monTour ? d.aPioche : null, points: pointsMain(j),
      main: j.main.map((code) => ({ code, jouable: monTour && (!d.aPioche || code === d.aPioche) && jouable(d, code) })),
    },
  };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'La Tour des As',
    message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined,
    secrets: [],
    actions: [],
    donnees: { uno: donnees } as unknown as Record<string, unknown>,
  };
}

export function vueConsoleU(d: EtatU): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'La Tour des As',
    narration: d.narr ?? undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${j.main.length} 🃏`, `${j.score} pt`] })),
    donnees: { uno: infos(d) } as unknown as Record<string, unknown>,
  };
}
