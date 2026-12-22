'use client';

import { lazy, Suspense, useCallback, useState, type ReactNode } from 'react';
import s from './regles.module.css';
import { DECKS, type CodeJeu } from './decks';
import type { Diaporama } from './types';

// Le lecteur et le contenu ne sont téléchargés qu'à la première ouverture (ou au survol du bouton).
const ReglesModal = lazy(() => import('./ReglesModal'));

export interface BoutonReglesProps {
  /** Code du jeu à afficher (voir decks/index.ts). */
  jeu: CodeJeu;
  /** Libellé du bouton. */
  children?: ReactNode;
  /** Classe(s) du bouton : par défaut, un style discret compatible avec le thème sombre. Passez par ex. « btn » pour reprendre les boutons du site. */
  className?: string;
  /** Diapositive affichée à l'ouverture (id de diapo). */
  diapoInitiale?: string;
  /** Libellé accessible (et infobulle) quand le bouton n'a qu'une icône. */
  etiquette?: string;
}

/** Bouton « Règle du jeu » : ouvre la modale de présentation du jeu. À placer à côté du bouton qui lance la partie. */
export function BoutonRegles({ jeu, children = '📖 Règle du jeu', className, diapoInitiale, etiquette }: BoutonReglesProps) {
  const [ouvert, setOuvert] = useState(false);
  const [deck, setDeck] = useState<Diaporama | null>(null);
  const [erreur, setErreur] = useState(false);

  const precharger = useCallback(() => {
    void import('./ReglesModal');
    void DECKS[jeu]().then(setDeck).catch(() => setErreur(true));
  }, [jeu]);

  const ouvrir = () => { setErreur(false); setOuvert(true); if (!deck) precharger(); };

  return (
    <>
      <button
        type="button" className={className ?? s.declencheur}
        aria-haspopup="dialog" aria-label={etiquette} title={etiquette} onClick={ouvrir} onPointerEnter={() => { if (!deck) precharger(); }} onFocus={() => { if (!deck) precharger(); }}
      >
        {children}
      </button>
      {ouvert && erreur && <p role="alert" style={{ color: '#f0a8a3', fontSize: '.85rem' }}>Impossible de charger la règle du jeu. Réessaie.</p>}
      {ouvert && deck && (
        <Suspense fallback={null}>
          <ReglesModal diaporama={deck} ouvert={ouvert} onFermer={() => setOuvert(false)} diapoInitiale={diapoInitiale} />
        </Suspense>
      )}
    </>
  );
}

export default BoutonRegles;
