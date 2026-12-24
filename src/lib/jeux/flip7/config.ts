import { z } from 'zod';

export const configSchema = z.object({
  /** Partie à points : elle s'arrête à la fin de la manche où un joueur atteint ce total (200 = règle officielle). Le plus haut total gagne. */
  objectif: z.number().int().min(50).max(500).default(200),
  /** Temps pour jouer (s). À expiration : on s'arrête si on a déjà des points, sinon on pioche ; le Gel / Flip Three tombe sur la cible la plus judicieuse. */
  tempsTour: z.number().int().min(10).max(120).default(30),
  /** Mode adulte (couple, gages) : option cachée dans le menu, voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  /** Gages tirés du jeu de couple : intensité maximale (★) et codes éligibles (remplis par le serveur au démarrage, pas par le menu). */
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
