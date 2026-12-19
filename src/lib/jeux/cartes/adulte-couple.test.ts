import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { configSchema } from '../uno/config';
import { simuler } from '../uno/simulation';
import { tirerGageCouple } from './adulte';

describe('gages tirés du jeu de couple', () => {
  it('ne répète pas une carte avant d’avoir épuisé la liste, puis recommence', () => {
    const rng = creerRng('t');
    const pool = ['PF01', 'PF02', 'PM01'];
    let vus: number[] = [];
    const sortis: string[] = [];
    for (let i = 0; i < 3; i++) { const t = tirerGageCouple(rng, vus, pool); vus = t.vus; sortis.push(t.code); }
    expect(new Set(sortis).size).toBe(3);
    expect(tirerGageCouple(rng, vus, pool).vus).toHaveLength(1);
  });
  it('UNO adulte : le perdant reçoit une carte de la liste (code), sinon les gages intégrés', () => {
    const avec = simuler(2, 'manche', 'couple-1', { adulte: true, gagesCouple: ['PF02', 'PD10'] }).etat;
    expect(['PF02', 'PD10']).toContain(avec.gage!.code);
    const sans = simuler(2, 'manche', 'couple-1', { adulte: true }).etat;
    expect(sans.gage!.code).toBeUndefined();
    expect(sans.gage!.texte.length).toBeGreaterThan(5);
  });
  it('la config accepte les champs, avec une intensité par défaut de 3', () => {
    expect(configSchema.parse({}).gagesIntensiteMax).toBe(3);
    expect(configSchema.parse({ adulte: true, gagesCouple: ['PF01'] }).gagesCouple).toEqual(['PF01']);
  });
});
