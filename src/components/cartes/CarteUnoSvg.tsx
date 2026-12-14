'use client';
import { useId } from 'react';
/**
 * Cartes de UNO dessinées en vectoriel (créations originales, aucune image officielle). Code d'une carte : couleur + valeur, voir lib/jeux/cartes/paquets.ts.
 */
import { couleurCarte, valeurCarte } from '@/lib/jeux/cartes/paquets';

const FOND: Record<string, string> = { r: '#d92d2d', j: '#f2b705', v: '#2e9e4f', b: '#1f6fd6', n: '#15171c' };
const QUARTS = ['#d92d2d', '#f2b705', '#2e9e4f', '#1f6fd6'];

function Symbole({ v, c }: { v: string; c: string }) {
  const clair = c === 'j' ? '#7a5b00' : FOND[c];
  if (v === 'S') return <g><circle cx="50" cy="75" r="22" fill="none" stroke={clair} strokeWidth="9" /><line x1="34" y1="91" x2="66" y2="59" stroke={clair} strokeWidth="9" strokeLinecap="round" /></g>;
  if (v === 'I') return (
    <g fill={clair}>
      <path d="M30 62h28l-7-9 6-5 17 17-17 17-6-5 7-9H30z" />
      <path d="M70 88H42l7 9-6 5-17-17 17-17 6 5-7 9h28z" transform="translate(0 0)" />
    </g>
  );
  if (v === 'P2') return <g><rect x="34" y="52" width="22" height="32" rx="3" fill={clair} transform="rotate(-10 45 68)" /><rect x="44" y="60" width="22" height="32" rx="3" fill="#fff" stroke={clair} strokeWidth="3" transform="rotate(8 55 76)" /></g>;
  return <text x="50" y="92" textAnchor="middle" fontSize="58" fontWeight="900" fill={clair} fontFamily="system-ui, sans-serif">{v}</text>;
}

function Coin({ v, x, y }: { v: string; x: number; y: number }) {
  const t = v === 'S' ? '⊘' : v === 'I' ? '⇄' : v === 'P2' ? '+2' : v === 'P4' ? '+4' : v === 'C' ? '★' : v;
  return <text x={x} y={y} fontSize="15" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif" textAnchor="middle">{t}</text>;
}

export function CarteUno({ code, dos, largeur = 64, jouable, choisie, onClick, titre }: { code?: string; dos?: boolean; largeur?: number; jouable?: boolean; choisie?: boolean; onClick?: () => void; titre?: string }) {
  const id = useId().replace(/:/g, '');
  const h = Math.round(largeur * 1.5);
  const style = { width: largeur, height: h, display: 'block', cursor: onClick ? 'pointer' : undefined, filter: jouable === false ? 'brightness(.55) saturate(.7)' : undefined, transform: choisie ? 'translateY(-14px)' : undefined, transition: 'transform .12s, filter .12s' } as const;
  const bouton = onClick ? { onClick, role: 'button', tabIndex: 0, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } } : {};
  if (dos || !code) {
    return (
      <svg viewBox="0 0 100 150" style={style} aria-label="Carte face cachée" {...bouton}>
        <rect x="2" y="2" width="96" height="146" rx="10" fill="#fff" />
        <rect x="7" y="7" width="86" height="136" rx="7" fill="#15171c" />
        <ellipse cx="50" cy="75" rx="36" ry="24" fill="#d92d2d" transform="rotate(-24 50 75)" />
        <text x="50" y="85" textAnchor="middle" fontSize="30" fontWeight="900" fill="#f2b705" stroke="#15171c" strokeWidth="1.5" fontFamily="system-ui, sans-serif" transform="rotate(-24 50 75)">UNO</text>
      </svg>
    );
  }
  const c = couleurCarte(code);
  const v = valeurCarte(code);
  const joker = c === 'n';
  return (
    <svg viewBox="0 0 100 150" style={style} aria-label={titre ?? code} {...bouton}>
      <title>{titre ?? code}</title>
      <rect x="2" y="2" width="96" height="146" rx="10" fill="#fff" />
      <rect x="7" y="7" width="86" height="136" rx="7" fill={FOND[c]} />
      <ellipse cx="50" cy="75" rx="31" ry="46" fill="#fff" transform="rotate(30 50 75)" />
      {joker && (
        <>
          <clipPath id={`cl${id}`}><ellipse cx="50" cy="75" rx="31" ry="46" transform="rotate(30 50 75)" /></clipPath>
          <g clipPath={`url(#cl${id})`}>
            <rect x="0" y="0" width="50" height="75" fill={QUARTS[0]} />
            <rect x="50" y="0" width="50" height="75" fill={QUARTS[1]} />
            <rect x="0" y="75" width="50" height="75" fill={QUARTS[3]} />
            <rect x="50" y="75" width="50" height="75" fill={QUARTS[2]} />
          </g>
        </>
      )}
      {joker ? v === 'P4' && <text x="50" y="88" textAnchor="middle" fontSize="38" fontWeight="900" fill="#fff" stroke="#15171c" strokeWidth="3" paintOrder="stroke" fontFamily="system-ui, sans-serif">+4</text> : <Symbole v={v} c={c} />}
      <Coin v={v} x={20} y={26} />
      <Coin v={v} x={80} y={138} />
    </svg>
  );
}

export const CouleurRonde = ({ couleur, taille = 22 }: { couleur: 'r' | 'j' | 'v' | 'b'; taille?: number }) => (
  <span aria-label={`couleur ${couleur}`} style={{ display: 'inline-block', width: taille, height: taille, borderRadius: '50%', background: FOND[couleur], border: '2px solid #fff', boxShadow: '0 0 10px ' + FOND[couleur] }} />
);
export const FOND_COULEUR = FOND;
