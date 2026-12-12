import { describe, expect, it } from 'vitest';
import { creerRng, type Evenement, type Joueur, type VueConsole, type VueJoueur } from '../contract';
import { PEUPLES_CONSOLE, TERRITOIRES } from '../eldoria/monde';
import { creerPartie, reduire } from '../eldoria/console';
import { demarrerPartie, jouerIA, tick, type Depot, type Deps, type EtatStocke } from '../moteur';
import { obtenirModule } from '../registre';
import { PEUPLES_AVEC_CARTES, cartesDuPeuple, gainRessource, jouable, paquetDuPeuple } from './catalogue';
import { configSchema } from './config';
import type { EtatB } from './etat';
import { biomes } from './index';
import { MAIN_DEPART, appliquerB, avancerB, creerEtatB, forceTerritoire, gainRecolte, joueurDe, statsJoueur, validerB } from './regles';
import type { DonneesConsoleB, DonneesJoueurB } from './vues';

const joueurs = (n: number, ia = 0): Joueur[] => Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i >= n - ia }));
const cfg = (o: Record<string, unknown> = {}) => configSchema.parse(o);
const creer = (n = 3, o: Record<string, unknown> = {}, graine = 'g') => creerEtatB(joueurs(n), 'standard', cfg(o), creerRng(graine)).etat;
function avancer(d: EtatB, secondes: number, graine = 'av'): EtatB {
  let e = d;
  const rng = creerRng(graine);
  for (let t = 0; t < secondes; t += d.config.pasSecondes) { const c = { d: structuredClone(e), ev: [] as Evenement[], rng }; avancerB(c); e = c.d; }
  return e;
}
function jouer(d: EtatB, joueurId: string, id: string, valeur: unknown, graine = 'ap') {
  const a = { id, valeur };
  const v = validerB(d, joueurId, a);
  if (!v.ok) return { d, v };
  const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(graine) };
  appliquerB(c, joueurDe(c.d, joueurId)!, a);
  return { d: c.d, v };
}
/** Donne une carte précise à un joueur (pour des scénarios déterministes). */
function donner(d: EtatB, joueurId: string, predicat: (type: string, famille: string | null) => boolean) {
  const j = joueurDe(d, joueurId)!;
  const def = cartesDuPeuple(j.peuple).find((c) => jouable(c) && predicat(c.type, c.famille))!;
  j.main.push(def.code);
  return def;
}
const libre = (d: EtatB, n = 0) => d.territoires.filter((t) => t.proprietaire === null)[n].id;

describe('catalogue', () => {
  it('chaque peuple a ses 80 cartes et un paquet jouable', () => {
    expect(PEUPLES_AVEC_CARTES.sort()).toEqual(PEUPLES_CONSOLE.map((p) => p.code).sort());
    for (const p of PEUPLES_AVEC_CARTES) {
      expect(cartesDuPeuple(p)).toHaveLength(80);
      const paquet = paquetDuPeuple(p);
      expect(paquet.length).toBeGreaterThan(40);
      expect(paquet.filter((c) => c.type === 'Communauté').length).toBeGreaterThan(15);
      expect(new Set(paquet.map((c) => c.code)).size).toBe(paquet.length);
    }
  });
  it('tous les nombres des cartes se lisent, y compris les impacts négatifs écrits avec le signe « − »', () => {
    for (const p of PEUPLES_AVEC_CARTES) for (const c of cartesDuPeuple(p)) {
      expect(Number.isFinite(c.cout) && Number.isFinite(c.impact)).toBe(true);
      expect(c.pression === null || Number.isFinite(c.pression)).toBe(true);
      expect(c.resilience === null || Number.isFinite(c.resilience)).toBe(true);
    }
    expect(cartesDuPeuple('dogons').find((c) => c.code === 'C36')!.impact).toBe(-1);
    expect(cartesDuPeuple('dogons').find((c) => c.code === 'C38')!.impact).toBe(-3);
  });
  it('les cartes Ressource se lisent correctement', () => {
    const r = PEUPLES_AVEC_CARTES.flatMap((p) => cartesDuPeuple(p)).filter((c) => c.type === 'Ressource');
    expect(r.filter((c) => gainRessource(c)).length).toBeGreaterThan(40);
    expect(gainRessource({ ...r[0], texte: 'Fournit 2 Eau' })).toEqual({ cle: 'eau', n: 2 });
  });
});

