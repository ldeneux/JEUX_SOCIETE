# Flotte 3D, composition de flotte et écran Rôles — guide d'intégration

Ce document liste **tous les composants nouveaux ou modifiés** pour pouvoir les reporter dans une autre version de l'application.
Il couvre deux livrables :

| Livrable | Contenu | Où |
|---|---|---|
| **A. Dépôt Ravensburg** (`JEUX_SOCIETE-main`, version « bataille et Eldoria ») | nouveaux types de navires, composition de la flotte au salon, vue joueur, silhouettes, écran **Rôles** (onglet Bataille navale), assets | fichiers listés § 2 |
| **B. Maquette 3D v5** (`tactique-navale-v5/`) | modèles GLB (porte-avions, destroyer, soutien), choix de flotte au démarrage, noms de villes et de mers, qualité 3D | `index.html` + `models/` + `draco/` |

Rien n'a été ajouté aux dépendances npm du dépôt : les GLB sont de simples fichiers du dossier `public/`.

---

## 1. Quelle version des GLB utiliser ? (normale ou compressée)

| Version | Poids total (3 navires) | Géométrie | Textures | Noms des pièces/matériaux |
|---|---|---|---|---|
| **Normale** (tes fichiers) | 3,5 Mo | intacte | PNG 512×512 et 512×2048 | conservés |
| **Optimisée** (tes fichiers) | 0,43 Mo | Draco, mêmes sommets | WebP ; la texture du pont est réduite de 25 % (384×1536) | **perdus** (« Material 01… », nœuds sans nom) |
| **Optimisée v5** (générée à partir des normales) | **0,16 Mo** | Draco 14 bits (précision ≈ 2 cm sur 336 m), pièces fixes fusionnées par matériau | WebP qualité 90, **taille d'origine** | **conservés** pour les radars et la tourelle, et tous les matériaux |

**Recommandation : la version « optimisée v5 »** (`models/optimized/*.glb`, copiée aussi dans `public/bataille/modeles/`), avec la version normale en repli.
Raison : les noms permettent la **couleur d'équipe** (matériau `M_Team_Color` du porte-avions), les **feux de navigation** (`M_Light_*`), les **radars qui tournent** (`Radar_Rotating_*`) et la **tourelle qui vise** (`turret_*` du destroyer). Tes versions optimisées ne les contiennent plus. Les 3 cales d'exposition (`Display_Cradle`) du soutien sont supprimées.
Le porte-avions retenu est `create-a-detailed-game-ready-v2` (plus détaillé que `nimitz-ford-class-v1` : îlot et pont affinés, mêmes dimensions).

Contraintes techniques : three r128 lit Draco et `EXT_texture_webp` ; il faut **servir la page en HTTP** (Vercel, `npx serve`) car les GLB sont chargés par requête. En `file://` la maquette retombe automatiquement sur les modèles procéduraux.

---

## 2. A. Dépôt Ravensburg : fichiers nouveaux ou modifiés

