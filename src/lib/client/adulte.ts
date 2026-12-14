'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Révèle l'option « Adulte » avec Ctrl + Maj + H (même combinaison pour la masquer de nouveau).
 * L'option se masque aussi d'elle-même dès que `cle` change (autre jeu choisi, retour au menu) ou que la page est quittée.
 * `surMasque` est appelé à chaque masquage : on y remet l'option à « désactivée ».
 * Attention : ce n'est pas une vérification d'âge, seulement une façon de ne pas montrer l'option.
 */
/** La combinaison secrète : Ctrl + Maj + H. */
export const estCombinaisonAdulte = (e: { ctrlKey: boolean; shiftKey: boolean; key: string }) => e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'h';

export function useAdulteSecret(cle: unknown, surMasque?: () => void): boolean {
  const [visible, setVisible] = useState(false);
  const rappel = useRef(surMasque);
  rappel.current = surMasque;
  useEffect(() => { setVisible(false); }, [cle]);
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (estCombinaisonAdulte(e)) { e.preventDefault(); setVisible((v) => !v); }
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, []);
  useEffect(() => { if (!visible) rappel.current?.(); }, [visible]);
  return visible;
}
