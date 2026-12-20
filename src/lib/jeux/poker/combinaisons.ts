/** Liste des combinaisons du poker (affichage) : de la plus faible (index 0) à la plus forte (index 9). */
export interface InfosCombo { nom: string; explication: string; exemple: { c: string; dim?: boolean }[] }

export const COMBINAISONS: InfosCombo[] = [
  { nom: 'Carte haute', explication: 'Aucune combinaison : seule la carte la plus forte compte pour départager.', exemple: [{ c: 'As' }, { c: 'Jd', dim: true }, { c: '8c', dim: true }, { c: '5h', dim: true }, { c: '2s', dim: true }] },
  { nom: 'Paire', explication: '2 cartes de la même valeur (ex. 2 As) + 3 cartes libres.', exemple: [{ c: 'Ah' }, { c: 'Ac' }, { c: '8s', dim: true }, { c: '5d', dim: true }, { c: '2c', dim: true }] },
  { nom: 'Double paire', explication: 'Deux paires distinctes (ex. 2 As et 2 Rois) + 1 carte libre.', exemple: [{ c: 'Ah' }, { c: 'Ac' }, { c: 'Ks' }, { c: 'Kd' }, { c: '3c', dim: true }] },
  { nom: 'Brelan', explication: '3 cartes de la même valeur (ex. 3 Dames) + 2 cartes libres.', exemple: [{ c: 'Qs' }, { c: 'Qh' }, { c: 'Qc' }, { c: '4d', dim: true }, { c: '9s', dim: true }] },
  { nom: 'Quinte', explication: '5 cartes qui se suivent, de couleurs différentes (ex. 4-5-6-7-8). L’as compte aussi pour 1 (A-2-3-4-5).', exemple: [{ c: '4s' }, { c: '5h' }, { c: '6c' }, { c: '7d' }, { c: '8s' }] },
  { nom: 'Couleur', explication: '5 cartes de la même couleur (pique, cœur, carreau ou trèfle), peu importe l’ordre.', exemple: [{ c: '2d' }, { c: '5d' }, { c: '9d' }, { c: 'Jd' }, { c: 'Kd' }] },
  { nom: 'Full', explication: 'Un brelan (3 cartes identiques) + une paire (2 cartes identiques) en même temps.', exemple: [{ c: 'Ks' }, { c: 'Kh' }, { c: 'Kd' }, { c: '5c' }, { c: '5h' }] },
  { nom: 'Carré', explication: '4 cartes de la même valeur (ex. 4 As) + 1 carte libre.', exemple: [{ c: 'As' }, { c: 'Ah' }, { c: 'Ad' }, { c: 'Ac' }, { c: '7s', dim: true }] },
  { nom: 'Quinte flush', explication: '5 cartes qui se suivent et qui sont toutes de la même couleur (ex. 5-6-7-8-9 de cœur).', exemple: [{ c: '5h' }, { c: '6h' }, { c: '7h' }, { c: '8h' }, { c: '9h' }] },
  { nom: 'Quinte flush royale', explication: '10, Valet, Dame, Roi et As de la même couleur. C’est la main la plus forte du poker.', exemple: [{ c: 'Ts' }, { c: 'Js' }, { c: 'Qs' }, { c: 'Ks' }, { c: 'As' }] },
];
