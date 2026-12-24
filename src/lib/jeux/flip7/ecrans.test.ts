import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CartesConsole } from '@/components/cartes/CartesConsole';
import { CartesJoueur } from '@/components/cartes/CartesJoueur';
import { creerRng, type VueConsole, type VueJoueur } from '../contract';
import { configSchema } from './config';
import { flip7 } from './index';
import { creerEtatF7 } from './regles';

const txt = (html: string) => html.replace(/<!-- -->/g, '');
const partie = (n = 3) => creerEtatF7(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false })), 'partie', configSchema.parse({}), creerRng('ecran-f7')).etat;

describe('écrans de « Flip 7 » (rendu serveur)', () => {
  it('la console montre tous les joueurs avec leurs cartes, la pioche et la défausse', () => {
    const d = partie(4);
    const html = txt(renderToString(h(CartesConsole, { jeu: 'flip7', vue: flip7.vueConsole(d) as VueConsole })));
    expect(html).toContain('FLIP 7');
    for (const j of d.joueurs) expect(html).toContain(j.pseudo);
    expect(html).toContain('Pioche (');
    expect(html).not.toContain('<button');
  });
  it('à mon tour : Piocher, Je m’arrête et ma jauge de risque ; sinon aucun bouton d’action', () => {
    const d = partie(3);
    const id = d.joueurs[d.courant].id;
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'flip7', code: 'ABCDE', vue: flip7.vueJoueur(d, id) as VueJoueur, version: 1 })));
    if (d.phase === 'tour') {
      expect(html).toContain('Piocher');
      expect(html).toContain('Je m’arrête');
      expect(html).toContain('Risque de brûler');
    }
    const autre = d.joueurs.find((_, i) => i !== d.courant)!.id;
    const html2 = txt(renderToString(h(CartesJoueur, { jeu: 'flip7', code: 'ABCDE', vue: flip7.vueJoueur(d, autre) as VueJoueur, version: 1 })));
    expect(html2).not.toContain('🃏 Piocher');
  });
  it('quand je dois choisir la cible d’un Gel, les joueurs en jeu sont proposés', () => {
    const d = partie(3);
    d.phase = 'cible'; d.effets = [{ type: 'gel', de: 'j0', carte: 'Agel' }];
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'flip7', code: 'ABCDE', vue: flip7.vueJoueur(d, 'j0') as VueJoueur, version: 1 })));
    expect(html).toContain('Choisis la cible');
    expect(html).toContain('Moi-même');
    expect(html).toContain('Joueur1');
  });
});
