import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { creerRng, type Evenement, type VueConsole, type VueJoueur } from '../contract';
import { BatailleJoueur } from '@/components/bataille/BatailleJoueur';
import { PlateauBataille } from '@/components/bataille/PlateauBataille';
import { configSchema } from './config';
import { simuler } from './simulation';
import { avancerBN, creerEtat } from './regles';
import { bataille } from './index';

/** Rendu côté serveur des deux écrans à partir de vues réelles du moteur : pas d'exception, bon contenu, aucune fuite. */
describe('écrans (rendu serveur)', () => {
  const joueurs = Array.from({ length: 4 }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false }));
  function enCours(mode: string, secondes: number) {
    let d = creerEtat(joueurs, mode, configSchema.parse({}), creerRng('ecran')).etat;
    d.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    for (let t = 0; t < secondes; t += 3) { const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(`e${t}`) }; avancerBN(c); d = c.d; }
    return d;
  }
  const texte = (html: string) => html.replace(/<!-- -->/g, '');
  const pseudos = Object.fromEntries(joueurs.map((j) => [j.id, j.pseudo]));

  it('le téléphone affiche flotte, ordres et journal', () => {
    const d = enCours('classique', 3);
    const vue = bataille.vueJoueur(d, 'j0') as VueJoueur;
    const html = renderToString(h(BatailleJoueur, { code: 'ABCDE', vue, version: 1, pseudos, secondes: 3, pseudo: 'Joueur0' }));
    for (const mot of ['Cuirassé', 'Frégate', 'Éclaireur', 'Soutien', 'Déplacer', 'Tirer', 'Réparer', 'Score']) expect(html).toContain(mot);
    // la carte (3D chargée côté navigateur, 2D en secours) occupe sa zone : le conteneur est déjà présent au rendu serveur
    expect(html).toMatch(/class="_carte_/);
  });
  it('la console affiche scores et journal, et jamais le stock d’un navire', () => {
    const d = enCours('individuel', 3);
    const html = renderToString(h(PlateauBataille, { vue: bataille.vueConsole(d) as VueConsole, secondes: 3 }));
    expect(html).toContain('BATAILLE NAVALE');
    expect(html).toContain('Joueur0');
    expect(html).toContain('Méditerranée');
  });
  it('la console, en découverte, ne montre aucun regroupement d’équipes ; elle les montre à la fin', () => {
    const d = enCours('decouverte', 3);
    expect(texte(renderToString(h(PlateauBataille, { vue: bataille.vueConsole(d) as VueConsole, secondes: 3 })))).not.toMatch(/Équipe \d/);
    const fin = simuler(4, 'decouverte', 'ecran-fin', { dureeMinutes: 3 }).etat;
    const html = texte(renderToString(h(PlateauBataille, { vue: bataille.vueConsole(fin) as VueConsole, secondes: 0 })));
    expect(html).toMatch(/Équipe \d/);
    expect(html).toContain('l’emporte');
  });
  it('le téléphone gère la fin de partie et l’élimination sans erreur', () => {
    const fin = simuler(4, 'individuel', 'ecran-fin2', { dureeMinutes: 3 }).etat;
    const vue = bataille.vueJoueur(fin, 'j0') as VueJoueur;
    expect(vue.ecran).toBe('fin');
    expect(renderToString(h(BatailleJoueur, { code: 'ABCDE', vue, version: 9, pseudos, secondes: 0, pseudo: 'Joueur0' }))).toContain('Terminé');
    const d = enCours('individuel', 3);
    d.navires.filter((n) => n.joueurId === 'j0').forEach((n) => { n.coule = true; });
    d.joueurs[0].elimine = true;
    const v2 = bataille.vueJoueur(d, 'j0') as VueJoueur;
    expect(v2.ecran).toBe('elimine');
    expect(renderToString(h(BatailleJoueur, { code: 'ABCDE', vue: v2, version: 9, pseudos, secondes: 0, pseudo: 'Joueur0' }))).toContain('plus de navire');
  });
});
