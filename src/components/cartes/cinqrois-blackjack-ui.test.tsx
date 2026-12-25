import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { creerRng, type Evenement } from '@/lib/jeux/contract';
import { cinqrois } from '@/lib/jeux/cinqrois';
import { configSchema as configC } from '@/lib/jeux/cinqrois/config';
import type { EtatC } from '@/lib/jeux/cinqrois/etat';
import { iaC } from '@/lib/jeux/cinqrois/ia';
import { appliquerC, avancerC, creerEtatC, validerC } from '@/lib/jeux/cinqrois/regles';
import { blackjack } from '@/lib/jeux/blackjack';
import { configSchema as configB } from '@/lib/jeux/blackjack/config';
import type { EtatB } from '@/lib/jeux/blackjack/etat';
import { appliquerB, creerEtatB } from '@/lib/jeux/blackjack/regles';
import { BlackjackConsole } from './BlackjackConsole';
import { BlackjackJoueur } from './BlackjackJoueur';
import { CartesConsole } from './CartesConsole';
import { CartesJoueur } from './CartesJoueur';
import { CinqRoisConsole } from './CinqRoisConsole';
import { CinqRoisJoueur } from './CinqRoisJoueur';

const joueurs = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `Joueur${i}`, place: i }));
const html = (s: string) => s.replace(/<!-- -->/g, '').replace(/&#x27;/g, '’').replace(/&amp;/g, '&');

describe('rendu des 5 Rois', () => {
  const partie = (o: Record<string, unknown> = {}) => creerEtatC(joueurs(3), 'courte', configC.parse(o), creerRng('ui')).etat;
  it('console et téléphone pendant la pioche, puis la défausse', () => {
    let d = partie();
    const cons = html(renderToString(<CinqRoisConsole vue={cinqrois.vueConsole(d)} />));
    expect(cons).toContain('LES 5 ROIS');
    expect(cons).toContain('Manche 1 sur 6');
    expect(cons).toContain('Pioche (');
    const tel1 = html(renderToString(<CinqRoisJoueur code="ABCD" vue={cinqrois.vueJoueur(d, 'j1')} version={1} />));
    expect(tel1).toContain('À toi');
    expect(tel1).toContain('aria-label="Piocher"');
    expect(html(renderToString(<CinqRoisJoueur code="ABCD" vue={cinqrois.vueJoueur(d, 'j0')} version={1} />))).toContain('Au tour de Joueur1');
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('p') };
    appliquerC(c, c.d.joueurs[1], { id: 'piocher', valeur: 'pioche' });
    d = c.d;
    const tel2 = html(renderToString(<CinqRoisJoueur code="ABCD" vue={cinqrois.vueJoueur(d, 'j1')} version={2} />));
    expect(tel2).toContain('à défausser');
    expect(tel2).toContain('Défausser');
    expect(tel2).toContain('Me coucher');
    expect(tel2).toContain('Points si la manche');
  });
  const jusquaLaFinDeManche = (d: EtatC): EtatC => {
    for (let pas = 0; d.phase !== 'entre' && !d.fin && pas < 2000; pas++) {
      const rng = creerRng(`m${pas}`);
      const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
      const j = d.joueurs[d.courant];
      const a = iaC(d, j.id, rng);
      if (a && validerC(d, j.id, a).ok) appliquerC(c, c.d.joueurs[d.courant], a); else avancerC(c);
      d = c.d;
    }
    return d;
  };
  it('récapitulatif de fin de manche avec les mains rangées, et gage du mode adulte', () => {
    const d = jusquaLaFinDeManche(partie({ adulte: true }));
    expect(d.phase).toBe('entre');
    const cons = html(renderToString(<CinqRoisConsole vue={cinqrois.vueConsole(d)} />));
    expect(cons).toContain('Fin de la manche 1');
    expect(cons).toContain('Gage pour');
    for (const j of d.joueurs) expect(cons).toContain(j.pseudo);
    const pourMoi = d.gage!.pour;
    const tel = html(renderToString(<CinqRoisJoueur code="ABCD" vue={cinqrois.vueJoueur(d, pourMoi)} version={3} />));
    expect(tel).toContain('C’est fait');
    const sans = jusquaLaFinDeManche(partie());
    expect(html(renderToString(<CinqRoisConsole vue={cinqrois.vueConsole(sans)} />))).not.toContain('Gage pour');
  });
  it('fin de partie', () => {
    let d = partie();
    for (let pas = 0; !d.fin && pas < 5000; pas++) {
      d = jusquaLaFinDeManche(d);
      if (d.fin) break;
      const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(`f${pas}`) };
      avancerC(c);
      d = c.d;
    }
    expect(d.fin).not.toBeNull();
    expect(html(renderToString(<CinqRoisConsole vue={cinqrois.vueConsole(d)} />))).toContain(d.fin!.titre);
    expect(html(renderToString(<CinqRoisJoueur code="ABCD" vue={cinqrois.vueJoueur(d, 'j0')} version={9} />))).toContain(d.fin!.resume);
  });
});

