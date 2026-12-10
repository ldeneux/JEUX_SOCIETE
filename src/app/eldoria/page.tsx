'use client';
import { ConsoleEldoria } from '@/components/ConsoleEldoria';

/** Console centrale d'ELDORIA : L'ÉVEIL DES BIOMES, utilisable seule (suivi de table), sans salon. La partie est gardée dans le navigateur. */
export default function PageEldoria() {
  return (
    <main className="conteneur plateau">
      <ConsoleEldoria code="local" />
    </main>
  );
}
