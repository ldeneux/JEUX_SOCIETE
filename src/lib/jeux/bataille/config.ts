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
});
export type Config = z.infer<typeof configSchema>;
