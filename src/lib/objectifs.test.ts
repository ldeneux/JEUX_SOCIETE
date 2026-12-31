import { describe, expect, it } from 'vitest';
import { avancement, objectifTheme } from './objectifs';

describe('objectifs', () => {
  it('vise des comptes ronds et plafonne à 100 %', () => {
    expect(objectifTheme('noel', [84, 84])).toBe(100);
    expect(objectifTheme('x', [101])).toBe(150);
    expect(objectifTheme('x', [])).toBe(100);
    expect(avancement(84, 100)).toBe(84);
    expect(avancement(130, 100)).toBe(100);
  });
});
