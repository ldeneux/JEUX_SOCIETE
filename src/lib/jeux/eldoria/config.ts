import { z } from 'zod';

export const configSchema = z.object({
  dureeTourSecondes: z.number().int().min(30).max(600).default(120),
  /** Délai d'une fenêtre de Réaction (fiche §3 : 20 s, paramétrable). */
  dureeReactionSecondes: z.number().int().min(5).max(60).default(20),
  dureeChoixSecondes: z.number().int().min(10).max(180).default(45),
  /**
   * Réserve maximale. La fiche fixe 2, mais 4 Réactions coûtent 3 (A13, K13, D13, S13) et se paient avec la réserve :
   * à 2 elles seraient injouables. 3 par défaut ; remettre 2 pour la règle d'origine.
   */
  reserveMax: z.number().int().min(2).max(5).default(3),
  /** Option d'équilibrage de la fiche : les joueurs 2 à 5 commencent avec 1 énergie de réserve. */
  compensationStart: z.boolean().default(true),
  narrationVocale: z.boolean().default(false),
});
export type Config = z.infer<typeof configSchema>;
