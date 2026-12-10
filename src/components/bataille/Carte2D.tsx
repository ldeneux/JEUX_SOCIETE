'use client';
import { memo, useEffect, useMemo, useRef, useState, type PointerEvent as PE } from 'react';
import { cheminTerre, obtenirCarte } from '@/lib/jeux/bataille/carte';
import { COULEURS } from '@/lib/jeux/bataille/parametres';
import type { JoueurVue, NavireVue, TorpilleVue } from '@/lib/jeux/bataille/vues';
import css from './bataille.module.css';
import { posNavire, posTorpille } from './horloge';
import { LONGUEUR, Silhouette } from './silhouettes';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Fond : mer et côtes. Rendu une seule fois par carte (la grille est de la donnée, le chemin SVG se déduit). */
const Fond = memo(function Fond({ carteId }: { carteId: string }) {
  const carte = obtenirCarte(carteId);
  const d = useMemo(() => cheminTerre(carte), [carte]);
  return (
    <>
      <defs>
        <radialGradient id="bnMer" cx="50%" cy="50%" r="75%">
          <stop offset="0" stopColor="#0b4a72" />
          <stop offset="1" stopColor="#062a47" />
        </radialGradient>
      </defs>
      <rect className={css.mer} x={-400} y={-400} width={carte.cols + 800} height={carte.rows + 800} />
      <path className={css.terre} d={d} />
    </>
  );
});

export interface Props {
  carteId: string;
  navires: NavireVue[];
  torpilles: TorpilleVue[];
  joueurs: JoueurVue[];
  /** Secondes depuis la dernière diffusion (voir useHorloge). */
  dt: number;
  interactive?: boolean;
  selection?: string | null;
  /** Cercle de portée autour du navire sélectionné. */
  zone?: { rayon: number; mode: 'bouge' | 'tir' } | null;
  /** Marqueur de visée (déjà ramené dans la portée). */
  cible?: { x: number; y: number } | null;
  /** Navires mis en évidence (cibles possibles d'un ravitaillement). */
  surbrillance?: string[];
  /** Demande de cadrage : change `cle` pour recadrer. */
  focus?: { x: number; y: number; zoom: number; cle: number } | null;
  onTap?: (x: number, y: number, navire: string | null) => void;
}

