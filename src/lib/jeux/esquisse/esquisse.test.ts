import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { configSchema, esquisse } from '.';

const joueurs = ['a', 'b', 'c', 'd'].map((id, place) => ({ id, pseudo: id, place }));
describe('esquisse', () => {
  for (const mode of ['classique', 'relais', 'equipe']) it(`déroule une partie en mode ${mode}`, () => {
    const rng = creerRng(mode);
    let e = esquisse.setup({ joueurs, mode, config: configSchema.parse({}), rng }).etat;
    for (let i = 0; i < 200 && !esquisse.resultat(e); i++) {
      for (const { id } of joueurs) {
        const d = esquisse.vueJoueur(e, id).donnees as any;
        const jouer = (act: string, valeur?: unknown) => { const a = { id: act, valeur }; if (esquisse.valider(e, id, a).ok) e = esquisse.appliquer(e, id, a, rng).etat; };
        if (d.choix) { jouer('choisir', 0); jouer('trait', { c: '#111111', e: 10, p: [1, 1, 500, 500] }); }
      }
      const mot = (e.ateliers[0].mot ?? '').split('|')[0];
      for (const { id } of joueurs) { const a = { id: 'proposer', valeur: mot }; if (esquisse.valider(e, id, a).ok) { e = esquisse.appliquer(e, id, a, rng).etat; break; } }
      if (mode !== 'equipe' || i > 5) e = esquisse.avancer(e, rng).etat;
    }
    expect(esquisse.resultat(e)).not.toBeNull();
    expect(Object.values(e.scores).some((s) => s > 0)).toBe(true);
  });
});
