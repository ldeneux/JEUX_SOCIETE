/**
 * RÈGLES D'« ELDORIA : L'ÉVEIL DES BIOMES » sur la plateforme (téléphones + console centrale).
 * Reprend les règles de la console de table (src/lib/jeux/eldoria/console.ts : récolte, Équilibre, Prospérité + Harmonie, Pression contre Résilience)
 * et les confie à un MAÎTRE DU JEU automatique : le temps, les phases, les saisons et les dérèglements avancent sans que personne n'appuie sur un bouton.
 * Pur et déterministe : le temps est un temps de jeu stocké dans l'état, le hasard vient du `rng` du moteur.
 */
import type { ActionJoueur, Attente, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import {
  BIOMES, EVENEMENTS_CLIMAT, PEUPLES_CONSOLE, PEUPLE_CONSOLE_PAR_CODE, SAISONS, TERRITOIRES, TERRITOIRE_PAR_ID, TOURS_PAR_SAISON,
  type Ressource,
} from '../eldoria/monde';
import { PEUPLES_AVEC_CARTES, carteDuPeuple, gainRessource, paquetDuPeuple, type CarteDef } from './catalogue';
import { DUREES_BASE, FACTEUR_RYTHME, type Config } from './config';
import { PHASES_B, type Amenagement, type Ctx, type EtatB, type JoueurB, type Phase, type PoseB, type TerritoireB } from './etat';

export const NB_RESSOURCES_DEPART = 2;
export const SEUIL_PROSPERITE = 5;
export const SEUIL_HARMONIE_EQUILIBRE = 75;
export const SEUIL_HARMONIE_RENOUVELABLES = 2;
export const MAIN_DEPART = 6;
export const MAIN_MAX = 8;
export const PIOCHE_PAR_TOUR = 2;
export const POSES_MAX_PAR_TERRITOIRE = 6;
/** PV d'un peuple (règle provisoire à valider) : −1 quand il perd un territoire, −1 par dérèglement qui frappe un biome où il n'a aucun aménagement renouvelable, +1 par tour s'il en a au moins un. Ils comptent en fin d'année (1 point de score par tranche de 3 PV). */
export const PV_MAX = 12;
export const CLES: Ressource[] = ['eau', 'energie', 'terres', 'minerais'];
const arrondir = (v: number) => Math.round(v * 1000) / 1000;

// ------------------------------------------------------------------ Lectures

export const joueurDe = (d: EtatB, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const territoireDe = (d: EtatB, id: string) => d.territoires.find((t) => t.id === id);
export const totalRessources = (j: JoueurB) => CLES.reduce((s, k) => s + j.ressources[k], 0);
export const conditionActuelle = (d: EtatB, id: string) => TERRITOIRE_PAR_ID[id]?.saisons[d.saisonIdx] ?? 'T';
export const biomeNatalDe = (j: JoueurB) => PEUPLE_CONSOLE_PAR_CODE[j.peuple].biomeNatal;

export interface Stats {
  territoires: number;
  natals: number;
  renouvelables: number;
  extractifs: number;
  prosperite: boolean;
  harmonie: boolean;
  victoire: boolean;
}
export function statsJoueur(d: EtatB, id: JoueurId): Stats {
  const j = joueurDe(d, id)!;
  const siens = d.territoires.filter((t) => t.proprietaire === id);
  const renouvelables = siens.filter((t) => t.amenagement === 'renewable').length;
  const prosperite = siens.length >= SEUIL_PROSPERITE;
  const harmonie = d.equilibre >= SEUIL_HARMONIE_EQUILIBRE && renouvelables >= SEUIL_HARMONIE_RENOUVELABLES;
  return {
    territoires: siens.length,
    natals: siens.filter((t) => TERRITOIRE_PAR_ID[t.id].biome === biomeNatalDe(j)).length,
    renouvelables,
    extractifs: siens.filter((t) => t.amenagement === 'extractive').length,
    prosperite, harmonie, victoire: prosperite && harmonie,
  };
}

export interface Force {
  /** Résilience des Communautés du propriétaire posées ici. */
  defense: number;
  /** Pression des autres joueurs posée ici (total). */
  attaque: number;
  attaquants: { joueurId: JoueurId; pression: number }[];
  menace: boolean;
}
export function forceTerritoire(d: EtatB, id: string): Force {
  const t = territoireDe(d, id)!;
  let defense = 0;
  const par = new Map<JoueurId, number>();
  for (const p of d.poses) {
    if (p.territoire !== id) continue;
    if (p.joueurId === t.proprietaire) defense += p.resilience;
    else par.set(p.joueurId, (par.get(p.joueurId) ?? 0) + p.pression);
  }
  const attaquants = [...par.entries()].map(([joueurId, pression]) => ({ joueurId, pression })).sort((a, b) => b.pression - a.pression);
  const attaque = attaquants.reduce((s, a) => s + a.pression, 0);
  return { defense, attaque, attaquants, menace: t.proprietaire !== null && attaque > defense && attaque > 0 };
}

/** Rendement d'une récolte (même formule que la console de table). */
export function gainRecolte(saisonIdx: number, territoireId: string, biomeNatal: string, amenagement: Amenagement): { res: Ressource; bonus: number; minerais: number; natal: boolean } {
  const def = TERRITOIRE_PAR_ID[territoireId];
  const natal = def.biome === biomeNatal;
  const cond = def.saisons[saisonIdx] ?? 'T';
  const eau = def.res === 'eau' || def.res === 'terres';
  let bonus = 1 + (natal ? 1 : 0);
  if (cond.includes('S') && eau) bonus -= 1;
  if (cond.includes('F') && def.res === 'terres') bonus -= 1;
  if (cond.includes('P') && eau) bonus += 1;
  return { res: def.res, bonus: Math.max(0, bonus), minerais: amenagement === 'extractive' ? 1 : 0, natal };
}

export function moinsPollueur(d: EtatB): JoueurId[] {
  const n = d.joueurs.map((j) => ({ id: j.id, n: statsJoueur(d, j.id).extractifs }));
  const mini = Math.min(...n.map((x) => x.n));
  const ex = n.filter((x) => x.n === mini);
  return ex.length === 1 ? [ex[0].id] : [];
}

/** Score de fin d'année (si personne n'a réuni Prospérité et Harmonie). */
export function scoreAnnee(d: EtatB, id: JoueurId): number {
  const s = statsJoueur(d, id);
  return s.territoires * 3 + s.renouvelables * 2 + s.natals - s.extractifs + Math.floor(joueurDe(d, id)!.pv / 3);
}

// ------------------------------------------------------------------ Journal et équilibre

function note(c: Ctx, icone: string, texte: string, narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, tour: c.d.tour, icone, texte });
  if (c.d.journal.length > 60) c.d.journal.splice(0, c.d.journal.length - 60);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
}

