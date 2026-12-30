import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { trivial } from '../trivial';
import { configSchema, esquisse } from '.';

const seul = [{ id: 'a', pseudo: 'a', place: 0 }];
describe('mode solo', () => {
  it('esquisse : 5 mots dessinés', () => {
    const rng = creerRng('solo');
    let e = esquisse.setup({ joueurs: seul, mode: 'solo', config: configSchema.parse({}), rng }).etat;
    for (let i = 0; i < 20 && !esquisse.resultat(e); i++) {
      for (const a of [{ id: 'choisir', valeur: 0 }, { id: 'fini', valeur: null }]) if (esquisse.valider(e, 'a', a).ok) e = esquisse.appliquer(e, 'a', a, rng).etat;
      e = esquisse.avancer(e, rng).etat;
    }
    expect(e.scores.a).toBe(250);
  });
  it('trivial : une partie démarre et avance seul', () => {
    const rng = creerRng('solo');
    let e = trivial.setup({ joueurs: [{ ...seul[0], ia: true }], mode: 'solo', config: trivial.configSchema.parse({}), rng }).etat;
    for (let i = 0; i < 2000 && !trivial.resultat(e); i++) {
      const a = trivial.ia!(e, 'a', rng);
      e = a && trivial.valider(e, 'a', a).ok ? trivial.appliquer(e, 'a', a, rng).etat : trivial.avancer(e, rng).etat;
    }
    expect(trivial.resultat(e)?.titre).toBe('Bravo a !');
  });
});
