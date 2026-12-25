import { carte as lireCinqRois, estSauvage, libelleValeur } from '@/lib/jeux/cinqrois/cartes';
import { COULEURS_BJ, couleur as couleurBj, libelleRang } from '@/lib/jeux/blackjack/cartes';
import css from './cartejeu.module.css';

/** Cartes à jouer dessinées en SVG (bleu nuit et or pour les dos, ivoire pour les faces). Lisible sans couleur : chaque couleur a son symbole. */
interface Commun { largeur?: number; choisie?: boolean; interdite?: boolean; onClick?: () => void; titre?: string; desactivee?: boolean }

const H = 1.4;
function Cadre({ largeur = 64, choisie, interdite, onClick, titre, desactivee, sauvage, children }: Commun & { sauvage?: boolean; children: React.ReactNode }) {
  const cls = `${css.carte}${choisie ? ` ${css.choisie}` : ''}${interdite ? ` ${css.interdite}` : ''}${sauvage ? ` ${css.sauvage}` : ''}`;
  const svg = <svg viewBox="0 0 100 140" width={largeur} height={largeur * H} role="img" aria-label={titre}>{children}</svg>;
  return onClick ? <button type="button" className={cls} onClick={onClick} disabled={desactivee} aria-label={titre} title={titre}>{svg}</button> : <span className={cls} title={titre}>{svg}</span>;
}
const Face = ({ liseret = '#c9c1a8' }: { liseret?: string }) => <rect x="2" y="2" width="96" height="136" rx="9" fill="#fbf8ef" stroke={liseret} strokeWidth="2" />;

/** Dos de carte. */
export function DosCarte({ largeur = 64 }: { largeur?: number }) {
  return (
    <Cadre largeur={largeur} titre="carte cachée">
      <rect x="2" y="2" width="96" height="136" rx="9" fill="#0f2447" stroke="#d4af5a" strokeWidth="2" />
      <rect x="10" y="10" width="80" height="120" rx="6" fill="none" stroke="#6fa88a" strokeWidth="1.5" />
      <path d="M50 35 L72 70 L50 105 L28 70 Z" fill="none" stroke="#d4af5a" strokeWidth="2" />
      <circle cx="50" cy="70" r="6" fill="#d4af5a" />
    </Cadre>
  );
}

const ROUGE = '#b3261e', NOIR = '#1b1b1b';

/** Carte du jeu de 52 cartes (Blackjack) : c = 0..51. */
export function CarteFr({ c, largeur = 64, ...rest }: { c: number } & Commun) {
  const s = couleurBj(c), rang = libelleRang(c), col = s === 1 || s === 2 ? ROUGE : NOIR, sym = COULEURS_BJ[s];
  return (
    <Cadre largeur={largeur} titre={`${rang} ${['de pique', 'de cœur', 'de carreau', 'de trèfle'][s]}`} {...rest}>
      <Face />
      <text x="10" y="28" fontSize="24" fontWeight="700" fill={col} fontFamily="Georgia, serif">{rang}</text>
      <text x="10" y="48" fontSize="20" fill={col}>{sym}</text>
      <text x="50" y="92" fontSize="52" textAnchor="middle" fill={col}>{sym}</text>
      <g transform="rotate(180 50 70)"><text x="10" y="28" fontSize="24" fontWeight="700" fill={col} fontFamily="Georgia, serif">{rang}</text><text x="10" y="48" fontSize="20" fill={col}>{sym}</text></g>
    </Cadre>
  );
}

const SYM5 = ['★', '♠', '♣', '♥', '♦'];
const COL5 = ['#b7791f', NOIR, '#1e6b3a', ROUGE, '#1f5fa8'];
const NOM5 = ['étoile', 'pique', 'trèfle', 'cœur', 'carreau'];

/** Carte des 5 Rois : c = 0..115 (110 et plus = jokers). `sauvageDeLaManche` met en valeur les cartes qui sont jokers pendant la manche. */
export function CarteCinqRois({ c, sauvageDeLaManche, largeur = 64, ...rest }: { c: number; sauvageDeLaManche?: number } & Commun) {
  const k = lireCinqRois(c);
  const sauvage = sauvageDeLaManche !== undefined && estSauvage(c, sauvageDeLaManche);
  if (k.s < 0) {
    return (
      <Cadre largeur={largeur} titre="joker" sauvage {...rest}>
        <Face liseret="#8e5bb5" />
        <text x="50" y="60" fontSize="46" textAnchor="middle" fill="#8e5bb5">★</text>
        <text x="50" y="100" fontSize="17" fontWeight="700" textAnchor="middle" fill="#8e5bb5" fontFamily="Georgia, serif">JOKER</text>
      </Cadre>
    );
  }
  const rang = libelleValeur(k.r), col = COL5[k.s], sym = SYM5[k.s];
  return (
    <Cadre largeur={largeur} titre={`${rang} ${NOM5[k.s]}${sauvage ? ' (joker de la manche)' : ''}`} sauvage={sauvage} {...rest}>
      <Face liseret={sauvage ? '#2aa5d6' : '#c9c1a8'} />
      {sauvage && <rect x="6" y="6" width="88" height="128" rx="6" fill="none" stroke="#2aa5d6" strokeWidth="2.5" strokeDasharray="5 3" />}
      <text x="10" y="28" fontSize="24" fontWeight="700" fill={col} fontFamily="Georgia, serif">{rang}</text>
      <text x="10" y="48" fontSize="20" fill={col}>{sym}</text>
      <text x="50" y="92" fontSize="52" textAnchor="middle" fill={col}>{sym}</text>
      <g transform="rotate(180 50 70)"><text x="10" y="28" fontSize="24" fontWeight="700" fill={col} fontFamily="Georgia, serif">{rang}</text><text x="10" y="48" fontSize="20" fill={col}>{sym}</text></g>
    </Cadre>
  );
}
