import { z } from 'zod';

export const configSchema = z.object({
  /** Lieu de la bataille (id d'une carte de `carte.ts`). */
  carte: z.string().default('mediterranee'),
  dureeMinutes: z.number().int().min(3).max(30).default(15),
  /**
   * Temps de jeu simulé à chaque tick (s). Plus c'est petit, plus le jeu est fluide, plus il y a d'écritures
   * Supabase (1 état + 1 vue par joueur + 1 vue console par tick). 3 s est un bon départ ; à valider par un test de charge.
   */
  pasSecondes: z.number().int().min(1).max(10).default(3),
  /** Équipes de 2 ou de 3 (modes classique et découverte). */
  tailleEquipe: z.number().int().min(2).max(3).default(2),
  /** Les côtes coupent la vue de proximité. */
  ligneDeVue: z.boolean().default(true),
  narrationVocale: z.boolean().default(true),
  /** Composition de la flotte de chaque joueur : 1 navire principal + des légers (voir `flotteDe` dans `parametres.ts`). Défaut = flotte standard. */
  flottePrincipale: z.enum(['cuirasse', 'porte_avions']).default('cuirasse'),
  nbDestroyers: z.number().int().min(0).max(3).default(0),
  nbFregates: z.number().int().min(0).max(3).default(1),
  nbAmphibies: z.number().int().min(0).max(3).default(0),
  nbSousMarins: z.number().int().min(0).max(3).default(0),
  nbEclaireurs: z.number().int().min(0).max(3).default(1),
  nbSoutiens: z.number().int().min(0).max(3).default(1),
});
export type Config = z.infer<typeof configSchema>;
