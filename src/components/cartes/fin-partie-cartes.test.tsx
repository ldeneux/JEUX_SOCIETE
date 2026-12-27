import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { JEUX_DE_CARTES } from '@/lib/jeux/cartes/registre';
import { FinPartieCartes, ModaleFinCartes, type JeuCatalogue } from './FinPartieCartes';

const html = (s: string) => s.replace(/<!-- -->/g, '').replace(/&#x27;/g, '’').replace(/&amp;/g, '&');
const jeux: JeuCatalogue[] = Object.values(JEUX_DE_CARTES).map((m) => ({ code: m.manifeste.code, nom: m.manifeste.nom, description: m.manifeste.description, joueurs: m.manifeste.joueurs, modes: m.manifeste.modes }));
const rien = () => {};
const base = { etape: 'choix' as const, jeuCourant: 'blackjack', jeux, nbJoueurs: 4, jeuChoisi: null, occupe: false, erreur: '', onRejouer: rien, onNouveauJeu: rien, onQuitter: rien, onChoisirJeu: rien, onChoisirMode: rien, onRetour: rien };
const boutons = (s: string) => s.split('<button').slice(1);

describe('fenêtre de fin de partie (jeux de cartes)', () => {
  it('n’apparaît pas tout de suite : elle attend 10 secondes', () => {
    expect(renderToString(<FinPartieCartes code="ABCD" jeuCode="blackjack" jeux={jeux} nbJoueurs={4} onChange={rien} onQuitter={rien} />)).toBe('');
  });
  it('étape 1 : REJOUER, NOUVEAU JEU et QUITTER, avec le nom du jeu en cours', () => {
    const s = html(renderToString(<ModaleFinCartes {...base} />));
    expect(s).toContain('role="alertdialog"');
    for (const t of ['REJOUER', 'NOUVEAU JEU', 'QUITTER', 'Même jeu, mêmes joueurs · Blackjack', 'Retour à la console']) expect(s).toContain(t);
    expect(boutons(s)).toHaveLength(3);
    expect(s).not.toContain('disabled');
  });
  it('pendant un envoi, les trois choix sont bloqués', () => {
    const s = html(renderToString(<ModaleFinCartes {...base} occupe />));
    expect(boutons(s).every((b) => b.includes('disabled'))).toBe(true);
    expect(s).toContain('Un instant');
  });
  it('étape 2 : tous les autres jeux de cartes, grisés s’ils ne se jouent pas à ce nombre de joueurs', () => {
    for (const n of [1, 3, 8]) {
      const s = html(renderToString(<ModaleFinCartes {...base} etape="jeux" nbJoueurs={n} />));
      const bs = boutons(s);
      const autres = jeux.filter((j) => j.code !== 'blackjack');
      expect(bs.length).toBe(autres.length + 1); // + « Retour »
      for (const j of autres) {
        const b = bs.find((x) => x.includes(`<strong>${j.nom}</strong>`))!;
        expect(b, `${j.nom} (${n} joueurs)`).toBeTruthy();
        expect(b.includes('disabled'), `${j.nom} avec ${n} joueurs`).toBe(!(n >= j.joueurs.min && n <= j.joueurs.max));
      }
      expect(s).not.toContain('<strong>Blackjack</strong>'); // le jeu en cours n'est pas proposé : c'est « Rejouer »
      expect(s).toContain(`${n} joueur`);
    }
  });
  it('étape 3 : les modes du jeu choisi', () => {
    const j = jeux.find((x) => x.code === 'blackjack')!;
    const s = html(renderToString(<ModaleFinCartes {...base} jeuCourant="uno" etape="modes" jeuChoisi={j} />));
    expect(s).toContain('Blackjack : quel mode ?');
    for (const m of j.modes) expect(s).toContain(m.nom);
    expect(s).toContain('← Retour');
  });
  it('affiche l’erreur du serveur', () => {
    const s = html(renderToString(<ModaleFinCartes {...base} erreur="Blackjack se joue de 1 à 7 joueurs (vous êtes 8)." />));
    expect(s).toContain('role="alert"');
    expect(s).toContain('vous êtes 8');
  });
});