describe('création de la partie', () => {
  it('tous les territoires sont libres au départ, chaque joueur a un peuple distinct, une main jouable et 2 de chaque ressource', () => {
    const d = creer(5);
    expect(d.territoires).toHaveLength(TERRITOIRES.length);
    expect(d.territoires.every((t) => t.proprietaire === null)).toBe(true);
    expect(new Set(d.joueurs.map((j) => j.peuple)).size).toBe(5);
    for (const j of d.joueurs) {
      expect(j.main).toHaveLength(MAIN_DEPART);
      expect(j.main.filter((c) => cartesDuPeuple(j.peuple).find((x) => x.code === c)!.type === 'Communauté').length).toBeGreaterThanOrEqual(2);
      expect(j.ressources).toEqual({ eau: 2, energie: 2, terres: 2, minerais: 2 });
    }
    expect(d.phase).toBe('expansion');
    expect(d.equilibre).toBe(50);
  });
  it('est déterministe', () => {
    expect(JSON.stringify(avancer(creer(4), 120))).toBe(JSON.stringify(avancer(creer(4), 120)));
    expect(JSON.stringify(creer(4, {}, 'a'))).not.toBe(JSON.stringify(creer(4, {}, 'b')));
  });
});

describe('récolte : mêmes règles que la console de table', () => {
  it('donne exactement les mêmes gains que le réducteur de la console, saison par saison', () => {
    for (const peuple of PEUPLES_CONSOLE.slice(0, 4)) {
      for (let saison = 0; saison < 4; saison++) {
        for (const amenagement of ['none', 'renewable', 'extractive'] as const) {
          for (const t of TERRITOIRES) {
            let e = creerPartie([peuple.code, PEUPLES_CONSOLE[5].code]);
            e = { ...e, saisonIdx: saison, territoires: e.territoires.map((x) => ({ ...x, proprietaire: null, communautes: 0, amenagement: 'none' })) };
            e = reduire(e, { type: 'attribuer', id: t.id, joueur: 0 }).etat;
            e = reduire(e, { type: 'amenager', id: t.id, amenagement }).etat;
            const avant = { ...e.joueurs[0].ressources };
            const apres = reduire(e, { type: 'recolter', id: t.id }).etat.joueurs[0].ressources;
            const attendu = gainRecolte(saison, t.id, peuple.biomeNatal, amenagement);
            expect(apres[attendu.res] - avant[attendu.res]).toBe(attendu.bonus + (attendu.res === 'minerais' ? attendu.minerais : 0));
            if (attendu.res !== 'minerais') expect(apres.minerais - avant.minerais).toBe(attendu.minerais);
          }
        }
      }
    }
  });
});

