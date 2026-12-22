import { describe, expect, it } from 'vitest';
import { creerDepot } from './depot';
import { creerRoster } from './roster';
import type { Sb } from './supabase';

/** Faux client Supabase : compte les lectures de plateforme_joueurs. */
function faux(lignes: unknown[], echec = false) {
  const compteur = { lectures: 0 };
  const sb = {
    from: () => ({
      select: () => ({ eq: () => ({ order: async () => { compteur.lectures++; return echec ? { data: null, error: new Error('boum') } : { data: lignes, error: null }; } }) }),
    }),
  } as unknown as Sb;
  return { sb, compteur };
}
const LIGNES = [
  { id: 'a', user_id: 'u1', pseudo: 'Marion', place: 0, est_ia: false },
  { id: 'b', user_id: null, pseudo: 'Lina', place: 1, est_ia: true },
];

describe('liste des joueurs lue une seule fois par requête', () => {
  it('plusieurs appels = une seule lecture en base', async () => {
    const { sb, compteur } = faux(LIGNES);
    const roster = creerRoster(sb);
    await Promise.all([roster('s1'), roster('s1'), roster('s1')]);
    await roster('s1');
    expect(compteur.lectures).toBe(1);
  });
  it('le dépôt en tire les joueurs et le joueur d’un utilisateur sans nouvelle lecture', async () => {
    const { sb, compteur } = faux(LIGNES);
    const depot = creerDepot(sb, creerRoster(sb));
    expect(await depot.joueurs('s1')).toEqual([{ id: 'a', pseudo: 'Marion', place: 0, ia: false }, { id: 'b', pseudo: 'Lina', place: 1, ia: true }]);
    expect(await depot.joueurDeUser('s1', 'u1')).toBe('a');
    expect(await depot.joueurDeUser('s1', 'inconnu')).toBeNull();
    expect(compteur.lectures).toBe(1);
  });
  it('une erreur de lecture n’est pas mémorisée (on pourra réessayer)', async () => {
    const { sb, compteur } = faux(LIGNES, true);
    const roster = creerRoster(sb);
    await expect(roster('s1')).rejects.toThrow('boum');
    await expect(roster('s1')).rejects.toThrow('boum');
    expect(compteur.lectures).toBe(2);
  });
});
