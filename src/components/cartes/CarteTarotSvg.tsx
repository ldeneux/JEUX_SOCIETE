import { NOM_COULEUR, SYMBOLE, estAtout, estBout, estExcuse, forceAtout, type Couleur } from '@/lib/jeux/tarot/cartes';

const ROUGE = '#c62828';
const NOIR = '#1b1b1b';
const NOM_RANG: Record<string, string> = { V: 'Valet', C: 'Cav.', D: 'Dame', R: 'Roi' };

/** Cartes de Tarot dessinées en vectoriel (créations originales). Couleurs : pique ♠, cœur ♥, carreau ♦, trèfle ♣ ; atouts dorés ; Excuse violette. */
export function CarteTarot({ code, dos, largeur = 62, jouable, choisie, onClick, titre }: { code?: string; dos?: boolean; largeur?: number; jouable?: boolean; choisie?: boolean; onClick?: () => void; titre?: string }) {
  const h = Math.round(largeur * 1.55);
  const style = { width: largeur, height: h, display: 'block', cursor: onClick ? 'pointer' : undefined, filter: jouable === false ? 'brightness(.5) saturate(.6)' : choisie ? 'drop-shadow(0 0 8px #ffd374)' : undefined, transform: choisie ? 'translateY(-16px)' : undefined, transition: 'transform .12s, filter .12s' } as const;
  const bouton = onClick ? { onClick, role: 'button', tabIndex: 0, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } } : {};
  if (dos || !code) {
    return (
      <svg viewBox="0 0 100 155" style={style} aria-label="Carte face cachée" {...bouton}>
        <rect x="2" y="2" width="96" height="151" rx="9" fill="#fff" />
        <rect x="7" y="7" width="86" height="141" rx="6" fill="#1d4d3a" />
        <path d="M50 30 L72 77 L50 125 L28 77Z" fill="none" stroke="#d9b45a" strokeWidth="3" />
        <circle cx="50" cy="77" r="8" fill="#d9b45a" />
      </svg>
    );
  }
  const nom = titre ?? code;
  if (estExcuse(code)) {
    return (
      <svg viewBox="0 0 100 155" style={style} aria-label="L’Excuse" {...bouton}>
        <title>L’Excuse</title>
        <rect x="2" y="2" width="96" height="151" rx="9" fill="#fff" />
        <rect x="6" y="6" width="88" height="143" rx="6" fill="#4a2a80" stroke="#d9b45a" strokeWidth="3" />
        <text x="50" y="86" textAnchor="middle" fontSize="48" fill="#ffd374" fontFamily="system-ui, sans-serif">★</text>
        <text x="50" y="125" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif" letterSpacing="1">EXCUSE</text>
        <text x="16" y="26" fontSize="13" fontWeight="800" fill="#ffd374" fontFamily="system-ui, sans-serif">0</text>
      </svg>
    );
  }
  if (estAtout(code)) {
    const n = forceAtout(code);
    const bout = estBout(code);
    return (
      <svg viewBox="0 0 100 155" style={style} aria-label={nom} {...bouton}>
        <title>{`Atout ${n}`}</title>
        <rect x="2" y="2" width="96" height="151" rx="9" fill="#fff" />
        <rect x="6" y="6" width="88" height="143" rx="6" fill="#f4e3a8" stroke={bout ? '#b8860b' : '#c9a84a'} strokeWidth={bout ? 5 : 2.5} />
        <circle cx="50" cy="78" r="30" fill="none" stroke="#b8860b" strokeWidth="2" opacity=".5" />
        <text x="50" y="94" textAnchor="middle" fontSize={n >= 10 ? 44 : 52} fontWeight="900" fill="#5b3a00" fontFamily="system-ui, sans-serif">{n}</text>
        <text x="17" y="26" fontSize="14" fontWeight="800" fill="#5b3a00" fontFamily="system-ui, sans-serif">{n}</text>
        <text x="83" y="146" fontSize="14" fontWeight="800" fill="#5b3a00" textAnchor="end" fontFamily="system-ui, sans-serif">{n}</text>
        {bout && <text x="50" y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#8a5a00" fontFamily="system-ui, sans-serif">BOUT</text>}
      </svg>
    );
  }
  const couleur = code[0] as Couleur;
  const rang = code.slice(1);
  const rouge = couleur === 'h' || couleur === 'd';
  const encre = rouge ? ROUGE : NOIR;
  const figure = NOM_RANG[rang];
  return (
    <svg viewBox="0 0 100 155" style={style} aria-label={nom} {...bouton}>
      <title>{`${figure ?? rang} de ${NOM_COULEUR[couleur]}`}</title>
      <rect x="2" y="2" width="96" height="151" rx="9" fill="#fff" stroke="#cfcfcf" />
      <text x="15" y="28" fontSize="19" fontWeight="800" fill={encre} fontFamily="system-ui, sans-serif">{rang}</text>
      <text x="15" y="46" fontSize="18" fill={encre} fontFamily="system-ui, sans-serif">{SYMBOLE[couleur]}</text>
      <text x="50" y={figure ? 90 : 96} textAnchor="middle" fontSize={figure ? 40 : 54} fill={encre} fontWeight="900" fontFamily="system-ui, sans-serif">{figure ? rang : SYMBOLE[couleur]}</text>
      {figure && <text x="50" y="122" textAnchor="middle" fontSize="30" fill={encre} fontFamily="system-ui, sans-serif">{SYMBOLE[couleur]}</text>}
      <text x="85" y="146" fontSize="19" fontWeight="800" fill={encre} textAnchor="end" fontFamily="system-ui, sans-serif">{rang}</text>
    </svg>
  );
}