describe('expansion : conquérir, défendre, aménager', () => {
  it('une Communauté sur un territoire libre le conquiert et coûte ses ressources', () => {
    let d = creer(2);
    const def = donner(d, 'j0', (t) => t === 'Communauté');
    const avant = joueurDe(d, 'j0')!.ressources;
    const total = Object.values(avant).reduce((s, v) => s + v, 0);
    const r = jouer(d, 'j0', 'jouer', { carte: def.code, territoire: libre(d) });
    expect(r.v.ok).toBe(true);
    d = r.d;
    expect(d.territoires.find((t) => t.id === libre(creer(2)))!.proprietaire).toBe('j0');
    expect(Object.values(joueurDe(d, 'j0')!.ressources).reduce((s, v) => s + v, 0)).toBe(total - def.cout);
    expect(joueurDe(d, 'j0')!.main).not.toContain(def.code);
    expect(statsJoueur(d, 'j0').territoires).toBe(1);
  });
  it('refuse hors phase Expansion, sans ressources, avec une carte absente de la main, ou un aménagement chez autrui', () => {
    let d = creer(2);
    const def = donner(d, 'j0', (t) => t === 'Communauté');
    const marche = { ...structuredClone(d), phase: 'marche' as const };
    expect(validerB(marche, 'j0', { id: 'jouer', valeur: { carte: def.code, territoire: libre(d) } }).ok).toBe(false);
    joueurDe(d, 'j0')!.ressources = { eau: 0, energie: 0, terres: 0, minerais: 0 };
    expect(validerB(d, 'j0', { id: 'jouer', valeur: { carte: def.code, territoire: libre(d) } }).ok).toBe(false);
    d = creer(2);
    expect(validerB(d, 'j0', { id: 'jouer', valeur: { carte: 'ZZZ', territoire: libre(d) } }).ok).toBe(false);
    const am = donner(d, 'j0', (t, f) => t === 'Aménagement' && /renouvelable/i.test(f ?? ''));
    expect(validerB(d, 'j0', { id: 'jouer', valeur: { carte: am.code, territoire: libre(d) } }).ok).toBe(false);
  });
  it('la Pression adverse supérieure à la Résilience fait changer le territoire de mains à la fin de l’expansion', () => {
    let d = creer(2);
    const t = libre(d);
    const a = donner(d, 'j0', (x) => x === 'Communauté');
    d = jouer(d, 'j0', 'jouer', { carte: a.code, territoire: t }).d;
    // j1 pose un maximum de pression
    const j1 = joueurDe(d, 'j1')!;
    j1.ressources = { eau: 20, energie: 20, terres: 20, minerais: 20 };
    for (let i = 0; i < 4 && forceTerritoire(d, t).attaque <= forceTerritoire(d, t).defense; i++) {
      const def = cartesDuPeuple(j1.peuple).filter((c) => c.type === 'Communauté').sort((x, y) => (y.pression ?? 0) - (x.pression ?? 0))[i];
      j1.main.push(def.code);
      d = jouer(d, 'j1', 'jouer', { carte: def.code, territoire: t }).d;
    }
    const f = forceTerritoire(d, t);
    expect(f.menace).toBe(true);
    const fin = avancer(d, d.phaseFin - d.t + d.config.pasSecondes);
    expect(fin.territoires.find((x) => x.id === t)!.proprietaire).toBe('j1');
    expect(fin.poses.filter((p) => p.territoire === t).every((p) => p.joueurId === 'j1')).toBe(true);
  });
  it('un défenseur qui réagit en posant de la Résilience garde son territoire', () => {
    let d = creer(2);
    const t = libre(d);
    const j0 = joueurDe(d, 'j0')!; const j1 = joueurDe(d, 'j1')!;
    j0.ressources = { eau: 30, energie: 30, terres: 30, minerais: 30 }; j1.ressources = { ...j0.ressources };
    const poser = (id: string, j: typeof j0, ordre: 'pression' | 'resilience', k = 0) => {
      const def = cartesDuPeuple(j.peuple).filter((c) => c.type === 'Communauté').sort((x, y) => ((y[ordre] ?? 0) - (x[ordre] ?? 0)))[k];
      j.main.push(def.code);
      d = jouer(d, id, 'jouer', { carte: def.code, territoire: t }).d;
    };
    poser('j0', j0, 'resilience', 0);
    poser('j1', j1, 'pression', 0);
    const attaque = forceTerritoire(d, t).attaque;
    for (let k = 1; k < 6 && forceTerritoire(d, t).defense < attaque; k++) poser('j0', joueurDe(d, 'j0')!, 'resilience', k);
    expect(forceTerritoire(d, t).menace).toBe(false);
    expect(avancer(d, d.phaseFin - d.t + d.config.pasSecondes).territoires.find((x) => x.id === t)!.proprietaire).toBe('j0');
  });
  it('l’extractif abîme l’Équilibre à la récolte, une réserve l’interdit et le fait remonter', () => {
    let d = creer(2);
    const t = libre(d);
    d = jouer(d, 'j0', 'jouer', { carte: donner(d, 'j0', (x) => x === 'Communauté').code, territoire: t }).d;
    const ex = donner(d, 'j0', (x, f) => x === 'Aménagement' && /extractif/i.test(f ?? ''));
    joueurDe(d, 'j0')!.ressources = { eau: 9, energie: 9, terres: 9, minerais: 9 };
    d = jouer(d, 'j0', 'jouer', { carte: ex.code, territoire: t }).d;
    expect(d.territoires.find((x) => x.id === t)!.amenagement).toBe('extractive');
    const eq = d.equilibre;
    // passe aux phases suivantes : fin de tour puis récolte
    const apres = avancer(d, 400);
    expect(apres.journal.some((l) => l.texte.includes('Surexploitation extractive'))).toBe(true);
    expect(apres.equilibre).toBeLessThan(eq + 1);
    const res = donner(d, 'j0', (x) => x === 'Réserve');
    d.territoires.find((x) => x.id === t)!.amenagement = 'none';
    d = jouer(d, 'j0', 'jouer', { carte: res.code, territoire: t }).d;
    const ex2 = donner(d, 'j0', (x, f) => x === 'Aménagement' && /extractif/i.test(f ?? ''));
    expect(validerB(d, 'j0', { id: 'jouer', valeur: { carte: ex2.code, territoire: t } }).ok).toBe(false);
  });
});

