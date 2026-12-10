'use client';
import { useEffect, useState } from 'react';
import { PARAMS } from '@/lib/jeux/bataille/parametres';
import type { NavireVue, TorpilleVue } from '@/lib/jeux/bataille/vues';

/**
 * Secondes écoulées depuis la dernière diffusion (`cle` change à chaque nouvelle vue), rafraîchies ~30 fois par seconde.
 * Le serveur n'envoie que des ordres et des trajectoires rectilignes : l'écran anime lui-même le mouvement entre deux diffusions.
 */
export function useHorloge(cle: unknown): number {
  const [dt, setDt] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    let dernier = 0;
    let raf = 0;
    const boucle = (t: number) => {
      if (t - dernier > 33) { dernier = t; setDt(Math.min(15, (performance.now() - t0) / 1000)); }
      raf = requestAnimationFrame(boucle);
    };
    setDt(0);
    raf = requestAnimationFrame(boucle);
    return () => cancelAnimationFrame(raf);
  }, [cle]);
  return dt;
}

export function posNavire(n: NavireVue, dt: number): { x: number; y: number } {
  if (!n.mouv) return { x: n.x, y: n.y };
  const s = Math.min(dt, n.mouv.reste);
  return { x: n.x + n.mouv.vx * s, y: n.y + n.mouv.vy * s };
}

export function posTorpille(q: TorpilleVue, dt: number): { x: number; y: number } {
  const s = Math.min(dt * PARAMS.torpille.vitesse, Math.max(0, q.restant));
  return { x: q.x + q.dx * s, y: q.y + q.dy * s };
}
