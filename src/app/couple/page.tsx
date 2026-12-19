import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { JeuCouple } from './JeuCouple';

export const metadata: Metadata = { title: 'Jeu de couple (18+)', robots: { index: false, follow: false } };

export default function PageCouple() {
  return (
    <>
      <div className="fond leger" />
      <Nav />
      <main className="conteneur section">
        <JeuCouple />
      </main>
    </>
  );
}
