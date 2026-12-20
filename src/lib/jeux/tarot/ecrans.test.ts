import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CartesConsole } from '@/components/cartes/CartesConsole';
import { CartesJoueur } from '@/components/cartes/CartesJoueur';
import { creerRng, type Evenement, type VueConsole, type VueJoueur } from '../contract';
import { configSchema } from './config';
import { tarot } from './index';
import { appliquerT, courant, creerEtatT, joueurDe } from './regles';
import { simuler } from './simulation';

const txt = (html: string) => html.replace(/<!-- -->/g, '');
const partie = (n = 4) => creerEtatT(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false })), 'standard', configSchema.parse({}), creerRng('ecran')).etat;

describe('écrans du Tarot (rendu serveur)', () => {
  it('le téléphone du joueur qui parle propose les enchères, les autres attendent', () => {
    const d = partie();
    const parle = courant(d).id;
    const autre = d.joueurs.find((j) => j.id !== parle)!.id;
    const a = txt(renderToString(h(CartesJoueur, { jeu: 'tarot', code: 'ABCDE', vue: tarot.vueJoueur(d, parle) as VueJoueur, version: 1 })));
    for (const mot of ['Ton enchère', 'Passer', 'Prise', 'Garde', 'Garde sans le chien', 'Garde contre le chien', 'Ma main']) expect(a).toContain(mot);
    expect((a.match(/<title>/g) ?? []).length).toBeGreaterThanOrEqual(18); // la main est affichée pendant les enchères
    const b = txt(renderToString(h(CartesJoueur, { jeu: 'tarot', code: 'ABCDE', vue: tarot.vueJoueur(d, autre) as VueJoueur, version: 1 })));
    expect(b).not.toContain('Ton enchère');
    expect(b).toContain('En attente de');
  });
  it('affiche ma main de 18 cartes en cours de jeu et ne montre jamais la main des autres', () => {
    const d = partie();
    const p = courant(d);
    const e = (() => { let x = d; for (let i = 0; i < 4; i++) { const c = { d: structuredClone(x), ev: [] as Evenement[], rng: creerRng('a') }; appliquerT(c, courant(c.d), { id: 'annoncer', valeur: { contrat: i === 0 ? 3 : 0 } }); x = c.d; } return x; })();
    expect(e.phase).toBe('jeu');
    const j = courant(e);
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'tarot', code: 'ABCDE', vue: tarot.vueJoueur(e, j.id) as VueJoueur, version: 2 })));
    expect((html.match(/<title>/g) ?? []).length).toBeGreaterThanOrEqual(18);
    const autre = e.joueurs.find((x) => x.id !== j.id)!;
    for (const c of autre.main.filter((x) => !joueurDe(e, j.id)!.main.includes(x)).slice(0, 5)) expect(html).not.toContain(`aria-label="${c}"`);
    void p;
  });
  it('la console montre la table, les scores et le contrat sans bouton ni main', () => {
    const d = partie();
    const html = txt(renderToString(h(CartesConsole, { jeu: 'tarot', vue: tarot.vueConsole(d) as VueConsole })));
    for (const j of d.joueurs) expect(html).toContain(j.pseudo);
    expect(html).toContain('TAROT');
    expect(html).toContain('Donne 1/5');
    expect(html).not.toContain('<button');
  });
  it('affiche le résultat et le gage en fin de partie', () => {
    const { etat } = simuler(4, 'ecran-fin', { donnes: 1, adulte: true });
    expect(etat.fin).not.toBeNull();
    const cons = txt(renderToString(h(CartesConsole, { jeu: 'tarot', vue: tarot.vueConsole(etat) as VueConsole })));
    expect(cons).toContain('🏆');
    expect(cons).toContain(etat.gage!.texte);
    const tel = txt(renderToString(h(CartesJoueur, { jeu: 'tarot', code: 'ABCDE', vue: tarot.vueJoueur(etat, etat.joueurs[0].id) as VueJoueur, version: 9 })));
    expect(tel).toMatch(/Victoire|gagne/);
    const sans = simuler(4, 'ecran-fin', { donnes: 1 }).etat;
    expect(txt(renderToString(h(CartesConsole, { jeu: 'tarot', vue: tarot.vueConsole(sans) as VueConsole })))).not.toContain('Gage');
  });
});