### Nouveaux fichiers
| Fichier | Rôle |
|---|---|
| `src/lib/jeux/bataille/flotte-info.ts` | Textes des fiches navires (`FLOTTE_INFO`), ordre d'affichage (`ORDRE_FLOTTE`), chemins d'image/GLB, état du modèle (`glb` / `provisoire`). Les **chiffres** restent dans `parametres.ts`. |
| `public/bataille/navires/{porte_avions,destroyer,soutien}.webp` | Rendus 3D des modèles (880×336) pour l'écran Rôles. |
| `public/bataille/modeles/{porte_avions,destroyer,soutien}.glb` | GLB optimisés v5, prêts pour la future console 3D (non utilisés par l'interface actuelle). |
| `docs/bataille-navale/FLOTTE.md` | Doc fonctionnelle de la composition de flotte. |

### Fichiers modifiés
| Fichier | Modification |
|---|---|
| `src/lib/jeux/bataille/parametres.ts` | `Classe` étendu (+ `porte_avions`, `destroyer`, `amphibie`, `sous_marin`) ; 4 entrées dans `CLASSES` (**chiffres provisoires**) ; constantes `PRINCIPAUX`, `LEGERS`, `MAX_NAVIRES_PAR_JOUEUR` (8), `MAX_PAR_TYPE` (3) ; interface `CompositionConfig` ; fonction **`flotteDe(config)`**. `FLOTTE` (flotte standard) est inchangé. |
| `src/lib/jeux/bataille/config.ts` | 7 champs optionnels : `flottePrincipale` (`cuirasse` \| `porte_avions`), `nbFregates`, `nbEclaireurs`, `nbSoutiens`, `nbDestroyers`, `nbAmphibies`, `nbSousMarins` (0 à 3). Valeurs par défaut = flotte standard : **les anciennes parties et les anciens tests ne changent pas**. |
| `src/lib/jeux/bataille/index.ts` | 7 options de salon (1 `choix` + 6 `nombre`) : le formulaire générique du salon les affiche sans nouveau composant. |
| `src/lib/jeux/bataille/regles.ts` | Création des navires : `for (const classe of flotteDe(config))` au lieu de `FLOTTE`. |
| `src/lib/jeux/bataille/vues.ts` | `DonneesJoueurBN.flotte: Classe[]` (composition de départ) alimenté par `flotteDe(d.config)`. |
| `src/components/bataille/BatailleJoueur.tsx` | La liste de navires n'est plus « une ligne par classe de `FLOTTE` » mais **un emplacement par navire de départ** (`d.flotte`, repli sur `FLOTTE`) ; le k-ième navire d'une classe occupe le k-ième emplacement de cette classe, vide = « coulé ». Sélection par défaut = premier navire vivant. |
| `src/components/bataille/silhouettes.tsx` | 4 silhouettes (`destroyer`, `amphibie`, `porte_avions`, `sous_marin`) et leurs longueurs dans `LONGUEUR`. |
| `src/components/regles/decks/bataille-donnees.ts`, `bataille.ts` | Tableau « Les navires » : 4 lignes ajoutées (navires optionnels) ; titre « 4 par joueur en flotte standard ». Le test de cohérence règles ↔ paramètres reste vrai. |
| `src/app/roles/page.tsx` | **Écran Rôles** : 4ᵉ onglet « ⚓ BATAILLE NAVALE : La flotte » ; une fiche par navire (rendu 3D ou silhouette, PV, allure, torpilles, dégâts, points, rôle, résumé, pouvoir spécial, état du modèle). Réutilise les classes CSS des fiches Eldoria. |
| `src/app/globals.css` | 1 règle : `.fiche-peuple .portrait svg` (silhouettes vectorielles). |
| `src/lib/jeux/bataille/bataille.test.ts` | +7 tests (flotte par défaut, composition, plafond de 8, bornes, création par joueur, vue joueur, soutiens multiples). |

### Contrat de données à connaître
```ts
flotteDe(config) // -> Classe[]  ex. ['porte_avions','destroyer','destroyer','sous_marin','eclaireur','eclaireur','soutien']
// ordre : 1 principal, puis destroyer, fregate, amphibie, sous_marin, eclaireur, soutien ; plafonné à 8 (les derniers légers sautent)
```
- Un navire a toujours `id` unique et `classe` ; **ne plus supposer une seule instance par classe** (c'était le cas dans `BatailleJoueur`, corrigé). À vérifier dans votre autre version : tout `find((n) => n.classe === …)`, tout `FLOTTE.map(...)` utilisé pour l'interface.
- Pouvoirs spéciaux : seuls `soutien` (sonar, ravitaillement) existe dans le moteur. Les autres nouveaux navires n'ont que des **stats** (provisoires, à équilibrer par parties de bots).
- Mapping avec la maquette : `cuirasse`=BB, `porte_avions`=PA, `destroyer`=DC, `fregate`=FC, `eclaireur`=EC, `soutien`=SO, `amphibie`=NA, `sous_marin`=SM.

### Vérifications faites
`tsc --noEmit` sans erreur ; tests `bataille` + `regles` : 59 verts (dont 7 nouveaux).

---

## 3. B. Maquette 3D v5 : composants nouveaux ou modifiés (`index.html`)

Tout est dans un seul fichier ; les repères ci-dessous sont des **noms de fonctions/constantes** (recherche texte).

### Assets
- `models/optimized/*.glb` (Draco + WebP, noms conservés) et `models/normal/*.glb` (repli) : `carrier`, `destroyer`, `soutien`.
- `draco/` : décodeur Draco de three r128 (`draco_decoder.js`, `.wasm`, `draco_wasm_wrapper.js`), chemin `draco/`.
- Scripts ajoutés : `GLTFLoader.js`, `DRACOLoader.js` (three r128, jsDelivr).

### Système de modèles GLB (`SHIP_MODELS`, `loadShipProto`, `buildShipProto`)
| Élément | Rôle |
|---|---|
| `SHIP_MODELS[classe]` | **Registre** : fichiers (optimisé puis normal), longueur voulue en unités du monde (`len`), côté de la proue (`bow`), ligne de flottaison dans le modèle (`waterline`, en unités du modèle), pièces à retirer (`hide`), matériaux d'équipe (`team`), pièces qui tournent (`spin`), tourelle (`turret`), matériaux lumineux (`lights`). |
| `loadShipProto(clé)` | Charge une fois par classe (optimisé → normal → procédural), puis remplace tous les navires de la classe déjà affichés. |
| `buildShipProto` | Normalise : proue vers **+x**, tribord vers **+z**, flottaison à **y = 0**, longueur = `len`, centré. Retire les cales, crée le pivot de tourelle, **fusionne les maillages fixes par matériau** (10 à 25 appels de rendu par navire au lieu de 80 à 115). |
| `fixGlbMaterial` | Les couleurs glTF (linéaires) sont converties vers le pipeline « couleurs d'écran » de la maquette ; anisotropie des textures. |
| `teamize` | Couleur d'équipe : `M_Team_Color` remplacé par la couleur du camp (porte-avions) ; teinte légère de la coque grise pour les autres. |
| `attachGLB(navire, proto)` | Remplace le modèle procédural d'un navire par le GLB ; ajuste sillage, zone de clic, anneau et écume. |
| `buildShipMesh` (modifié) | Le visuel est dans un groupe `vis` (remplaçable) ; ajoute l'**anneau d'équipe** et l'**écume de coque** ; nouveaux modèles procéduraux **BB** (cuirassé), **EC** (éclaireur), **SO** (soutien) en attendant leurs GLB. |
| Animations (`update3dVisuals`) | Radars du porte-avions en rotation ; **tourelle du destroyer qui vise** la dernière cible tirée ; jets d'écume à l'étrave ; gîte et naufrage. |

**Ajouter un nouveau GLB** (ex. sous-marin) : 1) déposer `models/…/sous_marin.glb` (la version optimisée avec noms conservés : `models/optimized` générée par `gltf-transform` : `flatten`, `join({keepNamed:true})`, `dedup`, `prune`, `textureCompress(webp,90)`, `draco`) ; 2) lire ses dimensions (axe de la proue, flottaison = bas de la bande noire de ligne de flottaison) ; 3) ajouter l'entrée dans `SHIP_MODELS`. Aucun autre code à changer.

