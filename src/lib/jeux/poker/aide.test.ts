import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { creerPaquetP, meilleureMain } from './cartes';
import { calculerAide, indexCombo, NB_COMBOS } from './aide';
import { carteVersEntier, scoreRapide } from './rapide';

describe('évaluateur rapide = évaluateur de référence', () => {
  it('donne exactement le même score que meilleureMain sur 6000 mains de 5, 6 et 7 cartes', () => {
    const rng = creerRng('equiv');
    for (let i = 0; i < 6000; i++) {
      const n = 5 + (i % 3);
      const cartes = creerPaquetP(rng).slice(0, n);
      expect(scoreRapide(cartes.map(carteVersEntier)), cartes.join(' ')).toBe(meilleureMain(cartes).score);
    }
  });
  it('couvre les mains rares : quintes flush, roue, carrés, fulls avec deux brelans', () => {
    for (const m of ['As 2s 3s 4s 5s 9d Kc', 'Ts Js Qs Ks As 2d 2c', 'As Ad Ac Ah Kd Kc Ks', 'Qs Qh Qd 9c 9h 9s 2d', '2s 3d 4c 5h 6s 7d Kc', 'As 2d 3c 4h 5s Kd Qc']) {
      const c = m.split(' ');
      expect(scoreRapide(c.map(carteVersEntier))).toBe(meilleureMain(c).score);
    }
    expect(indexCombo(meilleureMain('Ts Js Qs Ks As 2d 2c'.split(' ')).score)).toBe(9);
    expect(indexCombo(meilleureMain('5h 6h 7h 8h 9h 2d 2c'.split(' ')).score)).toBe(8);
  });
});

describe('aide : probabilités et équité', () => {
  const pct = (a: ReturnType<typeof calculerAide>, nom: number) => a!.combos[nom];

  it('à la river : plus rien n’est possible, la main finale est obtenue', () => {
    const a = calculerAide(['Ah', 'Ks'], ['5h', 'Ts', 'Ac', 'Kd', '2c'], 1)!;
    expect(a.phase).toBe('river');
    expect(a.mainActuelle).toContain('Double paire');
    expect(a.exact).toBe(true);
    expect(a.combos.filter((c) => c.etat === 'possible')).toHaveLength(0);
    expect(pct(a, 2).etat).toBe('obtenue');
    expect(pct(a, 3).etat).toBe('impossible');
  });
  it('au flop : probabilités EXACTES (énumération des 1081 tableaux) et cohérentes', () => {
    const a = calculerAide(['Ah', 'Ks'], ['5h', 'Ts', 'Ac'], 1)!;
    expect(a.phase).toBe('flop');
    expect(a.meilleure).toBe(1);
    const p = (i: number) => a.combos[i].pct!;
    // « au moins X » : la probabilité ne peut que décroître quand la combinaison est plus forte
    // Vérification croisée : on énumère les 1081 tableaux possibles avec l'évaluateur de RÉFÉRENCE (meilleureMain).
    const vus = new Set(['Ah', 'Ks', '5h', 'Ts', 'Ac']);
    const reste = creerPaquetP(creerRng('x')).filter((c) => !vus.has(c));
    let n = 0; const exact = new Array<number>(NB_COMBOS).fill(0);
    for (let i = 0; i < reste.length; i++) for (let j = i + 1; j < reste.length; j++) {
      n++;
      exact[indexCombo(meilleureMain(['Ah', 'Ks', '5h', 'Ts', 'Ac', reste[i], reste[j]]).score)]++;
    }
    expect(n).toBe(1081);
    for (let k = 2; k < NB_COMBOS; k++) {
      if (exact[k] === 0) expect(a.combos[k].etat).toBe('impossible');
      else expect(a.combos[k].pct).toBeCloseTo(Math.round((exact[k] / n) * 1000) / 10, 5);
    }
    // Une couleur est impossible ici (As♥ 5♥ seulement) même si un full reste possible : c'est la probabilité de TERMINER avec cette combinaison.
    expect(a.combos[5].etat).toBe('impossible');
    expect(a.combos[6].etat).toBe('possible');
    expect(a.rienDePlus).toBeCloseTo(Math.round(((exact[0] + exact[1]) / n) * 1000) / 10, 5);
    // les probabilités de toutes les issues (y compris « rien de plus ») totalisent 100 %
    const somme = a.rienDePlus! + a.combos.reduce((x, c) => x + (c.pct ?? 0), 0);
    expect(somme).toBeGreaterThan(99.7); expect(somme).toBeLessThan(100.3);
    expect(a.combos[9].etat).toBe('impossible'); // pas de royale possible avec 5h et 5 cartes dont As♥ K♠ mélangées de couleurs
  });
  it('un tirage couleur au turn : 9 cartes sur 46 => 19,6 %', () => {
    const a = calculerAide(['Ah', 'Kh'], ['2h', '7h', 'Tc', '9d'], 1)!;
    expect(a.phase).toBe('turn');
    expect(a.combos[5].pct).toBeGreaterThan(19);
    expect(a.combos[5].pct).toBeLessThan(21);
  });
  it('équité avant-flop proche des valeurs connues (±4 points, heads-up)', () => {
    expect(Math.abs(calculerAide(['As', 'Ah'], [], 1)!.victoire - 85)).toBeLessThanOrEqual(4);
    expect(Math.abs(calculerAide(['As', 'Ks'], [], 1)!.victoire - 67)).toBeLessThanOrEqual(4);
    expect(Math.abs(calculerAide(['7d', '2c'], [], 1)!.victoire - 35)).toBeLessThanOrEqual(4);
  });
  it('plus d’adversaires => moins de chances', () => {
    const seul = calculerAide(['As', 'Ah'], [], 1)!.victoire;
    const quatre = calculerAide(['As', 'Ah'], [], 4)!.victoire;
    expect(quatre).toBeLessThan(seul);
  });
  it('est déterministe (même situation, mêmes chiffres) et sans cartes en double', () => {
    const a = calculerAide(['9s', '9d'], ['9h', '2c', 'Kd'], 3)!;
    const b = calculerAide(['9s', '9d'], ['9h', '2c', 'Kd'], 3)!;
    expect(a).toEqual(b);
    expect(a.mainActuelle).toContain('Brelan');
  });
  it('avant-flop : paire servie reconnue, probabilités estimées (jamais « impossible »)', () => {
    const a = calculerAide(['Qs', 'Qd'], [], 2)!;
    expect(a.meilleure).toBe(1);
    expect(a.mainActuelle).toBe('Paire de Dames');
    expect(a.exact).toBe(false);
    expect(a.combos.every((c) => c.etat !== 'impossible')).toBe(true);
  });
  it('rapide : une aide se calcule en quelques dizaines de millisecondes', () => {
    const t = performance.now();
    for (let i = 0; i < 10; i++) calculerAide(['As', 'Kd'], [], 1 + (i % 7));
    expect((performance.now() - t) / 10).toBeLessThan(150);
  });
});

