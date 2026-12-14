'use client';
import { useEffect, useState } from 'react';

/** Secondes restantes, décomptées à l'écran entre deux diffusions du serveur. */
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
