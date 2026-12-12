/**
 * VUES d'« Éveil des Biomes ».
 *  - `vueJoueur` : ce qu'il faut à UN joueur pour jouer, planifier et réagir : sa main, ses ressources, sa mission, la carte, ses menaces, le marché.
 *    Aucune liste des autres joueurs, aucune main ni ressource adverse, contre-offres cachées tant qu'elles ne sont pas révélées.
 *  - `vueConsole` : l'écran central : tous les peuples, la carte, les scores, l'Équilibre, les annonces du maître du jeu.
 */
import type { VueConsole, VueJoueur } from '../contract';
import { PEUPLE_CONSOLE_PAR_CODE, SAISONS, TERRITOIRE_PAR_ID, type Ressource } from '../eldoria/monde';
import { carteDuPeuple, type CarteDef } from './catalogue';
import type { Amenagement, EtatB, JoueurB, Phase } from './etat';
import { MAIN_MAX, PV_MAX, biomeNatalDe, conditionActuelle, forceTerritoire, joueurDe, statsJoueur, totalRessources, type Stats } from './regles';

export interface TerritoireVue {
  id: string;
  /** Code du peuple propriétaire (null = libre). */
  proprio: string | null;
  couleur: string | null;
  moi: boolean;
  amenagement: Amenagement;
  /** Nom de la carte d'aménagement posée. */
  amenagementNom: string | null;
  reserve: number;
  especes: number;
  condition: string;
  /** Forces posées ici (Communautés et Guides) : défense du propriétaire, pression adverse. */
  defense: number;
  attaque: number;
  /** Communautés et Guides du propriétaire posés ici. */
  communautes: number;
  /** Ma propre présence ici. */
  miennes: number;
  menace: boolean;
}

export interface CarteVue {
  code: string;
  type: string;
  famille: string | null;
  nom: string;
  peuple: string;
  cout: number;
  pression: number | null;
  resilience: number | null;
  impact: number;
  texte: string;
  /** Jouable maintenant (phase et ressources) ; `raison` explique sinon. */
  jouable: boolean;
  raison?: string;
}

export interface TempsVue {
  tour: number;
  toursMax: number;
  annee: number;
  saisonIdx: number;
  saison: string;
  saisonIcone: string;
  tourSaison: number;
  phase: Phase;
  /** Secondes de jeu avant la prochaine phase (le maître du jeu l'enclenche tout seul). */
  restant: number;
  duree: number;
}

export interface OffreVue { id: number; donne: Ressource; de: string; deNom: string; deCouleur: string; monContre: Ressource | null }

export interface MarcheVue {
  ouvert: boolean;
  revele: boolean;
  /** Mon offre, avec les contre-offres une fois révélées. */
  mienne: { id: number; donne: Ressource; nbContres: number; contres: { avec: string; nom: string; couleur: string; donne: Ressource }[] } | null;
  autres: OffreVue[];
}

export interface CarteJoueeVue { n: number; code: string; nom: string; type: string; peuple: string; joueur: string; texte: string; tour: number; phase: string }
export interface EvenementVue { titre: string; texte: string; biome: string; impact: number; pv: string[]; tour: number }
/** Ce qu'un joueur a le droit de savoir d'un adversaire : rien de sa main ni de ses ressources. */
export interface RivalVue { id: string; code: string; nom: string; couleur: string; pv: number; pvMax: number; territoires: number; renouvelables: number; extractifs: number; derniere: string | null }

export interface AnnonceVue { icone: string; titre: string; texte: string }
export interface FinVue { type: string; titre: string; texte: string; gagnant: boolean }

export interface DonneesJoueurB {
  moi: { pv: number; pvMax: number; peuple: string; nom: string; couleur: string; missionTitre: string; missionDesc: string; ressources: Record<Ressource, number>; stats: Stats; pret: boolean; biomeNatal: string };
  temps: TempsVue;
  equilibre: number;
  territoires: TerritoireVue[];
  main: CarteVue[];
  maxMain: number;
  pioche: number;
  rivaux: RivalVue[];
  recentes: CarteJoueeVue[];
  evenement: EvenementVue | null;
  menaces: { territoire: string; attaque: number; defense: number }[];
  marche: MarcheVue;
  annonce: AnnonceVue | null;
  journal: { n: number; tour: number; icone: string; texte: string }[];
  fin: FinVue | null;
}

export interface JoueurConsole {
  id: string;
  pseudo: string;
  peuple: string;
  nom: string;
  couleur: string;
  ressources: Record<Ressource, number>;
  cartes: number;
  stats: Stats;
  pret: boolean;
  ia: boolean;
  pv: number;
  pvMax: number;
  /** Territoires tenus, avec leurs aménagements (affichage de la console). */
  terres: { id: string; nom: string; amenagements: string[] }[];
}