function annoncer(c: Ctx, icone: string, titre: string, texte: string, narr = true) {
  c.d.annonce = { icone, titre, texte, t: c.d.t };
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${titre}. ${texte}` : `${titre}. ${texte}`;
}

function conclure(c: Ctx, fin: NonNullable<EtatB['fin']>) {
  c.d.fin = fin;
  c.d.annonce = null;
  c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { fin: fin.type } });
}

function ajusterEquilibre(c: Ctx, delta: number, raison?: string) {
  const d = c.d;
  const avant = d.equilibre;
  d.equilibre = Math.max(0, Math.min(100, d.equilibre + delta));
  if (raison) note(c, delta > 0 ? '🌱' : '⚠️', `${raison} (${delta > 0 ? '+' : ''}${delta} % Équilibre → ${d.equilibre} %).`);
  if (avant > 0 && d.equilibre === 0 && !d.fin) {
    const gagnants = moinsPollueur(d);
    note(c, '💥', 'Catastrophe écologique : la planète est épuisée.', true);
    conclure(c, { type: 'catastrophe', gagnants });
  }
}

function verifierVictoire(c: Ctx) {
  const d = c.d;
  if (d.fin) return;
  const g = d.joueurs.filter((j) => statsJoueur(d, j.id).victoire);
  if (!g.length) return;
  note(c, '🏆', `${PEUPLE_CONSOLE_PAR_CODE[g[0].peuple].nom} réunit Prospérité et Harmonie : victoire !`, true);
  conclure(c, { type: 'victoire', gagnants: g.map((x) => x.id), raison: 'Prospérité (5 territoires) et Harmonie (Équilibre ≥ 75 % et 2 aménagements renouvelables)' });
}

// ------------------------------------------------------------------ Création

function piocher(j: JoueurB, n: number, rng: Rng) {
  for (let i = 0; i < n && j.main.length < MAIN_MAX; i++) {
    if (!j.pioche.length) {
      if (!j.defausse.length) return;
      j.pioche = rng.melanger(j.defausse);
      j.defausse = [];
    }
    j.main.push(j.pioche.shift()!);
  }
}

export function creerEtatB(joueurs: Joueur[], _mode: string, config: Config, rng: Rng): Transition<EtatB> {
  const parPlace = [...joueurs].sort((a, b) => a.place - b.place);
  const peuples = rng.melanger(PEUPLES_CONSOLE.map((p) => p.code).filter((code) => PEUPLES_AVEC_CARTES.includes(code)));
  const js: JoueurB[] = parPlace.map((p, i) => {
    const peuple = peuples[i % peuples.length];
    const pioche = rng.melanger(paquetDuPeuple(peuple).map((c) => c.code));
    const j: JoueurB = {
      id: p.id, pseudo: p.pseudo, place: p.place, ia: !!p.ia, peuple,
      ressources: { eau: NB_RESSOURCES_DEPART, energie: NB_RESSOURCES_DEPART, terres: NB_RESSOURCES_DEPART, minerais: NB_RESSOURCES_DEPART },
      pioche, main: [], defausse: [], pv: PV_MAX, derniere: null, pret: false, iaPret: p.ia ? 2 + Math.floor(rng.suivant() * 30) / 10 : 0,
    };
    piocher(j, MAIN_DEPART, rng);
    // Une main de départ jouable : au moins 2 Communautés pour prendre pied sur la carte.
    const estCom = (code: string) => carteDuPeuple(peuple, code)?.type === 'Communauté';
    while (j.main.filter(estCom).length < 2) {
      const k = j.pioche.findIndex(estCom);
      const autre = j.main.findIndex((code) => !estCom(code));
      if (k < 0 || autre < 0) break;
      [j.main[autre], j.pioche[k]] = [j.pioche[k], j.main[autre]];
    }
    return j;
  });
  const d: EtatB = {
    config, t: 0, phase: 'expansion', phaseDebut: 0, phaseFin: 0, tour: 1, saisonIdx: 0, tourSaison: 1, annee: 1, equilibre: 50,
    joueurs: js,
    // Tous les territoires sont VIDES au départ : il faut les conquérir.
    territoires: TERRITOIRES.map((t): TerritoireB => ({ id: t.id, proprietaire: null, depuis: 0, amenagement: 'none', amenagementNom: null, reserve: 0, especes: 0 })),
    poses: [], marche: { offres: [], revele: false }, journal: [], annonce: null, recentes: [], evenement: null, narr: null, compteur: 0, fin: null,
  };
  d.phaseFin = dureePhase(d, 'expansion');
  const c: Ctx = { d, ev: [], rng };
  note(c, '✨', `${js.length} peuples s’éveillent. Tous les territoires sont libres : à vous de les conquérir !`, true);
  annoncer(c, '🌍', 'L’Éveil des Biomes', 'Les territoires sont vides. Posez vos communautés pour fonder votre peuple.');
  return { etat: d, evenements: c.ev };
}

export const dureePhase = (d: EtatB, p: Phase) => Math.round(DUREES_BASE[p] * FACTEUR_RYTHME[d.config.rythme]);

// ------------------------------------------------------------------ Attente

export function attenteB(d: EtatB): Attente {
  return { attendus: d.fin ? [] : d.joueurs.map((j) => j.id), dureeSecondes: d.config.pasSecondes };
}

// ------------------------------------------------------------------ Validation

const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

export const ACTIONS_B = ['jouer', 'offrir', 'contrer', 'accepter', 'pret'];

export function validerB(d: EtatB, joueurId: JoueurId, action: ActionJoueur): Validation {
  if (d.fin) return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const v = action.valeur;
  switch (action.id) {
    case 'pret':
      return d.phase === 'marche' || d.phase === 'expansion' ? { ok: true } : ko('Pas maintenant');
    case 'jouer': {
      if (d.phase !== 'expansion') return ko('On joue ses cartes pendant la phase Expansion');
      if (!estObj(v) || typeof v.carte !== 'string') return ko('Carte invalide');
      if (!j.main.includes(v.carte)) return ko('Cette carte n’est pas dans ta main');
      const def = carteDuPeuple(j.peuple, v.carte);
      if (!def) return ko('Carte inconnue');
      if (totalRessources(j) < def.cout) return ko(`Il te faut ${def.cout} ressource${def.cout > 1 ? 's' : ''} (tu en as ${totalRessources(j)})`);
      if (def.type === 'Ressource') return { ok: true };
      const tid = typeof v.territoire === 'string' ? v.territoire : null;
      const t = tid ? territoireDe(d, tid) : undefined;
      if (!t) return ko('Choisis un territoire');
      const moi = t.proprietaire === j.id;
      switch (def.type) {
        case 'Communauté':
        case 'Guide':
          if (d.poses.filter((p) => p.territoire === t.id && p.joueurId === j.id).length >= POSES_MAX_PAR_TERRITOIRE) return ko('Ce territoire est déjà bien occupé par ton peuple');
          return { ok: true };
        case 'Aménagement':
          if (!moi) return ko('Aménage seulement un territoire qui t’appartient');
          if (/extractif/i.test(def.famille ?? '') && t.reserve > 0) return ko('Une réserve naturelle interdit l’extractif');
          return { ok: true };
        case 'Réserve':
          if (!moi) return ko('Une réserve se pose sur un territoire à toi');
          if (t.amenagement === 'extractive') return ko('Retire d’abord l’aménagement extractif');
          return { ok: true };
        case 'Espèce':
          if (!moi || t.reserve === 0) return ko('Une espèce vit dans une réserve que tu possèdes');
          return { ok: true };
      }
      return ko('Carte non jouable dans cette version');
    }
    case 'offrir': {
      if (d.phase !== 'marche') return ko('Le marché de la Route de la Soie n’est pas ouvert');
      if (!estObj(v) || !CLES.includes(v.donne as Ressource)) return ko('Ressource invalide');
      if (j.ressources[v.donne as Ressource] < 1) return ko('Tu n’as pas cette ressource');
      if (d.marche.offres.some((o) => o.de === j.id && !o.conclue)) return ko('Tu as déjà une offre ouverte');
      return { ok: true };
    }
    case 'contrer': {
      if (d.phase !== 'marche') return ko('Le marché n’est pas ouvert');
      if (!estObj(v) || typeof v.offre !== 'number' || !CLES.includes(v.donne as Ressource)) return ko('Contre-offre invalide');
      const o = d.marche.offres.find((x) => x.id === v.offre);
      if (!o || o.conclue) return ko('Offre introuvable');
      if (o.de === j.id) return ko('C’est ton offre');
      if (j.ressources[v.donne as Ressource] < 1) return ko('Tu n’as pas cette ressource');
      return { ok: true };
    }
    case 'accepter': {
      if (d.phase !== 'marche') return ko('Le marché n’est pas ouvert');
      if (!estObj(v) || typeof v.offre !== 'number' || typeof v.avec !== 'string') return ko('Choix invalide');
      const o = d.marche.offres.find((x) => x.id === v.offre);
      if (!o || o.conclue || o.de !== j.id) return ko('Offre introuvable');
      if (!d.marche.revele) return ko('Les contre-offres ne sont pas encore révélées');
      const contre = o.contres[v.avec];
      const part = joueurDe(d, v.avec);
      if (!contre || !part) return ko('Contre-offre introuvable');
      if (j.ressources[o.donne] < 1) return ko('Tu n’as plus cette ressource');
      if (part.ressources[contre] < 1) return ko('Ton partenaire n’a plus cette ressource');
      return { ok: true };
    }
  }
  return ko('Ordre inconnu');
}

// ------------------------------------------------------------------ Application d'un ordre

function payer(j: JoueurB, cout: number) {
  for (let i = 0; i < cout; i++) {
    const k = [...CLES].sort((a, b) => j.ressources[b] - j.ressources[a])[0];
    j.ressources[k]--;
  }
}

export function appliquerB(c: Ctx, j: JoueurB, action: ActionJoueur): void {
  const d = c.d;
  const v = action.valeur as Record<string, unknown>;
  const nom = PEUPLE_CONSOLE_PAR_CODE[j.peuple].nom;
  switch (action.id) {
    case 'pret':
      j.pret = true;
      break;
    case 'jouer': {
      const def = carteDuPeuple(j.peuple, v.carte as string)!;
      payer(j, def.cout);
      j.main.splice(j.main.indexOf(def.code), 1);
      const t = v.territoire ? territoireDe(d, v.territoire as string)! : null;
      const lieu = t ? TERRITOIRE_PAR_ID[t.id].nom : '';
      let surLaTable = false;
      switch (def.type) {
        case 'Communauté':
        case 'Guide': {
          const pose: PoseB = {
            n: ++d.compteur, tour: d.tour, joueurId: j.id, carte: def.code, nom: def.nom, territoire: t!.id,
            pression: def.pression ?? 0, resilience: def.resilience ?? 0,
          };
          d.poses.push(pose);
          surLaTable = true;
          if (t!.proprietaire === null) {
            t!.proprietaire = j.id;
            t!.depuis = d.tour;
            note(c, '🚩', `${nom} prend possession de ${lieu}.`, true);
          } else if (t!.proprietaire === j.id) note(c, '🏘️', `${nom} renforce ${lieu}.`);
          else note(c, '⚔️', `${nom} pose des forces contre ${lieu}.`, true);
          break;
        }
        case 'Aménagement': {
          t!.amenagement = /extractif/i.test(def.famille ?? '') ? 'extractive' : 'renewable';
          t!.amenagementNom = def.nom;
          note(c, t!.amenagement === 'renewable' ? '🌿' : '⛏️', `${nom} installe un aménagement ${t!.amenagement === 'renewable' ? 'renouvelable' : 'extractif'} sur ${lieu}.`);
          break;
        }
        case 'Ressource': {
          const g = gainRessource(def)!;
          j.ressources[g.cle] += g.n;
          note(c, '📦', `${nom} reçoit ${g.n} ${g.cle}.`);
          break;
        }
        case 'Réserve':
          t!.reserve = Math.max(t!.reserve, def.impact || 1);
          note(c, '🌳', `${nom} crée une réserve naturelle sur ${lieu}.`);
          break;
        case 'Espèce':
          t!.especes++;
          note(c, '🦌', `${nom} installe « ${def.nom} » sur ${lieu}.`);
          break;
      }
      if (!surLaTable) j.defausse.push(def.code);
      j.derniere = `${def.type === 'Communauté' || def.type === 'Guide' ? (t!.proprietaire === j.id ? 'renforce' : 'avance sur') : 'joue'} ${def.nom}${lieu ? ` · ${lieu}` : ''}`;
      d.recentes.unshift({ n: ++d.compteur, code: def.code, nom: def.nom, type: def.type, peuple: nom, joueur: j.pseudo, texte: def.texte, tour: d.tour, phase: d.phase });
      if (d.recentes.length > 3) d.recentes.length = 3;
      if (def.impact) ajusterEquilibre(c, def.impact, `« ${def.nom} » (${nom})`);
      verifierVictoire(c);
      break;
    }
    case 'offrir':
      d.marche.offres.push({ id: ++d.compteur, de: j.id, donne: v.donne as Ressource, contres: {}, conclue: false });
      break;
    case 'contrer': {
      const o = d.marche.offres.find((x) => x.id === v.offre)!;
      o.contres[j.id] = v.donne as Ressource;
      break;
    }
    case 'accepter': {
      const o = d.marche.offres.find((x) => x.id === v.offre)!;
      const part = joueurDe(d, v.avec as string)!;
      const contre = o.contres[part.id];
      j.ressources[o.donne]--; j.ressources[contre]++;
      part.ressources[contre]--; part.ressources[o.donne]++;
      o.conclue = true;
      note(c, '🐫', `Route de la Soie : ${nom} échange [${o.donne}] contre [${contre}] avec ${PEUPLE_CONSOLE_PAR_CODE[part.peuple].nom}.`, true);
      break;
    }
  }
  if (j.ia) j.iaPret = arrondir(d.t + 1.5 + c.rng.suivant() * 2.5);
}

// ------------------------------------------------------------------ Le maître du jeu : phases, saisons, dérèglements

function entrerPhase(d: EtatB, p: Phase) {
  d.phase = p;
  d.phaseDebut = d.t;
  d.phaseFin = arrondir(d.t + dureePhase(d, p));
  d.joueurs.forEach((j) => (j.pret = false));
  if (p === 'marche') d.marche = { offres: [], revele: false };
}

function recolte(c: Ctx) {
  const d = c.d;
  for (const j of d.joueurs) {
    const gains: Record<Ressource, number> = { eau: 0, energie: 0, terres: 0, minerais: 0 };
    for (const t of d.territoires.filter((x) => x.proprietaire === j.id)) {
      const g = gainRecolte(d.saisonIdx, t.id, biomeNatalDe(j), t.amenagement);
      gains[g.res] += g.bonus;
      gains.minerais += g.minerais;
      if (t.amenagement === 'extractive') ajusterEquilibre(c, -2, `Surexploitation extractive sur ${TERRITOIRE_PAR_ID[t.id].nom}`);
    }
    CLES.forEach((k) => (j.ressources[k] += gains[k]));
    const txt = CLES.filter((k) => gains[k]).map((k) => `+${gains[k]} ${k}`).join(', ');
    if (txt) note(c, '🌾', `${PEUPLE_CONSOLE_PAR_CODE[j.peuple].nom} récolte ${txt}.`);
    piocher(j, PIOCHE_PAR_TOUR, c.rng);
    if (statsJoueur(d, j.id).renouvelables > 0 && j.pv < PV_MAX) j.pv++;
  }
  for (const t of d.territoires) if (t.reserve > 0 && t.proprietaire !== null) ajusterEquilibre(c, t.reserve);
  verifierVictoire(c);
}

/** Fin de la phase d'expansion : un territoire dont la Pression adverse dépasse la Résilience change de mains. */
function resoudreConflits(c: Ctx) {
  const d = c.d;
  for (const t of d.territoires) {
    if (t.proprietaire === null) continue;
    const f = forceTerritoire(d, t.id);
    if (!f.menace) continue;
    if (f.attaquants.length > 1 && f.attaquants[0].pression === f.attaquants[1].pression) continue; // égalité entre assaillants : statu quo
    const gagnant = f.attaquants[0].joueurId;
    const ancien = joueurDe(d, t.proprietaire)!;
    const nouveau = joueurDe(d, gagnant)!;
    for (const p of d.poses.filter((x) => x.territoire === t.id && x.joueurId !== gagnant)) joueurDe(d, p.joueurId)!.defausse.push(p.carte);
    d.poses = d.poses.filter((p) => p.territoire !== t.id || p.joueurId === gagnant);
    t.proprietaire = gagnant;
    t.depuis = d.tour;
    t.amenagement = 'none';
    t.amenagementNom = null;
    t.reserve = 0;
    ancien.pv = Math.max(0, ancien.pv - 1);
    nouveau.derniere = `conquiert ${TERRITOIRE_PAR_ID[t.id].nom}`;
    note(c, '🚩', `${PEUPLE_CONSOLE_PAR_CODE[nouveau.peuple].nom} conquiert ${TERRITOIRE_PAR_ID[t.id].nom} (pression ${f.attaque} contre résilience ${f.defense}) : ${PEUPLE_CONSOLE_PAR_CODE[ancien.peuple].nom} le perd.`, true);
  }
  verifierVictoire(c);
}

/** Dérèglement tiré par l'IA : plus l'Équilibre est bas, plus il est probable. */
function dereglement(c: Ctx) {
  const d = c.d;
  const p = Math.max(0.2, Math.min(0.85, 0.3 + (60 - d.equilibre) / 100));
  if (c.rng.suivant() >= p) return;
  const ev = c.rng.tirer(EVENEMENTS_CLIMAT);
  const biome = BIOMES[ev.biome];
  annoncer(c, '🌪️', `Dérèglement : ${ev.titre}`, `${biome.icone} ${biome.libelle} — ${ev.texte}`);
  const touches: string[] = [];
  for (const j of d.joueurs) {
    const ici = d.territoires.filter((t) => t.proprietaire === j.id && TERRITOIRE_PAR_ID[t.id].biome === ev.biome);
    if (ici.length && !ici.some((t) => t.amenagement === 'renewable')) { j.pv = Math.max(0, j.pv - 1); touches.push(PEUPLE_CONSOLE_PAR_CODE[j.peuple].nom); }
  }
  d.evenement = { titre: ev.titre, texte: ev.texte, biome: `${biome.icone} ${biome.libelle}`, impact: ev.impact, pv: touches, tour: d.tour };
  if (touches.length) note(c, '💔', `${touches.join(', ')} perd${touches.length > 1 ? 'ent' : ''} 1 PV (aucun aménagement renouvelable dans ce biome).`);
  ajusterEquilibre(c, ev.impact, `Dérèglement : ${ev.titre} (${biome.libelle})`);
}

function finDeTour(c: Ctx) {
  const d = c.d;
  dereglement(c);
  if (d.fin) return;
  d.tour++;
  d.tourSaison++;
  if (d.tourSaison > TOURS_PAR_SAISON) {
    d.saisonIdx = (d.saisonIdx + 1) % SAISONS.length;
    d.tourSaison = 1;
    if (d.saisonIdx === 0) d.annee++;
    const s = SAISONS[d.saisonIdx];
    note(c, s.icone, `Changement de saison : ${s.nom}.`, true);
    annoncer(c, s.icone, `Nouvelle saison : ${s.nom}`, `Les climats changent : les récoltes s’en ressentent.`);
  }
  if (d.tour > d.config.toursMax) {
    const notes = d.joueurs.map((j) => ({ id: j.id, s: scoreAnnee(d, j.id) }));
    const maxi = Math.max(...notes.map((x) => x.s));
    note(c, '📜', 'L’année s’achève : les peuples comptent leurs terres.', true);
    conclure(c, { type: 'annee', gagnants: notes.filter((x) => x.s === maxi).map((x) => x.id) });
  }
}

function phaseSuivante(c: Ctx) {
  const d = c.d;
  const i = PHASES_B.indexOf(d.phase);
  if (d.phase === 'expansion') resoudreConflits(c);
  if (d.phase === 'marche') d.marche.offres = [];
  if (d.fin) return;
  const suivante = PHASES_B[(i + 1) % PHASES_B.length];
  if (d.phase === 'fin') {
    finDeTour(c);
    if (d.fin) return;
  }
  entrerPhase(d, suivante);
  if (suivante === 'recolte') recolte(c);
  if (suivante === 'marche') annoncer(c, '🐫', 'Route de la Soie', 'Le marché est ouvert : proposez un échange, contre-proposez en secret.', false);
  if (suivante === 'expansion') annoncer(c, '🏗️', `Tour ${d.tour} · Expansion`, 'Conquérez, renforcez, aménagez. Défendez ce qui est menacé.', false);
}

/** Avance le temps de jeu de `pasSecondes` : le maître du jeu enchaîne les phases tout seul. */
export function avancerB(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  d.t = arrondir(d.t + d.config.pasSecondes);
  if (d.annonce && d.t - d.annonce.t > 14) d.annonce = null;
  if (d.phase === 'marche' && !d.marche.revele && d.t >= d.phaseDebut + (d.phaseFin - d.phaseDebut) * 0.5) {
    d.marche.revele = true;
    if (d.marche.offres.some((o) => Object.keys(o.contres).length)) note(c, '🐫', 'Les contre-offres sont révélées.');
  }
  const abrege = (d.phase === 'marche' || d.phase === 'expansion') && d.joueurs.every((j) => j.pret);
  if (d.t >= d.phaseFin || abrege) phaseSuivante(c);
}