describe('victoire et catastrophe', () => {
  it('Prospérité (5 territoires) et Harmonie (Équilibre ≥ 75 % et 2 renouvelables) donnent la victoire', () => {
    let d = creer(2);
    d.equilibre = 80;
    d.territoires.slice(0, 5).forEach((t) => { t.proprietaire = 'j0'; });
    d.territoires.slice(0, 2).forEach((t) => { t.amenagement = 'renewable'; });
    expect(statsJoueur(d, 'j0').victoire).toBe(true);
    const def = donner(d, 'j0', (x) => x === 'Communauté');
    joueurDe(d, 'j0')!.ressources = { eau: 9, energie: 9, terres: 9, minerais: 9 };
    d = jouer(d, 'j0', 'jouer', { carte: def.code, territoire: d.territoires[6].id }).d;
    expect(d.fin).toMatchObject({ type: 'victoire', gagnants: ['j0'] });
    expect(biomes.resultat(d)!.vainqueurs).toEqual(['j0']);
    expect(biomes.attente(d).attendus).toEqual([]);
  });
  it('l’Équilibre à 0 est une catastrophe : le moins pollueur gagne', () => {
    let d = creer(2);
    d.equilibre = 1;
    d.territoires[0].proprietaire = 'j0'; d.territoires[0].amenagement = 'extractive';
    d.territoires[1].proprietaire = 'j1';
    d = avancer(d, 600);
    expect(d.fin?.type).toBe('catastrophe');
    expect(d.fin && 'gagnants' in d.fin && d.fin.gagnants).toEqual(['j1']);
  });
  it('à la fin de l’année, le meilleur gardien l’emporte', () => {
    let d = creer(2, { toursMax: 4, rythme: 'rapide' });
    d.territoires[0].proprietaire = 'j0'; d.territoires[1].proprietaire = 'j0'; d.territoires[2].proprietaire = 'j1';
    d = avancer(d, 5000);
    expect(d.fin?.type).toMatch(/annee|victoire|catastrophe/);
    if (d.fin?.type === 'annee') expect(d.fin.gagnants).toEqual(['j0']);
  });
});

describe('le maître du jeu avance tout seul', () => {
  it('enchaîne récolte, marché, expansion, fin de tour, puis les saisons, sans aucune action', () => {
    let d = creer(2, { rythme: 'rapide', toursMax: 20 });
    const phases = new Set<string>();
    const saisons = new Set<number>();
    for (let i = 0; i < 400 && !d.fin; i++) { d = avancer(d, d.config.pasSecondes); phases.add(d.phase); saisons.add(d.saisonIdx); }
    expect(phases).toEqual(new Set(['recolte', 'marche', 'expansion', 'fin']));
    expect(saisons.size).toBeGreaterThanOrEqual(3);
    expect(d.tour).toBeGreaterThan(6);
  });
  it('abrège une phase quand tous les joueurs sont prêts', () => {
    let d = creer(2);
    expect(d.phase).toBe('expansion');
    d = jouer(d, 'j0', 'pret', {}).d;
    d = avancer(d, 3);
    expect(d.phase).toBe('expansion');
    d = jouer(d, 'j1', 'pret', {}).d;
    d = avancer(d, 3);
    expect(d.phase).toBe('fin');
  });
  it('tire des dérèglements selon l’Équilibre (plus il est bas, plus ils sont fréquents)', () => {
    const compte = (equilibre: number) => {
      let n = 0;
      for (let g = 0; g < 40; g++) {
        let d = creer(2, { rythme: 'rapide', toursMax: 24 }, `s${g}`);
        d.equilibre = equilibre;
        const avant = d.journal.length;
        d = avancer(d, 60, `r${g}`);
        n += d.journal.filter((l) => l.texte.startsWith('Dérèglement')).length - 0 * avant;
      }
      return n;
    };
    expect(compte(35)).toBeGreaterThan(compte(95));
  });
});

