import type { JeuModule } from './contract';
import { archives } from './archives';
import { loupgarou } from './loupgarou';
import { bataille } from './bataille';
import { esquisse } from './esquisse';
// « ELDORIA : L'ÉVEIL DES BIOMES » (téléphones + console centrale). L'ancien scénario de guerre (src/lib/jeux/eldoria/) n'est plus enregistré.
import { biomes as eldoria } from './biomes';
// Jeux de cartes (UNO, puis Skyjo, Scopa…) : un seul point d'entrée, voir cartes/registre.ts.
import { JEUX_DE_CARTES } from './cartes/registre';

const modules: Record<string, JeuModule<any, any>> = {
  loupgarou,
  archives,
  eldoria,
  bataille,
  esquisse,
  ...JEUX_DE_CARTES,
};

export function obtenirModule(code: string): JeuModule<any, any> {
  const m = modules[code];
  if (!m) throw new Error(`Jeu inconnu : ${code}`);
  return m;
}

export function catalogue() {
  return Object.values(modules).map((m) => m.manifeste);
}
