import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CartesConsole } from '@/components/cartes/CartesConsole';
import { CartesJoueur } from '@/components/cartes/CartesJoueur';
import { creerRng, type VueConsole, type VueJoueur } from '../contract';
import { configSchema } from './config';
import { skyjo } from './index';
import { creerEtatS } from './regles';
import { simuler } from './simulation';

const txt = (html: string) => html.replace(/<!-- -->/g, '');
const partie = () => creerEtatS(Array.from({ length: 3 }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false })), 'partie', configSchema.parse({}), creerRng('ecran')).etat;

describe('écrans du Skyjo (rendu serveur)', () => {
  it('le téléphone montre ma grille de 12 cartes, la pioche, la défausse et les autres grilles', () => {
    const d = partie();
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'skyjo', code: 'ABCDE', vue: skyjo.vueJoueur(d, 'j0') as VueJoueur, version: 1 })));
    expect(html).toContain('Pioche');
    expect(html).toContain('Défausse');
    expect(html).toContain('Joueur1');
    expect(html).toContain('Retourne deux cartes');
    expect((html.match(/aria-label="Carte face cachée"/g) ?? []).length).toBeGreaterThanOrEqual(12);
  });
  it('la console montre toutes les grilles sans bouton, et aucune valeur cachée', () => {
    const d = partie();
    d.joueurs[1].grille[4] = { v: 11, revele: false };
    const html = txt(renderToString(h(CartesConsole, { jeu: 'skyjo', vue: skyjo.vueConsole(d) as VueConsole })));
    for (const j of d.joueurs) expect(html).toContain(j.pseudo);
    expect(html).not.toContain('<button');
    expect(html).not.toContain('aria-label="Carte 11"');
  });
  it('affiche la fin de partie et le gage en mode adulte', () => {
    const { etat } = simuler(2, 'manche', 'adulte-ecran', { adulte: true });
    expect(etat.fin).not.toBeNull();
    const html = txt(renderToString(h(CartesConsole, { jeu: 'skyjo', vue: skyjo.vueConsole(etat) as VueConsole })));
    expect(html).toContain('🏆');
    expect(html).toContain(etat.gage!.texte);
    const sans = simuler(2, 'manche', 'adulte-ecran', { adulte: false }).etat;
    expect(txt(renderToString(h(CartesConsole, { jeu: 'skyjo', vue: skyjo.vueConsole(sans) as VueConsole })))).not.toContain('Gage');
  });
});