export interface DonneesConsoleB {
  temps: TempsVue;
  equilibre: number;
  territoires: TerritoireVue[];
  joueurs: JoueurConsole[];
  marche: { ouvert: boolean; revele: boolean; offres: number };
  recentes: CarteJoueeVue[];
  evenement: EvenementVue | null;
  annonce: AnnonceVue | null;
  journal: { n: number; tour: number; icone: string; texte: string }[];
  fin: FinVue | null;
}

const NOM_FIN = (d: EtatB): { titre: string; texte: string } => {
  const f = d.fin!;
  const noms = f.gagnants.map((id) => PEUPLE_CONSOLE_PAR_CODE[joueurDe(d, id)!.peuple].nom);
  if (f.type === 'victoire') return { titre: `Victoire d’Eldoria : ${noms.join(' et ')}`, texte: f.raison };
  if (f.type === 'catastrophe') return { titre: 'Catastrophe écologique', texte: noms.length ? `La planète est épuisée. Le moins pollueur l’emporte : ${noms.join(', ')}.` : 'La planète est épuisée. Aucun peuple ne l’emporte.' };
  return { titre: noms.length > 1 ? 'Égalité en fin d’année' : `${noms[0]} termine l’année en tête`, texte: 'Personne n’a réuni Prospérité et Harmonie : le plus de terres, de territoires renouvelables et de racines l’emporte.' };
};

function temps(d: EtatB): TempsVue {
  const s = SAISONS[d.saisonIdx];
  return {
    tour: Math.min(d.tour, d.config.toursMax), toursMax: d.config.toursMax, annee: d.annee, saisonIdx: d.saisonIdx, saison: s.nom, saisonIcone: s.icone, tourSaison: d.tourSaison,
    phase: d.phase, restant: Math.max(0, Math.round((d.phaseFin - d.t) * 10) / 10), duree: Math.round(d.phaseFin - d.phaseDebut),
  };
}

function territoiresVue(d: EtatB, qui: string | null): TerritoireVue[] {
  return d.territoires.map((t) => {
    const f = forceTerritoire(d, t.id);
    const proprio = t.proprietaire ? joueurDe(d, t.proprietaire)! : null;
    const p = proprio ? PEUPLE_CONSOLE_PAR_CODE[proprio.peuple] : null;
    return {
      id: t.id, proprio: p?.code ?? null, couleur: p?.couleur ?? null, moi: !!qui && t.proprietaire === qui,
      amenagement: t.amenagement, amenagementNom: t.amenagementNom, reserve: t.reserve, especes: t.especes, condition: conditionActuelle(d, t.id),
      defense: f.defense, attaque: f.attaque, menace: f.menace,
      communautes: t.proprietaire ? d.poses.filter((x) => x.territoire === t.id && x.joueurId === t.proprietaire).length : 0,
      miennes: qui ? d.poses.filter((x) => x.territoire === t.id && x.joueurId === qui).length : 0,
    };
  });
}

const recentesVue = (d: EtatB): CarteJoueeVue[] => d.recentes.map(({ n, code, nom, type, peuple, joueur, texte, tour, phase }) => ({ n, code, nom, type, peuple, joueur, texte, tour, phase }));
const evenementVue = (d: EtatB): EvenementVue | null => (d.evenement ? { ...d.evenement, pv: [...d.evenement.pv] } : null);

const journalVue = (d: EtatB, n = 8) => d.journal.slice(-n).reverse().map(({ n, tour, icone, texte }) => ({ n, tour, icone, texte }));
const annonceVue = (d: EtatB): AnnonceVue | null => (d.annonce ? { icone: d.annonce.icone, titre: d.annonce.titre, texte: d.annonce.texte } : null);

function carteVue(d: EtatB, j: JoueurB, def: CarteDef): CarteVue {
  let raison: string | undefined;
  if (d.fin) raison = 'Partie terminée';
  else if (d.phase !== 'expansion') raison = 'À jouer pendant la phase Expansion';
  else if (totalRessources(j) < def.cout) raison = `Il te faut ${def.cout} ressource${def.cout > 1 ? 's' : ''}`;
  return {
    code: def.code, type: def.type, famille: def.famille, nom: def.nom, peuple: PEUPLE_CONSOLE_PAR_CODE[j.peuple].nom, cout: def.cout, pression: def.pression, resilience: def.resilience, impact: def.impact,
    texte: def.texte, jouable: !raison, ...(raison ? { raison } : {}),
  };
}