describe('marché de la Route de la Soie', () => {
  function marche(): EtatB {
    const d = creer(3, { rythme: 'normal' });
    d.phase = 'marche'; d.phaseDebut = 0; d.phaseFin = d.t + 45;
    return d;
  }
  it('offre, contre-offres cachées, révélation à mi-phase, puis échange 1 contre 1', () => {
    let d = marche();
    d = jouer(d, 'j0', 'offrir', { donne: 'eau' }).d;
    const id = d.marche.offres[0].id;
    expect(validerB(d, 'j0', { id: 'offrir', valeur: { donne: 'eau' } }).ok).toBe(false); // une seule offre ouverte
    d = jouer(d, 'j1', 'contrer', { offre: id, donne: 'minerais' }).d;
    d = jouer(d, 'j2', 'contrer', { offre: id, donne: 'terres' }).d;
    const avantRevele = (biomes.vueJoueur(d, 'j0').donnees as { bio: DonneesJoueurB }).bio.marche.mienne!;
    expect(avantRevele.nbContres).toBe(2);
    expect(avantRevele.contres).toEqual([]); // cachées
    expect(validerB(d, 'j0', { id: 'accepter', valeur: { offre: id, avec: 'j1' } }).ok).toBe(false);
    const autre = (biomes.vueJoueur(d, 'j2').donnees as { bio: DonneesJoueurB }).bio.marche.autres[0];
    expect(autre.monContre).toBe('terres');
    d = avancer(d, 24);
    expect(d.marche.revele).toBe(true);
    const apres = (biomes.vueJoueur(d, 'j0').donnees as { bio: DonneesJoueurB }).bio.marche.mienne!;
    expect(apres.contres.map((c) => c.donne).sort()).toEqual(['minerais', 'terres']);
    const r = jouer(d, 'j0', 'accepter', { offre: id, avec: 'j1' });
    expect(r.v.ok).toBe(true);
    expect(joueurDe(r.d, 'j0')!.ressources).toMatchObject({ eau: 1, minerais: 3 });
    expect(joueurDe(r.d, 'j1')!.ressources).toMatchObject({ eau: 3, minerais: 1 });
  });
  it('ne s’ouvre qu’en phase marché', () => {
    const d = creer(2);
    expect(validerB(d, 'j0', { id: 'offrir', valeur: { donne: 'eau' } }).ok).toBe(false);
  });
});

