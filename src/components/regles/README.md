# Module « Règle du jeu »

Fenêtre modale façon présentation PowerPoint : chapitres, navigation clavier / tactile, **mode diaporama** plein écran avec lecture automatique.
Le module est **autonome** : le lecteur n'importe que React, le contenu d'un jeu est un simple fichier de données.

## Utilisation

```tsx
import { BoutonRegles } from '@/components/regles';

<Link href="/console" className="btn btn-or">Mener l’enquête</Link>
<BoutonRegles jeu="cluedo" className="btn" />      {/* à côté du bouton qui lance le jeu */}
```

- `jeu` : code du jeu (voir `decks/index.ts`). `className` : classes du bouton (par défaut un style discret intégré). Enfant : libellé (« 📖 Règle du jeu »).
- Le lecteur et le contenu sont chargés **à la première ouverture** (ou au survol du bouton) : rien d'alourdi sur la page d'accueil.
- Usage sans bouton : `<ReglesModal diaporama={deck} ouvert={ouvert} onFermer={…} diapoInitiale="plateau/carte" />`.

## Raccourcis

`←` `→` `↑` `↓` `PageUp` `PageDown` naviguer · `Début` `Fin` · `P` lancer / mettre en pause le diaporama · `Échap` quitter le diaporama, puis fermer. Glisser horizontalement sur mobile.

## Ajouter un jeu

1. Créer `decks/<jeu>.ts` qui exporte un `Diaporama` (voir `types.ts`).
2. Ajouter une ligne dans `decks/index.ts` (et le code dans `CodeJeu`).
3. Placer `<BoutonRegles jeu="<jeu>" />` à côté du bouton de lancement.

Types de diapositives : `couverture`, `texte` (paragraphes, points, citation, image), `etapes`, `grille`, `galerie` (vignettes ; `forme: 'carte'` pour afficher des cartes entières en portrait 2:3), `tableau`, `chiffres`, `carte` (carte du monde avec routes), `final`.

## Fichiers

| Fichier | Rôle |
|---|---|
| `ReglesModal.tsx` | lecteur (modale, plan des chapitres, diaporama, accessibilité) |
| `BoutonRegles.tsx` | bouton d'ouverture, chargement paresseux |
| `regles.module.css` | styles scopés, thème sombre doré (lit `--or`, `--texte`, `--bord`, `--titre` du site s'ils existent) |
| `types.ts` | format des diaporamas |
| `decks/cluedo.ts` | texte de la règle du Cluedo : Les Archives du Temps |
| `decks/cluedo-donnees.ts` | données extraites du jeu (cartes, lieux, témoins, carte), sans import du jeu |
| `decks/loupgarou.ts` | texte de la règle des Loups-Garous : Édition Ravensburg |
| `decks/loupgarou-donnees.ts` | les 29 rôles (nom, camp, résumé, image), sans import du jeu |
| `regles.test.tsx` | structure, images présentes, synchronisation avec `archives/donnees.ts` |

## Intégrer dans une autre version

Copier le dossier `src/components/regles/` ; il suppose seulement React 18+ et un bundler gérant les CSS Modules (Next.js). Les images viennent de `public/archives/…` : garder les mêmes chemins ou adapter `cluedo-donnees.ts`. Si les cartes du jeu changent, mettre à jour `cluedo-donnees.ts` (le test `regles.test.tsx` signale tout écart).

Accessibilité : `role="dialog"`, focus piégé et rendu au bouton, annonce de la diapositive (`aria-live`), `prefers-reduced-motion` respecté, cibles tactiles ≥ 44 px.
