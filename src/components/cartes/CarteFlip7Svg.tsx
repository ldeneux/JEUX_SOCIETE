import s from './flip7.module.css';
import { estModif, estNombre, nomCarte, valeur } from '@/lib/jeux/flip7/cartes';

/** Couleur d'un nombre : une teinte différente par valeur, pour les reconnaître d'un coup d'œil. */
const teinte = (v: number) => `hsl(${(v * 29 + 8) % 360} 62% 40%)`;

/** Carte de « Flip 7 » (dessin original) : nombre coloré, modificateur doré, ou carte action (Gel, Flip Three, Seconde chance). */
export function CarteFlip7({ carte, largeur = 52 }: { carte: string; largeur?: number }) {
  const nombre = estNombre(carte);
  const modif = estModif(carte);
  const fond = nombre ? teinte(valeur(carte)) : modif ? '#c99a1d' : carte === 'Agel' ? '#4aa8d8' : carte === 'Atrois' ? '#8452c9' : '#d9608f';
  const texte = nombre ? String(valeur(carte)) : modif ? nomCarte(carte) : carte === 'Agel' ? '❄' : carte === 'Atrois' ? '3×' : '♥';
  const legende = nombre || modif ? '' : carte === 'Agel' ? 'GEL' : carte === 'Atrois' ? 'FLIP THREE' : '2e CHANCE';
  return (
    <span className={s.carte} style={{ width: largeur }}>
      <svg viewBox="0 0 100 140" role="img" aria-label={nombre ? `Carte ${valeur(carte)}` : modif ? `Modificateur ${nomCarte(carte)}` : nomCarte(carte)}>
        <rect x="2" y="2" width="96" height="136" rx="11" fill="#fbf4df" stroke="#3a2a14" strokeWidth="2.5" />
        <rect x="8" y="8" width="84" height="124" rx="8" fill={fond} />
        <ellipse cx="50" cy="70" rx="33" ry="38" fill="rgba(255,255,255,.2)" />
        <text x="50" y={legende ? 78 : 86} textAnchor="middle" fontSize={texte.length > 2 ? 34 : 54} fontWeight="900" fill="#fff" fontFamily="Georgia, 'Times New Roman', serif" stroke="rgba(0,0,0,.25)" strokeWidth="1">{texte}</text>
        {legende && <text x="50" y="112" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" letterSpacing="1">{legende}</text>}
        <text x="16" y="24" fontSize="13" fontWeight="800" fill="#fff">{nombre ? valeur(carte) : modif ? nomCarte(carte) : ''}</text>
      </svg>
    </span>
  );
}

/** Dos de carte. */
export function DosFlip7({ largeur = 52 }: { largeur?: number }) {
  return (
    <span className={s.carte} style={{ width: largeur }}>
      <svg viewBox="0 0 100 140" role="img" aria-label="Pioche">
        <rect x="2" y="2" width="96" height="136" rx="11" fill="#1c2a55" stroke="#e8d9a8" strokeWidth="3" />
        <rect x="9" y="9" width="82" height="122" rx="7" fill="none" stroke="#d9b256" strokeWidth="1.5" />
        <text x="50" y="82" textAnchor="middle" fontSize="44" fontWeight="900" fill="#d9b256" fontFamily="Georgia, serif">7</text>
      </svg>
    </span>
  );
}
