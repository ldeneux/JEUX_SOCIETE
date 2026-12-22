/**
 * REGISTRE DES JEUX DE CARTES. Pour ajouter un jeu (skyjo, scopa…) : importer son module ici, rien d'autre à toucher dans la plateforme
 * (registre.ts n'importe que ce fichier, et les écrans passent par les répartiteurs de src/components/cartes/).
 */
import type { JeuModule } from '../contract';
import { poker } from '../poker';
import { scopa } from '../scopa';
import { skyjo } from '../skyjo';
import { tarot } from '../tarot';
import { trivial } from '../trivial';
import { uno } from '../uno';

export const JEUX_DE_CARTES: Record<string, JeuModule<any, any>> = {
  uno,
  poker,
  skyjo,
  tarot,
  scopa,
  trivial,
};

export const estJeuDeCartes = (code: string | null | undefined): boolean => !!code && code in JEUX_DE_CARTES;
