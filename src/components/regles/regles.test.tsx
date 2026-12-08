import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { BoutonRegles } from './BoutonRegles';
import { DECKS } from './decks';
import type { Diapo } from './types';
import { ARTEFACTS, LIEUX, MOBILES, NOEUDS, PERSOS, PNJS } from '@/lib/jeux/archives/donnees';
import { CATALOGUE } from '@/lib/jeux/loupgarou/roles';
import { ROLES_INFO } from '@/lib/jeux/loupgarou/roles-info';

const images = (d: Diapo): string[] => {
  if (d.type === 'galerie') return d.items.flatMap((i) => (i.image ? [i.image] : []));
  if (d.type === 'carte') return [d.image];
  if ('image' in d && d.image) return [d.image];
  return [];
};

describe('module « Règle du jeu »', () => {
  for (const [code, charger] of Object.entries(DECKS)) {
    it(`diaporama « ${code} » : structure valide et images présentes`, async () => {
      const deck = await charger();
      expect(deck.jeu).toBe(code);
      const ids = new Set<string>();
      for (const ch of deck.chapitres) {
        expect(ch.diapos.length).toBeGreaterThan(0);
        for (const d of ch.diapos) {
          expect(d.titre.length).toBeGreaterThan(0);
          expect(ids.has(d.id), `id de diapositive en double : ${d.id}`).toBe(false);
          ids.add(d.id);
          if (d.type === 'galerie') expect(d.items.length).toBeGreaterThan(0);
          if (d.type === 'tableau') for (const l of d.lignes) expect(l.length).toBe(d.colonnes.length);
          for (const img of images(d)) expect(existsSync(join(process.cwd(), 'public', img)), `image absente : ${img}`).toBe(true);
        }
      }
      if (deck.fond) expect(existsSync(join(process.cwd(), 'public', deck.fond))).toBe(true);
    });
  }

  it('la règle du Cluedo reste synchronisée avec les données du jeu (cartes, lieux, témoins)', async () => {
    const deck = await DECKS.cluedo();
    const galeries = deck.chapitres.flatMap((c) => c.diapos).filter((d) => d.type === 'galerie');
    const noms = (prefixe: string) => galeries.filter((g) => g.id.startsWith(prefixe)).flatMap((g) => (g.type === 'galerie' ? g.items.map((i) => i.nom) : []));
    expect(noms('persos').sort()).toEqual(PERSOS.map((p) => p.nom).sort());
    expect(noms('artefacts').sort()).toEqual(ARTEFACTS.map((a) => a.nom).sort());
    expect(noms('mobiles').sort()).toEqual(MOBILES.map((m) => m.nom).sort());
    expect(noms('principaux').sort()).toEqual(LIEUX.map((l) => l.nom).sort());
    expect(noms('secondaires').sort()).toEqual(NOEUDS.filter((n) => n.type === 'secondaire').map((n) => n.nom).sort());
    expect(noms('temoins').sort()).toEqual(PNJS.map((p) => p.nom).sort());
    const carte = galeries.length ? deck.chapitres.flatMap((c) => c.diapos).find((d) => d.type === 'carte') : undefined;
    expect(carte && carte.type === 'carte' ? carte.points.length : 0).toBe(NOEUDS.length);
  });

  it('la règle du Loup-Garou reste synchronisée avec le catalogue des rôles', async () => {
    const deck = await DECKS.loupgarou();
    const items = deck.chapitres.flatMap((c) => c.diapos).flatMap((d) => (d.type === 'galerie' && d.forme === 'carte' ? d.items : []));
    const attendus = CATALOGUE.filter((r) => r.code !== 'villageois');
    expect(items.map((i) => i.nom).sort()).toEqual(attendus.map((r) => r.nom).sort());
    for (const r of attendus) {
      const it = items.find((i) => i.nom === r.nom)!;
      expect(it.texte).toBe(ROLES_INFO[r.code].resume);
      expect(it.sous).toContain(`dès ${r.minJoueurs} joueurs`);
    }
  });

  it('le bouton s’affiche sans charger le contenu', () => {
    const html = renderToString(<BoutonRegles jeu="cluedo" />);
    expect(html).toContain('Règle du jeu');
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).not.toContain('role="dialog"');
  });
});
