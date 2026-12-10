import { describe, expect, it } from 'vitest';
import { creerPartie, forceTerritoire, moinsPollueur, reduire, restaurer, statsJoueur, type ActionC, type EtatC } from './console';
import { EVENEMENTS_CLIMAT, TERRITOIRES, TERRITOIRE_DU_PAYS } from './monde';

const jouer = (e: EtatC, ...as: ActionC[]) => as.reduce((x, a) => reduire(x, a, () => 0).etat, e);
const carte = (extra: object = {}) => ({ code: 'H24', type: 'Communauté', famille: 'Grande expédition', nom: 'Course de waka', cout: 5, pression: 5, resilience: 3, impact: 0, texte: 'Marée…', ...extra });

describe('console Eldoria : monde', () => {
  it('24 territoires, des pays tous distincts, 4 saisons par territoire', () => {
    expect(TERRITOIRES).toHaveLength(24);
    const pays = TERRITOIRES.flatMap((t) => t.pays);
    expect(new Set(pays).size).toBe(pays.length);
    expect(Object.keys(TERRITOIRE_DU_PAYS)).toHaveLength(pays.length);
    for (const t of TERRITOIRES) { expect(t.saisons).toHaveLength(4); expect(t.ancre[0]).toBeGreaterThan(0); expect(t.ancre[1]).toBeGreaterThan(0); }
  });
});

