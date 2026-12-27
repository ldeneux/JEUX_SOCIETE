/**
 * SUITE D'UNE PARTIE DE CARTES : choix du jeu suivant avec les mêmes joueurs (fonctions pures, testées).
 * Utilisé par la route POST /api/salons/[code]/nouveau-jeu. « Rejouer » (même jeu) passe par la route existante /rejouer.
 */
import { JEUX_DE_CARTES, estJeuDeCartes } from './registre';

/** Erreur de validation avec le code HTTP à renvoyer (la route la convertit). */
export class ErreurSuite extends Error {
  constructor(message: string, readonly statut: number = 400) { super(message); }
}

/** Réglages conservés d'un jeu de cartes à l'autre : nombre d'IA et mode adulte (option cachée) avec son intensité de gages. */
const OPTIONS_COMMUNES = ['ia', 'adulte', 'gagesIntensiteMax'] as const;

export interface NouveauJeu { jeu: string; mode: string; options: Record<string, unknown> }

export function preparerNouveauJeu(p: { jeu: unknown; mode?: unknown; nbJoueurs: number; optionsPrecedentes?: Record<string, unknown> }): NouveauJeu {
  const jeu = typeof p.jeu === 'string' ? p.jeu : '';
  if (!estJeuDeCartes(jeu)) throw new ErreurSuite('Choisis un jeu de cartes de La Tour des As', 400);
  const { manifeste } = JEUX_DE_CARTES[jeu];
  const { min, max } = manifeste.joueurs;
  if (p.nbJoueurs < min || p.nbJoueurs > max) {
    throw new ErreurSuite(`${manifeste.nom} se joue de ${min} à ${max} joueurs (vous êtes ${p.nbJoueurs}).`, 409);
  }
  let mode = manifeste.modes[0].code;
  if (p.mode !== undefined && p.mode !== null && p.mode !== '') {
    if (!manifeste.modes.some((m) => m.code === p.mode)) throw new ErreurSuite('Mode inconnu', 400);
    mode = String(p.mode);
  }
  const options: Record<string, unknown> = {};
  for (const cle of OPTIONS_COMMUNES) if (p.optionsPrecedentes && p.optionsPrecedentes[cle] !== undefined) options[cle] = p.optionsPrecedentes[cle];
  if (typeof options.ia === 'number') options.ia = Math.min(Math.max(0, Math.floor(options.ia)), max);
  return { jeu, mode, options };
}