describe('vues : chacun voit ce qui lui sert, rien de plus', () => {
  it('le téléphone montre ma main, mes ressources, ma mission et la carte, mais ni les mains ni les ressources des autres ni la liste des joueurs', () => {
    const d = creer(4);
    const v = biomes.vueJoueur(d, 'j0') as VueJoueur;
    const bio = (v.donnees as { bio: DonneesJoueurB }).bio;
    expect(bio.main).toHaveLength(MAIN_DEPART);
    expect(bio.moi.ressources).toEqual({ eau: 2, energie: 2, terres: 2, minerais: 2 });
    expect(bio.territoires).toHaveLength(TERRITOIRES.length);
    expect(v.secrets[0].valeur.length).toBeGreaterThan(10);
    const json = JSON.stringify(bio);
    for (const j of d.joueurs.slice(1)) {
      expect(json).not.toContain(`"${j.pseudo}"`);
      for (const code of j.main.filter((c) => !joueurDe(d, 'j0')!.main.includes(c))) expect(json).not.toContain(`"code":"${code}","type"`);
    }
    expect((bio as unknown as { joueurs?: unknown }).joueurs).toBeUndefined();
  });
  it('la console montre tous les peuples, leur progression et la carte', () => {
    const d = creer(4);
    const c = (biomes.vueConsole(d) as VueConsole).donnees as { bio: DonneesConsoleB };
    expect(c.bio.joueurs).toHaveLength(4);
    expect(c.bio.joueurs[0]).toHaveProperty('stats.prosperite');
    expect(c.bio.territoires.every((t) => t.proprio === null)).toBe(true);
  });
  it('signale à un joueur ses territoires menacés', () => {
    let d = creer(2);
    const t = libre(d);
    d = jouer(d, 'j0', 'jouer', { carte: donner(d, 'j0', (x) => x === 'Communauté').code, territoire: t }).d;
    const j1 = joueurDe(d, 'j1')!;
    j1.ressources = { eau: 20, energie: 20, terres: 20, minerais: 20 };
    for (let i = 0; i < 4; i++) {
      const def = cartesDuPeuple(j1.peuple).filter((c) => c.type === 'Communauté').sort((a, b) => (b.pression ?? 0) - (a.pression ?? 0))[i];
      j1.main.push(def.code);
      d = jouer(d, 'j1', 'jouer', { carte: def.code, territoire: t }).d;
    }
    const bio = (biomes.vueJoueur(d, 'j0').donnees as { bio: DonneesJoueurB }).bio;
    expect(bio.menaces.map((m) => m.territoire)).toContain(t);
  });
});

// ---------------------------------------------------------------- parties complètes par des IA, via le moteur générique

function monde(n: number) {
  const js = joueurs(n, n);
  let stocke: EtatStocke | null = null;
  const vues = new Map<string, VueJoueur>();
  let cons: VueConsole | null = null;
  let horloge = Date.parse('2026-12-10T20:00:00Z');
  const depot: Depot = {
    charger: async () => (stocke ? structuredClone(stocke) : null),
    creer: async (_s, s) => { stocke = { ...s, version: 0 }; },
    sauver: async (_s, v, etat, echeance) => { if (!stocke || stocke.version !== v) return false; stocke = { ...stocke, etat: structuredClone(etat), echeance, version: v + 1 }; return true; },
    joueurs: async () => js, joueurDeUser: async () => null, journaliser: async () => undefined,
  };
  const deps: Deps = { depot, maintenant: () => horloge, diffuseur: { console: async (_s, d) => void (cons = d.vue), joueur: async (_s, id, d) => void vues.set(id, d.vue) } };
  return { deps, vues, get stocke() { return stocke!; }, get cons() { return cons!; }, avancer: (ms: number) => (horloge += ms), get horloge() { return horloge; } };
}
async function partieIA(nb: number, opts: Record<string, unknown>, salon: string) {
  const m = monde(nb);
  const mod = obtenirModule('eldoria');
  await demarrerPartie(m.deps, salon, 'eldoria', 'standard', opts);
  await jouerIA(m.deps, salon);
  let ticks = 0;
  while (!mod.resultat(m.stocke.etat) && ticks++ < 3000) {
    m.avancer(Math.max(0, Date.parse(m.stocke.echeance!) - m.horloge) + 1);
    expect(await tick(m.deps, salon)).toBe(true);
    await jouerIA(m.deps, salon);
  }
  return { m, d: m.stocke.etat as EtatB, ticks };
}

describe('parties complètes entre IA, via le moteur générique', () => {
  for (const nb of [2, 3, 5]) {
    it(`${nb} peuples : la partie va au bout, les territoires sont conquis, c’est reproductible`, async () => {
      const opts = { rythme: 'rapide', toursMax: 6, pasSecondes: 3 };
      const { d, ticks } = await partieIA(nb, opts, `b-${nb}`);
      expect(d.fin).not.toBeNull();
      expect(ticks).toBeLessThan(3000);
      expect(d.territoires.filter((t) => t.proprietaire !== null).length).toBeGreaterThanOrEqual(nb);
      const bis = await partieIA(nb, opts, `b-${nb}`);
      expect(JSON.stringify(bis.d)).toBe(JSON.stringify(d));
    }, 120_000);
  }
});

