import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { banqueActive, banqueParDefaut, utiliserBanque, validerBanque, type Banque, type QuestionTr } from './banque';
import { configSchema } from './config';
import { trivial } from './index';
import { appliquerTr, avancerTr, courant, creerEtatTr, validerTr, type Ctx } from './regles';
import { simulerTr } from './simulation';
import type { DonneesTrivialJoueur } from './vues';

// Ces tests portent sur les règles : ils utilisent une banque à un seul thème, quel que soit le contenu réel
const unTheme = (): Banque => { const b = banqueParDefaut(); return { ...b, themes: b.themes.filter((t) => t.id === 'TH_CLA_DA'), questions: b.questions.filter((q) => q.id.startsWith('CLA-DA-0')) }; };
beforeEach(() => utiliserBanque(unTheme()));
afterEach(() => utiliserBanque(banqueParDefaut()));

const joueurs = (n: number, ia = false) => Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia }));
const partie = (n = 2, mode = 'adapte', o: Record<string, unknown> = {}, ia = false) => creerEtatTr(joueurs(n, ia), mode, configSchema.parse(o), creerRng('quiz')).etat;
const agir = (d: ReturnType<typeof partie>, id: string, action: { id: string; valeur: unknown }) => {
  expect(validerTr(d, id, action), `${id} ${action.id}`).toEqual({ ok: true });
  const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng(`${id}:${action.id}:${d.compteur}`) };
  appliquerTr(c, c.d.joueurs.find((j) => j.id === id)!, action);
  return c.d;
};
const lettreBonne = (d: ReturnType<typeof partie>) => 'ABCD'[d.courante!.bonne];
const lettreFausse = (d: ReturnType<typeof partie>) => 'ABCD'[(d.courante!.bonne + 1) % 4];
const moi = (d: ReturnType<typeof partie>, id: string) => (trivial.vueJoueur(d, id).donnees as unknown as { trivial: DonneesTrivialJoueur }).trivial;
const apresAges = (n = 2, o: Record<string, unknown> = {}) => {
  let d = partie(n, 'adapte', o);
  for (let i = 0; i < n; i++) d = agir(d, `j${i}`, { id: 'age', valeur: i === 0 ? 'ENF' : 'ADU' });
  return d;
};

describe('banque', () => {
  it('la banque livrée est saine et couvre toutes les tranches', () => {
    const b = banqueParDefaut();
    expect(validerBanque(b)).toEqual([]);
    expect(b.questions.length).toBeGreaterThanOrEqual(30);
    for (const t of ['ENF', 'PREADO', 'ADO', 'JEUNAD', 'ADU', 'SEN']) expect(b.questions.some((q) => q.ages.includes(t as never)), t).toBe(true);
  });
  it('détecte les anomalies', () => {
    const q = banqueParDefaut().questions[0];
    const mauvais: Banque = { ...banqueParDefaut(), questions: [{ ...q, faux: [q.bonne, 'x', 'y'] }, { ...q, theme: 'inconnu' }] };
    const err = validerBanque(mauvais);
    expect(err.some((e) => e.includes('choix en double'))).toBe(true);
    expect(err.some((e) => e.includes('identifiant en double'))).toBe(true);
    expect(err.some((e) => e.includes('thème inconnu'))).toBe(true);
  });
});

