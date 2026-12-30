import { z } from 'zod';

/** Les six tranches d'âge, de la plus jeune à la plus âgée (l'ordre sert à mesurer l'écart entre deux tranches). */
export const TRANCHES = ['ENF', 'PREADO', 'ADO', 'JEUNAD', 'ADU', 'SEN'] as const;
export type Tranche = (typeof TRANCHES)[number];

export const LIBELLE_TRANCHE: Record<Tranche, string> = {
  ENF: 'Enfant · jusqu’à 9 ans',
  PREADO: 'Préado · 10 à 13 ans',
  ADO: 'Ado · 14 à 17 ans',
  JEUNAD: 'Jeune adulte · 18 à 24 ans',
  ADU: 'Adulte · 25 à 59 ans',
  SEN: 'Senior · 60 ans et plus',
};

export const configSchema = z.object({
  /** Édition choisie dans le menu déroulant de la console. */
  edition: z.string().optional(),
  /** Chaque joueur choisit son édition au démarrage (sinon celle de la console pour tous). */
  editionParJoueur: z.boolean().default(false),
  /** Bonnes réponses dans un thème pour le valider (aucun point négatif : une erreur ne retire rien). */
  objectif: z.number().int().min(1).max(15).default(5),
  /** Nombre de thèmes à valider pour gagner (réduit automatiquement au nombre de thèmes disponibles). */
  parts: z.number().int().min(1).max(6).default(6),
  tempsTour: z.number().int().min(10).max(120).default(30),
  tempsRevelation: z.number().int().min(5).max(60).default(12),
  /** Mode « table commune » : tranches d'âge actives (au moins une ; sinon toutes). */
  ageENF: z.boolean().default(true),
  agePREADO: z.boolean().default(true),
  ageADO: z.boolean().default(true),
  ageJEUNAD: z.boolean().default(true),
  ageADU: z.boolean().default(true),
  ageSEN: z.boolean().default(true),
});
export type Config = z.infer<typeof configSchema>;

export const ageActif = (c: Config, t: Tranche): boolean => c[`age${t}` as const];
