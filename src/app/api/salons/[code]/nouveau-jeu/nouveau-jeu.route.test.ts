import { beforeEach, describe, expect, it, vi } from 'vitest';

// Supabase est simulé : on vérifie la logique de la route (droits, validations, ordre des écritures, retour arrière).
const etat = { jeuCode: 'uno', mode: 'classique', config: { a: 1 }, etat: { fin: true }, echeance: null };
const hoteur = { id: 'hote' };
let salon: Record<string, unknown>;
let nbJoueurs: number;
let utilisateurCourant: { id: string };
const journal: { table: string; op: string; values?: unknown; filter: Record<string, unknown> }[] = [];
const demarrerPartie = vi.fn();
const depotCreer = vi.fn();
const apresTransition = vi.fn();

const sb = {
  from(table: string) {
    const q: { op: string; values?: unknown; filter: Record<string, unknown>; head?: boolean } & Record<string, unknown> = { op: 'select', filter: {} };
    const chaine = {
      select(_c: string, o?: { head?: boolean }) { if (q.op === 'select') q.head = !!o?.head; return chaine; },
      delete() { q.op = 'delete'; return chaine; },
      update(v: unknown) { q.op = 'update'; q.values = v; return chaine; },
      eq(k: string, v: unknown) { q.filter[k] = v; return chaine; },
      then(res: (v: unknown) => unknown, rej?: (e: unknown) => unknown) {
        journal.push({ table, op: q.op, values: q.values, filter: { ...q.filter } });
        return Promise.resolve(q.head ? { count: nbJoueurs, error: null } : { error: null }).then(res, rej);
      },
    };
    return chaine;
  },
};

vi.mock('next/server', () => ({ after: (f: () => unknown) => { void f(); } }));
vi.mock('@/lib/jeux/moteur', async () => ({ ...(await vi.importActual<typeof import('@/lib/jeux/moteur')>('@/lib/jeux/moteur')), demarrerPartie: (...a: unknown[]) => demarrerPartie(...a) }));
vi.mock('@/lib/serveur/depot', () => ({ creerDepot: () => ({ charger: async () => etat, creer: (...a: unknown[]) => depotCreer(...a) }) }));
vi.mock('@/lib/serveur/api', async () => {
  const reel = await vi.importActual<typeof import('@/lib/serveur/api')>('@/lib/serveur/api');
  return { ...reel, sbService: () => sb, utilisateur: async () => utilisateurCourant, salonParCode: async () => salon, creerDeps: () => ({ deps: true }), apresTransition: (...a: unknown[]) => apresTransition(...a) };
});

const { POST } = await import('./route');
const appel = async (corps: unknown) => {
  const r = await POST(new Request('http://x', { method: 'POST', body: JSON.stringify(corps) }), { params: Promise.resolve({ code: 'ABCD' }) });
  return { statut: r.status, json: (await r.json()) as Record<string, unknown> };
};

beforeEach(() => {
  journal.length = 0; demarrerPartie.mockReset(); depotCreer.mockReset(); apresTransition.mockReset();
  demarrerPartie.mockResolvedValue(undefined); apresTransition.mockResolvedValue(undefined);
  salon = { id: 'S1', code: 'ABCD', jeu_code: 'uno', hote_id: 'hote', mode: 'classique', options: { ia: 2, adulte: true, gagesIntensiteMax: 3, divers: 1 }, statut: 'terminee' };
  nbJoueurs = 4; utilisateurCourant = hoteur;
});

describe('POST /api/salons/[code]/nouveau-jeu', () => {
  it('hôte uniquement, partie terminée uniquement', async () => {
    utilisateurCourant = { id: 'autre' };
    expect((await appel({ jeu: 'blackjack' })).statut).toBe(403);
    utilisateurCourant = hoteur; salon.statut = 'en_cours';
    expect((await appel({ jeu: 'blackjack' })).statut).toBe(409);
    expect(journal.filter((j) => j.op !== 'select')).toEqual([]);
    expect(demarrerPartie).not.toHaveBeenCalled();
  });
  it('refuse un jeu qui n’est pas un jeu de cartes ou qui ne se joue pas à ce nombre de joueurs, sans rien modifier', async () => {
    expect((await appel({ jeu: 'archives' })).statut).toBe(400);
    nbJoueurs = 8;
    const r = await appel({ jeu: 'blackjack' });
    expect(r.statut).toBe(409);
    expect(String(r.json.erreur)).toContain('Blackjack se joue de 1 à 7 joueurs');
    expect(journal.filter((j) => j.op !== 'select')).toEqual([]);
    expect(demarrerPartie).not.toHaveBeenCalled();
  });
  it('succès : même salon, mêmes joueurs, nouveau jeu démarré, IA et mode adulte conservés, statut en cours', async () => {
    const r = await appel({ jeu: 'blackjack', mode: 'rapide' });
    expect(r.statut).toBe(200);
    expect(r.json).toEqual({ jeu: 'blackjack', mode: 'rapide' });
    const ecritures = journal.filter((j) => j.op !== 'select').map((j) => `${j.op} ${j.table}`);
    expect(ecritures).toEqual(['delete plateforme_etats', 'update plateforme_salons', 'update plateforme_salons']);
    expect(journal.find((j) => j.op === 'update')!.values).toEqual({ jeu_code: 'blackjack', mode: 'rapide', options: { ia: 2, adulte: true, gagesIntensiteMax: 3 } });
    expect(journal.filter((j) => j.op === 'update')[1].values).toEqual({ statut: 'en_cours' });
    const [deps, salonId, jeu, mode, options, graine] = demarrerPartie.mock.calls[0];
    expect([deps, salonId, jeu, mode, options]).toEqual([{ deps: true }, 'S1', 'blackjack', 'rapide', { ia: 2, adulte: true, gagesIntensiteMax: 3 }]);
    expect(typeof graine).toBe('string');
    expect(apresTransition).toHaveBeenCalledTimes(1);
    expect(apresTransition.mock.calls[0][1]).toMatchObject({ jeu_code: 'blackjack', mode: 'rapide', statut: 'en_cours' });
    expect(depotCreer).not.toHaveBeenCalled();
  });
  it('sans mode : premier mode du jeu', async () => {
    const r = await appel({ jeu: 'blackjack' });
    expect(r.json.mode).toBe('partie');
  });
  it('si le démarrage échoue : retour à l’état d’avant (partie terminée et jeu d’origine restaurés)', async () => {
    demarrerPartie.mockRejectedValueOnce(new Error('boum'));
    const r = await appel({ jeu: 'blackjack' });
    expect(r.statut).toBe(500);
    expect(depotCreer).toHaveBeenCalledWith('S1', etat);
    const maj = journal.filter((j) => j.op === 'update' && j.table === 'plateforme_salons');
    expect(maj.at(-1)!.values).toEqual({ jeu_code: 'uno', mode: 'classique', options: salon.options });
    expect(maj.some((m) => (m.values as { statut?: string }).statut === 'en_cours')).toBe(false);
    expect(apresTransition).not.toHaveBeenCalled();
  });
});
