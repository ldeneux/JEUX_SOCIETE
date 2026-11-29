import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { eldoria, type EtatEL } from './index';
import { J, joueurActif, prestigePublic, provincesDe, type Ctx, type UniteEL } from './etat';
import { ciblesExploration, descripteursEL, flux } from './regles';
import { coutCarte, nouvelleFrame } from './actions';

/** Partie à n joueurs, mulligans et objectifs passés : le premier joueur est dans son étape d'action. */
function enJeu(n = 2, seed = 'regles'): EtatEL {
  const joueurs = Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
  let d = eldoria.setup({ joueurs, mode: 'classique', config: eldoria.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatEL;
  const rng = creerRng(seed + 'x');
  for (const j of d.joueurs) d = eldoria.appliquer(d, j.id, { id: 'mulligan', valeur: 'garder' }, rng).etat as EtatEL;
  for (const j of d.joueurs) d = eldoria.appliquer(d, j.id, { id: 'objectif', valeur: j.objectifsPropo[0] }, rng).etat as EtatEL;
  return d;
}
const agir = (d: EtatEL, id: string, action: string, valeur: unknown): EtatEL => {
  const v = eldoria.valider(d, id, { id: action, valeur });
  expect(v.ok, `${action}=${String(valeur)} refusé : ${v.ok ? '' : v.raison}`).toBe(true);
  return eldoria.appliquer(d, id, { id: action, valeur }, creerRng(`a${d.tour}${action}`)).etat as EtatEL;
};
const unite = (d: EtatEL, joueur: string, carte: string, extra: Partial<UniteEL> = {}): UniteEL => {
  const u: UniteEL = { uid: `t${++d.compteur}`, carte, proprio: joueur, ctrl: joueur, epuise: false, bonus: 0, relique: null, prov: null, ...extra };
  d.unites.push(u);
  return u;
};
const posseder = (d: EtatEL, lieu: string, joueur: string) => {
  d.lieuxEtat[lieu].proprio = joueur;
  d.riviere = d.riviere.filter((x) => x !== lieu);
  d.pocheLieux = d.pocheLieux.filter((x) => x !== lieu);
};
const duel = (seed: string) => {
  const d = enJeu(2, seed);
  const a = joueurActif(d);
  const b = d.joueurs.find((j) => j.id !== a.id)!;
  for (const j of d.joueurs) { j.main = []; j.faction = 'karadorn'; } // ni réaction, ni bonus de faction
  return { d, a, b };
};

describe('déroulé', () => {
  it('énergie du tour = min(2 + cycle, 8) + réserve ; compensation de départ ; réserve conservée en fin de tour', () => {
    let d = enJeu(2, 'energie');
    const a = joueurActif(d);
    expect(d.phase).toBe('jeu');
    expect(a.energie).toBe(3);
    a.main = [];
    d = agir(d, a.id, 'action', 'finir');
    expect(J(d, a.id).reserve).toBe(3); // l'énergie non dépensée passe en réserve
    expect(joueurActif(d).id).not.toBe(a.id);
    expect(joueurActif(d).energie).toBeGreaterThanOrEqual(3);
  });

  it('limite de main : on défausse jusqu’à 7 avant de finir', () => {
    let { d, a } = duel('main');
    a.main = ['A01', 'A02', 'A03', 'A04', 'A05', 'A06', 'A07', 'A08', 'A09'];
    d = agir(d, a.id, 'action', 'finir');
    expect(d.etape).toBe('defausse');
    d = agir(d, a.id, 'defausse', 'def:A01');
    expect(d.etape).toBe('defausse');
    d = agir(d, a.id, 'defausse', 'def:A02');
    expect(joueurActif(d).id).not.toBe(a.id);
    expect(J(d, a.id).main).toHaveLength(7);
  });

  it('coûts : Vorgath (Dragons -1), Thrain (Reliques -1), minimum 1', () => {
    const { d } = duel('couts');
    const [x, y] = d.joueurs;
    x.faction = 'drakhar'; y.faction = 'karadorn';
    expect(coutCarte(d, x, 'D07')).toBe(2);
    expect(coutCarte(d, y, 'A11')).toBe(2);
    expect(coutCarte(d, y, 'S11')).toBe(1);
    expect(coutCarte(d, x, 'N08')).toBe(5);
  });
});

describe('combat', () => {
  it('égalité : le défenseur gagne ; au-dessus : la province change de main', () => {
    for (const [bonus, conquise] of [[1, false], [2, true]] as const) {
      let { d, a, b } = duel(`egalite${bonus}`);
      posseder(d, 'foret', b.id);
      unite(d, b.id, 'K02', { prov: 'foret' }); // 3 + 1 (garnison) = 4
      const u = unite(d, a.id, 'A04', { bonus }); // 3 + bonus
      a.energie = 3;
      d = agir(d, a.id, 'action', 'explorer');
      d = agir(d, a.id, 'cible', 'prov:foret');
      d = agir(d, a.id, 'engager', `eng:${u.uid}`);
      d = agir(d, a.id, 'engager', 'fin');
      expect(d.lieuxEtat.foret.proprio).toBe(conquise ? a.id : b.id);
      if (!conquise) expect(d.unites.find((x) => x.uid === u.uid)).toBeUndefined(); // l'unité engagée la plus faible est défaussée
      else expect(d.unites.find((x) => x.uid === u.uid)!.prov).toBe('foret');
    }
  });

  it('Lieu non contrôlé : réussite si Puissance ≥ Difficulté, récompense selon le type', () => {
    let { d, a } = duel('lieu');
    d.riviere = ['plaines', 'autel', 'foret', 'vallee', 'marais']; // difficultés 4, 4, 4, 5, 5
    d.pocheLieux = d.pocheLieux.filter((x) => !d.riviere.includes(x));
    const u = unite(d, a.id, 'A04', { bonus: 1 }); // 4
    a.energie = 3;
    const deck = a.deck.length;
    d = agir(d, a.id, 'action', 'explorer');
    d = agir(d, a.id, 'cible', 'lieu:autel'); // sanctuaire : piochez 2 cartes
    d = agir(d, a.id, 'engager', `eng:${u.uid}`);
    d = agir(d, a.id, 'engager', 'fin');
    expect(J(d, a.id).main).toHaveLength(2);
    expect(J(d, a.id).deck.length).toBe(deck - 2);
    expect(d.riviere).not.toContain('autel');
    expect(d.riviere).toHaveLength(5); // la rivière est complétée
  });

  it('pile de Réactions : Rempart renforce la garnison, Contresort l’annule (dernière carte jouée résolue la première)', () => {
    for (const contresort of [false, true]) {
      let { d, a, b } = duel(`pile${contresort}`);
      posseder(d, 'foret', b.id);
      unite(d, b.id, 'K02', { prov: 'foret' }); // défense 4
      const u = unite(d, a.id, 'A04', { bonus: 2 }); // attaque 5
      b.main = ['A13']; b.reserve = 3; // Rempart : +3 en défense
      a.main = contresort ? ['N13'] : []; a.energie = 3;
      d = agir(d, a.id, 'action', 'explorer');
      d = agir(d, a.id, 'cible', 'prov:foret');
      d = agir(d, a.id, 'engager', `eng:${u.uid}`);
      d = agir(d, a.id, 'engager', 'fin');
      expect(d.fenetre).not.toBeNull();
      expect(eldoria.attente(d).attendus).toEqual([b.id]);
      d = agir(d, b.id, 'reaction', 'r:A13');
      if (contresort) {
        expect(eldoria.attente(d).attendus).toEqual([a.id]);
        d = agir(d, a.id, 'reaction', 'r:N13');
      }
      expect(d.fenetre).toBeNull();
      expect(d.lieuxEtat.foret.proprio).toBe(contresort ? a.id : b.id);
      expect(J(d, b.id).defausse).toContain('A13');
      if (contresort) expect(J(d, a.id).defausse).toContain('N13');
    }
  });

  it('Contre-Rune annule une Intrigue jouée contre soi', () => {
    let { d, a, b } = duel('contrerune');
    a.main = ['N16']; a.energie = 3; // Vol à la Tire
    b.main = ['K15', 'A01']; b.reserve = 2;
    d = agir(d, a.id, 'action', 'jouer:N16');
    expect(eldoria.attente(d).attendus).toEqual([b.id]);
    d = agir(d, b.id, 'reaction', 'r:K15');
    expect(d.fenetre).toBeNull();
    expect(J(d, a.id).main).toEqual([]); // rien n'a été volé
    expect(J(d, b.id).main).toEqual(['A01']);
    expect(J(d, a.id).defausse).toContain('N16');
    expect(J(d, b.id).defausse).toContain('K15');
  });

  it('Pacte : on ne peut pas attaquer un partenaire ; Décret Royal protège un Lieu', () => {
    const { d, a, b } = duel('pacte');
    posseder(d, 'foret', b.id);
    unite(d, a.id, 'A04');
    expect(ciblesExploration(d, a).some((o) => o.valeur === 'prov:foret')).toBe(true);
    a.pacte = { avec: b.id, fin: d.age }; b.pacte = { avec: a.id, fin: d.age };
    expect(ciblesExploration(d, a).some((o) => o.valeur === 'prov:foret')).toBe(false);
    a.pacte = null; b.pacte = null;
    d.lieuxEtat.foret.protege = b.id;
    expect(ciblesExploration(d, a).some((o) => o.valeur === 'prov:foret')).toBe(false);
  });
});

describe('cristaux et Nihilrax', () => {
  it('conditions des Lieux à cristal', () => {
    const { d, a, b } = duel('conditions');
    unite(d, a.id, 'A04');
    d.riviere = ['c_lune', 'c_soleil', 'c_secrets', 'c_roi', 'c_origine'];
    const offerts = () => ciblesExploration(d, a).map((o) => o.valeur.replace('lieu:c_', ''));
    expect(offerts()).toEqual(['soleil']); // Lune : Âges pairs ; Secrets : Intrigue requise ; Roi : 3 provinces ; Origine : 5 cristaux
    d.age = 2;
    expect(offerts()).toContain('lune');
    a.intrigueCeTour = true;
    expect(offerts()).toContain('secrets');
    expect(offerts()).not.toContain('soleil');
    for (const p of ['foret', 'plaines', 'collines']) posseder(d, p, a.id);
    expect(offerts()).toContain('roi');
    b.cristaux = ['forge', 'vie', 'mers'];
    a.cristaux = ['lune', 'tempetes'];
    expect(offerts()).toContain('origine');
  });

  it('Assaut final : repoussé → +3 / +1 aux meilleurs contributeurs ; sinon les cristaux perdent la moitié', () => {
    for (const repousse of [true, false]) {
      let { d, a } = duel(`assaut${repousse}`);
      const [x, y] = d.joueurs;
      x.objectif = 'O02'; y.objectif = 'O02'; // objectif que personne n'accomplit : seul l'Assaut compte
      x.cristaux = ['destinee']; // 4 prestige, 2 si Nihilrax triomphe
      d.assaut = { actif: true, puissance: 10, contributions: { [x.id]: repousse ? 6 : 3, [y.id]: 4 }, repousse: null };
      d.tour = d.totalTours; d.cycle = d.cyclesTotal;
      d.actif = d.ordre.length - 1;
      const dernier = joueurActif(d);
      dernier.main = []; dernier.energie = 3;
      d = agir(d, dernier.id, 'action', 'finir');
      expect(d.phase).toBe('fin');
      expect(d.assaut.repousse).toBe(repousse);
      const s = d.vainqueur!.scores;
      if (repousse) { expect(s[x.id]).toBe(4 + 3); expect(s[y.id]).toBe(1); } // 6 vs 4 : +3 / +1
      else { expect(s[x.id]).toBe(2); expect(s[y.id]).toBe(0); }
      void a;
    }
  });

  it('Horde : une province mal gardée tombe et retourne dans la rivière ; une bien gardée résiste', () => {
    for (const garde of [false, true]) {
      const { d, b } = duel(`horde${garde}`);
      posseder(d, 'foret', b.id);
      unite(d, b.id, garde ? 'K05' : 'K01', { prov: 'foret' }); // K05 : 4 + 2 ; K01 : 1
      const c: Ctx = { d, ev: [], rng: creerRng('horde') };
      d.file.push(nouvelleFrame(d, d.ordre[0], 'sys:fleau', { id: 'F04' }));
      flux(c);
      expect(d.lieuxEtat.foret.proprio).toBe(garde ? b.id : null);
      if (!garde) { expect(d.riviere).toContain('foret'); expect(J(d, b.id).stats.provincesPerdues).toBe(1); expect(d.unites.find((u) => u.carte === 'K01')!.epuise).toBe(true); }
      expect(d.combat).toBeNull();
    }
  });

  it('prestige public : provinces, reliques, cristaux, Dragons (3 chacun, 2 au maximum)', () => {
    const { d, a } = duel('prestige');
    posseder(d, 'foret', a.id); posseder(d, 'plaines', a.id);
    d.reliques.push({ uid: 'r1', carte: 'A11', proprio: a.id, sur: null });
    a.cristaux = ['forge', 'dragon']; // 1 + 3
    unite(d, a.id, 'D07'); unite(d, a.id, 'D08'); unite(d, a.id, 'X01'); // 3 Dragons, 2 comptés
    expect(prestigePublic(d, a)).toBe(2 + 1 + 4 + 6);
    expect(provincesDe(d, a.id)).toHaveLength(2);
  });
});

describe('vues', () => {
  it('la vue d’un joueur ne montre jamais la main, l’objectif ni les pièges cachés des autres', () => {
    const { d, a, b } = duel('vues');
    b.main = ['N16', 'A01'];
    b.objectif = 'O09';
    d.pieges.push({ uid: 'p1', carte: 'A15', proprio: b.id, lieu: 'foret', revele: false });
    const json = JSON.stringify(eldoria.vueJoueur(d, a.id));
    expect(json).not.toContain('N16');
    expect(json).not.toContain('Pisteur de cristaux');
    expect(json).not.toContain('A15');
    expect(JSON.stringify(eldoria.vueConsole(d))).not.toContain('N16');
    expect(descripteursEL(d, b)).toEqual([]); // ce n'est pas son tour
  });
});
