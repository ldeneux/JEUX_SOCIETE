import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CartesConsole } from '@/components/cartes/CartesConsole';
import { CartesJoueur } from '@/components/cartes/CartesJoueur';
import { creerRng, type VueConsole, type VueJoueur } from '../contract';
import { configSchema } from './config';
import { uno } from './index';
import { creerEtatU, joueurDe } from './regles';
import { simuler } from './simulation';

const txt = (html: string) => html.replace(/<!-- -->/g, '');
const partie = (o: Record<string, unknown> = {}) => creerEtatU(Array.from({ length: 3 }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false })), 'points', configSchema.parse(o), creerRng('ecran')).etat;

describe('écrans du UNO (rendu serveur)', () => {
  it('le téléphone montre la table, les autres joueurs et ma main (7 cartes)', () => {
    const d = partie();
    const html = txt(renderToString(h(CartesJoueur, { jeu: 'uno', code: 'ABCDE', vue: uno.vueJoueur(d, 'j0') as VueJoueur, version: 1 })));
    expect(html).toContain('Ma main');
    expect(html).toContain('Joueur1');
    expect(html).toContain('Pioche');
    expect((html.match(/role="button"/g) ?? []).length).toBeGreaterThanOrEqual(7);
    expect(html).not.toContain('Gage');
  });
  it('la console montre tous les joueurs et la table, sans main ni bouton', () => {
    const d = partie();
    const html = txt(renderToString(h(CartesConsole, { jeu: 'uno', vue: uno.vueConsole(d) as VueConsole })));
    for (const j of d.joueurs) expect(html).toContain(j.pseudo);
    expect(html).toContain('UNO');
    expect(html).not.toContain('<button');
    const mainJ1 = joueurDe(d, 'j1')!.main;
    for (const code of mainJ1) expect(html).not.toContain(`aria-label="${code}"`);
  });
  it('affiche le gage et le résultat en fin de partie quand le mode adulte est actif', () => {
    const { etat } = simuler(2, 'manche', 'adulte-ecran', { adulte: true });
    expect(etat.fin).not.toBeNull();
    expect(etat.gage).not.toBeNull();
    const gagnant = etat.fin!.vainqueurs[0];
    const perdant = etat.joueurs.find((j) => j.id !== gagnant)!.id;
    const tel = txt(renderToString(h(CartesJoueur, { jeu: 'uno', code: 'ABCDE', vue: uno.vueJoueur(etat, perdant) as VueJoueur, version: 3 })));
    expect(tel).toContain(etat.gage!.texte);
    const cons = txt(renderToString(h(CartesConsole, { jeu: 'uno', vue: uno.vueConsole(etat) as VueConsole })));
    expect(cons).toContain(etat.gage!.texte);
    // sans le mode adulte, jamais de gage à l'écran
    const sans = simuler(2, 'manche', 'adulte-ecran', { adulte: false }).etat;
    expect(txt(renderToString(h(CartesConsole, { jeu: 'uno', vue: uno.vueConsole(sans) as VueConsole })))).not.toContain('Gage');
  });
});