export function vueJoueurB(d: EtatB, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const p = PEUPLE_CONSOLE_PAR_CODE[j.peuple];
  const territoires = territoiresVue(d, joueurId);
  const identite = (id: string) => { const x = joueurDe(d, id)!; const q = PEUPLE_CONSOLE_PAR_CODE[x.peuple]; return { nom: q.nom, couleur: q.couleur }; };
  const mienne = d.marche.offres.find((o) => o.de === joueurId && !o.conclue) ?? null;
  const gagnant = !!d.fin?.gagnants.includes(joueurId);

  const donnees: DonneesJoueurB = {
    moi: { pv: j.pv, pvMax: PV_MAX, peuple: j.peuple, nom: p.nom, couleur: p.couleur, missionTitre: p.missionTitre, missionDesc: p.missionDesc, ressources: { ...j.ressources }, stats: statsJoueur(d, joueurId), pret: j.pret, biomeNatal: biomeNatalDe(j) },
    temps: temps(d),
    equilibre: d.equilibre,
    territoires,
    main: j.main.map((code) => carteDuPeuple(j.peuple, code)).filter((c): c is CarteDef => !!c).map((c) => carteVue(d, j, c)),
    maxMain: MAIN_MAX,
    pioche: j.pioche.length + j.defausse.length,
    rivaux: d.joueurs.filter((x) => x.id !== joueurId).map((x) => { const q = PEUPLE_CONSOLE_PAR_CODE[x.peuple]; const st = statsJoueur(d, x.id); return { id: x.id, code: x.peuple, nom: q.nom, couleur: q.couleur, pv: x.pv, pvMax: PV_MAX, territoires: st.territoires, renouvelables: st.renouvelables, extractifs: st.extractifs, derniere: x.derniere }; }),
    recentes: recentesVue(d),
    evenement: evenementVue(d),
    menaces: territoires.filter((t) => t.moi && t.menace).map((t) => ({ territoire: t.id, attaque: t.attaque, defense: t.defense })),
    marche: {
      ouvert: d.phase === 'marche', revele: d.marche.revele,
      mienne: mienne ? {
        id: mienne.id, donne: mienne.donne, nbContres: Object.keys(mienne.contres).length,
        contres: d.marche.revele ? Object.entries(mienne.contres).map(([avec, donne]) => ({ avec, donne, ...identite(avec) })) : [],
      } : null,
      autres: d.marche.offres.filter((o) => o.de !== joueurId && !o.conclue).map((o) => ({ id: o.id, donne: o.donne, de: o.de, deNom: identite(o.de).nom, deCouleur: identite(o.de).couleur, monContre: o.contres[joueurId] ?? null })),
    },
    annonce: annonceVue(d),
    journal: journalVue(d, 20),
    fin: d.fin ? { type: d.fin.type, ...NOM_FIN(d), gagnant } : null,
  };

  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? NOM_FIN(d).titre : `${p.nom} · ${p.missionTitre}`,
    message: d.fin ? (gagnant ? 'Victoire !' : 'Défaite') : undefined,
    secrets: [{ libelle: `Mission · ${p.missionTitre}`, valeur: p.missionDesc }],
    actions: [],
    donnees: { bio: donnees } as unknown as Record<string, unknown>,
  };
}

export function vueConsoleB(d: EtatB): VueConsole {
  const donnees: DonneesConsoleB = {
    temps: temps(d), equilibre: d.equilibre, territoires: territoiresVue(d, null),
    joueurs: d.joueurs.map((j) => {
      const p = PEUPLE_CONSOLE_PAR_CODE[j.peuple];
      return {
        id: j.id, pseudo: j.pseudo, peuple: j.peuple, nom: p.nom, couleur: p.couleur, ressources: { ...j.ressources }, cartes: j.main.length, stats: statsJoueur(d, j.id), pret: j.pret, ia: j.ia,
        pv: j.pv, pvMax: PV_MAX,
        terres: d.territoires.filter((t) => t.proprietaire === j.id).map((t) => ({ id: t.id, nom: TERRITOIRE_PAR_ID[t.id].nom, amenagements: t.amenagementNom ? [t.amenagementNom] : t.amenagement !== 'none' ? [t.amenagement === 'renewable' ? 'Aménagement renouvelable' : 'Site extractif'] : [] })),
      };
    }),
    marche: { ouvert: d.phase === 'marche', revele: d.marche.revele, offres: d.marche.offres.filter((o) => !o.conclue).length },
    recentes: recentesVue(d), evenement: evenementVue(d),
    annonce: annonceVue(d), journal: journalVue(d, 12),
    fin: d.fin ? { type: d.fin.type, ...NOM_FIN(d), gagnant: false } : null,
  };
  return {
    ecran: d.fin ? 'fin' : 'jeu',
    titre: d.fin ? NOM_FIN(d).titre : 'Eldoria : l’Éveil des Biomes',
    narration: d.config.narrationVocale && d.narr ? d.narr : undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${statsJoueur(d, j.id).territoires} terr.`] })),
    donnees: { bio: donnees } as unknown as Record<string, unknown>,
  };
}

export { TERRITOIRE_PAR_ID };
