# Add-on « Jeu de couple » (18+) + gages du UNO pris dans la liste

Le tableur (225 cartes) vit dans Supabase ; la carte (marine/or) se dessine seule depuis la base.
**Les gages du UNO mode adulte sont désormais des cartes de cette liste, affichées en carte.**

## 1. Le jeu de couple (nouveaux fichiers, à copier aux mêmes chemins)
| Fichier | Rôle |
|---|---|
| `supabase/migrations/20260110000000_jeu_couple.sql` | Tables `jeux.couple_cartes`, `couple_lieux`, `couple_accessoires` (RLS : serveur seul) |
| `supabase/seed_couple.sql` | 225 cartes + 9 lieux + 6 accessoires (upsert, rejouable) |
| `scripts/import-couple.ts` | Régénère le seed depuis une nouvelle version du .xlsx |
| `src/lib/couple/` | Types, intensité (★) par tag |
| `src/app/api/couple/cartes/route.ts` | API : `?code=`, `?categorie=`, `?lieu=`, `?max=`, `?exclure=`, `?hasard=1&n=` |
| `src/components/couple/` | `CarteCouple` (carte 2320×1360), `CarteCoupleMobile` (téléphone), `GageCarte` (gage → carte) |
| `src/app/couple/` | Page `/couple` : porte 18+, filtres, tirage, parcours |

## 2. Les gages du UNO (fichiers existants modifiés)
Copiez d'abord les nouveaux fichiers du §1, puis, à la racine du projet :
```
node appliquer_gages_couple.mjs
npx tsc --noEmit
```
Le script modifie 10 fichiers existants par remplacements ciblés (comme `appliquer_pnj.mjs`) : il fonctionne en CRLF comme en LF, peut être relancé sans risque, et signale tout repère introuvable sans toucher au fichier. 
Fonctionnement :
- À la création d'une partie en **mode adulte** (Ctrl+Maj+H dans le menu), le serveur lit en base les cartes actives d'intensité ≤ **« Gages : intensité maximale »** (nouvelle option cachée, **3 par défaut**), et les met dans la config (`gagesCouple`, liste de codes).
- Le perdant de chaque manche reçoit une carte ; elles ne se répètent pas avant d'avoir toutes été vues.
- **Console** : la carte complète. **Téléphone** : version lisible de la même carte, avec « C'est fait ✓ ».
- Si la table est vide ou absente, le UNO retombe sur les anciens gages (`GAGES`) : rien ne casse.
- Test : `src/lib/jeux/cartes/adulte-couple.test.ts`.

## Mise en route
0. `npm i -D read-excel-file@9.3.29` (script d'import ; sinon `tsc` échoue sur `scripts/import-couple.ts`). Ne copiez que les dossiers `src/`, `supabase/`, `scripts/` et le fichier `.mjs` : jamais le dossier `couple-addon` entier à la racine du projet (tsc compilerait aussi `couple-addon/`).
1. Supabase → SQL editor : migration, puis `seed_couple.sql`.
2. Photos dans `public/cartes/cartes/` : `PF01.webp`, `PF02.webp`… (sans photo : fond avec le code).
3. `node appliquer_gages_couple.mjs`, puis `git push` : Vercel déploie. Aucune variable d'environnement nouvelle.
4. Optionnel : lien `/couple` dans `Nav.tsx`.

## Nouvelle version du tableur
```
npm i -D read-excel-file@9.3.29
npx tsx scripts/import-couple.ts jeu-couple-v7.xlsx > supabase/seed_couple.sql
```
puis recoller le seed dans Supabase. Colonne facultative « Intensité » (1–5) dans la feuille Cartes : prioritaire. (`exceljs` ne lit pas ce fichier : d'où cette librairie.)

## Points à connaître
- **Étoiles** : absentes du tableur, déduites du « Tag limite » (`src/lib/couple/intensite.ts`) ; ajustables aussi en base.
- La route `/api/couple/cartes` est publique côté serveur (comme le reste de l'appli) ; la porte 18+ n'est pas une vérification d'âge.
