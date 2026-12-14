# Bataille navale : composition de la flotte

> Détails d'intégration (fichiers, fonctions, assets) : `README_INTEGRATION_FLOTTE.md` à la racine.

## Règle
Chaque joueur reçoit **la même composition** :
- **1 navire principal** : `cuirasse` (défaut) ou `porte_avions` ;
- puis des navires **légers**, de 0 à 3 de chaque type : `destroyer`, `fregate`, `amphibie`, `sous_marin`, `eclaireur`, `soutien` ;
- **8 navires maximum** par joueur (au-delà, les derniers légers dans l'ordre ci-dessus sont retirés).

Sans réglage : flotte standard = cuirassé, frégate, éclaireur, soutien (comportement historique, tests inchangés).

## Réglages du salon (`config`)
| Option | Valeurs | Défaut |
|---|---|---|
| `flottePrincipale` | `cuirasse` \| `porte_avions` | `cuirasse` |
| `nbFregates`, `nbEclaireurs`, `nbSoutiens` | 0 à 3 | 1 |
| `nbDestroyers`, `nbAmphibies`, `nbSousMarins` | 0 à 3 | 0 |

`flotteDe(config)` (dans `parametres.ts`) produit la liste de classes ; le moteur (`regles.ts`) et la vue joueur (`d.flotte`) l'utilisent.

## Navires
Chiffres : `CLASSES` dans `parametres.ts` (source unique). Les quatre classes optionnelles (`porte_avions`, `destroyer`, `amphibie`, `sous_marin`) ont des chiffres **provisoires** et pas encore de pouvoir spécial ; le Soutien garde le sonar et le ravitaillement.
Présentation (textes, rendus 3D, GLB) : `flotte-info.ts`, affichée dans l'écran **Rôles** → onglet « Bataille navale ».
