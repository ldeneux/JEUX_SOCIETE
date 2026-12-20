/** Cartes de Skyjo dessinées en vectoriel (créations originales). Couleur selon la valeur : violet < 0, bleu clair 0, vert 1-4, jaune 5-8, rouge 9-12. */
export const COULEUR_SKYJO = (v: number) => (v < 0 ? '#5b4bb8' : v === 0 ? '#7cc8ee' : v <= 4 ? '#4fae63' : v <= 8 ? '#e8b923' : '#d94f4f');

export function CarteSkyjo({ valeur, revele, vide, largeur = 56, onClick, choisissable, titre }: { valeur?: number | null; revele?: boolean; vide?: boolean; largeur?: number; onClick?: () => void; choisissable?: boolean; titre?: string }) {
  const h = Math.round(largeur * 1.4);
  const style = { width: largeur, height: h, display: 'block', cursor: onClick ? 'pointer' : undefined, filter: choisissable ? 'drop-shadow(0 0 6px #ffd374)' : undefined } as const;
  const bouton = onClick ? { onClick, role: 'button', tabIndex: 0, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } } : {};
  if (vide) {
    return <svg viewBox="0 0 100 140" style={{ ...style, opacity: 0.25 }} aria-label="Colonne retirée"><rect x="4" y="4" width="92" height="132" rx="10" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="8 7" /></svg>;
  }
  if (!revele || valeur === null || valeur === undefined) {
    return (
      <svg viewBox="0 0 100 140" style={style} aria-label={titre ?? 'Carte face cachée'} {...bouton}>
        <rect x="2" y="2" width="96" height="136" rx="10" fill="#fff" />
        <rect x="7" y="7" width="86" height="126" rx="7" fill="#1f5fbf" />
        <path d="M7 90 Q50 50 93 90 V133 H7Z" fill="#2c7be0" />
        <text x="50" y="76" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff" fontFamily="system-ui, sans-serif" transform="rotate(-12 50 70)">SKYJO</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 140" style={style} aria-label={titre ?? `Carte ${valeur}`} {...bouton}>
      <title>{titre ?? `Carte ${valeur}`}</title>
      <rect x="2" y="2" width="96" height="136" rx="10" fill="#fff" />
      <rect x="7" y="7" width="86" height="126" rx="7" fill={COULEUR_SKYJO(valeur)} />
      <ellipse cx="50" cy="70" rx="30" ry="40" fill="rgba(255,255,255,0.28)" />
      <text x="50" y="86" textAnchor="middle" fontSize={Math.abs(valeur) >= 10 || valeur < 0 ? 46 : 58} fontWeight="900" fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth="2.5" paintOrder="stroke" fontFamily="system-ui, sans-serif">{valeur}</text>
      <text x="18" y="26" fontSize="15" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">{valeur}</text>
      <text x="82" y="128" fontSize="15" fontWeight="800" fill="#fff" textAnchor="end" fontFamily="system-ui, sans-serif">{valeur}</text>
    </svg>
  );
}
