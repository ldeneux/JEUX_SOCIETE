/** VUES des 5 Rois : la main d'un joueur n'est visible que de lui ; la pioche et les mains des autres restent cachées jusqu'à la fin de la manche. */
import type { VueConsole, VueJoueur } from '../contract';
import { analyser } from './cartes';
import type { EtatC, GageC, ResumeC } from './etat';
import { evaluerDefausses, sauvageDe } from './ia';
import { courant, joueurDe } from './regles';

export interface JoueurCVue { id: string; pseudo: string; ia: boolean; total: number; scoreManche: number | null; nbCartes: number; courant: boolean; sorti: boolean }
export interface InfosCinqRois {
  joueurs: JoueurCVue[];
  manche: number; nbManches: number; mode: string;
  /** Valeur sauvage de la manche (3 à 13). */
  sauvage: number;
  dessus: number | null;
  pioche: number;
  phase: string;
  courantId: string | null;
  sortiId: string | null;
  /** Dernière carte prise : visible seulement si elle vient de la défausse. */
  derniere: { source: string; carte: number | null } | null;
  restant: number;
  recap: ResumeC[] | null;
  gage: GageC | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; scores: ResumeC[]; vainqueurs: string[] } | null;
}
export interface DonneesCinqRoisJoueur extends InfosCinqRois {
  moi: {
    id: string; monTour: boolean; main: number[];
    /** Rangement actuel de ma main (groupes de cartes qui s'assemblent) et cartes isolées. */
    groupes: number[][]; restantes: number[];
    /** Points si la manche se terminait maintenant (en défaussant la meilleure carte quand j'en ai une de trop). */
    penalite: number;
    /** Cartes dont la défausse me permet de me coucher (main entièrement rangée). */
    peutSortir: number[];
    /** Carte que je ne peux pas rejeter (celle que je viens de prendre dans la défausse). */
    interdite: number | null;
  };
}

function infos(d: EtatC): InfosCinqRois {
  const cour = d.fin || d.phase === 'entre' ? null : courant(d).id;
  return {
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, ia: j.ia, total: j.total, scoreManche: j.scoreManche, nbCartes: j.main.length, courant: j.id === cour, sorti: j.id === d.sorti })),
    manche: d.manche, nbManches: d.nbManches, mode: d.mode, sauvage: sauvageDe(d.manche),
    dessus: d.defausse.length ? d.defausse[d.defausse.length - 1] : null,
    pioche: d.pioche.length, phase: d.phase, courantId: cour, sortiId: d.sorti,
    derniere: d.derniere ? { source: d.derniere.source, carte: d.derniere.source === 'defausse' ? d.derniere.carte : null } : null,
    restant: d.phase === 'entre' ? 15 : d.config.tempsTour,
    recap: d.recap, gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, scores: d.fin.scores, vainqueurs: d.fin.vainqueurs } : null,
  };
}

export function vueJoueurC(d: EtatC, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const sauvage = sauvageDe(d.manche);
  const monTour = !d.fin && d.phase !== 'entre' && courant(d).id === joueurId;
  const interdite = monTour && d.derniere?.source === 'defausse' ? d.derniere.carte : null;
  const a = analyser(j.main, sauvage);
  const evals = monTour && d.phase === 'defausser' ? evaluerDefausses(j.main, sauvage, interdite) : [];
  const peutSortir = !d.sorti ? evals.filter((e) => e.penalite === 0).map((e) => e.carte) : [];
  const donnees: DonneesCinqRoisJoueur = {
    ...infos(d),
    moi: { id: j.id, monTour, main: [...j.main], groupes: a.groupes, restantes: a.restantes, penalite: evals.length ? evals[0].penalite : a.penalite, peutSortir, interdite },
  };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return { ecran: d.fin ? 'fin' : 'jeu', titre: d.fin ? d.fin.titre : 'LES 5 ROIS', message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined, secrets: [], actions: [], donnees: { cinqrois: donnees } as unknown as Record<string, unknown> };
}

export function vueConsoleC(d: EtatC): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu', titre: d.fin ? d.fin.titre : 'LES 5 ROIS',
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${j.total} pt`] })),
    donnees: { cinqrois: infos(d) } as unknown as Record<string, unknown>,
  };
}