describe('PV des peuples, cartes récentes, dernier événement (nouveau design)', () => {
  it('chaque peuple démarre avec 12 PV ; une conquête fait perdre 1 PV au perdant', () => {
    let d = creer(2);
    expect(d.joueurs.every((j) => j.pv === 12)).toBe(true);
    const t = libre(d);
    d = jouer(d, 'j0', 'jouer', { carte: donner(d, 'j0', (x) => x === 'Communauté').code, territoire: t }).d;
    const j1 = joueurDe(d, 'j1')!;
    j1.ressources = { eau: 30, energie: 30, terres: 30, minerais: 30 };
    for (let i = 0; i < 4; i++) {
      const def = cartesDuPeuple(j1.peuple).filter((c) => c.type === 'Communauté').sort((a, b) => (b.pression ?? 0) - (a.pression ?? 0))[i];
      j1.main.push(def.code);
      d = jouer(d, 'j1', 'jouer', { carte: def.code, territoire: t }).d;
    }
    const fin = avancer(d, d.phaseFin - d.t + d.config.pasSecondes);
    expect(fin.territoires.find((x) => x.id === t)!.proprietaire).toBe('j1');
    expect(joueurDe(fin, 'j0')!.pv).toBe(11);
    expect(joueurDe(fin, 'j1')!.derniere).toContain('conquiert');
  });
  it('mémorise les 3 dernières cartes jouées, la dernière action de chacun et le nom des aménagements', () => {
    let d = creer(2);
    const j = joueurDe(d, 'j0')!;
    j.ressources = { eau: 20, energie: 20, terres: 20, minerais: 20 };
    const t = libre(d);
    for (let i = 0; i < 2; i++) d = jouer(d, 'j0', 'jouer', { carte: donner(d, 'j0', (x) => x === 'Communauté').code, territoire: t }).d;
    const am = donner(d, 'j0', (x, f) => x === 'Aménagement' && /renouvelable/i.test(f ?? ''));
    d = jouer(d, 'j0', 'jouer', { carte: am.code, territoire: t }).d;
    d = jouer(d, 'j0', 'jouer', { carte: donner(d, 'j0', (x) => x === 'Communauté').code, territoire: t }).d;
    expect(d.recentes).toHaveLength(3);
    expect(d.recentes[0].joueur).toBe('P0');
    expect(d.territoires.find((x) => x.id === t)!.amenagementNom).toBe(am.nom);
    expect(joueurDe(d, 'j0')!.derniere).toBeTruthy();
    const rival = (biomes.vueJoueur(d, 'j1').donnees as { bio: DonneesJoueurB }).bio.rivaux[0];
    expect(rival).toMatchObject({ territoires: 1, pvMax: 12 });
    expect(rival.derniere).toBeTruthy();
    expect(Object.keys(rival)).not.toContain('ressources'); // rien de privé sur le radar
    const c = (biomes.vueConsole(d).donnees as { bio: DonneesConsoleB }).bio;
    expect(c.joueurs[0].terres[0].amenagements).toContain(am.nom);
    expect(c.recentes).toHaveLength(3);
  });
  it('un dérèglement mémorise l’événement et retire 1 PV aux peuples sans aménagement renouvelable dans ce biome', () => {
    let touches = 0;
    for (let g = 0; g < 30 && !touches; g++) {
      let d = creer(2, { rythme: 'rapide', toursMax: 24 }, `pv${g}`);
      d.equilibre = 20;
      for (const t of d.territoires) t.proprietaire = t.id.length % 2 ? 'j0' : 'j1';
      d = avancer(d, 80, `ev${g}`);
      if (d.evenement) { expect(d.evenement.titre.length).toBeGreaterThan(2); touches += d.evenement.pv.length; expect(d.joueurs.some((j) => j.pv < 12)).toBe(d.evenement.pv.length > 0 || d.joueurs.some((j) => j.pv < 12)); }
    }
    expect(touches).toBeGreaterThan(0);
  });
  it('+1 PV à la récolte pour un peuple qui a un aménagement renouvelable', () => {
    let d = creer(2, { rythme: 'rapide' });
    d.territoires[0].proprietaire = 'j0'; d.territoires[0].amenagement = 'renewable';
    joueurDe(d, 'j0')!.pv = 8;
    d = avancer(d, 60);
    expect(joueurDe(d, 'j0')!.pv).toBeGreaterThan(8);
  });
});
