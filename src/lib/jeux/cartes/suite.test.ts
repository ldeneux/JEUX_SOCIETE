import { describe, expect, it } from 'vitest';
import { JEUX_DE_CARTES } from './registre';
import { ErreurSuite, preparerNouveauJeu } from './suite';

const codes = Object.keys(JEUX_DE_CARTES);

describe('suite d’une partie de cartes : nouveau jeu avec les mêmes joueurs', () => {
  it('prépare le jeu choisi : premier mode par défaut, nombre d’IA et mode adulte conservés, le reste abandonné', () => {
    const r = preparerNouveauJeu({ jeu: 'blackjack', nbJoueurs: 3, optionsPrecedentes: { ia: 2, adulte: true, gagesIntensiteMax: 4, mains: 3, persos: { a: 1 }, objectif: 7 } });
    expect(r).toEqual({ jeu: 'blackjack', mode: JEUX_DE_CARTES.blackjack.manifeste.modes[0].code, options: { ia: 2, adulte: true, gagesIntensiteMax: 4 } });
  });
  it('sans réglage précédent : options vides', () => {
    expect(preparerNouveauJeu({ jeu: 'uno', nbJoueurs: 3 }).options).toEqual({});
  });
  it('mode explicite accepté, mode inconnu refusé', () => {
    expect(preparerNouveauJeu({ jeu: 'blackjack', mode: 'rapide', nbJoueurs: 2 }).mode).toBe('rapide');
    expect(() => preparerNouveauJeu({ jeu: 'blackjack', mode: 'nimporte', nbJoueurs: 2 })).toThrowError(ErreurSuite);
    try { preparerNouveauJeu({ jeu: 'blackjack', mode: 'nimporte', nbJoueurs: 2 }); } catch (e) { expect((e as ErreurSuite).statut).toBe(400); }
  });
  it('seuls les jeux de cartes de La Tour des As sont acceptés', () => {
    for (const jeu of ['archives', 'eldoria', 'loupgarou', 'bataille', 'inexistant', '', undefined, 42, null]) {
      expect(() => preparerNouveauJeu({ jeu, nbJoueurs: 3 }), String(jeu)).toThrowError(ErreurSuite);
    }
  });
  it('refuse un jeu qui ne se joue pas à ce nombre de joueurs, avec un message clair (409)', () => {
    let erreur: ErreurSuite | null = null;
    try { preparerNouveauJeu({ jeu: 'blackjack', nbJoueurs: 8 }); } catch (e) { erreur = e as ErreurSuite; }
    expect(erreur?.statut).toBe(409);
    expect(erreur?.message).toMatch(/Blackjack se joue de 1 à 7 joueurs \(vous êtes 8\)/);
    expect(() => preparerNouveauJeu({ jeu: 'cinqrois', nbJoueurs: 1 })).toThrowError(/2 à 7/);
  });
  it('tous les jeux de cartes : acceptés dans leur plage de joueurs, refusés en dehors, et la configuration produite est valide', () => {
    for (const code of codes) {
      const { min, max } = JEUX_DE_CARTES[code].manifeste.joueurs;
      for (const n of [min, Math.max(min, Math.floor((min + max) / 2)), max]) {
        const r = preparerNouveauJeu({ jeu: code, nbJoueurs: n, optionsPrecedentes: { ia: 1, adulte: false, gagesIntensiteMax: 2 } });
        expect(() => JEUX_DE_CARTES[code].configSchema.parse(r.options), `${code} ${n}`).not.toThrow();
        expect(JEUX_DE_CARTES[code].manifeste.modes.map((m: { code: string }) => m.code)).toContain(r.mode);
      }
      expect(() => preparerNouveauJeu({ jeu: code, nbJoueurs: max + 1 }), `${code} trop de joueurs`).toThrowError(ErreurSuite);
      if (min > 1) expect(() => preparerNouveauJeu({ jeu: code, nbJoueurs: min - 1 }), `${code} pas assez`).toThrowError(ErreurSuite);
    }
  });
  it('le nombre d’IA conservé est borné par le maximum du nouveau jeu', () => {
    const max = JEUX_DE_CARTES.blackjack.manifeste.joueurs.max;
    expect(preparerNouveauJeu({ jeu: 'blackjack', nbJoueurs: 2, optionsPrecedentes: { ia: 99 } }).options.ia).toBe(max);
    expect(preparerNouveauJeu({ jeu: 'blackjack', nbJoueurs: 2, optionsPrecedentes: { ia: -3 } }).options.ia).toBe(0);
  });
});
