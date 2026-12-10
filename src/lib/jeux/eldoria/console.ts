/**
 * ELDORIA : L'ÉVEIL DES BIOMES — état et règles de la console centrale (suivi de table d'un jeu de cartes écologique).
 * Tout est pur (aucun accès à l'écran ni au hasard global) : `reduire(etat, action, hasard)` rend un nouvel état + un éventuel message.
 *
 * Ce que suit la console : qui possède quel territoire, les communautés et aménagements, les ressources, la jauge d'Équilibre de la planète,
 * les saisons, les pièces de victoire (Prospérité + Harmonie), et les CARTES JOUÉES avec leurs forces (Pression = attaque, Résilience = défense).
 */
import {
  BIOMES, EVENEMENTS_CLIMAT, PEUPLES_CONSOLE, PEUPLE_CONSOLE_PAR_CODE, PHASES, RESSOURCES, SAISONS, TERRITOIRES, TERRITOIRE_PAR_ID, TOURS_PAR_SAISON,
  libelleCondition, type BiomeId, type Ressource,
} from './monde';

export type Amenagement = 'none' | 'renewable' | 'extractive';

export interface JoueurC {
  id: number;
  /** Code du peuple (inuits, samis, …) : sert aux portraits et au paquet de cartes. */
  peuple: string;
  nom: string;
  couleur: string;
  biomeNatal: BiomeId;
  territoireNatal: string;
  missionTitre: string;
  missionDesc: string;
  ressources: Record<Ressource, number>;
}

export interface TerritoireC {
  id: string;
  proprietaire: number | null;
  communautes: number;
  amenagement: Amenagement;
}

/** Une carte posée sur la table (journal des cartes jouées). */
export interface CarteJouee {
  n: number;
  tour: number;
  joueur: number;
  code: string;
  type: string;
  famille: string | null;
  nom: string;
  cout: number | null;
  pression: number | null;
  resilience: number | null;
  impact: number | null;
  texte: string;
  /** Territoire visé (la force de la carte compte alors pour ce territoire). */
  territoire: string | null;
}

export interface Entree { n: number; tour: number; icone: string; texte: string }

export interface EtatC {
  version: 1;
  tour: number;
  saisonIdx: number;
  tourSaison: number;
  annee: number;
  joueurActif: number;
  phase: number;
  equilibre: number;
  selection: string;
  joueurs: JoueurC[];
  territoires: TerritoireC[];
  journal: Entree[];
  cartes: CarteJouee[];
  compteur: number;
  /** Fin de partie : catastrophe (Équilibre à 0) ou victoire d'un peuple. */
  fin: null | { type: 'catastrophe'; gagnant: number | null } | { type: 'victoire'; gagnant: number };
  /** Marché de la Route de la Soie : contre-offres cachées (joueur → ressource). */
  marche: { offre: Ressource; contreOffres: Record<number, Ressource | 'none'>; revele: boolean };
}

export type Hasard = () => number;

export type ActionC =
  | { type: 'selectionner'; id: string }
  | { type: 'attribuer'; id: string; joueur: number | null }
  | { type: 'communautes'; id: string; delta: number }
  | { type: 'amenager'; id: string; amenagement: Amenagement }
  | { type: 'recolter'; id: string }
  | { type: 'ressource'; joueur: number; cle: Ressource; delta: number }
  | { type: 'equilibre'; delta: number; raison?: string }
  | { type: 'dereglement' }
  | { type: 'phaseSuivante' }
  | { type: 'phase'; index: number }
  | { type: 'saisonSuivante' }
  | { type: 'poserCarte'; joueur: number; carte: Omit<CarteJouee, 'n' | 'tour' | 'joueur' | 'territoire'>; territoire: string | null; appliquerImpact: boolean }
  | { type: 'retirerCarte'; n: number }
  | { type: 'ouvrirMarche'; offre: Ressource }
  | { type: 'contreOffre'; joueur: number; ressource: Ressource | 'none' }
  | { type: 'reveler' }
  | { type: 'accepterTroc'; partenaire: number }
  | { type: 'nouvellePartie'; peuples: string[] };

/** Retour d'une action : ce que l'écran doit annoncer (fenêtre d'alerte ou petit message). */
export interface Retour { etat: EtatC; alerte?: { icone: string; titre: string; texte: string }; message?: { icone: string; texte: string } }