export function Carte2D(p: Props) {
  const carte = useMemo(() => obtenirCarte(p.carteId), [p.carteId]);
  const boite = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [taille, setTaille] = useState({ w: 800, h: 400 });
  const [cam, setCam] = useState({ cx: carte.cols / 2, cy: carte.rows / 2, zoom: 1 });
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const mv = useRef(0);
  const pinch = useRef(0);

  useEffect(() => {
    const el = boite.current;
    if (!el) return;
    const o = new ResizeObserver(() => setTaille({ w: Math.max(1, el.clientWidth), h: Math.max(1, el.clientHeight) }));
    o.observe(el);
    setTaille({ w: Math.max(1, el.clientWidth), h: Math.max(1, el.clientHeight) });
    return () => o.disconnect();
  }, []);

  const cle = p.focus?.cle;
  useEffect(() => {
    if (p.focus) setCam({ cx: p.focus.x, cy: p.focus.y, zoom: p.focus.zoom });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);

  const aspect = taille.w / taille.h;
  const vw = Math.max(carte.cols, carte.rows * aspect) / cam.zoom;
  const vh = vw / aspect;
  const f = clamp(vw / 55, 1, 3.2); // les navires grossissent quand on dézoome, pour rester lisibles
  const joueurDe = useMemo(() => new Map(p.joueurs.map((j) => [j.id, j])), [p.joueurs]);

  const zoomer = (k: number) => setCam((c) => ({ ...c, zoom: clamp(c.zoom * k, 1, 8) }));
  const versCarte = (cx: number, cy: number) => {
    const s = svg.current;
    const m = s?.getScreenCTM();
    if (!s || !m) return { x: 0, y: 0 };
    const pt = s.createSVGPoint();
    pt.x = cx; pt.y = cy;
    const r = pt.matrixTransform(m.inverse());
    return { x: r.x, y: r.y };
  };

  const bas = (e: PE) => {
    if (!p.interactive) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 1) mv.current = 0;
    if (pts.current.size === 2) { const [a, b] = [...pts.current.values()]; pinch.current = Math.hypot(a.x - b.x, a.y - b.y); mv.current = 99; }
  };
  const bouge = (e: PE) => {
    const prev = pts.current.get(e.pointerId);
    if (!p.interactive || !prev) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current > 0) zoomer(d / pinch.current);
      pinch.current = d;
      return;
    }
    mv.current += Math.abs(dx) + Math.abs(dy);
    if (mv.current < 6) return;
    const k = vw / taille.w;
    setCam((c) => ({ ...c, cx: clamp(c.cx - dx * k, 0, carte.cols), cy: clamp(c.cy - dy * k, 0, carte.rows) }));
  };
  const haut = (e: PE) => {
    const etait = pts.current.size;
    pts.current.delete(e.pointerId);
    if (!p.interactive || etait !== 1 || mv.current >= 6) return;
    const { x, y } = versCarte(e.clientX, e.clientY);
    let meilleur: string | null = null;
    let dm = Math.max(2.2, LONGUEUR.fregate * f * 0.55);
    for (const n of p.navires) {
      const q = posNavire(n, p.dt);
      const d = Math.hypot(q.x - x, q.y - y);
      if (d < dm) { dm = d; meilleur = n.id; }
    }
    p.onTap?.(x, y, meilleur);
  };

  const sel = p.selection ? p.navires.find((n) => n.id === p.selection) : undefined;
  const ps = sel ? posNavire(sel, p.dt) : null;

  return (
    <div ref={boite} className={css.carte} onPointerDown={bas} onPointerMove={bouge} onPointerUp={haut} onPointerCancel={haut}
      onWheel={(e) => { if (p.interactive) zoomer(e.deltaY < 0 ? 1.15 : 1 / 1.15); }}>
      <svg ref={svg} viewBox={`${cam.cx - vw / 2} ${cam.cy - vh / 2} ${vw} ${vh}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Carte de la bataille">
        <Fond carteId={p.carteId} />

        {ps && p.zone && <circle className={p.zone.mode === 'tir' ? css.zoneTir : css.zoneBouge} cx={ps.x} cy={ps.y} r={p.zone.rayon} />}
        {ps && p.cible && <line className={css.visee} x1={ps.x} y1={ps.y} x2={p.cible.x} y2={p.cible.y} />}
        {p.cible && (
          <g transform={`translate(${p.cible.x} ${p.cible.y})`} stroke="#fff" strokeWidth=".3" fill="none">
            <circle r={0.9 * f * 0.7} />
            <path d={`M${-1.6 * f * 0.7} 0H${1.6 * f * 0.7}M0 ${-1.6 * f * 0.7}V${1.6 * f * 0.7}`} />
          </g>
        )}

        {p.torpilles.map((q) => {
          const t = posTorpille(q, p.dt);
          const r = 0.55 * Math.max(1, f * 0.6);
          return (
            <g key={q.id}>
              <line x1={t.x - q.dx * 2.4} y1={t.y - q.dy * 2.4} x2={t.x} y2={t.y} stroke="#fff3b0" strokeWidth={r * 0.8} strokeLinecap="round" opacity=".7" />
              <circle cx={t.x} cy={t.y} r={r} fill="#fff3b0" />
            </g>
          );
        })}

        {p.navires.map((n) => {
          const q = posNavire(n, p.dt);
          const j = joueurDe.get(n.joueurId);
          const couleur = COULEURS[(j?.couleur ?? 0) % COULEURS.length];
          const L = LONGUEUR[n.classe] * f;
          const exp = n.expose - p.dt;
          const bw = Math.max(3.2, L * 0.9);
          return (
            <g key={n.id} transform={`translate(${q.x} ${q.y})`}>
              {exp > 0 && <circle className={css.anneau} r={L * 0.8} />}
              {j?.allie && <circle r={L * 0.72} fill="none" stroke="#6fe3ff" strokeWidth=".3" strokeDasharray="1 .8" />}
              {p.selection === n.id && <circle r={L * 0.78} fill="none" stroke="#f2b84b" strokeWidth=".45" />}
              {p.surbrillance?.includes(n.id) && <circle r={L * 0.85} fill="rgba(76,217,100,.18)" stroke="#4cd964" strokeWidth=".4" />}
              <g transform={`rotate(${(n.cap * 180) / Math.PI})`}><Silhouette classe={n.classe} couleur={couleur} echelle={f} /></g>
              <g transform={`translate(${-bw / 2} ${-L * 0.5 - 1.5 * Math.max(1, f * 0.6)})`}>
                <rect width={bw} height={0.7 * Math.max(1, f * 0.7)} rx=".2" fill="rgba(0,0,0,.65)" />
                <rect width={(bw * n.pv) / 100} height={0.7 * Math.max(1, f * 0.7)} rx=".2" fill={n.pv > 50 ? '#4cd964' : n.pv > 25 ? '#ffcc00' : '#ff3b30'} />
              </g>
            </g>
          );
        })}
      </svg>
      {p.interactive && (
        <div className={css.boutonsCarte}>
          <button type="button" aria-label="Zoom avant" onClick={() => zoomer(1.4)}>＋</button>
          <button type="button" aria-label="Zoom arrière" onClick={() => zoomer(1 / 1.4)}>－</button>
          <button type="button" aria-label="Voir toute la carte" onClick={() => setCam({ cx: carte.cols / 2, cy: carte.rows / 2, zoom: 1 })}>Tout</button>
        </div>
      )}
    </div>
  );
}
