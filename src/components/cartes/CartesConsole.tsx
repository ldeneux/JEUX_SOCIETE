'use client';
import type { VueConsole } from '@/lib/jeux/contract';
import { PokerConsole } from './PokerConsole';
import { UnoConsole } from './UnoConsole';

/** Répartiteur de la console des jeux de cartes. */
export function CartesConsole({ jeu, vue, secondes }: { jeu: string; vue: VueConsole; secondes?: number | null }) {
  switch (jeu) {
    case 'uno': return <UnoConsole vue={vue} secondes={secondes} />;
    case 'poker': return <PokerConsole vue={vue} secondes={secondes} />;
    default: return null;
  }
}
