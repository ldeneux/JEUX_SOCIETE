'use client';
import { useEffect, useRef, useState, type PointerEvent as PE } from 'react';
import css from '../bataille.module.css';
import type { Props } from '../Carte2D';
import { Scene3D } from './scene3d';

type Pt = { x: number; y: number };

/**
 * Carte 3D de la Bataille navale : mêmes propriétés que `Carte2D` (voir ce fichier), même comportement de saisie
 * (glisser = déplacer, pincer / molette = zoom, toucher = viser ou choisir un navire). Clic droit ou Maj + glisser = tourner.
 * Si WebGL n'est pas disponible, `onEchec` est appelé : le parent revient à la carte 2D.
 */
export default function Carte3D(p: Props & { onEchec?: () => void }) {
  const boite = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const etiq = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene3D | null>(null);
  const pts = useRef(new Map<number, Pt>());
  const pinch = useRef(0);
  const mv = useRef(0);
  const tourne = useRef(false);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    const c = canvas.current, b = boite.current;
    if (!c || !b) return;
    let s: Scene3D;
    try {
      const tactile = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
      s = new Scene3D(c, p.carteId, {
        qualite: tactile ? 'basse' : 'haute',
        etiquettes: etiq.current,
        classes: { ville: css.lblVille, villeMajeure: `${css.lblVille} ${css.lblMajeure}`, mer: css.lblMer },
      });
    } catch (e) {
      console.warn('Vue 3D indisponible, retour à la carte 2D', e);
      p.onEchec?.();
      return;
    }
    scene.current = s;
    const taille = () => { const r = b.getBoundingClientRect(); s.redimensionner(r.width, r.height, window.devicePixelRatio || 1); };
    taille();
    const ro = new ResizeObserver(taille);
    ro.observe(b);
    s.demarrer();
    setPret(true);
    return () => { ro.disconnect(); s.dispose(); scene.current = null; setPret(false); };
    // La scène est recréée seulement si la carte change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.carteId]);

  // Données de jeu : envoyées à la scène à chaque rendu (peu coûteux : aucune création d'objet tant que rien ne change).
  useEffect(() => {
    const s = scene.current;
    if (!s) return;
    s.cinema = !p.interactive;
    s.maj({ navires: p.navires, torpilles: p.torpilles, joueurs: p.joueurs, dt: p.dt, selection: p.selection ?? null, zone: p.zone ?? null, cible: p.cible ?? null, surbrillance: p.surbrillance });
  });

  const cle = p.focus?.cle;
  useEffect(() => {
    if (p.focus) scene.current?.cadrer(p.focus.x, p.focus.y, p.focus.zoom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, pret]);

  const bas = (e: PE) => {
    if (!p.interactive) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    tourne.current = e.button === 2 || e.shiftKey;
    if (pts.current.size === 1) mv.current = 0;
    if (pts.current.size === 2) { const [a, b] = [...pts.current.values()]; pinch.current = Math.hypot(a.x - b.x, a.y - b.y); mv.current = 99; }
  };
  const bouge = (e: PE) => {
    const prev = pts.current.get(e.pointerId);
    const s = scene.current;
    if (!p.interactive || !prev || !s) return;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current > 0) s.zoomer(pinch.current / d);
      pinch.current = d;
      return;
    }
    mv.current += Math.abs(dx) + Math.abs(dy);
    if (mv.current < 6) return;
    if (tourne.current) { s.tourner(-dx * 0.006); s.incliner(dy * 0.004); } else s.deplacerPixels(dx, dy);
  };
  const haut = (e: PE) => {
    const etait = pts.current.size;
    pts.current.delete(e.pointerId);
    const s = scene.current;
    if (!p.interactive || !s || etait !== 1 || mv.current >= 6) return;
    const r = (e.currentTarget as Element).getBoundingClientRect();
    const q = s.pick(e.clientX - r.left, e.clientY - r.top);
    p.onTap?.(q.x, q.y, q.navire);
  };

  return (
    <div ref={boite} className={css.carte} onPointerDown={bas} onPointerMove={bouge} onPointerUp={haut} onPointerCancel={haut}
      onContextMenu={(e) => e.preventDefault()}
      onWheel={(e) => { if (p.interactive) scene.current?.zoomer(e.deltaY < 0 ? 1 / 1.15 : 1.15); }}>
      <canvas ref={canvas} aria-label="Carte 3D de la bataille" role="img" />
      <div ref={etiq} className={css.etiquettes} />
      {p.interactive && (
        <div className={css.boutonsCarte}>
          <button type="button" aria-label="Zoom avant" onClick={() => scene.current?.zoomer(1 / 1.4)}>＋</button>
          <button type="button" aria-label="Zoom arrière" onClick={() => scene.current?.zoomer(1.4)}>－</button>
          <button type="button" aria-label="Voir toute la carte" onClick={() => scene.current?.tout()}>Tout</button>
          <button type="button" aria-label="Tourner à gauche" onClick={() => scene.current?.tourner(-0.4)}>↺</button>
          <button type="button" aria-label="Tourner à droite" onClick={() => scene.current?.tourner(0.4)}>↻</button>
          <button type="button" aria-label="Vue inclinée ou de dessus" onClick={() => scene.current?.basculerInclinaison()}>Vue</button>
        </div>
      )}
    </div>
  );
}
