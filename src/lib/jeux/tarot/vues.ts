/**
 * VUES du Tarot. Le téléphone voit SA main et la table ; la console voit la table (jamais une main).
 * Secrets bien gardés : le partenaire du preneur (à 5) n'est révélé qu'au jeu du roi appelé, le chien n'est visible qu'après une prise ou une garde,
 * les cartes écartées restent cachées (seuls les atouts écartés sont montrés), et le chien d'une garde sans ou contre n'est jamais montré.
 */
import type { VueConsole, VueJoueur } from '../contract';
import { COULEURS, type Couleur } from './cartes';
import type { BilanDonne, EtatT, GageT, LigneScore, PoigneeT } from './etat';
import { NOM_CONTRAT } from './etat';
import { courant, ecartPossible, jouables, joueurDe, SEUILS_POIGNEE, tailleChien } from './regles';

export interface JoueurTVue { id: string; pseudo: string; ia: boolean; cartes: number; total: number; scoreDonne: number | null; courant: boolean; victoires: number; preneur: boolean; partenaire: boolean; enchere: string | null }
export interface InfosTarot {
  joueurs: JoueurTVue[];
  phase: string;
  donne: number;
  nbDonnes: number;
  courantId: string | null;
  restant: number;
  contrat: number;
  contratNom: string | null;
  preneurId: string | null;
  roiAppele: Couleur | null;
  /** Public seulement une fois le roi appelé joué. */
  partenaireId: string | null;
  chien: string[] | null;
  chienTaille: number;
  ecartNombre: number;
  ecartAtouts: string[];
  pli: { cartes: { joueur: string; carte: string }[]; couleur: string | null };
  dernierPli: { cartes: { joueur: string; carte: string }[]; gagnant: string } | null;
  numeroPli: number;
  nbPlis: number;
  poignees: PoigneeT[];
  bilan: BilanDonne | null;
  gage: GageT | null;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; scores: LigneScore[]; vainqueurs: string[] } | null;
}
export interface DonneesTarotJoueur extends InfosTarot {
  moi: {
    id: string; monTour: boolean; estPreneur: boolean;
    /** Secret : je suis le partenaire du preneur (à 5 joueurs). */
    estPartenaire: boolean;
    main: { code: string; jouable: boolean }[];
    peutPoignee: boolean;
    enchereMin: number;
    ecart: { nombre: number; libres: string[]; atoutsPermis: string[]; obligatoires: string[]; chien: string[] } | null;
    rois: Couleur[];
  };
}

function infos(d: EtatT): InfosTarot {
  const cour = d.fin || d.phase === 'entre' ? null : courant(d).id;
  return {
    joueurs: d.joueurs.map((j) => {
      const e = d.encheres.find((x) => x.joueur === j.id);
      return { id: j.id, pseudo: j.pseudo, ia: j.ia, cartes: j.main.length, total: j.total, scoreDonne: j.scoreDonne, courant: j.id === cour, victoires: d.victoires[j.id] ?? 0, preneur: d.preneur === j.id, partenaire: d.partenaireConnu && d.partenaire === j.id, enchere: e ? NOM_CONTRAT[e.contrat] : null };
    }),
    phase: d.phase, donne: d.donne, nbDonnes: d.config.donnes, courantId: cour,
    restant: d.phase === 'entre' ? 12 : d.config.tempsTour,
    contrat: d.contrat, contratNom: d.contrat ? NOM_CONTRAT[d.contrat] : null,
    preneurId: d.preneur, roiAppele: d.roiAppele,
    partenaireId: d.partenaireConnu ? d.partenaire : null,
    chien: d.chienVisible ? [...d.chien] : null,
    chienTaille: d.chien.length || tailleChien(d.joueurs.length),
    ecartNombre: d.ecart.length, ecartAtouts: [...d.ecartAtouts],
    pli: { cartes: d.pli.cartes.map((x) => ({ ...x })), couleur: d.pli.couleur },
    dernierPli: d.dernierPli ? { cartes: d.dernierPli.cartes.map((x) => ({ ...x })), gagnant: d.dernierPli.gagnant } : null,
    numeroPli: Math.min(d.numeroPli, d.nbPlis), nbPlis: d.nbPlis,
    poignees: d.poignees.map((p) => ({ ...p, atouts: [...p.atouts] })),
    bilan: d.bilan,
    gage: d.config.adulte ? d.gage : null,
    journal: d.journal.slice(-8).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, scores: d.fin.scores, vainqueurs: d.fin.vainqueurs } : null,
  };
}

export function vueJoueurT(d: EtatT, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const monTour = !d.fin && d.phase !== 'entre' && courant(d).id === joueurId;
  const peutPoign = monTour && d.phase === 'jeu' && !d.aJoue.includes(joueurId) && !d.poignees.some((p) => p.joueur === joueurId) && j.main.filter((x) => x[0] === 't').length >= SEUILS_POIGNEE[d.joueurs.length][0];
  const ecart = monTour && d.phase === 'ecart' ? { nombre: d.chien.length, ...ecartPossible(j.main, d.chien.length), chien: [...d.chien] } : null;
  const legaux = monTour && d.phase === 'jeu' ? new Set(jouables(j.main, d.pli)) : new Set<string>();
  const donnees: DonneesTarotJoueur = {
    ...infos(d),
    moi: {
      id: j.id, monTour, estPreneur: d.preneur === joueurId,
      estPartenaire: d.partenaire === joueurId && d.preneur !== joueurId,
      main: j.main.map((code) => ({ code, jouable: legaux.has(code) })),
      peutPoignee: peutPoign, enchereMin: d.contrat + 1, ecart,
      rois: d.joueurs.length === 5 ? COULEURS.filter((s) => !j.main.includes(`${s}R`)) : [],
    },
  };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return { ecran: d.fin ? 'fin' : 'jeu', titre: d.fin ? d.fin.titre : 'TAROT', message: d.fin ? (gagnant ? 'Victoire !' : 'Perdu') : undefined, secrets: [], actions: [], donnees: { tarot: donnees } as unknown as Record<string, unknown> };
}

export function vueConsoleT(d: EtatT): VueConsole {
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? d.fin.titre : 'TAROT',
    narration: d.narr ?? undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${j.total} pt`] })),
    donnees: { tarot: infos(d) } as unknown as Record<string, unknown>,
  };
}
