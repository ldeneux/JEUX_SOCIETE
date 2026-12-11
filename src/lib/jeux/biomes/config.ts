import { z } from 'zod';

export const configSchema = z.object({
  /** Rythme des phases : rapide (tour ≈ 2 min), normal (≈ 3 min 30), posé (≈ 5 min). */
  rythme: z.enum(['rapide', 'normal', 'pose']).default('normal'),
  /** Nombre de tours avant la fin de l'année (3 tours par saison : 12 tours = 1 année). */
  toursMax: z.number().int().min(4).max(24).default(12),
  /** Temps de jeu simulé à chaque tick (s). */
  pasSecondes: z.number().int().min(1).max(10).default(3),
  narrationVocale: z.boolean().default(true),
});
export type Config = z.infer<typeof configSchema>;

export const FACTEUR_RYTHME = { rapide: 0.6, normal: 1, pose: 1.6 } as const;
/** Durées de base des phases (s), avant le facteur de rythme. */
export const DUREES_BASE = { recolte: 6, marche: 45, expansion: 90, fin: 9 } as const;
