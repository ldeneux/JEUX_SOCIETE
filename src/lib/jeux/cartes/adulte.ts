/**
 * OPTION « ADULTE » COMMUNE AUX JEUX DE CARTES (couples, gages).
 *  - Elle est déclarée dans le manifeste du jeu comme une option ordinaire (`OPTION_ADULTE`), mais l'écran de création de partie
 *    la CACHE : elle n'apparaît qu'après la combinaison Ctrl + Maj + H, et se masque de nouveau au retour au menu (voir src/lib/client/adulte.ts).
 *  - Quand elle est cochée, le jeu peut tirer un GAGE (texte et image facultative) pour le perdant d'une manche.
 *  - Les gages ci-dessous sont tendres ou joueurs, sans rien d'explicite : à remplacer ou à compléter par les vôtres.
 *    Les images éventuelles se posent dans public/adulte/ et ne sont chargées que si l'option est active ; elles ne sont jamais envoyées par une vue sinon.
 * Aucune vérification d'âge : la combinaison de touches masque l'option, elle ne l'interdit pas.
 */
import type { OptionDef, Rng } from '../contract';

export const OPTION_ADULTE: OptionDef = { code: 'adulte', type: 'booleen', libelle: 'Mode adulte (couple, gages)', defaut: false, reserveAdulte: true };

export interface Gage { texte: string; categorie: 'tendre' | 'joueur' | 'coquin'; image?: string }

/** Option cachée (avec « adulte ») : intensité maximale des cartes du jeu de couple tirées comme gage (1 à 5 ★). */
export const OPTION_GAGES_INTENSITE: OptionDef = { code: 'gagesIntensiteMax', type: 'nombre', libelle: 'Gages : intensité maximale (★)', defaut: 3, min: 1, max: 5, reserveAdulte: true };

export const GAGES: Gage[] = [
  { categorie: 'tendre', texte: 'Dis à ton/ta partenaire trois choses que tu adores chez lui/elle.' },
  { categorie: 'tendre', texte: 'Raconte ton plus beau souvenir à deux.' },
  { categorie: 'tendre', texte: 'Offre-lui un massage des épaules de deux minutes.' },
  { categorie: 'tendre', texte: 'Fais un câlin de dix secondes, sans rire.' },
  { categorie: 'tendre', texte: 'Écris un petit mot doux sur ton téléphone et fais-le lire à voix haute.' },
  { categorie: 'tendre', texte: 'Dis ce que tu as ressenti la première fois que tu l’as vu(e).' },
  { categorie: 'joueur', texte: 'Danse un slow de trente secondes, sans musique.' },
  { categorie: 'joueur', texte: 'Imite ton/ta partenaire pendant vingt secondes.' },
  { categorie: 'joueur', texte: 'Fais-lui un compliment dans une voix de présentateur télé.' },
  { categorie: 'joueur', texte: 'Chante la première phrase de « votre » chanson.' },
  { categorie: 'joueur', texte: 'Le/la partenaire choisit un défi de mime : tu as trente secondes pour le réussir.' },
  { categorie: 'joueur', texte: 'Échangez vos places et jouez le prochain tour avec la main de l’autre à l’aveugle.' },
  { categorie: 'coquin', texte: 'Un baiser de dix secondes, chronométré.' },
  { categorie: 'coquin', texte: 'Un baiser dans le cou, au choix de ton/ta partenaire.' },
  { categorie: 'coquin', texte: 'Chuchote à son oreille ce dont tu as envie ce soir.' },
  { categorie: 'coquin', texte: 'Retire un accessoire : chaussette, bijou, montre ou ceinture.' },
  { categorie: 'coquin', texte: 'Masse ses pieds pendant deux minutes, les yeux dans les yeux.' },
  { categorie: 'coquin', texte: 'Décris en une phrase ton souvenir le plus sensuel à deux.' },
];

/** Tire un gage au hasard parmi ceux qui n'ont pas encore été vus ; recommence quand tous sont passés. */
export function tirerGage(rng: Rng, vus: number[]): { gage: Gage; index: number; vus: number[] } {
  let restants = GAGES.map((_, i) => i).filter((i) => !vus.includes(i));
  let base = vus;
  if (!restants.length) { restants = GAGES.map((_, i) => i); base = []; }
  const index = restants[Math.floor(rng.suivant() * restants.length)];
  return { gage: GAGES[index], index, vus: [...base, index] };
}

/**
 * Gage tiré dans le jeu de couple (jeux.couple_cartes, voir src/lib/couple) : `pool` = codes des cartes éligibles, chargés
 * à la création de la partie. Le gage ne porte que le code ; l'écran affiche la carte complète (components/couple/GageCarte).
 * `vus` = indices déjà tirés dans `pool` ; recommence quand toutes sont passées.
 */
export function tirerGageCouple(rng: Rng, vus: number[], pool: string[]): { code: string; vus: number[] } {
  let restants = pool.map((_, i) => i).filter((i) => !vus.includes(i));
  let base = vus;
  if (!restants.length) { restants = pool.map((_, i) => i); base = []; }
  const index = restants[Math.floor(rng.suivant() * restants.length)];
  return { code: pool[index], vus: [...base, index] };
}
