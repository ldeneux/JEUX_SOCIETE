/** Icônes vectorielles « 3D » des territoires, reprises des maquettes : éolienne (Énergie), eau, cristal (Minerais), communauté, pousse (Terres). */
import type { Ressource } from '@/lib/jeux/eldoria/monde';

export const DEFS_3D = (
  <defs>
    <linearGradient id="bioOcean" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b182a" /><stop offset="100%" stopColor="#060d18" /></linearGradient>
    <linearGradient id="bioTower" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#f8fafc" /><stop offset="60%" stopColor="#cbd5e1" /><stop offset="100%" stopColor="#64748b" /></linearGradient>
    <linearGradient id="bioGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffe08a" /><stop offset="65%" stopColor="#e6b655" /><stop offset="100%" stopColor="#9a6b16" /></linearGradient>
    <linearGradient id="bioEmerald" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#6ef0b4" /><stop offset="65%" stopColor="#28a771" /><stop offset="100%" stopColor="#12593b" /></linearGradient>
    <linearGradient id="bioCyan" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#9be3ff" /><stop offset="65%" stopColor="#2ea4d9" /><stop offset="100%" stopColor="#145678" /></linearGradient>
    <filter id="bioOmbre" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#02050a" floodOpacity="0.72" /></filter>
  </defs>
);

/** Éclaircit une couleur hexadécimale (toit des communautés). */
export function eclaircir(hex: string, k = 0.45): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const f = (v: number) => Math.round(v + (255 - v) * k);
  return `rgb(${f((n >> 16) & 255)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}

export type TypeIcone = 'turbine' | 'eau' | 'cristal' | 'pousse' | 'communaute';
export const iconeDeRessource = (r: Ressource): TypeIcone => (r === 'energie' ? 'turbine' : r === 'eau' ? 'eau' : r === 'minerais' ? 'cristal' : 'pousse');
export const LIBELLE_ICONE: Record<TypeIcone, string> = { turbine: 'Éolienne', eau: 'Riche en eau', cristal: 'Gisement', pousse: 'Terres fertiles', communaute: 'Communauté' };

export function Icone3D({ type, couleur }: { type: TypeIcone; couleur?: string }) {
  if (type === 'turbine') {
    return (
      <g className="badge-3d" transform="translate(0, -15)" filter="url(#bioOmbre)">
        <ellipse cx="0" cy="13" rx="12.5" ry="5" fill="rgba(0,0,0,0.55)" />
        <polygon points="-9.5,11 0,7.5 9.5,11 0,14.5" fill="#475569" stroke="#94a3b8" strokeWidth="0.9" />
        <polygon points="-2.4,11 0,-6 2.4,11" fill="url(#bioTower)" stroke="#1e293b" strokeWidth="0.8" />
        <g className="rotor-3d" transform="translate(0, -6)">
          <path d="M 0,0 L -2.1,-13.5 L 0,-16 L 2.1,-13.5 Z" fill="#f8fafc" stroke="#334155" strokeWidth="0.7" />
          <path d="M 0,0 L 13.5,6.8 L 15.8,9.2 L 12,10.2 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="0.7" />
          <path d="M 0,0 L -13.5,6.8 L -12,10.2 L -15.8,9.2 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="2.5" fill="#ffd374" stroke="#1e293b" strokeWidth="0.8" />
        </g>
      </g>
    );
  }
  if (type === 'communaute') {
    const c = couleur ?? '#28a771';
    return (
      <g className="badge-3d" transform="translate(0, -14)" filter="url(#bioOmbre)">
        <ellipse cx="0" cy="12" rx="12" ry="4.8" fill="rgba(0,0,0,0.52)" />
        <polygon points="-9.5,2 0,6.8 0,12.5 -9.5,7.8" fill={c} stroke="#0b1018" strokeWidth="0.8" />
        <polygon points="0,6.8 9.5,2 9.5,7.8 0,12.5" fill="#1e293b" stroke="#0b1018" strokeWidth="0.8" />
        <polygon points="-10.5,2 0,-7.5 10.5,2 0,6.8" fill={eclaircir(c)} stroke="#0b1018" strokeWidth="0.9" />
        <circle cx="0" cy="-8.5" r="2.8" fill="#ffd374" stroke="#0b1018" strokeWidth="0.8" />
      </g>
    );
  }
  if (type === 'eau') {
    return (
      <g className="badge-3d" transform="translate(0, -14)" filter="url(#bioOmbre)">
        <ellipse cx="0" cy="12" rx="10.5" ry="4.5" fill="rgba(0,0,0,0.5)" />
        <path d="M 0,-10.5 C 5.8,-3 9.5,2 9.5,6.2 A 9.5,9.5 0 0 1 -9.5,6.2 C -9.5,2 -5.8,-3 0,-10.5 Z" fill="url(#bioCyan)" stroke="#082032" strokeWidth="0.9" />
      </g>
    );
  }
  if (type === 'pousse') {
    return (
      <g className="badge-3d" transform="translate(0, -14)" filter="url(#bioOmbre)">
        <ellipse cx="0" cy="12" rx="10.5" ry="4.5" fill="rgba(0,0,0,0.5)" />
        <path d="M 0,11 L 0,0" stroke="#12593b" strokeWidth="2" strokeLinecap="round" />
        <path d="M 0,2 C -9,2 -11,-6 -10,-9 C -2,-9 0,-3 0,2 Z" fill="url(#bioEmerald)" stroke="#0b1018" strokeWidth="0.8" />
        <path d="M 0,-1 C 9,-1 11,-9 10,-12 C 2,-12 0,-6 0,-1 Z" fill="url(#bioEmerald)" stroke="#0b1018" strokeWidth="0.8" />
      </g>
    );
  }
  return (
    <g className="badge-3d" transform="translate(0, -14)" filter="url(#bioOmbre)">
      <ellipse cx="0" cy="12" rx="10.5" ry="4.5" fill="rgba(0,0,0,0.5)" />
      <polygon points="0,-10.5 8.5,-2 0,10.5 -8.5,-2" fill="url(#bioGold)" stroke="#1e1506" strokeWidth="0.9" />
    </g>
  );
}