describe('départ', () => {
  it('mode adapté : chacun choisit sa tranche, puis le premier joueur reçoit une question', () => {
    let d = partie(3);
    expect(d.phase).toBe('age');
    expect(trivial.attente(d).attendus).toEqual(['j0', 'j1', 'j2']);
    d = agir(d, 'j0', { id: 'age', valeur: 'ENF' });
    expect(d.phase).toBe('age');
    d = agir(d, 'j1', { id: 'age', valeur: 'ADU' });
    d = agir(d, 'j2', { id: 'age', valeur: 'SEN' });
    expect(d.phase).toBe('question');
    expect(courant(d).id).toBe('j0');
    expect(d.courante!.ecart).toBe(0); // question pile pour un enfant
    expect(banqueActive().questions.find((q) => q.id === d.courante!.id)!.ages).toContain('ENF');
  });
  it('mode table commune : pas de choix d’âge', () => {
    const d = partie(2, 'commun');
    expect(d.phase).toBe('question');
  });
  it('un minuteur expiré à l’étape âge applique la tranche adulte par défaut', () => {
    const c: Ctx = { d: partie(2), ev: [], rng: creerRng('x') };
    avancerTr(c);
    expect(c.d.joueurs.map((j) => j.tranche)).toEqual(['ADU', 'ADU']);
    expect(c.d.phase).toBe('question');
  });
  it('les IA choisissent seules leur tranche', () => {
    const d = partie(3, 'adapte', {}, true);
    expect(d.phase).toBe('question');
    expect(d.joueurs.every((j) => j.tranche)).toBe(true);
  });
  it('refuse une tranche inconnue et une action hors phase', () => {
    const d = partie(2);
    expect(validerTr(d, 'j0', { id: 'age', valeur: 'ZZZ' }).ok).toBe(false);
    expect(validerTr(d, 'j0', { id: 'repondre', valeur: 'A' }).ok).toBe(false);
  });
});

describe('secret et zéro malus', () => {
  it('la bonne réponse et les explications ne sortent pas avant la révélation', () => {
    const d = apresAges();
    const q = d.courante!;
    const vues = JSON.stringify([trivial.vueConsole(d), trivial.vueJoueur(d, 'j0'), trivial.vueJoueur(d, 'j1')]);
    expect(vues).not.toContain(q.orale);
    expect(vues).not.toContain(q.detail);
    expect(vues).not.toContain('"revelation":{');
    expect(moi(d, 'j1').revelation).toBeNull();
    expect(moi(d, 'j1').question!.choix).toEqual(q.choix);
  });
  it('une bonne réponse compte, une erreur ne retire rien', () => {
    let d = apresAges(2);
    d = agir(d, 'j0', { id: 'repondre', valeur: lettreFausse(d) });
    expect(d.joueurs[0].bonnes).toBe(0);
    expect(d.joueurs[0].posees).toBe(1);
    expect(d.phase).toBe('revelation');
    expect(moi(d, 'j1').revelation!.correct).toBe(false);
    expect(JSON.stringify(trivial.vueConsole(d))).toContain(d.courante!.orale);
    d = agir(d, 'j0', { id: 'suite', valeur: true });
    expect(courant(d).id).toBe('j1');
    d = agir(d, 'j1', { id: 'repondre', valeur: lettreBonne(d) });
    expect(d.joueurs[1].bonnes).toBe(1);
    expect(d.joueurs[1].parTheme[d.courante!.theme]).toBe(1);
  });
  it('pas de réponse dans le temps : révélation, sans pénalité', () => {
    const d0 = apresAges();
    const c: Ctx = { d: structuredClone(d0), ev: [], rng: creerRng('t') };
    avancerTr(c);
    expect(c.d.phase).toBe('revelation');
    expect(c.d.courante!.reponse).toBeNull();
    expect(c.d.joueurs[0].bonnes).toBe(0);
  });
  it('seul le joueur dont c’est le tour peut répondre, avec une lettre valide', () => {
    const d = apresAges();
    expect(validerTr(d, 'j1', { id: 'repondre', valeur: 'A' }).ok).toBe(false);
    expect(validerTr(d, 'j0', { id: 'repondre', valeur: 'E' }).ok).toBe(false);
    expect(validerTr(d, 'j0', { id: 'suite', valeur: true }).ok).toBe(false);
  });
  it('les choix sont mélangés : la bonne réponse n’est pas toujours au même endroit', () => {
    const pos = new Set<number>();
    for (let i = 0; i < 30; i++) {
      const d = creerEtatTr(joueurs(2), 'commun', configSchema.parse({}), creerRng(`m${i}`)).etat;
      pos.add(d.courante!.bonne);
    }
    expect(pos.size).toBeGreaterThanOrEqual(3);
  });
});

