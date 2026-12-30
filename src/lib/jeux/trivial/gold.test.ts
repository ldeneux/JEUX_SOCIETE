import { describe, expect, it } from 'vitest';
import { BANQUES, repartitionTheme, validerBanque } from './banque';

describe('Gold Edition', () => {
  const { gold, ...autres } = BANQUES;
  it('hérite de toutes les questions des autres éditions', () => {
    expect(gold.questions.length).toBe(Object.values(autres).reduce((n, b) => n + b.questions.length, 0));
    expect(validerBanque(gold)).toEqual([]);
    expect(new Set(gold.questions.map((q) => q.id)).size).toBe(gold.questions.length);
  });
  it('répartit les questions dans les 6 grands thèmes', () => {
    for (const t of gold.themes) expect(repartitionTheme('gold', t.nom)!.total).toBeGreaterThan(0);
  });
});
