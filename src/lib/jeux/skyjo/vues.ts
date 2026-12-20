/** VUES du Skyjo : les grilles sont publiques (une carte face cachée ne montre pas sa valeur, même à son propriétaire). */
import type { VueConsole, VueJoueur } from '../contract';
import type { EtatS, GageS, ResumeS } from './etat';
import { cachees, courant, dessus, joueurDe, sommeVisible } from './regles';

export type CaseVue = { v: number | null; revele: boolean } | null;
export interface JoueurSVue { id: string; pseudo: string; ia: boolean; grille: CaseVue[]; total: number; scoreManche: number | null; courant: boolean; cachees: number; visible: number; departFait: boolean }
export interface InfosSkyjo {
  joueurs: JoueurSVue[];
  dessus: number | null;
  pioche: number;
  phase: string;
  manche: number;
  mode: string;
  objectif: number;
  courantId: string | null;
  tenue: { valeur: number; source: string } | null;
  aReveler: boolean;
  declencheur: string | null;
  restant: number;
  recap: ResumeS[] | null;
  gage: GageS | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; scores: ResumeS[]; vainqueurs: string[] } | null;
}
export interface DonneesSkyjoJoueur extends InfosSkyjo { moi: { id: string; monTour: boolean; depart: boolean; total: number } }

function infos(d: EtatS): InfosSkyjo {
  const cour = d.fin || d.phase !== 'tour' ? null : courant(d).id;
  return {
    joueurs: d.joueurs.map((j) => ({
      id: j.id, pseudo: j.pseudo, ia: j.ia, total: j.total, scoreManche: j.scoreManche, courant: j.id === cour, cachees: cachees(j), visible: sommeVisible(j),
      departFait: j.grille.filter((x) => x && x.revele).length >= 2,
      grille: j.grille.map((x): CaseVue => (x ? { v: x.revele ? x.v : null, revele: x.revele } : null)),
    })),
    dessus: d.defausse.length ? dessus(d) : null,
    pioche: d.pioche.length,
    phase: d.phase, manche: d.manche, mode: d.mode, objectif: d.config.objectif, courantId: cour,
    tenue: d.tenue, aReveler: d.aReveler, declencheur: d.declencheur,
    restant: d.phase === 'entre' ? 10 : d.phase === 'depart' ? Math.min(40, d.config.tempsTour) : d.config.tempsTour,
    recap: d.recap,
    gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, scores: d.fin.scores, vainqueurs: d.fin.vainqueurs } : null,
  };
}

export function vueJoueurS(d: EtatS, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const donnees: DonneesSkyjoJoueur = { ...infos(d), moi: { id: j.id, monTour: !d.fin && d.phase === 'tour' && courant(d).id === joueurId, depart: d.phase === 'depart' && j.grille.filter((x) => x && x.revele).length < 2, total: j.total } };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return { ecran: d.fin ? 'fin' : 'jeu', titre: d.fin ? d.fin.titre : 'SKYJO', message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined, secrets: [], actions: [], donnees: { skyjo: donnees } as unknown as Record<string, unknown> };
}

export function vueConsoleS(d: EtatS): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'SKYJO',
    narration: d.narr ?? undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${j.total} pt`] })),
    donnees: { skyjo: infos(d) } as unknown as Record<string, unknown>,
  };
}