const NB_RESSOURCES_DEPART = 2;
const SEUIL_PROSPERITE = 5;
const SEUIL_HARMONIE_EQUILIBRE = 75;
const SEUIL_HARMONIE_RENOUVELABLES = 2;

// ---------------------------------------------------------------------------------------------------------------------------------
// Création d'une partie
// ---------------------------------------------------------------------------------------------------------------------------------

export function creerPartie(peuples: string[] = PEUPLES_CONSOLE.slice(0, 4).map((p) => p.code)): EtatC {
  const codes = peuples.length >= 2 ? peuples.slice(0, 5) : PEUPLES_CONSOLE.slice(0, 4).map((p) => p.code);
  const joueurs: JoueurC[] = codes.map((code, id) => {
    const p = PEUPLE_CONSOLE_PAR_CODE[code] ?? PEUPLES_CONSOLE[id];
    return {
      id, peuple: p.code, nom: p.nom, couleur: p.couleur, biomeNatal: p.biomeNatal, territoireNatal: p.territoireNatal,
      missionTitre: p.missionTitre, missionDesc: p.missionDesc,
      ressources: { eau: NB_RESSOURCES_DEPART, energie: NB_RESSOURCES_DEPART, terres: NB_RESSOURCES_DEPART, minerais: NB_RESSOURCES_DEPART },
    };
  });
  const territoires: TerritoireC[] = TERRITOIRES.map((t) => ({ id: t.id, proprietaire: null, communautes: 0, amenagement: 'none' }));
  // Chaque peuple démarre « en exil » : 2 territoires éloignés de son biome natal (la région natale reste à reconquérir).
  joueurs.forEach((j, pIdx) => {
    const libres = territoires.filter((t) => t.proprietaire === null && TERRITOIRE_PAR_ID[t.id].biome !== j.biomeNatal && t.id !== j.territoireNatal);
    for (let k = 0; k < 2 && libres.length; k++) {
      const choisi = libres.splice((pIdx * 2 + k * 3) % libres.length, 1)[0];
      choisi.proprietaire = j.id;
      choisi.communautes = 2;
    }
  });
  const selection = territoires.find((t) => t.proprietaire === 0)?.id ?? 'banquise';
  const etat: EtatC = {
    version: 1, tour: 1, saisonIdx: 0, tourSaison: 1, annee: 1, joueurActif: 0, phase: 0, equilibre: 50, selection,
    joueurs, territoires, journal: [], cartes: [], compteur: 0, fin: null,
    marche: { offre: 'eau', contreOffres: {}, revele: false },
  };
  return journaliser(etat, '✨', `Nouvelle partie lancée avec ${joueurs.length} peuples. Chaque peuple démarre en exil et cherche à rejoindre sa région natale !`);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Lectures dérivées
// ---------------------------------------------------------------------------------------------------------------------------------

export interface StatsJoueur {
  territoires: number;
  natals: number;
  renouvelables: number;
  extractifs: number;
  communautes: number;
  /** Total des Pressions (attaque) des Communautés posées. */
  pression: number;
  /** Total des Résiliences (défense) des Communautés posées. */
  resilience: number;
  cartes: number;
  prosperite: boolean;
  harmonie: boolean;
  victoire: boolean;
}

export function statsJoueur(e: EtatC, id: number): StatsJoueur {
  const j = e.joueurs[id];
  const siens = e.territoires.filter((t) => t.proprietaire === id);
  const cartes = e.cartes.filter((c) => c.joueur === id);
  const communautes = cartes.filter((c) => c.type === 'Communauté');
  const renouvelables = siens.filter((t) => t.amenagement === 'renewable').length;
  const prosperite = siens.length >= SEUIL_PROSPERITE;
  const harmonie = e.equilibre >= SEUIL_HARMONIE_EQUILIBRE && renouvelables >= SEUIL_HARMONIE_RENOUVELABLES;
  return {
    territoires: siens.length,
    natals: siens.filter((t) => TERRITOIRE_PAR_ID[t.id].biome === j.biomeNatal).length,
    renouvelables,
    extractifs: siens.filter((t) => t.amenagement === 'extractive').length,
    communautes: siens.reduce((s, t) => s + t.communautes, 0),
    pression: communautes.reduce((s, c) => s + (c.pression ?? 0), 0),
    resilience: communautes.reduce((s, c) => s + (c.resilience ?? 0), 0),
    cartes: cartes.length,
    prosperite, harmonie, victoire: prosperite && harmonie,
  };
}

export interface ForceTerritoire {
  /** Défense : Résilience des Communautés du propriétaire posées ici. */
  defense: number;
  /** Attaque : Pression des Communautés des autres joueurs posées ici. */
  attaque: number;
  /** Détail des attaquants (joueur → pression). */
  attaquants: { joueur: number; pression: number }[];
  /** La pression adverse dépasse la défense : le territoire est menacé. */
  menace: boolean;
  cartes: CarteJouee[];
}

export function forceTerritoire(e: EtatC, id: string): ForceTerritoire {
  const t = e.territoires.find((x) => x.id === id);
  const cartes = e.cartes.filter((c) => c.territoire === id);
  let defense = 0;
  const parJoueur = new Map<number, number>();
  for (const c of cartes) {
    if (c.type !== 'Communauté') continue;
    if (t && c.joueur === t.proprietaire) defense += c.resilience ?? 0;
    else parJoueur.set(c.joueur, (parJoueur.get(c.joueur) ?? 0) + (c.pression ?? 0));
  }
  const attaquants = [...parJoueur.entries()].map(([joueur, pression]) => ({ joueur, pression })).sort((a, b) => b.pression - a.pression);
  const attaque = attaquants.reduce((s, a) => s + a.pression, 0);
  return { defense, attaque, attaquants, menace: attaque > defense && attaque > 0, cartes };
}

/** Condition climatique d'un territoire pour la saison en cours. */
export const conditionActuelle = (e: EtatC, id: string) => TERRITOIRE_PAR_ID[id]?.saisons[e.saisonIdx] ?? 'T';

/** Joueur le moins pollueur (le moins de territoires extractifs) : il l'emporte en cas de catastrophe ; null si égalité. */
export function moinsPollueur(e: EtatC): number | null {
  const notes = e.joueurs.map((j) => ({ id: j.id, n: statsJoueur(e, j.id).extractifs }));
  const mini = Math.min(...notes.map((x) => x.n));
  const ex = notes.filter((x) => x.n === mini);
  return ex.length === 1 ? ex[0].id : null;
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Journal
// ---------------------------------------------------------------------------------------------------------------------------------

function journaliser(e: EtatC, icone: string, texte: string): EtatC {
  const n = e.compteur + 1;
  const journal = [{ n, tour: e.tour, icone, texte }, ...e.journal].slice(0, 40);
  return { ...e, compteur: n, journal };
}

function majTerritoire(e: EtatC, id: string, f: (t: TerritoireC) => TerritoireC): EtatC {
  return { ...e, territoires: e.territoires.map((t) => (t.id === id ? f(t) : t)) };
}

function majJoueur(e: EtatC, id: number, f: (j: JoueurC) => JoueurC): EtatC {
  return { ...e, joueurs: e.joueurs.map((j) => (j.id === id ? f(j) : j)) };
}

/** Modifie la jauge d'Équilibre (0 à 100) ; à 0, la partie s'arrête (catastrophe écologique). */
function ajusterEquilibre(e: EtatC, delta: number, raison?: string): Retour {
  const avant = e.equilibre;
  let etat: EtatC = { ...e, equilibre: Math.max(0, Math.min(100, e.equilibre + delta)) };
  if (raison) etat = journaliser(etat, delta > 0 ? '🌱' : '⚠️', `${raison} (${delta > 0 ? '+' : ''}${delta} % Équilibre → ${etat.equilibre} %).`);
  if (avant > 0 && etat.equilibre === 0 && !etat.fin) {
    const gagnant = moinsPollueur(etat);
    etat = { ...etat, fin: { type: 'catastrophe', gagnant } };
    return {
      etat,
      alerte: {
        icone: '💥', titre: 'Catastrophe écologique !',
        texte: `La jauge d’Équilibre de la planète est tombée à 0 %. La partie s’arrête : la planète est épuisée.\n\n${gagnant !== null ? `Le moins pollueur l’emporte : ${etat.joueurs[gagnant].nom}.` : 'Aucun peuple ne remporte la victoire (égalité de pollution).'}`,
      },
    };
  }
  return { etat };
}

/** Vérifie la victoire (Prospérité + Harmonie) après un changement. */
function verifierVictoire(r: Retour): Retour {
  const e = r.etat;
  if (e.fin) return r;
  const g = e.joueurs.find((j) => statsJoueur(e, j.id).victoire);
  if (!g) return r;
  const etat = journaliser({ ...e, fin: { type: 'victoire', gagnant: g.id } }, '🏆', `${g.nom} remporte la partie : Prospérité et Harmonie réunies !`);
  return { etat, alerte: { icone: '🏆', titre: `Victoire d’Eldoria : ${g.nom} !`, texte: `${g.nom} détient la Prospérité (5 territoires) et l’Harmonie (Équilibre ≥ 75 % et 2 aménagements renouvelables).` } };
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Réducteur
// ---------------------------------------------------------------------------------------------------------------------------------

export function reduire(e: EtatC, a: ActionC, hasard: Hasard = Math.random): Retour {
  switch (a.type) {
    case 'selectionner':
      return { etat: { ...e, selection: a.id } };

    case 'attribuer': {
      const t = e.territoires.find((x) => x.id === a.id);
      if (!t) return { etat: e };
      const nom = TERRITOIRE_PAR_ID[a.id].nom;
      let etat = majTerritoire(e, a.id, (x) => ({ ...x, proprietaire: a.joueur, communautes: a.joueur === null ? 0 : Math.max(x.communautes, 1), amenagement: a.joueur === null ? 'none' : x.amenagement }));
      etat = journaliser(etat, a.joueur === null ? '⚪' : '🚩', a.joueur === null ? `${nom} redevient neutre.` : `${etat.joueurs[a.joueur].nom} prend possession de ${nom}.`);
      return verifierVictoire({ etat });
    }

    case 'communautes': {
      const t = e.territoires.find((x) => x.id === a.id);
      if (!t || t.proprietaire === null) return { etat: e, message: { icone: '⚠️', texte: 'Attribuez d’abord ce territoire à un peuple.' } };
      const nb = Math.max(0, Math.min(9, t.communautes + a.delta));
      if (nb === t.communautes) return { etat: e };
      const etat = majTerritoire(e, a.id, (x) => ({ ...x, communautes: nb }));
      return { etat: journaliser(etat, a.delta > 0 ? '🏘️' : '➖', `${TERRITOIRE_PAR_ID[a.id].nom} : ${nb} communauté${nb > 1 ? 's' : ''}.`) };
    }

    case 'amenager': {
      const t = e.territoires.find((x) => x.id === a.id);
      if (!t || t.proprietaire === null) return { etat: e, message: { icone: '⚠️', texte: 'Attribuez d’abord ce territoire à un peuple.' } };
      const nom = TERRITOIRE_PAR_ID[a.id].nom;
      const etat0 = majTerritoire(e, a.id, (x) => ({ ...x, amenagement: a.amenagement }));
      const texte = a.amenagement === 'renewable' ? `Aménagement renouvelable sur ${nom}.` : a.amenagement === 'extractive' ? `Aménagement extractif sur ${nom}.` : `Aménagement retiré de ${nom}.`;
      return verifierVictoire({ etat: journaliser(etat0, a.amenagement === 'renewable' ? '🌿' : a.amenagement === 'extractive' ? '⛏️' : '🧹', texte) });
    }

    case 'recolter': {
      const t = e.territoires.find((x) => x.id === a.id);
      const def = TERRITOIRE_PAR_ID[a.id];
      if (!t || t.proprietaire === null) return { etat: e, message: { icone: '⚠️', texte: 'Ce territoire est neutre : attribuez-le d’abord à un peuple.' } };
      const j = e.joueurs[t.proprietaire];
      const natal = def.biome === j.biomeNatal;
      const cond = conditionActuelle(e, a.id);
      const eau = def.res === 'eau' || def.res === 'terres';
      let bonus = 1 + (natal ? 1 : 0);
      if (cond.includes('S') && eau) bonus -= 1;
      if (cond.includes('F') && def.res === 'terres') bonus -= 1;
      if (cond.includes('P') && eau) bonus += 1;
      bonus = Math.max(0, bonus);
      // Un aménagement extractif rapporte en plus 1 Minerai (mais abîme la planète : voir plus bas).
      const gain: Record<Ressource, number> = { eau: 0, energie: 0, terres: 0, minerais: 0 };
      gain[def.res] += bonus;
      if (t.amenagement === 'extractive') gain.minerais += 1;
      let etat = majJoueur(e, j.id, (x) => ({ ...x, ressources: { eau: x.ressources.eau + gain.eau, energie: x.ressources.energie + gain.energie, terres: x.ressources.terres + gain.terres, minerais: x.ressources.minerais + gain.minerais } }));
      const etiquettes = [natal ? 'Racines' : '', cond !== 'T' ? libelleCondition(cond) : ''].filter(Boolean);
      etat = journaliser(etat, '🌾', `${j.nom} récolte +${bonus} ${def.res.toUpperCase()} sur ${def.nom}${etiquettes.length ? ` (${etiquettes.join(' + ')})` : ''}.`);
      const r: Retour = { etat, message: { icone: '🌾', texte: `+${bonus} ${def.res.toUpperCase()} pour ${j.nom} !` } };
      if (t.amenagement === 'extractive') {
        const r2 = ajusterEquilibre(r.etat, -2, `Surexploitation extractive sur ${def.nom}`);
        return { ...r2, message: r.message };
      }
      return r;
    }

    case 'ressource': {
      const etat = majJoueur(e, a.joueur, (j) => ({ ...j, ressources: { ...j.ressources, [a.cle]: Math.max(0, j.ressources[a.cle] + a.delta) } }));
      return { etat };
    }

    case 'equilibre':
      return verifierVictoire(ajusterEquilibre(e, a.delta, a.raison));

    case 'dereglement': {
      const ev = EVENEMENTS_CLIMAT[Math.floor(hasard() * EVENEMENTS_CLIMAT.length)];
      const biome = BIOMES[ev.biome];
      const r = ajusterEquilibre(e, ev.impact, `Dérèglement : ${ev.titre} (${biome.libelle})`);
      if (r.alerte) return r;
      return { ...r, alerte: { icone: '🌪️', titre: `Dérèglement : ${ev.titre}`, texte: `Biome touché : ${biome.icone} ${biome.libelle}\n\n${ev.texte}\n\nImpact planétaire : ${ev.impact} % d’Équilibre.` } };
    }

    case 'phase':
      return { etat: { ...e, phase: Math.max(0, Math.min(PHASES.length - 1, a.index)) } };

    case 'phaseSuivante': {
      let etat: EtatC = { ...e, phase: e.phase + 1 };
      if (etat.phase >= PHASES.length) {
        etat = { ...etat, phase: 0, joueurActif: (e.joueurActif + 1) % e.joueurs.length };
        if (etat.joueurActif === 0) {
          etat = { ...etat, tour: e.tour + 1, tourSaison: e.tourSaison + 1 };
          if (etat.tourSaison > TOURS_PAR_SAISON) {
            const idx = (e.saisonIdx + 1) % SAISONS.length;
            etat = { ...etat, tourSaison: 1, saisonIdx: idx, annee: idx === 0 ? e.annee + 1 : e.annee };
            const s = SAISONS[idx];
            etat = journaliser(etat, s.icone, `Tour ${etat.tour} — Changement de saison : ${s.icone} ${s.nom} (cycle ${etat.annee}).`);
          } else {
            const s = SAISONS[etat.saisonIdx];
            etat = journaliser(etat, '⏳', `Début du tour ${etat.tour} (${s.icone} ${s.nom} ${etat.tourSaison}/${TOURS_PAR_SAISON}).`);
          }
        }
        etat = journaliser(etat, '👉', `C’est au tour de ${etat.joueurs[etat.joueurActif].nom}.`);
      }
      return { etat };
    }

    case 'saisonSuivante': {
      const idx = (e.saisonIdx + 1) % SAISONS.length;
      const s = SAISONS[idx];
      const etat = journaliser({ ...e, tourSaison: 1, saisonIdx: idx, annee: idx === 0 ? e.annee + 1 : e.annee }, s.icone, `Changement de saison : ${s.icone} ${s.nom}.`);
      return { etat, message: { icone: s.icone, texte: `Nouvelle saison : ${s.nom} !` } };
    }

    case 'poserCarte': {
      const t = a.territoire ? e.territoires.find((x) => x.id === a.territoire) : null;
      const n = e.compteur + 1;
      const carte: CarteJouee = { ...a.carte, n, tour: e.tour, joueur: a.joueur, territoire: a.territoire };
      let etat: EtatC = { ...e, cartes: [carte, ...e.cartes].slice(0, 60) };
      const j = etat.joueurs[a.joueur];
      const lieu = a.territoire ? ` sur ${TERRITOIRE_PAR_ID[a.territoire].nom}` : '';
      etat = journaliser(etat, '🃏', `${j.nom} joue « ${carte.nom} » (${carte.type})${lieu}.`);
      // Une Communauté posée sur un territoire neutre ou déjà à soi : on l'y installe.
      if (t && carte.type === 'Communauté' && (t.proprietaire === null || t.proprietaire === a.joueur)) {
        etat = majTerritoire(etat, t.id, (x) => ({ ...x, proprietaire: a.joueur, communautes: Math.min(9, x.communautes + 1) }));
      }
      // Un Aménagement posé sur son propre territoire en fixe la nature.
      if (t && carte.type === 'Aménagement' && t.proprietaire === a.joueur) {
        const f = (carte.famille ?? '').toLowerCase();
        const nature: Amenagement | null = f.includes('renouvelable') ? 'renewable' : f.includes('extractif') ? 'extractive' : null;
        if (nature) etat = majTerritoire(etat, t.id, (x) => ({ ...x, amenagement: nature }));
      }
      let r: Retour = { etat };
      if (a.appliquerImpact && carte.impact) r = ajusterEquilibre(r.etat, carte.impact, `« ${carte.nom} » (Éq. ${carte.impact > 0 ? '+' : ''}${carte.impact})`);
      return verifierVictoire(r);
    }

    case 'retirerCarte':
      return { etat: { ...e, cartes: e.cartes.filter((c) => c.n !== a.n) } };

    case 'ouvrirMarche':
      return { etat: { ...e, marche: { offre: a.offre, contreOffres: {}, revele: false } } };

    case 'contreOffre':
      return { etat: { ...e, marche: { ...e.marche, contreOffres: { ...e.marche.contreOffres, [a.joueur]: a.ressource } } } };

    case 'reveler':
      return { etat: { ...e, marche: { ...e.marche, revele: !e.marche.revele } } };

    case 'accepterTroc': {
      const prop = e.joueurs[e.joueurActif];
      const part = e.joueurs[a.partenaire];
      const contre = e.marche.contreOffres[a.partenaire];
      const offre = e.marche.offre;
      if (!part || !contre || contre === 'none') return { etat: e };
      if (prop.ressources[offre] < 1) return { etat: e, message: { icone: '⚠️', texte: `${prop.nom} n’a plus de ${offre}.` } };
      if (part.ressources[contre] < 1) return { etat: e, message: { icone: '⚠️', texte: `${part.nom} n’a plus de ${contre}.` } };
      let etat = majJoueur(e, prop.id, (j) => ({ ...j, ressources: { ...j.ressources, [offre]: j.ressources[offre] - 1, [contre]: j.ressources[contre] + 1 } }));
      etat = majJoueur(etat, part.id, (j) => ({ ...j, ressources: { ...j.ressources, [contre]: j.ressources[contre] - 1, [offre]: j.ressources[offre] + 1 } }));
      etat = journaliser(etat, '🐫', `Troc Route de la Soie : ${prop.nom} échange [${offre.toUpperCase()}] contre [${contre.toUpperCase()}] avec ${part.nom}.`);
      return { etat: { ...etat, marche: { offre, contreOffres: {}, revele: false } }, message: { icone: '🐫', texte: `Échange conclu entre ${prop.nom} et ${part.nom} !` } };
    }

    case 'nouvellePartie':
      return { etat: creerPartie(a.peuples) };
  }
}

/** Libellés pratiques pour l'écran. */
export const NOMS_RESSOURCES = Object.fromEntries(RESSOURCES.map((r) => [r.cle, r.nom])) as Record<Ressource, string>;

/** Charge un état sauvegardé (ou en crée un) : tolère un contenu invalide. */
export function restaurer(brut: string | null): EtatC {
  try {
    if (brut) {
      const e = JSON.parse(brut) as EtatC;
      if (e && e.version === 1 && Array.isArray(e.joueurs) && e.joueurs.length >= 2 && Array.isArray(e.territoires) && e.territoires.length === TERRITOIRES.length) return e;
    }
  } catch { /* contenu illisible : on repart d'une partie neuve */ }
  return creerPartie();
}