### Composition de la flotte
- Constantes : `LIGHT_ORDER`, `FLEET_MAX_TOTAL` (8), `FLEET_MAX_PER_TYPE` (3), `FLEET_PRESETS` (4 modèles : Groupe aéronaval, Flotte Ravensburg standard, Chasse sous-marine, Assaut amphibie), état `fleetConfig`.
- `fleetList(cfg)`, `fleetTotal(cfg)`, `spawnFleetsForTheater()` (réécrit : une liste de classes au lieu de 5 fixes ; ids uniques `Camp-CLASSE-n` ; propriété `tag` = `DC`, `DC1`, `DC2`…), `restartBattleWithFleet()`.
- UI : bouton **Flotte & rôles…** → fenêtre `#fleetModal` (fiches par classe avec vue de dessus + profil du modèle 3D dessinés en 2D par `drawShipSheet`, stats, rôle, spécial, compteurs − / +, choix du principal), construite par `buildFleetModal`, rafraîchie par `refreshSheets` quand un GLB arrive.
- Règle : **1 principal (BB ou PA)** + légers 0–3 par type, **8 navires max**. Mêmes effectifs pour tous les camps (les bots miroir).
- Nouvelles classes (`SHIP_CLASSES`) **BB** Cuirassé, **EC** Éclaireur, **SO** Soutien aux chiffres de la table Ravensburg (PV 185/65/100, torpilles 3/8/4, dégâts 45/14/12, points 3/1/2, allure × 1,3). Métadonnées de présentation dans `SHIP_META` (clé `repo` = code du dépôt). Pouvoir du Soutien : ravitaille les alliés à moins de 9 unités (+50 % de munitions, recharge 20 s) et émet un ping.

