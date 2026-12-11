'use client';
import { useEffect, useState } from 'react';

/** Secondes restantes, décomptées à l'écran entre deux diffusions (le serveur donne la valeur au moment de la vue). */
export function useDecompte(cle: unknown, restant: number): number {
  const [ecoule, setEcoule] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    setEcoule(0);
    const i = setInterval(() => setEcoule((performance.now() - t0) / 1000), 250);
    return () => clearInterval(i);
  }, [cle]);
  return Math.max(0, restant - ecoule);
}

export const PHASE_LIBELLE = { recolte: '1. Récolte & Équilibre', marche: '2. Marché Route de la Soie', expansion: '3. Expansion & Aménagements', fin: '4. Fin de tour' } as const;
export const ICONE_TYPE: Record<string, string> = { Communauté: '🏘️', Guide: '🧭', Aménagement: '🏗️', Ressource: '📦', Réserve: '🌳', Espèce: '🦌' };
export const couleurEquilibre = (e: number) => (e < 35 ? '#ef4444' : e < 60 ? '#f59e0b' : '#22c55e');
