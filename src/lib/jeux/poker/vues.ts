/** VUES du poker. La console voit la table ; un téléphone voit SES cartes. Les cartes des autres ne sortent qu'à l'abattage, et seulement celles des joueurs restés en main. */
import type { VueConsole, VueJoueur } from '../contract';
import { calculerAide, type AidePoker } from './aide';
import type { Abattage, EtatP, GageP, PhaseP, Proposition } from './etat';
import { enTour, joueurDe, potTotal, SECONDES_ABATTAGE, SECONDES_RACHAT, variante } from './regles';

export interface JoueurTableP {
  id: string; pseudo: string; ia: boolean; jetons: number; mise: number;
  couche: boolean; tapis: boolean; elimine: boolean; courant: boolean;
  donneur: boolean; petiteBlind: boolean; grosseBlind: boolean;
  /** Cartes face cachée en main (0 ou 2) et cartes dévoilées à l'abattage. */
  cartes: number; reveles: string[] | null;
  vetements: number; rachat: boolean;
}
export interface InfosPoker {
  variante: 'classique' | 'gage' | 'strip';
  joueurs: JoueurTableP[];
  courantId: string | null;
  tableau: string[];
  pot: number;
  phase: PhaseP;
  numeroMain: number; mainsMax: number;
  blinds: { pb: number; gb: number };
  miseMax: number;
  /** Jetons reçus par vêtement vendu / par gage accompli. */
  valeurs: { vetement: number; gage: number };
  restant: number;
  abattage: Abattage | null;
  /** Gages en cours (mode adulte seulement). */
  gages: GageP[];
  /** Le gagnant choisit une récompense : visible de tous (sans les propositions). */
  recompense: { gagnant: string; choisie: boolean; cible: string | null } | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; vainqueurs: string[]; classement: { id: string; pseudo: string; jetons: number }[] } | null;
}
export interface DonneesPokerJoueur extends InfosPoker {
  moi: {
    id: string; pseudo: string; main: string[]; jetons: number; mise: number; monTour: boolean;
    aSuivre: number; peutRelancer: boolean; minVers: number; maxVers: number;
    couche: boolean; tapis: boolean; elimine: boolean; rachat: boolean;
    vetements: string[]; jetonsVetement: number; jetonsGage: number;
    gage: GageP | null;
    /** Propositions de récompense, seulement pour le gagnant. */
    propositions: Proposition[] | null;
    /** Statistiques de ma main et probabilités des combinaisons (option « aide », seulement quand je suis en main). */
    aide: AidePoker | null;
  };
}

function infos(d: EtatP): InfosPoker {
  const revele = d.phase === 'abattage' || d.fin ? d.abattage?.reveles ?? {} : {};
  const cour = enTour(d) && d.courant >= 0 ? d.joueurs[d.courant].id : null;
  return {
    variante: variante(d),
    joueurs: d.joueurs.map((j, i) => ({
      id: j.id, pseudo: j.pseudo, ia: j.ia, jetons: j.jetons, mise: j.mise, couche: j.couche && !j.elimine, tapis: j.tapis, elimine: j.elimine, courant: j.id === cour,
      donneur: i === d.donneur, petiteBlind: i === d.sb && !j.elimine, grosseBlind: i === d.bb && !j.elimine,
      cartes: j.main.length && !j.couche ? j.main.length : 0, reveles: revele[j.id] ?? null,
      vetements: j.vetements.length, rachat: j.rachat,
    })),
    courantId: cour,
    tableau: d.tableau,
    pot: potTotal(d),
    phase: d.phase,
    numeroMain: d.numeroMain, mainsMax: d.config.mainsMax || (variante(d) === 'gage' ? 20 : 0),
    blinds: { pb: d.pb, gb: d.gb },
    miseMax: d.miseMax,
    valeurs: { vetement: d.config.jetonsVetement || Math.round(d.config.jetons / 2), gage: d.config.jetonsGage || Math.round(d.config.jetons / 5) },
    restant: d.phase === 'abattage' ? SECONDES_ABATTAGE : d.phase === 'rachat' ? SECONDES_RACHAT : d.config.tempsTour,
    abattage: d.abattage,
    // Les gages n'existent que si le mode adulte a été activé à la création de la partie.
    gages: d.config.adulte ? d.joueurs.flatMap((j) => (j.gage ? [j.gage] : [])) : [],
    recompense: d.config.adulte && d.recompense ? { gagnant: d.recompense.gagnant, choisie: d.recompense.choisie, cible: d.recompense.cible } : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, vainqueurs: d.fin.vainqueurs, classement: d.fin.classement } : null,
  };
}

export function vueJoueurP(d: EtatP, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const monTour = enTour(d) && d.joueurs[d.courant]?.id === joueurId;
  const maxVers = j.mise + j.jetons;
  const donnees: DonneesPokerJoueur = {
    ...infos(d),
    moi: {
      id: j.id, pseudo: j.pseudo, main: j.couche && !d.abattage ? [] : j.main, jetons: j.jetons, mise: j.mise, monTour,
      aSuivre: Math.max(0, d.miseMax - j.mise), peutRelancer: maxVers > d.miseMax,
      minVers: Math.min(maxVers, d.miseMax + d.relanceMin), maxVers,
      couche: j.couche, tapis: j.tapis, elimine: j.elimine, rachat: j.rachat,
      vetements: j.vetements, jetonsVetement: d.config.jetonsVetement || Math.round(d.config.jetons / 2), jetonsGage: d.config.jetonsGage || Math.round(d.config.jetons / 5),
      gage: d.config.adulte ? j.gage : null,
      propositions: d.recompense && !d.recompense.choisie && d.recompense.gagnant === joueurId ? d.recompense.propositions : null,
      // Calculée avec MES cartes, le tableau et le NOMBRE d'adversaires seulement : jamais leurs cartes.
      aide: d.config.aide && enTour(d) && !j.couche && !j.elimine && j.main.length === 2
        ? calculerAide(j.main, d.tableau, d.joueurs.filter((o) => o.id !== j.id && !o.couche && !o.elimine).length)
        : null,
    },
  };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'La Tour des As · Poker',
    message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined,
    secrets: [], actions: [],
    donnees: { poker: donnees } as unknown as Record<string, unknown>,
  };
}

export function vueConsoleP(d: EtatP): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'La Tour des As · Poker',
    narration: d.narr ?? undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: !j.elimine, badges: [`${j.jetons} 🪙`] })),
    donnees: { poker: infos(d) } as unknown as Record<string, unknown>,
  };
}
