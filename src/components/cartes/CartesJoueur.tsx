'use client';
import type { VueJoueur } from '@/lib/jeux/contract';
import { BlackjackJoueur } from './BlackjackJoueur';
import { CinqRoisJoueur } from './CinqRoisJoueur';
import { Flip7Joueur } from './Flip7Joueur';
import { PokerJoueur } from './PokerJoueur';
import { ScopaJoueur } from './ScopaJoueur';
import { SixQuiPrendJoueur } from './SixQuiPrendJoueur';
import { SkyjoJoueur } from './SkyjoJoueur';
import { TarotJoueur } from './TarotJoueur';
import { TrivialJoueur } from './TrivialJoueur';
import { UnoJoueur } from './UnoJoueur';

/** Répartiteur de l'écran joueur des jeux de cartes : un nouveau jeu = un `case` ici et une ligne dans lib/jeux/cartes/registre.ts. */
export function CartesJoueur({ jeu, code, vue, version }: { jeu: string; code: string; vue: VueJoueur; version: number }) {
  switch (jeu) {
    case 'uno': return <UnoJoueur code={code} vue={vue} version={version} />;
    case 'scopa': return <ScopaJoueur code={code} vue={vue} version={version} />;
    case 'sixquiprend': return <SixQuiPrendJoueur code={code} vue={vue} version={version} />;
    case 'skyjo': return <SkyjoJoueur code={code} vue={vue} version={version} />;
    case 'tarot': return <TarotJoueur code={code} vue={vue} version={version} />;
    case 'trivial': return <TrivialJoueur code={code} vue={vue} version={version} />;
    case 'flip7': return <Flip7Joueur code={code} vue={vue} version={version} />;
    case 'cinqrois': return <CinqRoisJoueur code={code} vue={vue} version={version} />;
    case 'blackjack': return <BlackjackJoueur code={code} vue={vue} version={version} />;
    case 'poker': return <PokerJoueur code={code} vue={vue} version={version} />;
    default: return null;
  }
}
