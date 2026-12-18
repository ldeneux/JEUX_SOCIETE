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
- La console et la page joueur utilisent maintenant la vue 3D (section 6) ; restent à porter les ports, phares, routes, la nuit et l'animation de naufrage.

---

## 5. Correctifs Eldoria (carte mise en avant)

| Fichier | Modification |
|---|---|
| `src/components/biomes/BiomesJoueur.tsx` | `ArtCarte` est maintenant **exporté** et corrigé. **Bug 1 (la carte I24 disparaît après être passé par une carte sans image)** : l'état « image introuvable » était un simple booléen conservé d'une carte à l'autre ; après l'échec de I68, le composant restait bloqué sur le cadre de secours quand on revenait sur I24 (il fallait rafraîchir). Il mémorise désormais le **code de la carte** en échec et recharge l'image (`key={c.code}`) à chaque changement de carte. **Qualité** : clic sur la carte = version **agrandie** (portail plein écran, Échap ou clic pour fermer) qui affiche l'image source 1024×1536 à sa taille réelle ; `decoding="async"`. |
| `src/components/biomes/hud.css` | Carte mise en avant plus grande : colonne 245 → 300 px, `max-width` 240 → 300 px, ratio 2/3,05 → **2/3** (le ratio réel des cartes, plus de rognage). |
| `public/eldoria/cartes/I24.webp` | Ajout de ton fichier 1024×1536 (absent de l'archive reçue). |

À savoir : les 4 cartes présentes dans l'archive (`H24`, `H68`, `M19`, `R5`) font **420×630** : trop petites pour un écran haute définition, d'où une qualité « moyenne ». Remplace-les par des versions **1024×1536** comme `I24.webp` (109 Ko environ en WebP).
Vérification : test temporaire sous jsdom (échec d'image sur une carte, puis retour sur I24 : l'image revient ; clic = agrandi ; Échap = fermé), non ajouté au dépôt car `jsdom` et `@testing-library/react` ne sont pas dans les dépendances.

---

## 6. Vue 3D dans la console et la page joueur (remplace la carte 2D)

Ce lot branche enfin la 3D sur les écrans : la **console** (TV) et la **page joueur** affichent maintenant une carte 3D (terrain, mer, ciel, navires GLB, torpilles, effets, noms de villes et de mers). La carte 2D est conservée : en secours (WebGL absent) et au choix du joueur (bouton **2D / 3D**, préférence mémorisée sur l'appareil).

**Principe : la grille du jeu reste la seule vérité.** Le terrain 3D est déduit de la grille de la carte (terre / mer) ; rien n'est lu ailleurs. Les positions, caps, PV, torpilles et joueurs viennent des mêmes `NavireVue` / `TorpilleVue` / `JoueurVue` que `Carte2D`, avec la même extrapolation (`posNavire`, `posTorpille` de `horloge.ts`).

### Nouveaux fichiers
| Fichier | Rôle |
|---|---|
| `src/components/bataille/CarteBataille.tsx` | **Point d'entrée** : choisit 3D (chargée à la demande, `ssr: false`) ou 2D ; bouton 2D/3D ; mêmes propriétés que `Carte2D` (type `Props` de `Carte2D.tsx`). |
| `src/components/bataille/carte3d/Carte3D.tsx` | Composant React : crée/détruit la scène, envoie les données à chaque rendu, gère les gestes (glisser = déplacer, pincer / molette = zoom, toucher = choisir ou viser, clic droit ou Maj + glisser = tourner) et les boutons ＋ － Tout ↺ ↻ Vue. Appelle `onEchec` si WebGL est indisponible. |
| `carte3d/scene3d.ts` | Classe `Scene3D` : caméra orbitale, éclairage, boucle de rendu, navires, torpilles, zone de portée, ligne et marque de visée, sélection par pixel (`pick`), noms. Mode « télé » de la console : la caméra dérive lentement (`cinema`). |
| `carte3d/terrain.ts` | Relief et mer déduits de la grille : distance à la côte, plateau continental, vraies chaînes de montagnes (`geo.ts`), couleurs par altitude, détail procédural, texture de profondeur pour l'écume. |
| `carte3d/eau.ts` | Ciel (dôme + soleil) et mer (shader : vagues, reflets, profondeur, écume côtière). |
| `carte3d/modeles.ts` | Registre `MODELES_GLB` (porte-avions, destroyer, soutien), chargement Draco/WebP avec **repli sur la version non compressée**, normalisation (longueur 1, proue +x, flottaison y = 0), fusion des maillages fixes par matériau, couleur d'équipe, radars et tourelle. |
| `carte3d/visuel-simple.ts` | Modèles simplifiés faits en code pour les classes sans GLB (cuirassé, frégate, éclaireur, amphibie, sous-marin) et pendant le chargement d'un GLB. |
| `carte3d/navires.ts` | `NavireObj` : modèle, sillage, écume de coque, anneaux (sélection, surbrillance, allié, exposé), barre de vie, roulis, radars qui tournent, tourelle qui vise. |
| `carte3d/effets.ts` | Particules (fumée des navires avariés, feu, éclaboussures, écume des sillages, bulles de torpilles) et explosions. Une torpille qui disparaît près d'un navire = explosion ; sinon éclaboussure. |
| `carte3d/geo.ts` | Villes, mers et chaînes de montagnes de la Méditerranée (lon/lat) et conversion `versCase`. |
| `carte3d/carte3d.test.ts` | 8 tests : cohérence terrain/grille (toutes les cases), hauteurs bornées, maillage, projection, création et nettoyage des navires et torpilles, sélection au pixel, caméra. Rendu WebGL simulé sous Node. |
| `public/bataille/draco/` | Décodeur Draco (3 fichiers, à servir tel quel). |
| `public/bataille/modeles/normal/*.glb` | GLB non compressés (repli). |

### Fichiers modifiés
| Fichier | Modification |
|---|---|
| `src/components/bataille/PlateauBataille.tsx` | `Carte2D` → `CarteBataille` (console, sans interaction : caméra « télé »). |
| `src/components/bataille/BatailleJoueur.tsx` | `Carte2D` → `CarteBataille` (page joueur, avec interaction). |
| `src/components/bataille/bataille.module.css` | Styles du conteneur, du canevas, du bouton 2D/3D et des noms (`.carteBN`, `.basculeVue`, `.etiquettes`, `.lblVille`, `.lblMajeure`, `.lblMer`). |
| `package.json` / `package-lock.json` | Nouvelles dépendances : `three` et `@types/three`. |
| `docs/bataille-navale/INTEGRATION.md` | Mention de la 3D mise à jour. |

### Choix techniques à connaître
- **Couleurs** : la vue travaille en « couleurs d'écran » (`ColorManagement` désactivé, sortie linéaire) : la palette a été réglée ainsi ; les couleurs des GLB sont converties à la lecture. Ne pas activer la gestion des couleurs de three sans reprendre palette et shaders.
- **Lumières** : intensités = anciens réglages × π (lumières physiques de three récent).
- **Qualité** : appareil tactile = qualité « basse » (pas d'ombres, maillage plus léger, 1,5 pixel par pixel écran maximum) ; ordinateur / TV = « haute » (ombres, antialiasing).
- **Taille des navires** : longueur = `LONGUEUR[classe]` cases, agrandie quand on dézoome (comme la 2D).
- **Pas de nouvelle donnée serveur** : aucune modification du moteur, des vues ni de la base pour la 3D.
- Non repris pour l'instant : ports, phares et routes, nuit, fumée de naufrage (les navires coulés disparaissent des vues).

### Ajouter ou remplacer un modèle GLB
1. Déposer le fichier dans `public/bataille/modeles/` (optimisé) et sa version non compressée dans `modeles/normal/`.
2. Ajouter une entrée dans `MODELES_GLB` (`modeles.ts`) : côté de la proue (`proue`), hauteur de la ligne de flottaison dans le fichier (`flottaison`), matériaux d'équipe, radars, tourelle.
3. Rien d'autre : le navire passe du modèle simplifié au GLB dès qu'il est chargé.

### Vérifications faites
`tsc --noEmit` sans erreur ; `next build` de production réussi ; 8 tests 3D ; **prototypes GLB vérifiés avec les vrais fichiers** (longueur 1, centrés, flottaison à 0, tourelle du destroyer vers l'avant, mât du porte-avions à tribord et à l'arrière). **Non vérifié** : le rendu WebGL dans un vrai navigateur et le décodage Draco (aucun GPU ici) : en cas de souci de décodeur, la version non compressée prend le relais, puis le modèle simplifié.

---

## 7. Nouveau jeu : jeux de cartes (lot UNO)

Le lot `jeux-de-cartes-lot.zip` a été intégré tel quel (dossiers copiés + les 6 diffs appliqués sans conflit) : `src/lib/jeux/uno/`, `src/lib/jeux/cartes/`, `src/components/cartes/`, `public/cartes/`, `supabase/migrations/20260109000000_jeux_de_cartes.sql`, `scripts/simuler-uno.ts`, `docs/cartes/` ; modifiés : `src/lib/jeux/registre.ts`, `src/app/page.tsx` (bannière), `src/app/console/page.tsx` (menu de création), `src/app/console/[code]/page.tsx`, `src/app/jouer/[code]/page.tsx`, `package.json` (script `sim:uno`).
**À faire de ton côté : exécuter la migration SQL `20260109000000_jeux_de_cartes.sql` sur Supabase.** Vérifié : typage sans erreur, 38 tests UNO verts, simulation d'équité (`npm run sim:uno`) correcte.
