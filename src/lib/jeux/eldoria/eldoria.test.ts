import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { eldoria, type EtatEL } from './index';
import { CARTES, CARTES_LISTE, CRISTAUX, FACTIONS, FLEAUX, LIEUX_ORDINAIRES, OBJECTIFS, deckDe } from './donnees';
import { EFFETS } from './cartes';
import { descripteursEL } from './regles';
import { J, provincesDe } from './etat';

function verifier(d: EtatEL) {
  // Conservation globale des cartes : chaque carte de chaque deck existe exactement une fois quelque part.
  let total = 0;
  for (const j of d.joueurs) total += j.deck.length + j.main.length + j.defausse.length;
  total += d.unites.filter((u) => u.carte !== 'X01').length + d.reliques.length + d.pieges.length;
  const volants = [...(d.fenetre?.pile ?? []), ...d.file, ...d.reprise, ...(d.resolution ? [d.resolution] : [])];
  for (const f of volants) {
    if (CARTES[f.carte] && ['Réaction', 'Intrigue', 'Événement'].includes(CARTES[f.carte].type)) total++;
    else if (f.carte === 'sys:relique' || f.carte === 'sys:piege') total++;
  }
  // Une carte tout juste payée mais dont la frame est en attente de décision compte une fois (déjà dans volants).
  expect(total, `cartes perdues ou dupliquées au tour ${d.tour}`).toBe(d.joueurs.length * 50);

  for (const j of d.joueurs) {
    expect(j.energie).toBeGreaterThanOrEqual(0);
    expect(j.reserve).toBeGreaterThanOrEqual(0);
    expect(j.reserve).toBeLessThanOrEqual(d.config.reserveMax);
  }
  const uids = d.unites.map((u) => u.uid);
  expect(new Set(uids).size).toBe(uids.length);
  for (const u of d.unites) {
    if (u.prov) expect(d.lieuxEtat[u.prov].proprio, `garnison sans propriétaire (${u.carte})`).toBe(u.ctrl);
    if (u.relique) expect(d.reliques.find((r) => r.uid === u.relique)?.sur).toBe(u.uid);
  }
  for (const r of d.reliques) if (r.sur) expect(d.unites.find((u) => u.uid === r.sur)?.relique).toBe(r.uid);
  for (const l of d.riviere) expect(d.lieuxEtat[l].proprio).toBeNull();
  const cr = d.joueurs.flatMap((j) => j.cristaux);
  expect(new Set(cr).size).toBe(cr.length);
  for (const id of cr) expect([...d.riviere, ...d.pocheLieux]).not.toContain(`c_${id}`);
}

function descAleatoire(d: EtatEL, id: string, rng: ReturnType<typeof creerRng>) {
  const x = descripteursEL(d, J(d, id))[0];
  if (!x || x.type !== 'choix') return null;
  return { id: x.id, valeur: rng.tirer(x.options).valeur };
}

function jouer(seed: string, n: number, humains: number, maxPas = 40000) {
  const rng = creerRng(seed);
  const joueurs = Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i >= humains }));
  let d = eldoria.setup({ joueurs, mode: 'classique', config: eldoria.configSchema.parse({}), rng: creerRng(seed + ':setup') }).etat as EtatEL;
  for (let pas = 0; pas < maxPas; pas++) {
    if (pas % 7 === 0 || d.phase === 'fin') verifier(d);
    if (eldoria.resultat(d)) return { fini: true, d, pas };
    const r = creerRng(`${seed}:${pas}`);
    const att = eldoria.attente(d);
    if (!att.attendus.length || r.suivant() < 0.01) { d = eldoria.avancer(d, r).etat as EtatEL; continue; }
    const id = r.tirer(att.attendus);
    const p = J(d, id);
    const action = p.ia ? eldoria.ia!(d, id, r) : descAleatoire(d, id, r);
    if (!action) { d = eldoria.avancer(d, r).etat as EtatEL; continue; }
    const v = eldoria.valider(d, id, action);
    expect(v.ok, `action proposée mais refusée (${action.id}=${action.valeur}) : ${v.ok ? '' : v.raison}`).toBe(true);
    d = eldoria.appliquer(d, id, action, r).etat as EtatEL;
  }
  return { fini: false, d, pas: maxPas };
}

