import s from './scopa.module.css';

/** Couleurs de la carte : Deniers (or), Coupes (rouge), Épées (bleu), Bâtons (vert). */
const TEINTES = ['#c98a0a', '#c0392b', '#1f4fa8', '#2e7d32'];
const NOMS_COULEUR = ['Deniers', 'Coupes', 'Épées', 'Bâtons'];
const FIGURES: Record<number, string> = { 8: 'VALET', 9: 'CAVALIER', 10: 'ROI' };
/** Position (x, y) des symboles dans la carte (viewBox 100 × 150) selon la valeur 2 à 7. */
const POSITIONS: Record<number, [number, number][]> = {
  2: [[50, 44], [50, 106]],
  3: [[50, 40], [50, 75], [50, 110]],
  4: [[33, 50], [67, 50], [33, 100], [67, 100]],
  5: [[33, 50], [67, 50], [50, 75], [33, 100], [67, 100]],
  6: [[33, 46], [67, 46], [33, 75], [67, 75], [33, 104], [67, 104]],
  7: [[33, 46], [67, 46], [50, 61], [33, 75], [67, 75], [33, 104], [67, 104]],
};

/** Symbole de couleur dessiné autour de (0, 0), sur environ 24 unités de haut. */
function Symbole({ c }: { c: number }) {
  const t = TEINTES[c];
  if (c === 0) return <g><circle r="10.5" fill="#f2c94c" stroke="#8a5a00" strokeWidth="1.4" /><circle r="6.4" fill="none" stroke="#8a5a00" strokeWidth="1" /><circle r="2.3" fill="#8a5a00" /></g>;
  if (c === 1) return <g fill={t}><path d="M-9.5 -9 H9.5 C9.5 2 5 7.5 0 7.5 C-5 7.5 -9.5 2 -9.5 -9 Z" /><rect x="-1.7" y="6.5" width="3.4" height="6.5" /><rect x="-6.5" y="12.5" width="13" height="3.2" rx="1.4" /></g>;
  if (c === 2) return <g fill={t}><path d="M0 -14 L3.6 -8 V6 H-3.6 V-8 Z" /><rect x="-9.5" y="6" width="19" height="3.6" rx="1.5" /><rect x="-1.9" y="9" width="3.8" height="6.5" /><circle cy="17" r="2.3" /></g>;
  return <g fill={t}><g transform="rotate(25)"><rect x="-3.4" y="-14" width="6.8" height="28" rx="3.4" /><circle cy="-14" r="5" /><circle cx="-4.6" cy="-5" r="2.5" /><circle cx="4.6" cy="3" r="2.5" /></g></g>;
}

interface Props {
  /** Identifiant 0 à 39 (couleur*10 + valeur - 1). */
  id?: number;
  dos?: boolean;
  largeur?: number;
  choisissable?: boolean;
  selectionnee?: boolean;
  grise?: boolean;
  recente?: boolean;
  onClick?: () => void;
  desactive?: boolean;
}

/** Carte italienne de 40 (dessin original). Un bouton si `onClick`, sinon une simple image. */
export function CarteScopa({ id, dos, largeur = 64, choisissable, selectionnee, grise, recente, onClick, desactive }: Props) {
  const v = id === undefined ? 0 : (id % 10) + 1;
  const c = id === undefined ? 0 : Math.floor(id / 10);
  const classes = `${s.carte}${choisissable ? ` ${s.choisissable}` : ''}${selectionnee ? ` ${s.selectionnee}` : ''}${grise ? ` ${s.grise}` : ''}${recente ? ` ${s.recente}` : ''}`;
  const etiquette = dos || id === undefined ? 'Carte face cachée' : `${v === 1 ? 'As' : v === 8 ? 'Valet' : v === 9 ? 'Cavalier' : v === 10 ? 'Roi' : v} de ${NOMS_COULEUR[c]}`;
  const dessin = (
    <svg viewBox="0 0 100 150" role="img" aria-label={etiquette}>
      {dos || id === undefined ? (
        <>
          <rect x="1.5" y="1.5" width="97" height="147" rx="9" fill="#12365f" stroke="#e8d9a8" strokeWidth="3" />
          <rect x="8" y="8" width="84" height="134" rx="5" fill="none" stroke="#d9b256" strokeWidth="1.4" />
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M10 ${20 + k * 22} L50 ${10 + k * 22} L90 ${20 + k * 22} L50 ${30 + k * 22} Z`} fill="none" stroke="#d9b256" strokeWidth="1" opacity=".7" />)}
          <circle cx="50" cy="75" r="12" fill="#d9b256" opacity=".9" />
        </>
      ) : (
        <>
          <rect x="1.5" y="1.5" width="97" height="147" rx="9" fill="#fbf4df" stroke="#b79a52" strokeWidth="2.5" />
          <rect x="6" y="6" width="88" height="138" rx="6" fill="none" stroke={TEINTES[c]} strokeWidth=".8" opacity=".5" />
          <g fill="#2a2113" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700">
            <text x="10" y="21" fontSize="16">{v}</text>
            <g transform="translate(15 33) scale(.55)"><Symbole c={c} /></g>
            <g transform="rotate(180 50 75)">
              <text x="10" y="21" fontSize="16">{v}</text>
              <g transform="translate(15 33) scale(.55)"><Symbole c={c} /></g>
            </g>
          </g>
          {v === 1 && <g transform="translate(50 75) scale(2.7)"><Symbole c={c} /></g>}
          {v >= 2 && v <= 7 && POSITIONS[v].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y}) scale(${v >= 6 ? 1 : 1.15})`}><Symbole c={c} /></g>)}
          {v >= 8 && (
            <>
              <rect x="22" y="28" width="56" height="84" rx="6" fill="none" stroke={TEINTES[c]} strokeWidth="1.6" />
              <g transform="translate(50 73) scale(1.5)"><Symbole c={c} /></g>
              {v === 10 && <path d="M32 40 L38 30 L44 38 L50 28 L56 38 L62 30 L68 40 Z" fill="#d9a521" stroke="#8a5a00" strokeWidth="1" />}
              {v === 9 && <path d="M34 42 C40 30 54 30 66 38 L60 46 C54 40 44 40 38 48 Z" fill={TEINTES[c]} opacity=".85" />}
              {v === 8 && <circle cx="50" cy="38" r="7" fill="#e9c9a0" stroke={TEINTES[c]} strokeWidth="1.2" />}
              <text x="50" y="107" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#2a2113" fontFamily="Georgia, serif">{FIGURES[v]}</text>
            </>
          )}
        </>
      )}
    </svg>
  );
  const style = { width: largeur };
  return onClick ? (
    <button type="button" className={classes} style={style} onClick={onClick} disabled={desactive} aria-pressed={selectionnee}>{dessin}</button>
  ) : (
    <span className={classes} style={style}>{dessin}</span>
  );
}