describe('fin de partie', () => {
  it('le thème est validé à l’objectif ; la victoire se vérifie à la fin du tour de table', () => {
    let d = apresAges(2, { objectif: 1, parts: 1 });
    d = agir(d, 'j0', { id: 'repondre', valeur: lettreBonne(d) });
    expect(d.joueurs[0].valides).toHaveLength(1);
    d = agir(d, 'j0', { id: 'suite', valeur: true });
    expect(d.fin).toBeNull(); // j1 n'a pas encore joué
    d = agir(d, 'j1', { id: 'repondre', valeur: lettreFausse(d) });
    d = agir(d, 'j1', { id: 'suite', valeur: true });
    expect(d.fin!.vainqueurs).toEqual(['j0']);
    expect(trivial.resultat(d)!.vainqueurs).toEqual(['j0']);
    expect(trivial.attente(d).attendus).toEqual([]);
    expect(validerTr(d, 'j0', { id: 'suite', valeur: true }).ok).toBe(false);
  });
  it('égalité : les deux joueurs qui valident au même tour gagnent ensemble', () => {
    let d = apresAges(2, { objectif: 1, parts: 1 });
    for (const id of ['j0', 'j1']) {
      d = agir(d, id, { id: 'repondre', valeur: lettreBonne(d) });
      d = agir(d, id, { id: 'suite', valeur: true });
    }
    expect(d.fin!.vainqueurs.sort()).toEqual(['j0', 'j1']);
    expect(d.fin!.titre).toContain('Égalité');
  });
});

describe('questions', () => {
  it('aucune répétition tant qu’il reste des questions dans le thème, puis on recommence', () => {
    const n = unTheme().questions.length;
    let d = partie(2, 'commun', { objectif: 15 });
    const vues: string[] = [];
    for (let i = 0; i < n; i++) {
      vues.push(d.courante!.id);
      const id = courant(d).id;
      d = agir(d, id, { id: 'repondre', valeur: 'A' });
      d = agir(d, id, { id: 'suite', valeur: true });
    }
    expect(new Set(vues).size).toBe(n);
    expect(d.courante).not.toBeNull(); // la banque est épuisée : le thème recommence sans bloquer
  });
  it('élargit aux tranches voisines quand la tranche du joueur est épuisée', () => {
    const b = unTheme();
    const q: QuestionTr[] = b.questions.map((x, i) => ({ ...x, id: `Q${i}`, ages: i === 0 ? ['SEN'] : ['ENF'] }));
    utiliserBanque({ ...b, questions: q });
    let d = partie(2);
    d = agir(d, 'j0', { id: 'age', valeur: 'SEN' });
    d = agir(d, 'j1', { id: 'age', valeur: 'ENF' });
    expect(d.courante!.id).toBe('Q0'); // la seule question pour un senior
    d = agir(d, 'j0', { id: 'repondre', valeur: 'A' });
    d = agir(d, 'j0', { id: 'suite', valeur: true });
    d = agir(d, 'j1', { id: 'repondre', valeur: 'A' });
    d = agir(d, 'j1', { id: 'suite', valeur: true });
    expect(d.courante!.ecart).toBe(5); // plus rien pour un senior : on prend la plus proche
  });
});