describe('contenu (fiche projet v1)', () => {
  it('100 cartes de faction, decks de 50, 32 lieux, 12 cristaux (28 prestige), 20 objectifs, 9 Fléaux', () => {
    expect(CARTES_LISTE.filter((c) => c.faction !== 'neutre')).toHaveLength(100);
    for (const f of FACTIONS) {
      expect(deckDe(f.id)).toHaveLength(50);
      const cs = CARTES_LISTE.filter((c) => c.faction === f.id);
      expect(cs).toHaveLength(20);
      expect(cs.filter((c) => c.rar === 'C')).toHaveLength(12);
      expect(cs.filter((c) => c.rar === 'R')).toHaveLength(6);
      expect(cs.filter((c) => c.rar === 'L')).toHaveLength(2);
      expect(cs.filter((c) => c.type === 'Unité')).toHaveLength(8);
      expect(cs.filter((c) => c.type === 'Héros')).toHaveLength(2);
    }
    expect(LIEUX_ORDINAIRES).toHaveLength(20);
    expect(CRISTAUX).toHaveLength(12);
    expect(CRISTAUX.reduce((s, c) => s + c.prestige, 0)).toBe(28);
    expect(OBJECTIFS).toHaveLength(20);
    expect(FLEAUX).toHaveLength(9);
  });
  it('chaque Événement, Intrigue et Réaction a son effet ; chaque effet « engagé / début d’Âge » existe', () => {
    for (const c of CARTES_LISTE) if (['Événement', 'Intrigue', 'Réaction'].includes(c.type)) expect(EFFETS[c.id], c.id).toBeDefined();
    for (const id of ['D03', 'S01', 'S04', 'K01', 'K07', 'N03', 'N06', 'N07', 'N09', 'D10', 'S09']) expect(EFFETS[`engage:${id}`], id).toBeDefined();
    for (const id of ['D07', 'D12', 'S12', 'K12', 'N12']) expect(EFFETS[`age:${id}`], id).toBeDefined();
  });
});

describe('parties simulées', () => {
  it('mise en place : mains de 5, mulligan, objectifs, 5 lieux visibles, cristaux du palier I dans la pioche', () => {
    for (const n of [2, 3, 4, 5]) {
      const d = eldoria.setup({ joueurs: Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i })), mode: 'classique', config: eldoria.configSchema.parse({}), rng: creerRng('mise' + n) }).etat as EtatEL;
      expect(d.phase).toBe('mulligan');
      expect(new Set(d.joueurs.map((j) => j.faction)).size).toBe(n);
      for (const j of d.joueurs) { expect(j.main).toHaveLength(5); expect(j.deck).toHaveLength(45); expect(j.objectifsPropo).toHaveLength(3); }
      expect(d.riviere).toHaveLength(5);
      const dansPioche = [...d.riviere, ...d.pocheLieux].filter((l) => l.startsWith('c_')).length;
      expect(dansPioche).toBe(3);
      verifier(d);
    }
  });

  it('bots aléatoires : aucune erreur, aucun blocage, cartes conservées (2 à 5 joueurs)', () => {
    for (const n of [2, 3, 4, 5]) {
      for (let i = 0; i < 3; i++) {
        const r = jouer(`rnd-${n}-${i}`, n, n);
        expect(r.fini, `blocage ${n} joueurs seed ${i} (tour ${r.d.tour}, étape ${r.d.etape}, phase ${r.d.phase})`).toBe(true);
        verifier(r.d);
      }
    }
  }, 600_000);

  it('IA seules : parties complètes jusqu’au décompte, avec un vainqueur désigné', () => {
    const stats = { repousse: 0, total: 0, tours: 0, provinces: 0, cristaux: 0 };
    for (const n of [2, 3, 4, 5]) {
      for (let i = 0; i < 4; i++) {
        const r = jouer(`ia-${n}-${i}`, n, 0);
        expect(r.fini, `blocage IA ${n}/${i} (tour ${r.d.tour}, étape ${r.d.etape})`).toBe(true);
        expect(r.d.vainqueur!.vainqueurs.length).toBeGreaterThan(0);
        stats.total++; stats.tours += r.d.tour - 1; if (r.d.assaut.repousse) stats.repousse++;
        stats.provinces += r.d.joueurs.reduce((s, j) => s + provincesDe(r.d, j.id).length, 0);
        stats.cristaux += r.d.joueurs.reduce((s, j) => s + j.cristaux.length, 0);
      }
    }
    console.log('Eldoria IA :', stats);
  }, 900_000);
});
