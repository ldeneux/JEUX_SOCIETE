/**
 * Le tableur n'a pas de colonne « étoiles » : l'intensité (1 à 5 ★ affichée sur la carte) se déduit du « Tag limite ».
 * Modifiable ici (puis réimporter), ou directement en base : update jeux.couple_cartes set intensite = 3 where code = 'PF10';
 * Ou ajoutez une colonne « Intensité » (1–5) dans la feuille Cartes : elle est prioritaire à l'import.
 */
export const INTENSITE_PAR_TAG: Record<string, number> = {
  massage: 1, douceur: 1, calme: 1, detente: 1, connexion: 1, sensoriel: 1, chaleur: 1, installation: 1, fin: 1, joker: 1,
  contraste: 2, mobilite: 2, jeu: 2, rythme: 2, scenario: 2, solo: 2, tantrique: 2, bandeau: 2, accessoire: 2, manuel: 2,
  'acc:vibro_classique': 2, 'acc:succion_clitoris': 2, attache_douce: 2,
  frottage: 3, position: 3, oral: 3, cunnilingus: 3, fellation: 3, anulingus: 3, '69': 3,
  'acc:plug_anal': 4, anal: 4, penetration_anale: 4,
  double_penetration: 5,
};