### Noms de villes et de mers
- `SEA_NAMES` (par théâtre, lon/lat vérifiés sur les vraies côtes), `rebuildLabels`, `updateLabels` : étiquettes HTML (`#labels`, classes `.lbl.city/.major/.sea`) projetées sur la vue 3D avec **niveau de détail** (grandes villes de loin, petites de près ; mers de loin seulement) ; bouton **Noms : oui/non** ; les noms de mers sont aussi tracés sur le **plan 2D**.

### Qualité 3D (à coût faible)
- **Reflets d'environnement** : `updateEnvironment` génère un cube PMREM depuis le ciel (jour/crépuscule/nuit) appliqué aux navires (`registerEnvMat`, `setShipEnvIntensity`) : vitres et métal reflètent le ciel et le soleil.
- **Éclairage des GLB selon l'ambiance** : `applyShipLights` (feux de navigation et vitres qui s'allument au crépuscule et la nuit).
- Écume autour des coques (`hullFoamMat`), anneau de couleur d'équipe, jets d'étrave, écume du sillage, ombres portées des GLB.
- Dépendances de rendu inchangées (three r128 + bloom HDR).

### Points d'attention pour l'intégration
1. Servir `models/` et `draco/` à côté de la page (mêmes chemins relatifs) ; sinon changer `files` dans `SHIP_MODELS` et `setDecoderPath('draco/')`.
2. Convention d'axes de la maquette : proue +x, haut +y, tribord +z, mer à y = 0 ; angle de cap `heading` = `atan2(dz, dx)` ; échelle : `len` du registre × `cls.baseSz`.
3. Dans une version React Three Fiber : `SHIP_MODELS` et la normalisation (`buildShipProto`) se portent telles quelles dans un hook `useShipProto(classe)` ; `useGLTF(url, true)` gère Draco/WebP nativement avec un three récent.
4. Les couleurs : la maquette n'applique pas de conversion sRGB en sortie ; avec un pipeline moderne (sortie sRGB) **supprimer** `fixGlbMaterial` et la conversion `encoding`.

---

## 4. Ce qui reste provisoire / à décider
- Chiffres et pouvoirs de PA, destroyer, amphibie, sous-marin dans le moteur Ravensburg : à équilibrer.
- GLB manquants : cuirassé, frégate, éclaireur, amphibie, sous-marin (modèles procéduraux en attendant).
- La console 3D du dépôt (port de la maquette) reste à faire : ce lot prépare les données (`flotteDe`, `d.flotte`) et les assets, pas l'écran 3D.