import { configSchema } from './config';
import { poker } from './index';
import { appliquerP, creerEtatP, type Ctx } from './regles';
import type { DonneesPokerJoueur } from './vues';

describe('aide dans la vue du joueur', () => {
  const partie = (o: Record<string, unknown> = {}, n = 3) => creerEtatP(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), 'texas', configSchema.parse(o), creerRng('vue-aide')).etat;
  const aideDe = (d: ReturnType<typeof partie>, id: string) => ((poker.vueJoueur(d, id).donnees as unknown as { poker: DonneesPokerJoueur }).poker.moi.aide);

  it('est fournie à chaque joueur en main, avec le bon nombre d’adversaires', () => {
    const d = partie();
    const a = aideDe(d, 'j0')!;
    expect(a.phase).toBe('preflop');
    expect(a.adversaires).toBe(2);
    expect(a.victoire).toBeGreaterThan(0);
    expect(a.combos).toHaveLength(10);
  });
  it('NE DÉPEND PAS des cartes des adversaires (aucune triche possible) : mêmes cartes à moi, mêmes chiffres', () => {
    const d = partie();
    const avant = aideDe(d, 'j0');
    const e = structuredClone(d);
    // on remplace les cartes des adversaires (en évitant mes cartes et le tableau)
    const interdites = new Set([...e.joueurs[0].main, ...e.tableau]);
    const libres = e.pioche.filter((c) => !interdites.has(c));
    e.joueurs[1].main = [libres[0], libres[1]]; e.joueurs[2].main = [libres[2], libres[3]];
    expect(aideDe(e, 'j0')).toEqual(avant);
    expect(JSON.stringify(poker.vueJoueur(e, 'j0'))).not.toContain(e.joueurs[1].main[0] + '"');
  });
  it('disparaît quand je suis couché, à l’abattage, ou si l’option « aide » est désactivée', () => {
    expect(aideDe(partie({ aide: false }), 'j0')).toBeNull();
    const d = partie();
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('x') };
    const j = c.d.joueurs[c.d.courant];
    appliquerP(c, j, { id: 'coucher', valeur: {} });
    expect(aideDe(c.d, j.id)).toBeNull();
    const reste = c.d.joueurs.find((x) => !x.couche)!;
    expect(aideDe(c.d, reste.id)).not.toBeNull();
    const f = partie({}, 2);
    const c2: Ctx = { d: structuredClone(f), ev: [], rng: creerRng('y') };
    for (let i = 0; i < 2; i++) appliquerP(c2, c2.d.joueurs[c2.d.courant], { id: 'tapis', valeur: {} });
    expect(c2.d.phase).toBe('abattage');
    expect(aideDe(c2.d, 'j0')).toBeNull();
  });
  it('la vue console ne contient aucune statistique', () => {
    expect(JSON.stringify(poker.vueConsole(partie()))).not.toContain('victoire');
  });
});