describe('console Eldoria : partie', () => {
  it('une partie démarre avec des peuples en exil : 2 territoires chacun, jauge à 50 %, rien de victorieux', () => {
    const e = creerPartie(['inuits', 'maoris', 'dogons']);
    expect(e.joueurs).toHaveLength(3);
    for (const j of e.joueurs) {
      const s = statsJoueur(e, j.id);
      expect(s.territoires).toBe(2);
      expect(s.natals).toBe(0); // en exil : aucun territoire de son biome natal
      expect(s.victoire).toBe(false);
    }
    expect(e.equilibre).toBe(50);
    expect(e.territoires.some((t) => t.id === e.selection)).toBe(true);
  });

  it('attribuer, communautés, aménagement, récolte : les ressources et la jauge suivent', () => {
    let e = creerPartie(['inuits', 'maoris']);
    const lib = e.territoires.find((t) => t.proprietaire === null)!.id;
    e = jouer(e, { type: 'attribuer', id: lib, joueur: 1 });
    expect(e.territoires.find((t) => t.id === lib)!.proprietaire).toBe(1);
    expect(e.territoires.find((t) => t.id === lib)!.communautes).toBe(1);
    e = jouer(e, { type: 'communautes', id: lib, delta: 2 });
    expect(e.territoires.find((t) => t.id === lib)!.communautes).toBe(3);
    const avant = { ...e.joueurs[1].ressources };
    const r = reduire(e, { type: 'recolter', id: lib });
    const apres = r.etat.joueurs[1].ressources;
    expect(Object.values(apres).reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(Object.values(avant).reduce((a, b) => a + b, 0));
    // Extractif : +1 minerai mais -2 % d'Équilibre à chaque récolte.
    e = jouer(e, { type: 'amenager', id: lib, amenagement: 'extractive' });
    const eq = e.equilibre;
    const r2 = reduire(e, { type: 'recolter', id: lib });
    expect(r2.etat.equilibre).toBe(eq - 2);
    expect(r2.etat.joueurs[1].ressources.minerais).toBeGreaterThan(e.joueurs[1].ressources.minerais);
  });

  it('un territoire neutre ne peut ni recevoir de communautés ni être récolté', () => {
    const e = creerPartie(['inuits', 'maoris']);
    const lib = e.territoires.find((t) => t.proprietaire === null)!.id;
    expect(reduire(e, { type: 'communautes', id: lib, delta: 1 }).message?.texte).toContain('Attribuez');
    expect(reduire(e, { type: 'recolter', id: lib }).message?.texte).toContain('neutre');
  });

  it('Dérèglement : la jauge baisse du bon impact ; à 0 la partie s’arrête (le moins pollueur gagne)', () => {
    let e = creerPartie(['inuits', 'maoris']);
    const r = reduire(e, { type: 'dereglement' }, () => 0);
    expect(r.etat.equilibre).toBe(50 + EVENEMENTS_CLIMAT[0].impact);
    expect(r.alerte?.titre).toContain(EVENEMENTS_CLIMAT[0].titre);
    // Le joueur 0 pollue, le joueur 1 non : à 0 %, c'est lui qui l'emporte.
    const t0 = e.territoires.find((t) => t.proprietaire === 0)!.id;
    e = jouer(e, { type: 'amenager', id: t0, amenagement: 'extractive' });
    expect(moinsPollueur(e)).toBe(1);
    const fin = reduire(e, { type: 'equilibre', delta: -100, raison: 'Test' });
    expect(fin.etat.equilibre).toBe(0);
    expect(fin.etat.fin).toEqual({ type: 'catastrophe', gagnant: 1 });
    expect(fin.alerte?.titre).toContain('Catastrophe');
  });

  it('victoire = Prospérité (5 territoires) + Harmonie (Équilibre ≥ 75 % et 2 renouvelables)', () => {
    let e = creerPartie(['inuits', 'maoris']);
    const libres = e.territoires.filter((t) => t.proprietaire === null).map((t) => t.id);
    for (const id of libres.slice(0, 3)) e = jouer(e, { type: 'attribuer', id, joueur: 0 });
    expect(statsJoueur(e, 0).prosperite).toBe(true);
    expect(statsJoueur(e, 0).victoire).toBe(false);
    const siens = e.territoires.filter((t) => t.proprietaire === 0).map((t) => t.id);
    e = jouer(e, { type: 'amenager', id: siens[0], amenagement: 'renewable' }, { type: 'amenager', id: siens[1], amenagement: 'renewable' });
    expect(statsJoueur(e, 0).harmonie).toBe(false); // l'Équilibre n'est qu'à 50 %
    const r = reduire(e, { type: 'equilibre', delta: 30 });
    expect(r.etat.fin).toEqual({ type: 'victoire', gagnant: 0 });
    expect(r.alerte?.titre).toContain('Victoire');
  });

  it('cartes jouées : une Communauté installe le peuple et compte en attaque/défense ; la menace apparaît quand la pression adverse dépasse la défense', () => {
    let e = creerPartie(['inuits', 'maoris']);
    const lib = e.territoires.find((t) => t.proprietaire === null)!.id;
    e = jouer(e, { type: 'poserCarte', joueur: 1, carte: carte(), territoire: lib, appliquerImpact: false });
    expect(e.territoires.find((t) => t.id === lib)!.proprietaire).toBe(1);
    expect(e.cartes).toHaveLength(1);
    let s = statsJoueur(e, 1);
    expect(s.pression).toBe(5); expect(s.resilience).toBe(3); expect(s.cartes).toBe(1);
    expect(forceTerritoire(e, lib).defense).toBe(3);
    expect(forceTerritoire(e, lib).menace).toBe(false);
    // Une Communauté ADVERSE (pression 5) posée sur ce territoire : 5 > 3 → menacé.
    e = jouer(e, { type: 'poserCarte', joueur: 0, carte: carte({ code: 'X1', nom: 'Raid' }), territoire: lib, appliquerImpact: false });
    const f = forceTerritoire(e, lib);
    expect(f.attaque).toBe(5); expect(f.attaquants).toEqual([{ joueur: 0, pression: 5 }]);
    expect(f.menace).toBe(true);
    expect(e.territoires.find((t) => t.id === lib)!.proprietaire).toBe(1); // jamais de conquête automatique
    // Retirer une carte la retire des totaux.
    e = jouer(e, { type: 'retirerCarte', n: e.cartes[0].n });
    expect(statsJoueur(e, 0).pression).toBe(0);
  });

  it('un Aménagement renouvelable posé chez soi fixe sa nature ; son Impact s’applique si demandé', () => {
    let e = creerPartie(['inuits', 'maoris']);
    const mien = e.territoires.find((t) => t.proprietaire === 0)!.id;
    e = jouer(e, { type: 'poserCarte', joueur: 0, carte: carte({ type: 'Aménagement', famille: 'Renouvelable', nom: 'Éolien', pression: null, resilience: null, impact: 2 }), territoire: mien, appliquerImpact: true });
    expect(e.territoires.find((t) => t.id === mien)!.amenagement).toBe('renewable');
    expect(e.equilibre).toBe(52);
    expect(statsJoueur(e, 0).renouvelables).toBe(1);
  });

  it('tours : 4 phases par joueur, la saison change tous les 3 tours, le cycle recommence au printemps', () => {
    let e = creerPartie(['inuits', 'maoris']);
    for (let i = 0; i < 4; i++) e = jouer(e, { type: 'phaseSuivante' });
    expect(e.joueurActif).toBe(1); expect(e.phase).toBe(0); expect(e.tour).toBe(1);
    for (let i = 0; i < 4; i++) e = jouer(e, { type: 'phaseSuivante' });
    expect(e.joueurActif).toBe(0); expect(e.tour).toBe(2); expect(e.tourSaison).toBe(2);
    for (let t = 0; t < 8 * 5; t++) e = jouer(e, { type: 'phaseSuivante' });
    expect(e.saisonIdx).toBeGreaterThan(0);
    const e2 = jouer(creerPartie(), { type: 'saisonSuivante' }, { type: 'saisonSuivante' }, { type: 'saisonSuivante' }, { type: 'saisonSuivante' });
    expect(e2.saisonIdx).toBe(0); expect(e2.annee).toBe(2);
  });

  it('Marché de la Route de la Soie : troc 1 contre 1 entre le joueur actif et le partenaire choisi', () => {
    let e = creerPartie(['inuits', 'maoris']);
    e = jouer(e, { type: 'ouvrirMarche', offre: 'eau' }, { type: 'contreOffre', joueur: 1, ressource: 'minerais' });
    const r = reduire(e, { type: 'accepterTroc', partenaire: 1 });
    expect(r.etat.joueurs[0].ressources).toMatchObject({ eau: 1, minerais: 3 });
    expect(r.etat.joueurs[1].ressources).toMatchObject({ eau: 3, minerais: 1 });
    // Pas de ressource : pas d'échange.
    let v = jouer(e, { type: 'ressource', joueur: 0, cle: 'eau', delta: -5 });
    expect(reduire(v, { type: 'accepterTroc', partenaire: 1 }).message?.texte).toContain('plus de');
  });

  it('sauvegarde : restaurer reprend un état valide, ignore un contenu invalide', () => {
    const e = creerPartie(['inuits', 'maoris', 'navajo']);
    expect(restaurer(JSON.stringify(e)).joueurs).toHaveLength(3);
    expect(restaurer('pas du json').joueurs.length).toBeGreaterThanOrEqual(2);
    expect(restaurer(null).territoires).toHaveLength(24);
  });
});
