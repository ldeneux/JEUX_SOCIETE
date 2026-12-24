import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CartesConsole } from '@/components/cartes/CartesConsole';
import { CartesJoueur } from '@/components/cartes/CartesJoueur';
import { creerRng, type VueConsole, type VueJoueur } from '../contract';
import { configSchema } from './config';
import { sixquiprend } from './index';
import { creerEtatSix } from './regles';

const txt = (html: string) => html.replace(/<!-- -->/g, '');
const partie = (n = 4) => creerEtatSix(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false })), 'partie', configSchema.parse({}), creerRng('ecran-six')).etat;

describe('écrans de « 6 qui prend ! » (rendu serveur)', () => {
  it('la console montre les 4 rangées, les joueurs et qui a choisi, sans aucune main', () => {
    const d = partie();
    const html = txt(renderToString(h(CartesConsole, { jeu: 'sixquiprend', vue: sixquiprend.vueConsole(d) as VueConsole })));
    expect(html).toContain('6 QUI PREND');
    for (const j of d.joueurs) expect(html).toContain(j.pseudo);
    expect(html).toContain('réfléchit');
    expect(html).not.toContain('<button');
    for (const r of d.rangees) expect(html).toContain(`Carte ${r[0]},`);
  });
  it('le téléphone montre MA main (10 cartes touchables) et pas celle des autres', () => {
    const d = partie();
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'sixquiprend', code: 'ABCDE', vue: sixquiprend.vueJoueur(d, 'j1') as VueJoueur, version: 1 })));
    expect(html).toContain('Ma main');
    expect(html).toContain('Choisis une carte de ta main');
    expect((html.match(/<button[^>]*class="[^"]*carte[^"]*"/g) ?? [])).toHaveLength(10);
  });
  it('une fois ma carte jouée, je ne peux plus en choisir une autre', () => {
    const d = partie(3);
    d.joueurs[0].choix = d.joueurs[0].main[0];
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'sixquiprend', code: 'ABCDE', vue: sixquiprend.vueJoueur(d, 'j0') as VueJoueur, version: 1 })));
    expect(html).toContain('En attente des autres');
    expect((html.match(/<button[^>]*class="[^"]*carte[^"]*"/g) ?? [])).toHaveLength(0);
  });
});