describe('rendu du Blackjack', () => {
  const k = (valeur: number, couleur = 0) => couleur * 13 + (valeur === 1 ? 0 : valeur === 13 ? 12 : valeur - 1);
  const miser = (d: EtatB, donne: number[], suite: number[] = []): EtatB => {
    d = structuredClone(d);
    d.sabot = [...Array.from({ length: 100 }, (_, i) => k(2 + (i % 4))), ...[...suite].reverse(), ...[...donne].reverse()];
    for (const j of d.joueurs) { const c = { d, ev: [] as Evenement[], rng: creerRng('m') }; appliquerB(c, c.d.joueurs.find((x) => x.id === j.id)!, { id: 'miser', valeur: 10 }); d = c.d; }
    return d;
  };
  const partie = (o: Record<string, unknown> = {}) => creerEtatB(joueurs(2), 'partie', configB.parse(o), creerRng('ui')).etat;
  it('étape mise : le croupier attend, les téléphones proposent des mises', () => {
    const d = partie();
    const cons = html(renderToString(<BlackjackConsole vue={blackjack.vueConsole(d)} />));
    expect(cons).toContain('BLACKJACK');
    expect(cons).toContain('Placez vos mises');
    const tel = html(renderToString(<BlackjackJoueur code="ABCD" vue={blackjack.vueJoueur(d, 'j0')} version={1} />));
    expect(tel).toContain('Place ta mise');
    for (const p of ['>10<', '>20<', '>50<', '>100<', 'Tout (']) expect(tel).toContain(p);
  });
  it('la carte cachée du croupier n’apparaît nulle part avant la révélation', () => {
    // croupier : 5 de pique visible, roi de trèfle caché (carte unique dans la donne)
    const d = miser(partie(), [k(3), k(4), k(5), k(6), k(7), k(13, 3)]);
    expect(d.phase).toBe('jeu');
    const cons = html(renderToString(<BlackjackConsole vue={blackjack.vueConsole(d)} />));
    const tel = html(renderToString(<BlackjackJoueur code="ABCD" vue={blackjack.vueJoueur(d, 'j1')} version={2} />));
    for (const s of [cons, tel]) { expect(s).not.toContain('R de trèfle'); expect(s).toContain('carte cachée'); expect(s).toContain('5 de pique'); }
    const t0 = html(renderToString(<BlackjackJoueur code="ABCD" vue={blackjack.vueJoueur(d, 'j0')} version={2} />));
    expect(t0).toContain('À toi : tirer, rester ou doubler');
    for (const b of ['Tirer', 'Rester', 'Doubler']) expect(t0).toContain(b);
    expect(tel).toContain('Au tour de Joueur0');
    expect(tel).not.toContain('>Tirer<');
  });
  it('fin de main et gage du mode adulte', () => {
    let d = miser(partie({ adulte: true }), [k(10), k(10), k(6), k(10), k(5), k(10)], [k(10)]);
    const act = (id: string, a: string) => { const c = { d, ev: [] as Evenement[], rng: creerRng('a') }; appliquerB(c, c.d.joueurs.find((x) => x.id === id)!, { id: a, valeur: true }); d = c.d; };
    act('j0', 'rester');
    act('j1', 'tirer');
    expect(d.phase).toBe('entre');
    const cons = html(renderToString(<BlackjackConsole vue={blackjack.vueConsole(d)} />));
    expect(cons).toContain('Fin de la main 1');
    expect(cons).toContain('Gage pour');
    expect(html(renderToString(<BlackjackJoueur code="ABCD" vue={blackjack.vueJoueur(d, d.gage!.pour)} version={4} />))).toContain('C’est fait');
  });
});

describe('répartiteurs de la Tour des As', () => {
  it('connaissent les 5 Rois et le Blackjack', () => {
    const c = creerEtatC(joueurs(2), 'partie', configC.parse({}), creerRng('r')).etat;
    expect(renderToString(<CartesConsole jeu="cinqrois" vue={cinqrois.vueConsole(c)} />)).toContain('LES 5 ROIS');
    expect(renderToString(<CartesJoueur jeu="cinqrois" code="ABCD" vue={cinqrois.vueJoueur(c, 'j0')} version={1} />)).toContain('5 ROIS');
    const b = creerEtatB(joueurs(2), 'partie', configB.parse({}), creerRng('r')).etat;
    expect(renderToString(<CartesConsole jeu="blackjack" vue={blackjack.vueConsole(b)} />)).toContain('BLACKJACK');
    expect(renderToString(<CartesJoueur jeu="blackjack" code="ABCD" vue={blackjack.vueJoueur(b, 'j0')} version={1} />)).toContain('BLACKJACK');
  });
});
