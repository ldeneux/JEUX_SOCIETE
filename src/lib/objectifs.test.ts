import { describe, expect, it } from 'vitest';
import { EDITIONS_TR } from './jeux/trivial/editions';
import { avancement, objectifTheme, repartitionAges, SANS_OBJECTIF } from './objectifs';

describe('objectifs', () => {
  it('donne à chaque édition entre 1 000 et 3 000 questions, par multiples de 100 et par thème', () => {
    for (const { code } of EDITIONS_TR.filter((e) => !SANS_OBJECTIF.includes(e.code))) {
      const n = objectifTheme(code, []);
      expect(n % 100, code).toBe(0);
      expect(n * 6, code).toBeGreaterThanOrEqual(1000);
      expect(n * 6, code).toBeLessThanOrEqual(3000);
      expect(Object.values(repartitionAges(code)).reduce((s, x) => s + x, 0), code).toBe(100);
    }
  });
  it('garde un compte rond pour une édition non listée et plafonne à 100 %', () => {
    expect(objectifTheme('x', [])).toBe(200);
    expect(objectifTheme('x', [201])).toBe(300);
    expect(avancement(84, 200)).toBe(42);
    expect(avancement(600, 500)).toBe(100);
  });
});