describe('plusieurs thèmes', () => {
  const deuxThemes = (): Banque => {
    const b = unTheme();
    const moitie = Math.floor(b.questions.length / 2);
    return {
      ...b,
      themes: [...b.themes, { id: 'TH_AUTRE', nom: 'Autre thème', emoji: '🎲' }],
      questions: b.questions.map((q, i) => (i < moitie ? q : { ...q, id: `${q.id}b`, theme: 'TH_AUTRE' })),
    };
  };
  it('le joueur choisit son thème ; le thème validé n’est plus proposé ; il faut les deux thèmes pour gagner', () => {
    utiliserBanque(deuxThemes());
    let d = partie(2, 'commun', { objectif: 1, parts: 6 });
    expect(d.partsRequises).toBe(2);
    expect(d.phase).toBe('theme');
    expect(d.propositions).toHaveLength(2);
    expect(validerTr(d, 'j0', { id: 'theme', valeur: 'inconnu' }).ok).toBe(false);
    d = agir(d, 'j0', { id: 'theme', valeur: 'TH_CLA_DA' });
    d = agir(d, 'j0', { id: 'repondre', valeur: lettreBonne(d) });
    expect(d.joueurs[0].valides).toEqual(['TH_CLA_DA']);
    d = agir(d, 'j0', { id: 'suite', valeur: true });
    d = agir(d, 'j1', { id: 'theme', valeur: 'TH_CLA_DA' });
    d = agir(d, 'j1', { id: 'repondre', valeur: lettreFausse(d) });
    d = agir(d, 'j1', { id: 'suite', valeur: true });
    expect(d.fin).toBeNull();
    expect(d.phase).toBe('question'); // j0 n'a plus qu'un thème à valider : choisi d'office
    expect(d.courante!.theme).toBe('TH_AUTRE');
  });
  it('un minuteur expiré à l’étape thème en choisit un au hasard', () => {
    utiliserBanque(deuxThemes());
    const c: Ctx = { d: partie(2, 'commun'), ev: [], rng: creerRng('h') };
    avancerTr(c);
    expect(c.d.phase).toBe('question');
  });
});

describe('narration et IA', () => {
  it('la console lit la question puis la réponse, et reste muette entre-temps', () => {
    let d = apresAges();
    expect(trivial.vueConsole(d).narration).toContain(d.courante!.texte);
    expect(trivial.vueConsole(d).narration).toContain('A :');
    d = agir(d, 'j0', { id: 'repondre', valeur: lettreBonne(d) });
    expect(trivial.vueConsole(d).narration).toContain('Bonne réponse');
    expect(trivial.vueConsole(d).narration).toContain(d.courante!.orale);
    expect(trivial.vueConsole(partie(2)).narration).toBeUndefined();
  });
  it('des parties 100 % IA se terminent pour 2 à 8 joueurs, dans les deux modes', () => {
    for (const nb of [2, 3, 5, 8]) for (const mode of ['adapte', 'commun']) {
      const r = simulerTr(nb, `sim${nb}${mode}`, mode, { objectif: 3 });
      expect(r.ok, `${nb} joueurs ${mode}`).toBe(true);
      expect(r.etat.fin!.vainqueurs.length).toBeGreaterThan(0);
    }
  });
  it('l’IA répond juste plus souvent aux questions faciles', () => {
    const r = simulerTr(6, 'stat', 'commun', { objectif: 15 });
    const tot = r.etat.joueurs.reduce((a, j) => a + j.bonnes, 0);
    const poses = r.etat.joueurs.reduce((a, j) => a + j.posees, 0);
    expect(tot / poses).toBeGreaterThan(0.4);
    expect(tot / poses).toBeLessThan(0.95);
  });
});

describe('édition par joueur', () => {
  it('attend le choix de chacun puis tire dans la banque du joueur', () => {
    const config = trivial.configSchema.parse({ editionParJoueur: true });
    const joueurs = [{ id: 'a', pseudo: 'Ana', place: 0 }, { id: 'b', pseudo: 'Bea', place: 1 }];
    let { etat } = trivial.setup({ joueurs, mode: 'commun', config, rng: creerRng('x') } as never);
    const jouer = (id: string, a: string, valeur: string) => {
      expect(trivial.valider(etat, id, { id: a, valeur }).ok).toBe(true);
      etat = trivial.appliquer(etat, id, { id: a, valeur }, creerRng(a + id)).etat;
    };
    jouer('a', 'edition', 'harry-potter');
    expect(etat.phase).toBe('age');
    jouer('b', 'edition', 'basket');
    const noms = () => (trivial.vueConsole(etat).donnees as any).trivial.propositions.map((t: any) => t.nom);
    expect(etat.phase).toBe('theme');
    expect(noms()).toContain('Personnages');
    jouer('a', 'theme', etat.propositions[0]);
    jouer('a', 'repondre', 'A');
    jouer('a', 'suite', 'ok');
    expect(noms()).toContain('Légendes');
  });
});
