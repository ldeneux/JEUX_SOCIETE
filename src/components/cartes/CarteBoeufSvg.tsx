import s from './sixquiprend.module.css';
import { tetes } from '@/lib/jeux/sixquiprend/cartes';

/** Couleur de la carte selon ses têtes de bœuf : 1 bleu, 2 vert, 3 orange, 5 rouge, 7 violet. */
const TEINTES: Record<number, string> = { 1: '#3a7bd5', 2: '#2fa66d', 3: '#e8a31a', 5: '#e0553d', 7: '#8e44ad' };

function Tete({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(.9)`}>
      <path d="M-8.5 -2 C-14 -4 -14 -11 -10 -11 C-8 -11 -7 -7 -5 -4 Z" fill="#fbf4df" stroke="#3a2a14" strokeWidth="1" />
      <path d="M8.5 -2 C14 -4 14 -11 10 -11 C8 -11 7 -7 5 -4 Z" fill="#fbf4df" stroke="#3a2a14" strokeWidth="1" />
      <ellipse rx="7.5" ry="8" fill="#7a4b24" stroke="#3a2a14" strokeWidth="1" />
      <ellipse cy="4" rx="4.3" ry="3" fill="#e9b9a0" stroke="#3a2a14" strokeWidth=".8" />
      <circle cx="-2.2" cy="3.6" r=".8" fill="#3a2a14" /><circle cx="2.2" cy="3.6" r=".8" fill="#3a2a14" />
      <circle cx="-3" cy="-2" r="1.2" fill="#fff" /><circle cx="3" cy="-2" r="1.2" fill="#fff" />
    </g>
  );
}

interface Props { n?: number; dos?: boolean; largeur?: number; selectionnee?: boolean; grise?: boolean; recente?: boolean; onClick?: () => void; desactive?: boolean }

/** Carte numérotée de « 6 qui prend ! » (dessin original) : le nombre et ses têtes de bœuf. */
export function CarteBoeuf({ n, dos, largeur = 56, selectionnee, grise, recente, onClick, desactive }: Props) {
  const classes = `${s.carte}${selectionnee ? ` ${s.selectionnee}` : ''}${grise ? ` ${s.grise}` : ''}${recente ? ` ${s.recente}` : ''}`;
  const p = n ? tetes(n) : 1;
  const teinte = TEINTES[p];
  // têtes de bœuf : rangées de 4 maximum, centrées
  const lignes = p > 4 ? [Math.ceil(p / 2), Math.floor(p / 2)] : [p];
  const dessin = (
    <svg viewBox="0 0 100 150" role="img" aria-label={dos || !n ? 'Carte face cachée' : `Carte ${n}, ${p} tête${p > 1 ? 's' : ''} de bœuf`}>
      {dos || !n ? (
        <>
          <rect x="1.5" y="1.5" width="97" height="147" rx="10" fill="#5b1f1a" stroke="#f1e4c0" strokeWidth="3" />
          <rect x="8" y="8" width="84" height="134" rx="6" fill="none" stroke="#e0b252" strokeWidth="1.4" />
          <Tete x={50} y={75} />
        </>
      ) : (
        <>
          <rect x="1.5" y="1.5" width="97" height="147" rx="10" fill="#fbf4df" stroke={teinte} strokeWidth="3" />
          <rect x="1.5" y="1.5" width="97" height="62" rx="10" fill={teinte} />
          <rect x="1.5" y="40" width="97" height="23" fill={teinte} />
          <text x="50" y="52" textAnchor="middle" fontSize="44" fontWeight="900" fill="#fff" fontFamily="Georgia, 'Times New Roman', serif">{n}</text>
          {lignes.map((nb, li) => Array.from({ length: nb }, (_, k) => <Tete key={`${li}-${k}`} x={50 + (k - (nb - 1) / 2) * 19} y={(lignes.length === 1 ? 105 : 92 + li * 24)} />))}
        </>
      )}
    </svg>
  );
  const style = { width: largeur };
  return onClick ? <button type="button" className={classes} style={style} onClick={onClick} disabled={desactive} aria-pressed={selectionnee}>{dessin}</button> : <span className={classes} style={style}>{dessin}</span>;
}
