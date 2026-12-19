import { z } from 'zod';

export const configSchema = z.object({
  /** Cumul : on peut répondre à un +2 par un +2 (et à un +2 ou un +4 par un +4) ; la pioche s'additionne. Règle officielle : non. */
  cumul: z.boolean().default(false),
  /** Il faut annoncer « UNO ! » en jouant son avant-dernière carte ; sinon un autre joueur peut vous faire piocher 2 cartes. */
  contreUno: z.boolean().default(true),
  /** Cartes distribuées à chacun. */
  main: z.number().int().min(5).max(10).default(7),
  /** Temps pour jouer (s). À expiration, on pioche et on passe. */
  tempsTour: z.number().int().min(10).max(180).default(45),
  /** Mode « points » : la partie s'arrête quand quelqu'un atteint ce score. */
  objectif: z.number().int().min(100).max(1000).default(500),
  /** Mode adulte (couple, gages) : option cachée dans le menu, voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  /** Gages tirés du jeu de couple : intensité maximale (★) et codes éligibles (remplis par le serveur au démarrage, pas par le menu). */
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
