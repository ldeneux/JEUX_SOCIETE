import { banqueParDefaut, utiliserBanque } from '@/lib/jeux/trivial/banque';
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { creerRng } from '@/lib/jeux/contract';
import { configSchema } from '@/lib/jeux/trivial/config';
import { trivial } from '@/lib/jeux/trivial';
import { appliquerTr, creerEtatTr, type Ctx } from '@/lib/jeux/trivial/regles';
import { TrivialConsole } from './TrivialConsole';
import { TrivialJoueur } from './TrivialJoueur';
import { CartesConsole } from './CartesConsole';
import { CartesJoueur } from './CartesJoueur';

const joueurs = [0, 1].map((i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i }));
const agir = (d: ReturnType<typeof creerEtatTr>['etat'], id: string, action: { id: string; valeur: unknown }) => {
  const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('ui') };
  appliquerTr(c, c.d.joueurs.find((j) => j.id === id)!, action);
  return c.d;
};

// Test d'écran : une banque à un seul thème, pour arriver directement à la question
const b = banqueParDefaut();
utiliserBanque({ ...b, themes: b.themes.filter((t) => t.id === 'TH_CLA_DA'), questions: b.questions.filter((q) => q.id.startsWith('CLA-DA-0')) });

describe('rendu des écrans du Trivial Poursuit avec de vraies données', () => {
  it('âge, question et révélation sur la console et le téléphone', () => {
    let d = creerEtatTr(joueurs, 'adapte', configSchema.parse({}), creerRng('ui')).etat;
    expect(renderToString(<TrivialConsole vue={trivial.vueConsole(d)} />)).toContain('Chacun choisit sa tranche');
    expect(renderToString(<TrivialJoueur code="ABCD" vue={trivial.vueJoueur(d, 'j0')} version={1} />)).toContain('Enfant');
    d = agir(d, 'j0', { id: 'age', valeur: 'ENF' });
    d = agir(d, 'j1', { id: 'age', valeur: 'ADU' });
    const q = d.courante!;
    const cons = renderToString(<TrivialConsole vue={trivial.vueConsole(d)} />);
    expect(cons).toContain('Divertissement');
    for (const c of q.choix) expect(cons.replace(/&#x27;/g, '’').replace(/&amp;/g, '&')).toContain(c.replace(/'/g, '’'));
    expect(cons).not.toContain(q.orale.slice(0, 25).replace(/'/g, '&#x27;'));
    const tel = renderToString(<TrivialJoueur code="ABCD" vue={trivial.vueJoueur(d, 'j0')} version={2} />);
    expect(tel).toContain('choisis ta réponse');
    expect((tel.match(/<button/g) ?? []).length).toBeGreaterThanOrEqual(4);
    const telAutre = renderToString(<TrivialJoueur code="ABCD" vue={trivial.vueJoueur(d, 'j1')} version={2} />);
    expect(telAutre).toContain('écoute la question');
    d = agir(d, 'j0', { id: 'repondre', valeur: 'ABCD'[q.bonne] });
    const rev = renderToString(<TrivialConsole vue={trivial.vueConsole(d)} />);
    expect(rev).toContain('Bonne réponse');
    expect(rev).toContain(q.orale.slice(0, 15));
  });
  it('les répartiteurs de la Tour des As connaissent le Trivial Poursuit', () => {
    const d = creerEtatTr(joueurs, 'commun', configSchema.parse({}), creerRng('ui')).etat;
    expect(renderToString(<CartesConsole jeu="trivial" vue={trivial.vueConsole(d)} />)).toContain('TRIVIAL POURSUIT');
    expect(renderToString(<CartesJoueur jeu="trivial" code="ABCD" vue={trivial.vueJoueur(d, 'j0')} version={1} />)).toContain('TRIVIAL');
  });
});
