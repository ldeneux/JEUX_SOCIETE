'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BIOMES, HAUTEUR_CARTE, LARGEUR_CARTE, TERRITOIRES, TERRITOIRE_DU_PAYS, TERRITOIRE_PAR_ID } from '@/lib/jeux/eldoria/monde';
import type { TerritoireVue } from '@/lib/jeux/biomes/vues';
import css from './biomes.module.css';

interface DonneesCarte { largeur: number; hauteur: number; pays: { code: string; nom: string; d: string }[]; routes: number[][] }
let cache: Promise<DonneesCarte> | null = null;
const charger = (): Promise<DonneesCarte> => (cache ??= fetch('/eldoria/mappemonde.json').then((r) => r.json() as Promise<DonneesCarte>));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * Mappemonde d'Eldoria, commune au téléphone et à la console. Les territoires libres gardent la teinte de leur biome (look de la maquette) ;
 * un territoire conquis prend la couleur de son peuple. Les territoires menacés clignotent en rouge.
 */
export function CarteBiomes({ territoires, selection, onSelect, valides, interactive, etiquettes = 'utiles', plein }: {
  territoires: TerritoireVue[];
  selection?: string | null;
  onSelect?: (id: string) => void;
  /** Territoires où l'action en cours est possible (contour jaune). */
  valides?: Set<string>;
  /** Zoom et déplacement (téléphone). */
  interactive?: boolean;
  etiquettes?: 'tous' | 'utiles';
  /** Remplit son conteneur (console) au lieu de garder le ratio de la mappemonde. */
  plein?: boolean;
}) {
  const [donnees, setDonnees] = useState<DonneesCarte | null>(null);
  const [cam, setCam] = useState({ x: LARGEUR_CARTE / 2, y: HAUTEUR_CARTE / 2, zoom: 1 });
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const bouge = useRef(0);
  const pince = useRef(0);
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => { let vivant = true; charger().then((d) => vivant && setDonnees(d)).catch(() => undefined); return () => { vivant = false; }; }, []);
  const parId = useMemo(() => new Map(territoires.map((t) => [t.id, t])), [territoires]);

  const w = LARGEUR_CARTE / cam.zoom;
  const h = HAUTEUR_CARTE / cam.zoom;
  const vx = clamp(cam.x - w / 2, 0, LARGEUR_CARTE - w);
  const vy = clamp(cam.y - h / 2, 0, HAUTEUR_CARTE - h);
  const zoomer = (k: number) => setCam((c) => ({ ...c, zoom: clamp(c.zoom * k, 1, 5) }));

  if (!donnees) return <div className={css.carte} role="status" style={{ display: 'grid', placeItems: 'center' }}>Chargement de la mappemonde…</div>;

  const tap = (id: string) => { if (bouge.current < 6) onSelect?.(id); };
  return (
    <div className={`${css.carte}${plein ? ` ${css.plein}` : ''}`} ref={boite}
      onPointerDown={(e) => { if (!interactive) return; pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pts.current.size === 1) bouge.current = 0; if (pts.current.size === 2) { const [a, b] = [...pts.current.values()]; pince.current = Math.hypot(a.x - b.x, a.y - b.y); bouge.current = 99; } }}
      onPointerMove={(e) => {
        const p = pts.current.get(e.pointerId);
        if (!interactive || !p) return;
        const dx = e.clientX - p.x; const dy = e.clientY - p.y;
        pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.current.size === 2) { const [a, b] = [...pts.current.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pince.current) zoomer(d / pince.current); pince.current = d; return; }
        bouge.current += Math.abs(dx) + Math.abs(dy);
        if (bouge.current < 6) return;
        const k = w / (boite.current?.clientWidth || 1);
        setCam((c) => ({ ...c, x: c.x - dx * k, y: c.y - dy * k }));
      }}
      onPointerUp={(e) => { pts.current.delete(e.pointerId); }} onPointerCancel={(e) => { pts.current.delete(e.pointerId); }} onPointerLeave={(e) => { pts.current.delete(e.pointerId); }}
      onWheel={(e) => { if (interactive) zoomer(e.deltaY < 0 ? 1.2 : 1 / 1.2); }}>
      <svg viewBox={`${vx} ${vy} ${w} ${h}`} role="img" aria-label="Mappemonde d’Eldoria : 24 territoires, libres ou conquis">
        <defs>
          <radialGradient id="bio-ocean" cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor="#12304d" /><stop offset="100%" stopColor="#050b14" /></radialGradient>
        </defs>
        <rect x={0} y={0} width={LARGEUR_CARTE} height={HAUTEUR_CARTE} fill="url(#bio-ocean)" />
        {donnees.pays.filter((p) => !TERRITOIRE_DU_PAYS[p.code]).map((p) => <path key={p.code} d={p.d} className={css.neutre} />)}
        {donnees.pays.filter((p) => TERRITOIRE_DU_PAYS[p.code]).map((p) => {
          const id = TERRITOIRE_DU_PAYS[p.code];
          const t = parId.get(id);
          const fond = t?.couleur ?? BIOMES[TERRITOIRE_PAR_ID[id].biome].couleur;
          return (
            <path key={p.code} d={p.d} fill={fond} fillOpacity={t?.proprio ? 0.74 : 0.26}
              className={`${css.pays}${selection === id ? ` ${css.choisi}` : ''}${valides?.has(id) ? ` ${css.valide}` : ''}`} onClick={() => tap(id)}>
              <title>{`${TERRITOIRE_PAR_ID[id].nom} — ${p.nom}`}</title>
            </path>
          );
        })}
        <g>{donnees.routes.map((r, i) => <line key={i} x1={r[0]} y1={r[1]} x2={r[2]} y2={r[3]} className={css.route} />)}</g>
        <g>
          {TERRITOIRES.map((def) => {
            const t = parId.get(def.id);
            if (!t) return null;
            const [x, y] = def.ancre;
            const utile = !!t.proprio || selection === def.id || valides?.has(def.id) || t.menace;
            return (
              <g key={def.id} transform={`translate(${x} ${y})`} className={css.pion} onClick={() => tap(def.id)}>
                {t.menace && <circle r="19" className={css.menace} />}
                <circle r="12.5" fill={t.couleur ?? '#0b1220'} stroke={selection === def.id ? '#fff' : t.moi ? '#fde047' : '#94a3b8'} strokeWidth={selection === def.id || t.moi ? 3 : 1.4} />
                <text className={css.nb} y="4.5" textAnchor="middle">{t.proprio ? t.communautes : '·'}</text>
                {t.amenagement !== 'none' && <text x="13" y="-9" fontSize="12">{t.amenagement === 'renewable' ? '🌿' : '⛏️'}</text>}
                {t.reserve > 0 && <text x="-26" y="-9" fontSize="12">🌳</text>}
                {(etiquettes === 'tous' || utile) && <text className={css.nom} y="27" textAnchor="middle">{def.nom.length > 16 ? `${def.nom.slice(0, 15)}…` : def.nom}</text>}
              </g>
            );
          })}
        </g>
      </svg>
      {interactive && (
        <div className={css.zoomBtn}>
          <button type="button" aria-label="Zoom avant" onClick={() => zoomer(1.4)}>＋</button>
          <button type="button" aria-label="Zoom arrière" onClick={() => zoomer(1 / 1.4)}>－</button>
          <button type="button" aria-label="Toute la carte" onClick={() => setCam({ x: LARGEUR_CARTE / 2, y: HAUTEUR_CARTE / 2, zoom: 1 })}>⌂</button>
        </div>
      )}
    </div>
  );
}
