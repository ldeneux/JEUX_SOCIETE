/** VUES de « Flip 7 » : tout est visible de tous (les cartes sont posées face visible) ; seul l'ordre de la pioche est secret. */
import type { VueConsole, VueJoueur } from '../contract';
import type { BilanF7, EtatF7, GageF7 } from './etat';
import { aChance, nombresDe } from './cartes';
import { cibles, risqueBrulure } from './ia';
import { joueurDe, scoreProvisoire } from './regles';

export interface JoueurF7Vue { id: string; pseudo: string; ia: boolean; total: number; devant: string[]; etat: string; gele: boolean; score: number; nombres: number; chance: boolean; courant: boolean }
export interface InfosF7 {
  joueurs: JoueurF7Vue[];
  pioche: number; defausse: number;
  manche: number; mode: string; objectif: number; phase: string; restant: number;
  courantId: string | null;
  /** Carte action en attente : qui la détient, ce que c'est et sur qui elle peut tomber. */
  effet: { type: 'gel' | 'trois' | 'chance'; de: string; cibles: string[] } | null;
  bilan: BilanF7[] | null;
  gage: GageF7 | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; vainqueurs: string[]; scores: { joueur: string; pseudo: string; total: number }[] } | null;
}
export interface DonneesF7Joueur extends InfosF7 { moi: { id: string; peutJouer: boolean; doitCibler: boolean; risque: number } }

function infos(d: EtatF7): InfosF7 {
  const e = d.phase === 'cible' ? d.effets[0] : undefined;
  const cour = !d.fin && d.phase === 'tour' ? d.joueurs[d.courant].id : null;
  return {
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, ia: j.ia, total: j.total, devant: j.devant, etat: j.etat, gele: j.gele, score: scoreProvisoire(j), nombres: new Set(nombresDe(j.devant)).size, chance: aChance(j.devant), courant: j.id === cour })),
    pioche: d.pioche.length, defausse: d.defausse.length,
    manche: d.manche, mode: d.mode, objectif: d.config.objectif, phase: d.phase, restant: d.phase === 'entre' ? 12 : d.config.tempsTour,
    courantId: cour,
    effet: e ? { type: e.type, de: e.de, cibles: cibles(d, e).map((x) => x.id) } : null,
    bilan: d.bilan, gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, vainqueurs: d.fin.vainqueurs, scores: d.fin.scores } : null,
  };
}

export function vueJoueurF7(d: EtatF7, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const donnees: DonneesF7Joueur = {
    ...infos(d),
    moi: {
      id: j.id,
      peutJouer: !d.fin && d.phase === 'tour' && d.joueurs[d.courant].id === joueurId && j.etat === 'actif',
      doitCibler: !d.fin && d.phase === 'cible' && d.effets[0]?.de === joueurId,
      risque: j.etat === 'actif' ? Math.round(risqueBrulure(d, j) * 100) : 0,
    },
  };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return { ecran: d.fin ? 'fin' : 'jeu', titre: d.fin ? d.fin.titre : 'Flip 7', message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined, secrets: [], actions: [], donnees: { flip7: donnees } as unknown as Record<string, unknown> };
}

export function vueConsoleF7(d: EtatF7): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'Flip 7',
    narration: d.narr ?? undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${j.total} pt`] })),
    donnees: { flip7: infos(d) } as unknown as Record<string, unknown>,
  };
}
