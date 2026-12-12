import { describe, expect, it } from 'vitest';
import { creerRng, type Evenement } from '@/lib/jeux/contract';
import { configSchema } from '@/lib/jeux/biomes/config';
import { appliquerB, creerEtatB, joueurDe } from '@/lib/jeux/biomes/regles';
import { biomes } from '@/lib/jeux/biomes';
import type { DonneesJoueurB } from '@/lib/jeux/biomes/vues';
import { analyserCarte, conseils, ficheTerritoire, peutPoser } from './analyse';

function vue(n = 3) {
  const js = Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: false }));
  const d = creerEtatB(js, 'standard', configSchema.parse({}), creerRng('analyse')).etat;
  const bio = (id: string) => (biomes.vueJoueur(d, id).donnees as { bio: DonneesJoueurB }).bio;
  return { d, bio };
}

describe('aides à la décision de l’écran joueur', () => {
  it('analyse chaque type de carte avec une stratégie, des forces et des risques', () => {
    const { bio } = vue();
    for (const c of bio('j0').main) {
      const a = analyserCarte(c);
      expect(a.strategie.length).toBeGreaterThan(20);
      expect(a.forces.length).toBeGreaterThan(0);
      expect(a.faiblesses.length).toBeGreaterThan(0);
    }
  });
  it('dit si une carte peut être posée sur un territoire, et pourquoi', () => {
    const { bio } = vue();
    const b = bio('j0');
    const com = b.main.find((c) => c.type === 'Communauté')!;
    const libre = b.territoires.find((t) => !t.proprio)!;
    expect(peutPoser(com, libre, b)).toMatchObject({ ok: true, verbe: 'Fonder' });
    expect(peutPoser(com, null, b).ok).toBe(false);
    expect(peutPoser(null, libre, b).ok).toBe(false);
    const amenagement = { ...com, type: 'Aménagement', famille: 'Renouvelable' };
    expect(peutPoser(amenagement, libre, b).ok).toBe(false); // pas chez soi
    expect(peutPoser({ ...com, cout: 99 }, libre, b).raison).toContain('insuffisantes');
    expect(peutPoser(com, libre, { ...b, temps: { ...b.temps, phase: 'marche' } }).ok).toBe(false);
  });
  it('décrit un territoire libre, le sien et un territoire adverse', () => {
    const { d, bio } = vue(2);
    const j0 = joueurDe(d, 'j0')!;
    const def = j0.main.map((c) => c).find(Boolean)!;
    void def;
    d.territoires[0].proprietaire = 'j0';
    d.territoires[1].proprietaire = 'j1';
    const b = bio('j0');
    expect(ficheTerritoire(b.territoires[0], b)).toMatchObject({ type: 'mine' });
    expect(ficheTerritoire(b.territoires[1], b)).toMatchObject({ type: 'enemy' });
    const libre = b.territoires.find((t) => !t.proprio)!;
    const f = ficheTerritoire(libre, b);
    expect(f).toMatchObject({ type: 'neutral', proprietaire: 'Libre' });
    expect(f.structures.length).toBeGreaterThan(0);
    expect(['high', 'medium', 'low']).toContain(f.niveau);
  });
  it('donne trois conseils, dont une alerte de réaction quand un territoire est menacé', () => {
    const { bio } = vue();
    const b = bio('j0');
    const c = conseils(b, null, null);
    expect(c).toHaveLength(3);
    expect(c[0].cls).toBe('goal');
    const menace = conseils({ ...b, menaces: [{ territoire: b.territoires[0].id, attaque: 5, defense: 2 }] }, null, null);
    expect(menace[1].tete).toContain('Réaction immédiate');
    expect(menace[1].texte).toContain('menacé');
  });
  it('n’expose rien d’un rival au-delà de ses informations publiques', () => {
    const { d, bio } = vue(3);
    const evenements: Evenement[] = [];
    void evenements; void appliquerB;
    const r = bio('j0').rivaux;
    expect(r).toHaveLength(2);
    for (const x of r) expect(Object.keys(x).sort()).toEqual(['code', 'couleur', 'derniere', 'extractifs', 'id', 'nom', 'pv', 'pvMax', 'renouvelables', 'territoires']);
    expect(d.joueurs).toHaveLength(3);
  });
});
