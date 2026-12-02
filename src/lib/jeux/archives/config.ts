import { z } from 'zod';

export const configSchema = z.object({
  dureeTourSecondes: z.number().int().min(20).max(300).default(90),
  dureeReponseSecondes: z.number().int().min(15).max(120).default(45),
  /** Nombre de jours (manches) avant que les Archives ne se referment : 80 par défaut. */
  toursMax: z.number().int().min(4).max(120).default(80),
  /** Durée maximale d'un trajet, en jours (+1 pour l'Explorateur). */
  pas: z.number().int().min(2).max(6).default(4),
  narrationVocale: z.boolean().default(true),
  /** Rejouer avec les mêmes personnages : personnage imposé par joueur (id → code). Non saisissable sur la console. */
  persos: z.record(z.string(), z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
