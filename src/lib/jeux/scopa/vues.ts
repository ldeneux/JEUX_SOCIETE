/** VUES de la Scopa : la table et les piles sont publiques, seule SA main est secrète (la console ne voit jamais une main). */
import type { VueConsole, VueJoueur } from '../contract';
import type { BilanSc, DernierCoup, EtatSc, GageSc } from './etat';
import { couleur, SETTEBELLO } from './cartes';
import { courant, joueurDe, nomsUnite } from './regles';

export interface JoueurScVue { id: string; pseudo: string; ia: boolean; unite: number; cartesEnMain: number; courant: boolean }
export interface UniteScVue { idx: number; noms: string; cartes: number; denari: number; settebello: boolean; scope: number; points: number }
export interface InfosScopa {
  joueurs: JoueurScVue[];
  unites: UniteScVue[];
  equipes: boolean;
  table: number[];
  pioche: number;
  donne: number;
  manche: number;
  mode: string;
  objectif: number;
  phase: string;
  courantId: string | null;
  restant: number;
  dernier: DernierCoup | null;
  bilan: BilanSc[] | null;
  gage: GageSc | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; vainqueurs: string[]; scores: { unite: number; noms: string; total: number }[] } | null;
}
export interface DonneesScopaJoueur extends InfosScopa { moi: { id: string; unite: number; main: number[]; monTour: boolean } }

function infos(d: EtatSc): InfosScopa {
  const cour = d.fin || d.phase !== 'jeu' ? null : courant(d).id;
  return {
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, ia: j.ia, unite: j.unite, cartesEnMain: j.main.length, courant: j.id === cour })),
    unites: d.unites.map((u, i) => ({
      idx: i, noms: nomsUnite(d, i), cartes: u.prises.length, denari: u.prises.filter((p) => couleur(p) === 0).length,
      settebello: u.prises.includes(SETTEBELLO), scope: u.scope, points: u.points,
    })),
    equipes: d.unites.length < d.joueurs.length,
    table: d.table, pioche: d.pioche.length, donne: d.donne, manche: d.manche, mode: d.mode, objectif: d.config.objectif,
    phase: d.phase, courantId: cour, restant: d.phase === 'entre' ? 12 : d.config.tempsTour,
    dernier: d.dernier, bilan: d.bilan,
    gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, vainqueurs: d.fin.vainqueurs, scores: d.fin.scores } : null,
  };
}

export function vueJoueurSc(d: EtatSc, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const donnees: DonneesScopaJoueur = { ...infos(d), moi: { id: j.id, unite: j.unite, main: j.main, monTour: !d.fin && d.phase === 'jeu' && courant(d).id === joueurId } };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return { ecran: d.fin ? 'fin' : 'jeu', titre: d.fin ? d.fin.titre : 'SCOPA', message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined, secrets: [], actions: [], donnees: { scopa: donnees } as unknown as Record<string, unknown> };
}

export function vueConsoleSc(d: EtatSc): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'SCOPA',
    narration: d.narr ?? undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${d.unites[j.unite].points} pt`] })),
    donnees: { scopa: infos(d) } as unknown as Record<string, unknown>,
  };
}
