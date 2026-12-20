import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CartesConsole } from '@/components/cartes/CartesConsole';
import { CartesJoueur } from '@/components/cartes/CartesJoueur';
import { creerRng, type VueConsole, type VueJoueur } from '../contract';
import { configSchema } from './config';
import { poker } from './index';
import { appliquerP, creerEtatP, type Ctx } from './regles';

const txt = (html: string) => html.replace(/<!-- -->/g, '');
const partie = (o: Record<string, unknown> = {}, n = 3) => creerEtatP(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false })), 'texas', configSchema.parse(o), creerRng('ecran')).etat;

describe('écrans du poker (rendu serveur)', () => {
  it('le téléphone montre mes deux cartes, mes jetons et les boutons quand c’est mon tour', () => {
    const d = partie();
    const id = d.joueurs[d.courant].id;
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'poker', code: 'ABCDE', vue: poker.vueJoueur(d, id) as VueJoueur, version: 1 })));
    expect(html).toContain('Mes cartes');
    expect(html).toContain('Se coucher');
    expect(html).toContain('Suivre 20');
    expect(html).toContain('Tapis (1000)');
    expect((html.match(/role="img"/g) ?? []).length).toBe(2); // mes 2 cartes (les emplacements vides du tableau sont décoratifs)
  });
  it('l’aide affiche les chances de victoire et la liste des combinaisons (et disparaît si on la désactive)', () => {
    const d = partie();
    const id = d.joueurs[d.courant].id;
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'poker', code: 'ABCDE', vue: poker.vueJoueur(d, id) as VueJoueur, version: 1 })));
    expect(html).toContain('Chances de victoire (estimation)');
    expect(html).toContain('Statistiques main');
    expect(html).toContain('Mes chances');
    expect(html).toContain('Combinaisons');
    expect(html).toContain('AVANT-FLOP');
    expect(html).toMatch(/Mes chances : \d+ %/);
    const sans = txt(renderToString(h(CartesJoueur, { jeu: 'poker', code: 'ABCDE', vue: poker.vueJoueur(partie({ aide: false }), id) as VueJoueur, version: 1 })));
    expect(sans).not.toContain('Chances de victoire');
    expect(sans).not.toContain('Combinaisons');
  });
  it('sans la parole, pas de bouton d’action', () => {
    const d = partie();
    const autre = d.joueurs.find((_, i) => i !== d.courant)!.id;
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'poker', code: 'ABCDE', vue: poker.vueJoueur(d, autre) as VueJoueur, version: 1 })));
    expect(html).not.toContain('Se coucher');
  });
  it('la console montre tous les joueurs, le pot et les blinds, sans carte privée', () => {
    const d = partie();
    const html = txt(renderToString(h(CartesConsole, { jeu: 'poker', vue: poker.vueConsole(d) as VueConsole })));
    for (const j of d.joueurs) expect(html).toContain(j.pseudo);
    expect(html).toContain('POKER');
    expect(html).toContain('Pot : 30');
    expect(html).toContain('blinds 10/20');
    expect(html).not.toContain('<button');
    expect((html.match(/aria-label="Carte face cachée"/g) ?? []).length).toBe(6);
  });
  it('à l’abattage, la console annonce le gagnant', () => {
    const d = partie({}, 2);
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('x') };
    for (let i = 0; i < 2; i++) appliquerP(c, c.d.joueurs[c.d.courant], { id: 'tapis', valeur: {} });
    const html = txt(renderToString(h(CartesConsole, { jeu: 'poker', vue: poker.vueConsole(c.d) as VueConsole })));
    expect(html).toMatch(/remporte|se partagent/);
    expect(html).toContain('Abattage');
  });
  it('strip : le joueur à sec voit ses vêtements à vendre ; sans mode adulte, aucune trace de gage', () => {
    const d = partie({ adulte: true, adulteMode: 'strip', vetements: 3 }, 2);
    d.joueurs[0].rachat = true; d.joueurs[0].jetons = 0; d.phase = 'rachat'; d.courant = -1;
    const tel = txt(renderToString(h(CartesJoueur, { jeu: 'poker', code: 'ABCDE', vue: poker.vueJoueur(d, 'j0') as VueJoueur, version: 1 })));
    expect(tel).toContain('Vendre : Chaussettes');
    expect(tel).toContain('Abandonner');
    const classique = txt(renderToString(h(CartesJoueur, { jeu: 'poker', code: 'ABCDE', vue: poker.vueJoueur(partie(), 'j0') as VueJoueur, version: 1 })));
    expect(classique).not.toContain('Gage');
    expect(classique).not.toContain('Vendre');
  });
});
