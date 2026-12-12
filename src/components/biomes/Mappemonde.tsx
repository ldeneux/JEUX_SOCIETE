'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HAUTEUR_CARTE, LARGEUR_CARTE, TERRITOIRES, TERRITOIRE_DU_PAYS, TERRITOIRE_PAR_ID, BIOMES } from '@/lib/jeux/eldoria/monde';
import { PEUPLE_CONSOLE_PAR_CODE } from '@/lib/jeux/eldoria/monde';
import type { TerritoireVue } from '@/lib/jeux/biomes/vues';
import { DEFS_3D, Icone3D, LIBELLE_ICONE, iconeDeRessource } from './icones3d';

interface DonneesCarte { pays: { code: string; nom: string; d: string }[]; routes: number[][] }
let cache: Promise<DonneesCarte> | null = null;
const charger = (): Promise<DonneesCarte> => (cache ??= fetch('/eldoria/mappemonde.json').then((r) => r.json() as Promise<DonneesCarte>));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * Mappemonde « 3D » d'Eldoria (style des maquettes), commune à la console et à l'écran joueur.
 * Territoire libre = teinte du biome ; conquis = couleur du peuple ; icône 3D selon la richesse ; menace = anneau rouge clignotant.
 */
export function Mappemonde({ territoires, selection, onSelect, valides, interactive, etiquettes = 'tenus' }: {
  territoires: TerritoireVue[];
  selection?: string | null;
  onSelect?: (id: string) => void;
  valides?: Set<string>;
  /** Zoom (boutons, molette, pincement) et déplacement. */
  interactive?: boolean;
  /** `tenus` : nom des territoires conquis ou choisis ; `tous` : tous les noms. */
  etiquettes?: 'tenus' | 'tous';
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
  const tap = (id: string) => { if (bouge.current < 6) onSelect?.(id); };

  if (!donnees) return <div role="status" style={{ display: 'grid', placeItems: 'center', minHeight: 160, color: 'var(--text-muted)' }}>Chargement de la mappemonde…</div>;

  return (
    <div ref={boite} style={{ position: 'relative' }}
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
      onPointerUp={(e) => pts.current.delete(e.pointerId)} onPointerCancel={(e) => pts.current.delete(e.pointerId)} onPointerLeave={(e) => pts.current.delete(e.pointerId)}
      onWheel={(e) => { if (interactive) zoomer(e.deltaY < 0 ? 1.2 : 1 / 1.2); }}>
      {interactive && (
        <div className="map-controls">
          <button type="button" className="map-btn" title="Zoom avant" onClick={() => zoomer(1.4)}>+</button>
          <button type="button" className="map-btn" title="Zoom arrière" onClick={() => zoomer(1 / 1.4)}>−</button>
          <button type="button" className="map-btn" title="Réinitialiser la vue" onClick={() => setCam({ x: LARGEUR_CARTE / 2, y: HAUTEUR_CARTE / 2, zoom: 1 })}>⌂</button>
        </div>
      )}
      <svg className="map-svg" viewBox={`${vx} ${vy} ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mappemonde 3D d’Eldoria : 24 territoires, libres ou conquis">
        {DEFS_3D}
        <rect width={LARGEUR_CARTE} height={HAUTEUR_CARTE} fill="url(#bioOcean)" />
        <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
          {[1, 2, 3].map((i) => <line key={`h${i}`} x1="0" y1={(HAUTEUR_CARTE / 4) * i} x2={LARGEUR_CARTE} y2={(HAUTEUR_CARTE / 4) * i} />)}
          {[1, 2, 3].map((i) => <line key={`v${i}`} x1={(LARGEUR_CARTE / 4) * i} y1="0" x2={(LARGEUR_CARTE / 4) * i} y2={HAUTEUR_CARTE} />)}
        </g>
        <g fill="#111924" transform="translate(0, 6)">{donnees.pays.map((p) => <path key={`o${p.code}`} d={p.d} />)}</g>
        <g fill="#1d2b3e" stroke="#2f435c" strokeWidth="1">
          {donnees.pays.filter((p) => !TERRITOIRE_DU_PAYS[p.code]).map((p) => <path key={p.code} d={p.d} />)}
        </g>
        {donnees.pays.filter((p) => TERRITOIRE_DU_PAYS[p.code]).map((p) => {
          const id = TERRITOIRE_DU_PAYS[p.code];
          const t = parId.get(id);
          const fond = t?.couleur ?? BIOMES[TERRITOIRE_PAR_ID[id].biome].couleur;
          return (
            <path key={p.code} d={p.d} fill={fond} fillOpacity={t?.proprio ? 0.5 : 0.2} stroke="#2f435c" strokeWidth="1"
              className={`bio-pays${valides?.has(id) ? ' valide' : ''}`} onClick={() => tap(id)}><title>{TERRITOIRE_PAR_ID[id].nom}</title></path>
          );
        })}
        <g stroke="rgba(230, 182, 85, 0.35)" strokeWidth="1.5" strokeDasharray="5 5" fill="none">
          {donnees.routes.map((r, i) => <line key={i} x1={r[0]} y1={r[1]} x2={r[2]} y2={r[3]} />)}
        </g>
        <g>
          {TERRITOIRES.map((def) => {
            const t = parId.get(def.id);
            if (!t) return null;
            const [x, y] = def.ancre;
            const cible = selection === def.id;
            const couleur = t.couleur ?? BIOMES[def.biome].couleur;
            const type = t.proprio && def.res === 'terres' ? 'communaute' : iconeDeRessource(def.res);
            const montre = etiquettes === 'tous' || !!t.proprio || cible || !!valides?.has(def.id) || t.menace;
            const peuple = t.proprio ? PEUPLE_CONSOLE_PAR_CODE[t.proprio].nom : 'Libre';
            return (
              <g key={def.id} className={`territory-node${cible ? ' targeted' : ''}`} transform={`translate(${x} ${y}) scale(1.45)`} onClick={() => tap(def.id)} style={{ cursor: 'pointer' }}>
                {t.menace && <circle r="19" className="bio-menace" />}
                <circle className="halo" r={cible ? 21 : 16} fill={couleur} opacity={cible ? 0.36 : 0.18} />
                <circle className="ring" r="9.5" fill={couleur} stroke="#0b1018" strokeWidth="2" />
                <Icone3D type={type} couleur={couleur} />
                {t.proprio && <g transform="translate(11 -11)"><circle r="6.2" fill="#0b1018" stroke={couleur} strokeWidth="1.4" /><text className="bio-compte" y="3" textAnchor="middle">{t.communautes}</text></g>}
                {t.amenagement !== 'none' && <text x="-19" y="-8" fontSize="11">{t.amenagement === 'renewable' ? '🌿' : '⛏️'}</text>}
                {montre && (
                  <>
                    <text y="27" textAnchor="middle" fill="#f3f5f8" fontSize="11" fontWeight="750" stroke="#050a12" strokeWidth="2.6" paintOrder="stroke">{def.nom.length > 18 ? `${def.nom.slice(0, 17)}…` : def.nom}</text>
                    <text y="40" textAnchor="middle" fill="#ffd374" fontSize="9.5" fontWeight="700" stroke="#050a12" strokeWidth="2.4" paintOrder="stroke">{LIBELLE_ICONE[type]} · {peuple}</text>
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
