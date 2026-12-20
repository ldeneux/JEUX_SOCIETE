/**
 * AIDE AU JOUEUR du poker : chances de victoire de MA main et probabilité d'atteindre chaque combinaison.
 * Calculée côté serveur pour UN joueur, uniquement à partir de SES cartes, du tableau et du nombre d'adversaires encore en main :
 * les cartes des autres ne sont jamais lues (leurs mains sont tirées au hasard parmi les cartes que je ne vois pas).
 * Déterministe (graine = la situation) et mise en cache : même situation => mêmes chiffres.
 */
import { creerRng } from '../contract';
import { decrire } from './cartes';
import { BASE_CATEGORIE, carteVersEntier, encoder, scoreRapide } from './rapide';

/** Index des combinaisons, de la plus faible à la plus forte (la royale est une quinte flush à l'as). */
export const NB_COMBOS = 10;
export interface ComboAide { idx: number; etat: 'obtenue' | 'possible' | 'impossible'; pct: number | null }
export interface AidePoker {
  adversaires: number;
  /** Avant-flop, flop, turn ou river. */
  phase: 'preflop' | 'flop' | 'turn' | 'river';
  /** Chances de gagner la main (égalités partagées), en %, contre des mains tirées au hasard. */
  victoire: number;
  /** Dont chances d'égalité (%). */
  egalite: number;
  mainActuelle: string;
  /** Index de ma meilleure combinaison actuelle. */
  meilleure: number;
  /** true : probabilités exactes (toutes les cartes à venir énumérées) ; false : estimation (avant-flop). */
  exact: boolean;
  /** Probabilité (%) de ne progresser vers aucune combinaison plus forte d'ici la river (« rien de plus ») ; null à la river. */
  rienDePlus: number | null;
  /** De la plus faible (0) à la plus forte (9). `pct` = probabilité de TERMINER avec exactement cette combinaison. */
  combos: ComboAide[];
}

const SIMS_EQUITE = 1500;
const SIMS_AVANT_FLOP = 3000;

export function indexCombo(score: number): number {
  const cat = Math.floor(score / BASE_CATEGORIE);
  if (cat === 8 && Math.floor(score / 15 ** 4) % 15 === 14) return 9;
  return cat;
}

const cache = new Map<string, AidePoker>();

export function calculerAide(main: string[], tableau: string[], adversaires: number): AidePoker | null {
  if (main.length !== 2 || tableau.length > 5 || adversaires < 1) return null;
  const cle = `${main.join('')}|${tableau.join('')}|${adversaires}`;
  const connu = cache.get(cle);
  if (connu) return connu;
  const rng = creerRng(`aide:${cle}`);

  const mien = main.map(carteVersEntier);
  const table = tableau.map(carteVersEntier);
  const vus = new Set([...mien, ...table]);
  const restantes: number[] = [];
  for (let c = 0; c < 52; c++) if (!vus.has(c)) restantes.push(c);
  const manque = 5 - table.length;

  // ---- Ma combinaison actuelle
  let meilleure: number;
  let mainActuelle: string;
  if (table.length >= 3) {
    const s = scoreRapide([...mien, ...table]);
    meilleure = indexCombo(s);
    mainActuelle = decrire(s).nom;
  } else {
    const [a, b] = mien.map((c) => (c >> 2) + 2);
    const paire = a === b;
    meilleure = paire ? 1 : 0;
    mainActuelle = decrire(paire ? encoder(1, [a, a, 0, 0, 0]) : encoder(0, [Math.max(a, b), Math.min(a, b)])).nom;
  }

  // ---- Probabilité d'atteindre chaque combinaison d'ici la river
  const comptes = new Array<number>(NB_COMBOS).fill(0);
  let total = 0;
  const sept = new Int32Array(7);
  sept[0] = mien[0]; sept[1] = mien[1];
  table.forEach((c, i) => { sept[2 + i] = c; });
  const exact = manque <= 2;
  if (manque === 0) {
    comptes[indexCombo(scoreRapide(sept, 7))]++; total = 1;
  } else if (manque === 1) {
    for (const c of restantes) { sept[6] = c; comptes[indexCombo(scoreRapide(sept, 7))]++; total++; }
  } else if (manque === 2) {
    for (let i = 0; i < restantes.length; i++) for (let j = i + 1; j < restantes.length; j++) {
      sept[5] = restantes[i]; sept[6] = restantes[j]; comptes[indexCombo(scoreRapide(sept, 7))]++; total++;
    }
  } else {
    const pool = Int32Array.from(restantes);
    for (let s = 0; s < SIMS_AVANT_FLOP; s++) {
      for (let k = 0; k < 5; k++) { const r = k + rng.entier(pool.length - k); const t = pool[k]; pool[k] = pool[r]; pool[r] = t; sept[2 + k] = pool[k]; }
      comptes[indexCombo(scoreRapide(sept, 7))]++; total++;
    }
  }
  const combos: ComboAide[] = [];
  for (let idx = 0; idx < NB_COMBOS; idx++) {
    if (idx <= meilleure) { combos.push({ idx, etat: 'obtenue', pct: null }); continue; }
    // Probabilité de terminer avec EXACTEMENT cette combinaison (une couleur « impossible » le reste même si un full est encore possible).
    if (exact && comptes[idx] === 0) combos.push({ idx, etat: 'impossible', pct: null });
    else combos.push({ idx, etat: 'possible', pct: Math.round((comptes[idx] / total) * 1000) / 10 });
  }
  const rienDePlus = manque === 0 ? null : Math.round((comptes.slice(0, meilleure + 1).reduce((x, y) => x + y, 0) / total) * 1000) / 10;

  // ---- Équité : mes cartes contre des mains tirées au hasard, tableau complété au hasard
  const pool = Int32Array.from(restantes);
  const besoin = manque + 2 * adversaires;
  const sept2 = new Int32Array(7);
  const adv = new Int32Array(7);
  sept2[0] = mien[0]; sept2[1] = mien[1];
  table.forEach((c, i) => { sept2[2 + i] = c; adv[2 + i] = c; });
  let gains = 0, egalites = 0, partEgalite = 0;
  for (let s = 0; s < SIMS_EQUITE; s++) {
    for (let k = 0; k < besoin; k++) { const r = k + rng.entier(pool.length - k); const t = pool[k]; pool[k] = pool[r]; pool[r] = t; }
    for (let k = 0; k < manque; k++) { sept2[2 + table.length + k] = pool[k]; adv[2 + table.length + k] = pool[k]; }
    const moi = scoreRapide(sept2, 7);
    let meilleurAdv = -1, exAequo = 0;
    for (let a = 0; a < adversaires; a++) {
      adv[0] = pool[manque + 2 * a]; adv[1] = pool[manque + 2 * a + 1];
      const sa = scoreRapide(adv, 7);
      if (sa > meilleurAdv) { meilleurAdv = sa; exAequo = 1; } else if (sa === meilleurAdv) exAequo++;
    }
    if (moi > meilleurAdv) gains++;
    else if (moi === meilleurAdv) { egalites++; partEgalite += 1 / (exAequo + 1); }
  }
  const aide: AidePoker = {
    adversaires,
    phase: table.length === 0 ? 'preflop' : table.length === 3 ? 'flop' : table.length === 4 ? 'turn' : 'river',
    victoire: Math.round(((gains + partEgalite) / SIMS_EQUITE) * 100),
    egalite: Math.round((egalites / SIMS_EQUITE) * 100),
    mainActuelle, meilleure, exact, rienDePlus, combos,
  };
  if (cache.size > 400) cache.clear();
  cache.set(cle, aide);
  return aide;
}
