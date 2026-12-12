import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BiomesJoueur } from '@/components/biomes/BiomesJoueur';
import { PlateauBiomes } from '@/components/biomes/PlateauBiomes';
import { creerRng, type Evenement, type VueConsole, type VueJoueur } from '../contract';
import { PEUPLE_CONSOLE_PAR_CODE } from '../eldoria/monde';
import { cartesDuPeuple } from './catalogue';
import { configSchema } from './config';
import { biomes } from './index';
import { appliquerB, avancerB, creerEtatB, joueurDe, validerB } from './regles';

const texte = (html: string) => html.replace(/<!-- -->/g, '');
function partie() {
  const js = Array.from({ length: 3 }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i, ia: false }));
  let d = creerEtatB(js, 'standard', configSchema.parse({ toursMax: 4, rythme: 'rapide' }), creerRng('ecran')).etat;
  const j = joueurDe(d, 'j0')!;
  const def = cartesDuPeuple(j.peuple).find((c) => c.type === 'Communauté' && c.cout <= 2)!;
  j.main.push(def.code);
  const a = { id: 'jouer', valeur: { carte: def.code, territoire: d.territoires[0].id } };
  expect(validerB(d, 'j0', a).ok).toBe(true);
  const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('x') };
  appliquerB(c, joueurDe(c.d, 'j0')!, a);
  d = c.d;
  return d;
}

describe('écrans d’Éveil des Biomes (rendu serveur)', () => {
  it('le téléphone montre main, ressources, objectifs, marché ou expansion, et ne liste pas les autres joueurs', () => {
    const d = partie();
    const vue = biomes.vueJoueur(d, 'j0') as VueJoueur;
    const html = texte(renderToString(h(BiomesJoueur, { code: 'ABCDE', vue, version: 1 })));
    for (const mot of ['Main (', 'Territoires', 'Aménagements', 'Équilibre Planétaire', 'Conseils', 'Radar Adversaires', 'Expansion', 'Mappemonde 3D']) expect(html).toContain(mot);
    expect(html.toUpperCase()).toContain(PEUPLE_CONSOLE_PAR_CODE[joueurDe(d, 'j0')!.peuple].nom.toUpperCase());
    for (const j of d.joueurs.slice(1)) expect(html).not.toContain(j.pseudo);
    // le radar ne montre que du public : ni main ni ressources des adversaires
    for (const j of d.joueurs.slice(1)) for (const code of j.main.filter((c) => !joueurDe(d, 'j0')!.main.includes(c))) expect(html).not.toContain(`>${code} ·`);
  });
  it('affiche le marché pendant la phase marché, avec contre-offres cachées', () => {
    const d = partie();
    d.phase = 'marche';
    const html = texte(renderToString(h(BiomesJoueur, { code: 'ABCDE', vue: biomes.vueJoueur(d, 'j0') as VueJoueur, version: 2 })));
    expect(html).toContain('Marché de la Route de la Soie');
    expect(html).toContain('Proposer 1 ressource');
  });
  it('la console montre tous les peuples, l’horloge du maître du jeu et une annonce', () => {
    let d = partie();
    d.annonce = { icone: '🌪️', titre: 'Dérèglement : Sécheresse', texte: 'Test', t: d.t };
    const html = texte(renderToString(h(PlateauBiomes, { vue: biomes.vueConsole(d) as VueConsole })));
    for (const j of d.joueurs) expect(html).toContain(PEUPLE_CONSOLE_PAR_CODE[j.peuple].nom);
    for (const mot of ['CONSOLE AUTO', 'Équilibre Planétaire', 'Sécheresse', 'Chronique automatique', 'Expansion', 'Points de vie', 'Cartes récemment jouées', 'Flux aléatoire actif']) expect(html).toContain(mot);
    expect(html).not.toContain('<button'); // aucun bouton de pilotage : la console est un écran à regarder
    d = { ...d, annonce: null };
    for (let i = 0; i < 400 && !d.fin; i++) { const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(`s${i}`) }; avancerB(c); d = c.d; }
    expect(d.fin).not.toBeNull();
    const fin = texte(renderToString(h(PlateauBiomes, { vue: biomes.vueConsole(d) as VueConsole })));
    expect(fin).toContain('🏆');
    const tel = texte(renderToString(h(BiomesJoueur, { code: 'ABCDE', vue: biomes.vueJoueur(d, 'j0') as VueJoueur, version: 9 })));
    expect(tel).toMatch(/Victoire|Défaite|titre|en tête|Catastrophe|Égalité/);
  });
});
