import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { loupgarou, type EtatLG } from './index';

function partie(seed: string, n = 14) {
  const joueurs = Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i }));
  const { etat } = loupgarou.setup({ joueurs, mode: 'classique', config: loupgarou.configSchema.parse({}), rng: creerRng(seed) } as never);
  return etat as EtatLG;
}

describe('interface joueur : cartes connues / inconnues', () => {
  it('un villageois ne connaît que son propre rôle : les autres restent face cachée', () => {
    const d = partie('vues-1');
    const v = d.joueurs.find((j) => j.camp === 'village' && j.role === 'villageois')!;
    const t = (loupgarou.vueJoueur(d, v.id).donnees as any).table as { id: string; role: string | null; moi: boolean }[];
    for (const x of t) expect(x.role).toBe(x.moi ? v.role : null);
  });

  it('les loups se reconnaissent entre eux (carte Loup-garou), sans rôles spéciaux ni villageois', () => {
    const d = partie('vues-2');
    const loup = d.joueurs.find((j) => j.camp === 'loups')!;
    const t = (loupgarou.vueJoueur(d, loup.id).donnees as any).table as { id: string; role: string | null; allie: boolean }[];
    for (const x of t) {
      const j = d.joueurs.find((y) => y.id === x.id)!;
      if (j.id === loup.id) continue;
      if (j.camp === 'loups') { expect(x.role).toBe('loup_garou'); expect(x.allie).toBe(true); } else expect(x.role).toBeNull();
    }
  });

  it('un mort au rôle révélé et une vision (Voyante) dévoilent la carte ; sans cela, jamais de fuite', () => {
    const d = partie('vues-3');
    const [moi, mort, vu, autre] = d.joueurs.filter((j) => j.camp === 'village');
    mort.vivant = false; mort.roleRevele = true;
    (moi.secret.connus ??= {})[vu.id] = vu.role;
    const t = (loupgarou.vueJoueur(d, moi.id).donnees as any).table as { id: string; role: string | null }[];
    expect(t.find((x) => x.id === mort.id)!.role).toBe(mort.role);
    expect(t.find((x) => x.id === vu.id)!.role).toBe(vu.role);
    expect(t.find((x) => x.id === autre.id)!.role).toBeNull();
  });

  it('en fin de partie, tous les profils sont révélés', () => {
    const d = partie('vues-4');
    d.phase = 'fin'; d.vainqueur = { camp: 'village', titre: 'Le village a gagné', vainqueurs: [] };
    const t = (loupgarou.vueJoueur(d, d.joueurs[0].id).donnees as any).table as { id: string; role: string | null }[];
    for (const x of t) expect(x.role).toBe(d.joueurs.find((j) => j.id === x.id)!.roleInitial);
  });
});
