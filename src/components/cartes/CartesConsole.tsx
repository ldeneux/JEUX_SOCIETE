'use client';
import type { VueConsole } from '@/lib/jeux/contract';
import { BlackjackConsole } from './BlackjackConsole';
import { CinqRoisConsole } from './CinqRoisConsole';
import { Flip7Console } from './Flip7Console';
import { PokerConsole } from './PokerConsole';
import { ScopaConsole } from './ScopaConsole';
import { SixQuiPrendConsole } from './SixQuiPrendConsole';
import { SkyjoConsole } from './SkyjoConsole';
import { TarotConsole } from './TarotConsole';
import { TrivialConsole } from './TrivialConsole';
import { UnoConsole } from './UnoConsole';

/** Répartiteur de la console des jeux de cartes. */
export function CartesConsole({ jeu, vue, secondes }: { jeu: string; vue: VueConsole; secondes?: number | null }) {
  switch (jeu) {
    case 'uno': return <UnoConsole vue={vue} secondes={secondes} />;
    case 'scopa': return <ScopaConsole vue={vue} secondes={secondes} />;
    case 'sixquiprend': return <SixQuiPrendConsole vue={vue} secondes={secondes} />;
    case 'skyjo': return <SkyjoConsole vue={vue} secondes={secondes} />;
    case 'tarot': return <TarotConsole vue={vue} secondes={secondes} />;
    case 'trivial': return <TrivialConsole vue={vue} secondes={secondes} />;
    case 'flip7': return <Flip7Console vue={vue} secondes={secondes} />;
    case 'cinqrois': return <CinqRoisConsole vue={vue} secondes={secondes} />;
    case 'blackjack': return <BlackjackConsole vue={vue} secondes={secondes} />;
    case 'poker': return <PokerConsole vue={vue} secondes={secondes} />;
    default: return null;
  }
}
