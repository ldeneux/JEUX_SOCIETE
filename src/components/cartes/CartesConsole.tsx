'use client';
import type { VueConsole } from '@/lib/jeux/contract';
import { PokerConsole } from './PokerConsole';
import { ScopaConsole } from './ScopaConsole';
import { SkyjoConsole } from './SkyjoConsole';
import { TarotConsole } from './TarotConsole';
import { TrivialConsole } from './TrivialConsole';
import { UnoConsole } from './UnoConsole';

/** Répartiteur de la console des jeux de cartes. */
export function CartesConsole({ jeu, vue, secondes }: { jeu: string; vue: VueConsole; secondes?: number | null }) {
  switch (jeu) {
    case 'uno': return <UnoConsole vue={vue} secondes={secondes} />;
    case 'scopa': return <ScopaConsole vue={vue} secondes={secondes} />;
    case 'skyjo': return <SkyjoConsole vue={vue} secondes={secondes} />;
    case 'tarot': return <TarotConsole vue={vue} secondes={secondes} />;
    case 'trivial': return <TrivialConsole vue={vue} secondes={secondes} />;
    case 'poker': return <PokerConsole vue={vue} secondes={secondes} />;
    default: return null;
  }
}
