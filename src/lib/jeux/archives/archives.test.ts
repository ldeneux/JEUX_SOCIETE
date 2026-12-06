import { describe, expect, it } from 'vitest';
import { creerRng, type Descripteur } from '../contract';
import { archives, type EtatAR } from './index';
import { CARTES, CARTES_PAR_CAT, DEPART, NOEUDS, NOEUD_PAR_ID, OBJET_PAR_ID, PERSOS, PNJS, PNJ_PAR_CODE, VOISINS, LIAISONS, OBJETS, RELIQUES, distances } from './donnees';
import { candidats } from './ia';
import { accesAtlantide, indicesAtlantideDispo, indicesAtlantideTotal, pVrai } from './regles';
// Ajoutez l'import ici :
import { demarrerPartie, jouerIA, soumettreAction, tick, type Depot, type Deps, type EtatStocke } from '../moteur';
type Mode = 'classique' | 'course' | 'vivantes';

/** Setup pour les tests qui posent un joueur sur un site précis : tous les PNJ sont présents (la limite de 8 par joueur a ses propres tests). */
function setupTousPnj(a: Parameters<typeof archives.setup>[0]) {
  const r = archives.setup(a);
  for (const j of (r.etat as EtatAR).joueurs) j.pnjActifs = PNJS.map((k) => k.code);
  return r;
}

function verifier(d: EtatAR) {
  // Toutes les cartes existent exactement une fois : solution + mains.
  const sol = Object.values(d.solution);
  const toutes = [...sol, ...d.joueurs.flatMap((p) => p.main)];
  expect(new Set(toutes).size).toBe(toutes.length);
  expect(toutes.length).toBe(CARTES.length);
  for (const p of d.joueurs) {
    // Les indices sont toujours VRAIS : aucune carte « innocente » n'est dans la solution.
    for (const id of p.innocentes) expect(sol).not.toContain(id);
    // Une carte « montrée » est bien chez celui qui l'a montrée.
    for (const [carte, detenteur] of Object.entries(p.montrees)) expect(d.joueurs.find((x) => x.id === detenteur)!.main).toContain(carte);
    // Une alternative contient réellement la carte de la solution.
    for (const a of p.alternatives) expect([a.a, a.b]).toContain(d.solution[a.cat]);
    expect(NOEUD_PAR_ID[p.noeud]).toBeDefined();
    if (d.phase !== 'fin') expect(d.fermes).not.toContain(p.noeud);
    // L'IA ne doit jamais exclure la vraie solution de ses candidats.
    for (const cat of ['suspect', 'artefact', 'lieu', 'mobile'] as const) expect(candidats(d, p, cat)).toContain(d.solution[cat]);
  }
  // Réfutation : TOUS les joueurs de la table (après l'auteur, dans l'ordre) qui possèdent une carte de l'hypothèse réfutent.
  for (const h of d.hypotheses) {
    const cartes = [h.suspect, h.artefact, h.lieu, h.mobile];
    const n = d.ordre.length;
    const debut = d.ordre.indexOf(h.auteur);
    const attendus: string[] = [];
    for (let k = 1; k < n; k++) {
      const q = d.joueurs.find((x) => x.id === d.ordre[(debut + k) % n])!;
      if (q.main.some((id) => cartes.includes(id))) attendus.push(q.id);
    }
    expect(h.refutePar).toBe(attendus[0] ?? null);
    expect(h.refutePars ?? []).toEqual(attendus);
  }
  // Chaque joueur n'a que 8 PNJ distincts dans sa partie.
  for (const p of d.joueurs) { expect(p.pnjActifs).toHaveLength(8); expect(new Set(p.pnjActifs).size).toBe(8); }
}

function descRandom(desc: Descripteur[], rng: ReturnType<typeof creerRng>) {
  const x = desc[0];
  if (!x || x.type !== 'choix') return null;
  return { id: x.id, valeur: rng.tirer(x.options).valeur };
}

function jouer(seed: string, mode: Mode, n: number, humainsAleatoires: number) {
  const rng = creerRng(seed);
  const joueurs = Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i >= humainsAleatoires }));
  const config = archives.configSchema.parse({ toursMax: 80 });
  let { etat } = archives.setup({ joueurs, mode, config, rng: creerRng(seed + ':setup') });
  let d = etat as EtatAR;
  for (let pas = 0; pas < 6000; pas++) {
    verifier(d);
    if (archives.resultat(d)) return { fini: true, d };
    const r = creerRng(`${seed}:${pas}`);
    const att = archives.attente(d);
    const id = att.attendus[0];
    const p = d.joueurs.find((x) => x.id === id)!;
    let action = p.ia ? archives.ia!(d, id, r) : descRandom(archives.vueJoueur(d, id).actions, r);
    if (!action || r.suivant() < 0.02) { d = archives.avancer(d, r).etat as EtatAR; continue; } // minuteur expiré
    const v = archives.valider(d, id, action);
    expect(v.ok, `action proposée mais refusée (${action.id}) : ${v.ok ? '' : v.raison}`).toBe(true);
    d = archives.appliquer(d, id, action, r).etat as EtatAR;
  }
  return { fini: false, d };
}

describe('données du plateau', () => {
  it('cartes et nœuds cohérents', () => {
    expect(CARTES_PAR_CAT.suspect).toHaveLength(14);
    expect(CARTES_PAR_CAT.artefact).toHaveLength(14);
    expect(CARTES_PAR_CAT.lieu).toHaveLength(12);
    expect(CARTES_PAR_CAT.mobile).toHaveLength(14);
    expect(new Set(CARTES.map((c) => c.id)).size).toBe(CARTES.length);
    expect(PERSOS).toHaveLength(14); // les 14 suspects sont tous jouables
    expect(PERSOS.map((k) => k.code).sort()).toEqual(CARTES_PAR_CAT.suspect.map((k) => k.id).sort());
    expect(NOEUDS.filter((n) => n.type === 'lieu')).toHaveLength(12);
    expect(NOEUDS.filter((n) => n.type === 'secondaire')).toHaveLength(5);
    expect(PNJS).toHaveLength(17);
    // Chaque site secondaire a un PNJ ; chaque PNJ est posté sur exactement un site.
    for (const n of NOEUDS) if (n.type === 'secondaire') expect(n.pnj).toBeDefined();
    for (const k of PNJS) expect(NOEUDS.filter((n) => n.pnj === k.code)).toHaveLength(1);
    for (const n of NOEUDS) if (n.pnj) expect(PNJ_PAR_CODE[n.pnj]).toBeDefined();
  });
  it('le graphe est symétrique, connexe depuis le départ et sans nœud isolé', () => {
    for (const [a, vs] of Object.entries(VOISINS)) {
      expect(vs.length).toBeGreaterThanOrEqual(1);
      for (const b of vs) expect(VOISINS[b]).toContain(a);
    }
    const d = distances(DEPART);
    expect(d.size).toBe(NOEUDS.length);
    expect(Math.max(...d.values())).toBeLessThanOrEqual(12); // en jours
  });
  it('les liaisons sont pondérées en jours (maquette) : trajet le plus court = somme des jours', () => {
    expect(LIAISONS.every(([, , j]) => j >= 1 && j <= 5)).toBe(true);
    const e = distances('eiffel');
    expect(e.get('stonehenge')).toBe(1);
    expect(e.get('bigben')).toBe(2); // direct 2 j = via Stonehenge 1 + 1
    expect(e.get('pyramides')).toBe(3); // Alexandrie 2 + 1
    expect(e.get('atlantide')).toBe(7);
    expect(distances('liberte').get('bigben')).toBe(4);
    // un site fermé n'est pas traversé
    expect(distances('eiffel', ['alexandrie']).get('pyramides')).toBeGreaterThan(3);
  });
  it('toute la carte reste joignable sans Atlantide, et Atlantide ne s’atteint qu’en 4 jours ou plus', () => {
    for (const n of NOEUDS) {
      if (n.id === 'atlantide') continue;
      expect(distances(n.id, ['atlantide']).size).toBe(NOEUDS.length - 1);
      expect(distances(n.id).get('atlantide')!).toBeGreaterThanOrEqual(4);
    }
  });
});

describe('parties simulées', () => {
  it('bots aléatoires (actions légales + minuteurs expirés) : aucune erreur, toujours une fin', () => {
    for (const mode of ['classique', 'course', 'vivantes'] as const) {
      for (const n of [2, 3, 4, 5, 6]) {
        for (let i = 0; i < 12; i++) {
          const r = jouer(`rnd-${mode}-${n}-${i}`, mode, n, n);
          expect(r.fini, `blocage ${mode}/${n}/${i}`).toBe(true);
        }
      }
    }
  }, 240_000);

  it('IA seules : parties toujours terminées, et la solution peut être trouvée', () => {
    let resolues = 0, total = 0, manches = 0;
    for (const n of [2, 3, 4, 5, 6]) {
      for (let i = 0; i < 20; i++) {
        const r = jouer(`ia-${n}-${i}`, 'classique', n, 0);
        expect(r.fini).toBe(true);
        total++;
        if (r.d.vainqueur!.vainqueurs.length) { resolues++; manches += r.d.manche; }
      }
    }
    console.log(`IA : ${resolues}/${total} enquêtes résolues, ${(manches / Math.max(1, resolues)).toFixed(1)} manches en moyenne`);
    // Avec un budget de 6 jours par tour, une hypothèse à 3 jours et une accusation à 15 jours, les IA gagnent rarement : on vérifie seulement qu'elles le peuvent.
    expect(resolues).toBeGreaterThan(0);
  }, 240_000);

  it('humains aléatoires + IA mélangés', () => {
    for (let i = 0; i < 20; i++) expect(jouer(`mix-${i}`, 'vivantes', 5, 2).fini).toBe(true);
  }, 120_000);
});

function nouvelle2(seed: string) {
  const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
  const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
  const id = d.ordre[d.actif];
  return { d, id, p: () => d.joueurs.find((x) => x.id === id)! };
}

describe('règles', () => {
  it('une accusation fausse écarte le joueur, une juste fait gagner', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('acc') });
    let d = etat as EtatAR;
    const accuser = (juste: boolean) => {
      let x = structuredClone(d);
      const id = x.ordre[x.actif];
      x.etape = 'fin';
      const moi = x.joueurs.find((p) => p.id === id)!;
      const faux = (cat: 'suspect' | 'artefact' | 'lieu' | 'mobile') => CARTES_PAR_CAT[cat].find((k) => k.id !== x.solution[cat] && !moi.innocentes.includes(k.id))!.id;
      const choix = { a_suspect: juste ? x.solution.suspect : faux('suspect'), a_artefact: x.solution.artefact, a_lieu: x.solution.lieu, a_mobile: x.solution.mobile };
      const rng = creerRng('acc2');
      x = archives.appliquer(x, id, { id: 'fin', valeur: 'accuser' }, rng).etat as EtatAR;
      for (const [k, v] of Object.entries(choix)) {
        expect(archives.valider(x, id, { id: k, valeur: v }).ok).toBe(true);
        x = archives.appliquer(x, id, { id: k, valeur: v }, rng).etat as EtatAR;
      }
      return { x, id };
    };
    const faux = accuser(false);
    expect(faux.x.joueurs.find((p) => p.id === faux.id)!.elimine).toBe(true);
    expect(archives.resultat(faux.x)).toBeNull();
    expect(faux.x.ordre[faux.x.actif]).not.toBe(faux.id);
    const juste = accuser(true);
    expect(archives.resultat(juste.x)!.vainqueurs).toEqual([juste.id]);
  });

  it('nouveaux pouvoirs : collectionneur, horloger, pèlerin consulté à la place d’une hypothèse', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('pouv') });
    const base = etat as EtatAR;
    const id = base.ordre[base.actif];
    base.joueurs.forEach((x) => { x.debut = false; });
    // Horloger : remontage une seule fois, en fin de tour.
    let d = structuredClone(base);
    d.joueurs.find((p) => p.id === id)!.perso = 'horloger';
    d.etape = 'fin';
    const rng = creerRng('h');
    const fin = archives.vueJoueur(d, id).actions[0];
    expect(fin.type === 'choix' && fin.options.map((o) => o.valeur)).toContain('rejouer');
    d = archives.appliquer(d, id, { id: 'fin', valeur: 'rejouer' }, rng).etat as EtatAR;
    expect(d.etape).toBe('deplacement');
    d.etape = 'fin';
    const fin2 = archives.vueJoueur(d, id).actions[0];
    expect(fin2.type === 'choix' && fin2.options.map((o) => o.valeur)).not.toContain('rejouer');
    // Interroger le PNJ d'un lieu principal remplace l'hypothèse et termine l'étape.
    let e = structuredClone(base);
    const p = e.joueurs.find((x) => x.id === id)!;
    p.noeud = 'pyramides'; e.etape = 'hypothese';
    const hyp = archives.vueJoueur(e, id).actions[0];
    expect(hyp.type === 'choix' && hyp.options.map((o) => o.valeur)).toContain('pnj');
    e = archives.appliquer(e, id, { id: 'hypothese', valeur: 'pnj' }, creerRng('p')).etat as EtatAR;
    expect(e.etape).toBe('pnj_dialogue');
    // Le PNJ se présente (parole + niveau de confiance) puis l'enquêteur choisit son approche.
    const v = archives.vueJoueur(e, id);
    expect((v.donnees as any).dialogue.confiance).toBe(4); // Historien : fiabilité 4/5
    expect((v.donnees as any).dialogue.cout).toBe(1);
    expect((v.donnees as any).dialogue.choix).toHaveLength(2);
    expect((v.donnees as any).dialogue.parole.length).toBeGreaterThan(10);
    const joursAvant = e.joueurs.find((x) => x.id === id)!.jours;
    e = archives.appliquer(e, id, { id: 'pnj', valeur: 'choix:0' }, creerRng('p2')).etat as EtatAR;
    expect(e.etape).toBe('hypothese'); // il reste du budget : on peut encore agir sur place
    const moi = e.joueurs.find((x) => x.id === id)!;
    expect(moi.jours).toBe(joursAvant + 1); // l'entretien coûte le temps indiqué par le témoin
    expect(moi.vusPNJ).toContain('historien');
    expect(moi.pnjDernier!.issue).toBe('ecoute');
    expect(moi.pnjDernier!.lignes.length).toBeGreaterThanOrEqual(1);
    // Partir sans l'interroger ne le « consomme » pas.
    let f = structuredClone(base);
    f.joueurs.find((x) => x.id === id)!.noeud = 'pyramides'; f.etape = 'pnj_dialogue';
    f = archives.appliquer(f, id, { id: 'pnj', valeur: 'partir' }, creerRng('p3')).etat as EtatAR;
    expect(f.joueurs.find((x) => x.id === id)!.vusPNJ).toHaveLength(0);
    expect(f.etape).toBe('hypothese');
    // Plus d'« écouter / presser » : un témoin propose SES questions (Pilleur de tombes : 3 choix, 3 jours... ici 2 jours).
    let g = structuredClone(base);
    g.joueurs.find((x) => x.id === id)!.noeud = 'angkor'; g.etape = 'pnj_dialogue';
    const vals = (archives.vueJoueur(g, id).actions[0] as { options: { valeur: string }[] }).options.map((o) => o.valeur);
    expect(vals).toEqual(['choix:0', 'choix:1', 'choix:2', 'partir']);
  });

  it('le collectionneur démarre avec un mobile innocenté', () => {
    for (let i = 0; i < 40; i++) {
      const joueurs = Array.from({ length: 6 }, (_, k) => ({ id: `j${k}`, pseudo: `P${k}`, place: k }));
      const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(`col-${i}`) });
      const d = etat as EtatAR;
      const c = d.joueurs.find((p) => p.perso === 'collectionneur');
      if (!c) continue;
      expect(c.innocentes.filter((k) => CARTES_PAR_CAT.mobile.some((m) => m.id === k)).length).toBeGreaterThanOrEqual(1);
      expect(c.infos.length).toBeGreaterThanOrEqual(1);
      return;
    }
  });

  it('camp de base aléatoire sur un site secondaire ; le premier tour laisse le choix (aucun témoin imposé), on peut rester au camp puis interroger', () => {
    const joueurs = [0, 1, 2, 3].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('v3-debut') });
    let d = etat as EtatAR;
    for (const p of d.joueurs) expect(NOEUD_PAR_ID[p.noeud].type).toBe('secondaire');
    const id = d.ordre[d.actif];
    expect(['deplacement', 'pouvoir']).toContain(d.etape); // plus de fenêtre de témoin d'office
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().pnjActifs = PNJS.map((k) => k.code); p().vusPNJ = [];
    if (d.etape === 'pouvoir') d.etape = 'deplacement';
    // Rester au camp (gratuit) puis interroger le témoin du camp : possible mais jamais forcé.
    d = archives.appliquer(d, id, { id: 'dest', valeur: p().noeud }, creerRng('x')).etat as EtatAR;
    expect(d.etape).toBe('camp');
    const opts = (archives.vueJoueur(d, id).actions[0] as { options: { valeur: string }[] }).options.map((o) => o.valeur);
    expect(opts).toContain('pnj');
    expect(p().jours).toBe(0);
  });

  it('GDD V3 : quota de 2 hypothèses par lieu, rouvert après 2 autres lieux', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('v3-quota') });
    let d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().debut = false; p().noeud = 'colisee'; p().quotas = { colisee: 2 }; p().bloques = { colisee: [] }; d.etape = 'hypothese';
    const opt = () => { const a = archives.vueJoueur(d, id).actions[0]; return a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    expect(opt()).not.toContain('oui');
    // Deux autres lieux visités : le lieu se rouvre.
    d.etape = 'deplacement';
    d = archives.appliquer(d, id, { id: 'dest', valeur: 'eiffel' }, creerRng('a')).etat as EtatAR;
    expect(p().bloques!.colisee).toEqual(['eiffel']);
    d.etape = 'deplacement'; p().noeud = 'eiffel';
    d = archives.appliquer(d, id, { id: 'dest', valeur: 'alexandrie' }, creerRng('b')).etat as EtatAR;
    expect(p().bloques!.colisee).toBe(undefined);
    expect(p().quotas!.colisee).toBe(0);
  });

  it('Atlantide : fermée sans clé, ouverte dès la 1re relique ; 1 indice 100 % par clé (4 avec les 3), non cumulable en plusieurs visites', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('v3-atl') });
    let d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().debut = false; p().perso = 'explorateur'; p().main = p().main.filter((k) => k !== 'fragment'); p().vusPNJ = []; p().noeud = 'pyramides'; d.etape = 'deplacement';
    const dests = () => { const a = archives.vueJoueur(d, id).actions[0]; return a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    expect(dests()).not.toContain('atlantide'); // aucune clé
    p().vusPNJ = ['marin']; // l'ancien accès par le Marin n'existe plus
    expect(dests()).not.toContain('atlantide');
    p().objets = [RELIQUES[0]]; // UNE seule relique suffit pour ouvrir la route
    expect(dests()).toContain('atlantide');
    expect(indicesAtlantideDispo(p())).toBe(1);
    // Sur place : 1 indice, exact, au choix de la catégorie ; ensuite plus rien tant qu'on n'a pas rapporté une autre clé.
    p().noeud = 'atlantide'; d.etape = 'hypothese';
    const menu = () => (archives.vueJoueur(d, id).actions[0] as { options: { valeur: string }[] }).options.map((o) => o.valeur);
    expect(menu()).toContain('supreme');
    d = archives.appliquer(d, id, { id: 'hypothese', valeur: 'supreme' }, creerRng('s')).etat as EtatAR;
    expect(d.etape).toBe('supreme');
    d = archives.appliquer(d, id, { id: 'supreme', valeur: 'lieu' }, creerRng('s2')).etat as EtatAR;
    const apprises = p().innocentes.filter((k) => CARTES_PAR_CAT.lieu.some((l) => l.id === k));
    expect(apprises).not.toContain(d.solution.lieu);
    expect(p().indicesAtlantide).toBe(1);
    expect(d.etape).toBe('hypothese');
    expect(menu()).not.toContain('supreme');
    // 2e clé rapportée plus tard : 1 indice de plus (pas 2). 3e clé : 2 de plus (1 + bonus). Total 4.
    p().objets = [RELIQUES[0], RELIQUES[1]];
    expect(indicesAtlantideDispo(p())).toBe(1);
    p().indicesAtlantide = 2;
    p().objets = [...RELIQUES];
    expect(indicesAtlantideDispo(p())).toBe(2);
    expect(indicesAtlantideTotal(3)).toBe(4);
    // Arriver avec 2 clés d'un coup : 2 indices tout de suite.
    const q = nouvelle2('v3-atl-2');
    q.p().objets = [RELIQUES[0], RELIQUES[1]];
    expect(indicesAtlantideDispo(q.p())).toBe(2);
  });

  it('GDD V3 : un humain reçoit des témoignages de 2 cartes écartées, parfois faux (Antiquaire 3/5 = 60 % vrais), sans auto-coche', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const tous = CARTES_PAR_CAT.artefact.concat(CARTES_PAR_CAT.suspect, CARTES_PAR_CAT.lieu, CARTES_PAR_CAT.mobile);
    let vrais = 0; let total = 0;
    for (let k = 0; k < 300; k++) {
      const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(`v3-pnj-${k}`) });
      let d = structuredClone(etat as EtatAR);
      const id = d.ordre[d.actif];
      const p = d.joueurs.find((x) => x.id === id)!;
      p.debut = false; p.perso = 'archeologue'; p.noeud = 'taj'; p.vusPNJ = []; d.etape = 'pnj_dialogue'; // Antiquaire : 3/5, 1er choix = Artefacts
      const avant = p.innocentes.length;
      d = archives.appliquer(d, id, { id: 'pnj', valeur: 'choix:0' }, creerRng(`pp${k}`)).etat as EtatAR;
      const q = d.joueurs.find((x) => x.id === id)!;
      expect(q.innocentes.length).toBe(avant); // rien n'est coché tout seul
      const info = q.infos[q.infos.length - 1];
      expect(info.libelle).toContain('★★★☆☆'); // fiabilité affichée
      const m = /« (.+) n(?:’ont|’a) rien à voir/.exec(info.valeur)!;
      const noms = m[1].split(/, | et /);
      expect(noms).toHaveLength(2); // deux cartes écartées d'un coup (pas « A ou B »)
      const sol = Object.values(d.solution).map((c) => tous.find((x) => x.id === c)!.nom);
      total++; if (!noms.some((n) => sol.includes(n))) vrais++;
    }
    expect(vrais / total).toBeGreaterThan(0.5);
    expect(vrais / total).toBeLessThan(0.7);
  });

  it('un voyage coûte 1 à 3 jours sur le sablier personnel, rester sur place 1 jour ; le moins avancé joue', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('temps') });
    let d = structuredClone(etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; });
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().noeud = 'eiffel'; d.etape = 'deplacement';
    const v = archives.vueJoueur(d, id);
    const opt = v.actions[0].type === 'choix' ? v.actions[0].options : [];
    expect(v.actions[0].libelle).toContain('jours');
    expect(opt.some((o) => / · 3 jours$/.test(o.libelle))).toBe(true);
    expect(opt.every((o) => !/ pas$/.test(o.libelle))).toBe(true);
    d = archives.appliquer(d, id, { id: 'dest', valeur: 'pyramides' }, creerRng('m')).etat as EtatAR; // eiffel → pyramides : 3 jours (Alexandrie 2 + 1)
    expect(p().jours).toBe(3);
    d.etape = 'deplacement'; p().noeud = 'eiffel';
    expect(archives.valider(d, id, { id: 'dest', valeur: 'atlantide' }).ok).toBe(false); // Atlantide fermée
  });

  it('les cartes déjà écartées ou en main ne sont plus proposées pour une hypothèse', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('filtre') });
    const d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const p = d.joueurs.find((x) => x.id === id)!;
    p.debut = false; d.etape = 'h_suspect';
    const a = archives.vueJoueur(d, id).actions[0];
    const valeurs = a.type === 'choix' ? a.options.map((o) => o.valeur) : [];
    for (const k of p.innocentes) expect(valeurs).not.toContain(k);
    expect(valeurs).toContain(d.solution.suspect);
  });

  it('une réfutation est mémorisée pour l’auteur (qui montre quelle carte), et l’absence de réfutation aussi', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('refut') });
    let d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const autre = d.joueurs.find((x) => x.id !== id && x.main.length)!;
    const carte = autre.main[0];
    const cat = CARTES.find((k) => k.id === carte)!.cat;
    d.joueurs.forEach((x) => { x.debut = false; });
    d.joueurs.find((x) => x.id === id)!.noeud = 'colisee';
    // L'hypothèse contient exactement une carte de `autre` : il la montre, l'auteur voit qui et quoi.
    const h = { suspect: d.solution.suspect, artefact: d.solution.artefact, lieu: 'colisee', mobile: d.solution.mobile } as Record<string, string>;
    if (cat !== 'lieu') h[cat] = carte;
    d.brouillon = h as never; d.etape = 'h_mobile';
    d = archives.appliquer(d, id, { id: 'mobile', valeur: h.mobile }, creerRng('r')).etat as EtatAR;
    if (d.phase === 'refutation') d = archives.avancer(d, creerRng('r2')).etat as EtatAR; // le réfutant choisit (ici au hasard)
    const moi = d.joueurs.find((x) => x.id === id)!;
    expect(moi.refut).toBeDefined();
    expect(moi.refut!.n).toBe(d.hypotheses.length);
    const venu = moi.refut!.reponses.find((x) => x.par === autre.pseudo);
    expect(venu).toBeDefined();
    expect(moi.montrees[venu!.carte]).toBe(autre.id);
  });

  it('sablier personnel vide : dernière tentative désespérée (accusation obligatoire, quitte ou double), puis fin', () => {
    const joueurs = [0, 1].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({ toursMax: 10 }), rng: creerRng('v3-fin') });
    let d = structuredClone(etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; });
    const [a, b] = [d.joueurs.find((x) => x.id === d.ordre[0])!, d.joueurs.find((x) => x.id === d.ordre[1])!];
    a.jours = d.toursMax; b.jours = d.toursMax - 1;
    d.actif = d.ordre.indexOf(b.id); d.etape = 'deplacement'; d.aBouge = false;
    d = archives.avancer(d, creerRng('t1')).etat as EtatAR; // B laisse filer le temps : son sablier se vide aussi
    expect(d.ordre[d.actif]).toBe(a.id);
    expect(d.etape).toBe('a_suspect');
    const v = archives.vueJoueur(d, a.id).actions[0];
    expect(v.type === 'choix' && v.options.map((o) => o.valeur)).not.toContain('__annuler');
    d = archives.avancer(d, creerRng('t2')).etat as EtatAR; // A n'ose pas : classé
    expect(d.etape).toBe('a_suspect');
    d = archives.avancer(d, creerRng('t3')).etat as EtatAR;
    expect(archives.resultat(d)).not.toBeNull();
  });

  it('le joueur ne peut pas se déplacer au-delà de son allonge, ni sur un site fermé', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('dep') });
    const d = etat as EtatAR;
    const id = d.ordre[d.actif];
    const p = d.joueurs.find((x) => x.id === id)!;
    p.debut = false; d.etape = 'deplacement';
    const desc = archives.vueJoueur(d, id).actions.find((a) => a.id === 'dest' || a.id === 'pouvoir')!;
    expect(desc).toBeDefined();
    const loin = NOEUDS.find((n) => (distances(p.noeud).get(n.id) ?? 0) > 4);
    if (loin && desc.type === 'choix' && desc.id === 'dest') expect(desc.options.map((o) => o.valeur)).not.toContain(loin.id);
  });
});

describe('trajets en jours, portée, raccourci et sablier de 80 jours', () => {
  const prepare = (seed: string, perso: string, noeud: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) });
    const d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().debut = false; p().perso = perso; p().noeud = noeud; p().main = p().main.filter((k) => k !== 'fragment'); p().vusPNJ = []; d.etape = 'deplacement';
    const dests = () => { const a = archives.vueJoueur(d, id).actions[0]; return a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    return { d, id, p, dests };
  };

  it('le sablier dure 80 jours par défaut et les paliers suivent (60 / 40 / 20 / 10)', () => {
    expect(archives.configSchema.parse({}).toursMax).toBe(80);
    const { d } = prepare('j80', 'archeologue', 'eiffel');
    expect(d.toursMax).toBe(80);
    expect([0.75, 0.5, 0.25, 0.125].map((r) => Math.round(d.toursMax * r))).toEqual([60, 40, 20, 10]);
  });

  it('un enquêteur standard ne va qu’à 1 à 4 jours ; l’Explorateur jusqu’à 5 jours', () => {
    const std = prepare('std', 'archeologue', 'eiffel');
    expect(std.dests().sort()).toEqual(['alexandrie', 'bigben', 'colisee', 'eiffel', 'petra', 'pyramides', 'stonehenge']);
    expect(std.dests()).not.toContain('liberte'); // 5 jours
    const exp = prepare('exp', 'explorateur', 'eiffel');
    expect(exp.dests()).toContain('liberte');
    expect(exp.dests()).toContain('chichen');
    expect(exp.dests()).not.toContain('muraille'); // 6 jours
    // trajet direct de 4 jours : ouvert à tous
    expect(prepare('std2', 'archeologue', 'stonehenge').dests()).toContain('chichen');
  });

  it('le Cartographe (raccourci) va partout pour 1 jour, sauf sites fermés et Atlantide tant qu’aucune relique n’est trouvée', () => {
    const { d, p, dests } = prepare('rac', 'archeologue', 'eiffel');
    d.etape = 'raccourci';
    p().perso = 'cartographe';
    p().vusPNJ = []; p().main = p().main.filter((k) => k !== 'fragment');
    d.fermes = ['muraille'];
    expect(dests()).toContain('moai');
    expect(dests()).toContain('opera');
    expect(dests()).not.toContain('muraille');
    expect(dests()).not.toContain('eiffel');
    // Atlantide : bloquée tant qu'aucune relique (clé) n'est trouvée, même pour le Cartographe
    p().objets = [];
    expect(dests()).not.toContain('atlantide');
    p().objets = [RELIQUES[0]];
    expect(dests()).toContain('atlantide');
  });

  it('depuis Atlantide (routes de 4 jours ou plus), un enquêteur standard peut repartir vers Machu Picchu, Moaï ou Gizeh', () => {
    const { dests } = prepare('atl', 'archeologue', 'atlantide');
    const o = dests().filter((x) => x !== 'atlantide');
    expect(o.length).toBeGreaterThan(0);
    expect(o.every((x) => ['machu', 'moai', 'pyramides'].includes(x))).toBe(true);
  });
});

describe('camp de base, fouilles, objets et troc', () => {
  const prepare = (seed: string, noeud: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) });
    let d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().debut = false; p().perso = 'archeologue'; p().noeud = noeud; p().vusPNJ = [];
    const opts = () => { const a = archives.vueJoueur(d, id).actions[0]; return a && a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    const agir = (aid: string, valeur: string) => { d = archives.appliquer(d, id, { id: aid, valeur }, creerRng(`${seed}:${aid}:${valeur}`)).etat as EtatAR; };
    return { get d() { return d; }, set(e: EtatAR['etape']) { d.etape = e; }, id, p, opts, agir };
  };

  it('8 objets (3 reliques + 5 objets d’échange) sont cachés dans 8 lieux d’enquête différents', () => {
    const { d } = prepare('obj-1', 'eiffel');
    const lieux = Object.keys(d.cachettes!);
    expect(lieux).toHaveLength(8);
    expect(lieux.every((l) => !!NOEUD_PAR_ID[l])).toBe(true); // tous les sites se fouillent, secondaires compris
    expect(Object.values(d.cachettes!).sort()).toEqual(OBJETS.map((o) => o.id).sort());
    expect(OBJETS.filter((o) => o.cat === 'relique')).toHaveLength(3);
    expect(OBJETS.filter((o) => o.cat === 'echange')).toHaveLength(5);
  });

  it('fouille légère (1 jour) puis lourde (2 jours) : une fois chacune par lieu, état persistant', () => {
    const t = prepare('fou-1', 'colisee');
    t.set('hypothese'); t.d.cachettes = {};
    expect(t.opts()).toContain('fouille_rapide');
    expect(t.opts()).toContain('fouille_approfondie');
    const infos0 = t.p().infos.length;
    t.agir('hypothese', 'fouille_rapide');
    expect(t.p().jours).toBe(1);
    expect(t.p().fouilles!.colisee).toBe('rapide');
    expect(t.p().pistes).toEqual(['colisee']);
    expect(t.d.etape).toBe('hypothese');
    expect(t.opts()).not.toContain('fouille_rapide');
    expect(t.opts()).toContain('fouille_approfondie');
    t.agir('hypothese', 'fouille_approfondie');
    expect(t.p().jours).toBe(3);
    expect(t.p().fouilles!.colisee).toBe('approfondie');
    expect(t.p().infos.length).toBeGreaterThan(infos0 + 1); // piste brute + indice confirmé
    expect(t.opts()).not.toContain('fouille_rapide');
    expect(t.opts()).not.toContain('fouille_approfondie');
    expect(archives.vueJoueur(t.d, t.id).donnees).toBeDefined();
  });

  it('une fouille approfondie (2 jours) révèle l’objet d’échange caché ici : il disparaît pour les autres (une relique, elle, reste)', () => {
    const t = prepare('fou-2', 'colisee');
    t.set('hypothese'); t.d.cachettes = { colisee: 'carte_marine' };
    expect(t.opts().includes('fouille_approfondie')).toBe(true);
    const a = archives.vueJoueur(t.d, t.id).actions[0];
    expect(a.type === 'choix' && a.options.find((o) => o.valeur === 'fouille_approfondie')!.libelle).toContain('2 jours');
    t.agir('hypothese', 'fouille_approfondie');
    expect(t.p().jours).toBe(2);
    expect(t.p().objets).toContain('carte_marine');
    expect(t.d.cachettes!.colisee).toBeUndefined();
    const objets = (archives.vueJoueur(t.d, t.id).donnees as { objets: { id: string; possede: boolean }[] }).objets;
    expect(objets.find((o) => o.id === 'carte_marine')!.possede).toBe(true);
    expect(objets).toHaveLength(8);
  });

  it('camp de base : l’analyse coûte 1 jour, rester au camp est gratuit, plus aucun bonus de ravitaillement', () => {
    const t = prepare('camp-1', 'eiffel');
    t.p().campId = 'bigben'; t.p().pistes = ['colisee', 'eiffel'];
    t.set('deplacement');
    t.agir('dest', 'bigben'); // eiffel → bigben : 2 jours
    expect(t.p().jours).toBe(2);
    expect(t.d.etape).toBe('camp');
    expect(t.opts().some((v) => v.startsWith('bonus_'))).toBe(false);
    expect(t.opts()).not.toContain('ressourcer'); // 78 jours restants : pas critique
    expect(t.opts()).toContain('analyser');
    const infos0 = t.p().infos.length;
    t.agir('camp', 'analyser');
    expect(t.p().jours).toBe(3);
    expect(t.p().pistes).toEqual([]);
    expect(t.p().infos.length).toBe(infos0 + 2); // deux pistes brutes → deux indices confirmés
    expect(t.opts()).not.toContain('analyser');
    t.agir('camp', 'quitter');
    expect(t.d.etape).toBe('fin');
    // Pas de portée en plus : bigben → chichen (5 jours) reste hors de portée pour un enquêteur standard.
    t.set('deplacement');
    expect((archives.vueJoueur(t.d, t.id).donnees as { portee: number }).portee).toBe(4);
    expect(t.opts()).not.toContain('chichen');
    // Rester au camp ne coûte rien.
    const u = prepare('camp-2', 'bigben');
    u.p().campId = 'bigben'; u.p().pistes = ['colisee']; u.set('deplacement');
    u.agir('dest', 'bigben');
    expect(u.p().jours).toBe(0);
    expect(u.d.etape).toBe('camp');
  });

  it('se ressourcer : sous 30 jours restants, +5 jours contre le tour (ni fouille, ni indice) ; répétable, disparaît à 30', () => {
    const t = prepare('ress-1', 'bigben');
    t.p().campId = 'bigben';
    t.p().jours = 60; // 20 jours restants (sablier de 80)
    t.set('camp');
    expect(t.opts()).toContain('ressourcer');
    const infos0 = t.p().infos.length;
    const autre = t.d.joueurs.find((x) => x.id !== t.id)!;
    autre.jours = 10; // l'autre joueur est moins avancé : la main lui revient
    t.agir('camp', 'ressourcer');
    expect(t.p().jours).toBe(55); // 25 jours restants
    expect(t.p().infos.length).toBe(infos0); // pas d'indice
    expect(t.p().fouilles!.bigben).toBeUndefined(); // pas de fouille
    expect(t.d.ordre[t.d.actif]).not.toBe(t.id); // le tour est passé
    expect(t.p().actions![0].type).toBe('ressourcement');
    expect(t.p().actions![0].jours).toEqual([20, 25]);
    // 2e ressourcement : 25 → 30, puis l'option disparaît.
    t.d.actif = t.d.ordre.indexOf(t.id); t.set('camp');
    expect(t.opts()).toContain('ressourcer');
    t.agir('camp', 'ressourcer');
    expect(t.p().jours).toBe(50); // 30 jours restants
    t.d.actif = t.d.ordre.indexOf(t.id); t.set('camp');
    expect(t.opts()).not.toContain('ressourcer');
    // Hors du camp de base : jamais proposé, même sablier critique.
    const u = prepare('ress-2', 'eiffel');
    u.p().campId = 'bigben'; u.p().jours = 70; u.set('hypothese');
    expect(u.opts()).not.toContain('ressourcer');
    // Le jour du monde ne recule jamais.
    expect(t.d.manche).toBeGreaterThanOrEqual(1);
  });

  it('mode « Course contre le temps » : 40 jours', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'course', config: archives.configSchema.parse({}), rng: creerRng('course40') });
    expect((etat as EtatAR).toursMax).toBe(40);
  });

  it('l’analyse au camp ne concerne plus que les pistes brutes ; les reliques n’ont rien à y déchiffrer', () => {
    const t = prepare('rel-1', 'bigben');
    t.p().campId = 'bigben'; t.p().objets = [...RELIQUES]; t.set('camp');
    expect(accesAtlantide(t.p())).toBe(true); // dès la 1re relique, sans passer par le camp
    expect(t.opts()).not.toContain('analyser'); // aucune piste à recouper
    t.p().pistes = ['colisee']; t.set('camp');
    expect(t.opts()).toContain('analyser');
  });

  it('troc chez un témoin : l’objet est perdu, des informations sûres sont livrées ; un témoin ne reprend jamais le même objet ; les reliques ne se troquent pas', () => {
    const site = NOEUDS.find((n) => n.type === 'secondaire' && n.pnj && PNJ_PAR_CODE[n.pnj].troc)!;
    const t = prepare('troc-1', site.id);
    t.p().campId = 'eiffel'; // pas de camp ici
    t.p().objets = ['carte_marine', 'piece_ancre', 'relique_sablier'];
    t.set('pnj_dialogue');
    expect(t.opts()).toContain('choix:0:carte_marine');
    expect(t.opts()).toContain('choix:0:piece_ancre');
    expect(t.opts().some((v) => v.includes('relique'))).toBe(false);
    t.agir('pnj', 'choix:0:carte_marine');
    expect(t.p().objets).not.toContain('carte_marine');
    expect(t.p().objets).toContain('relique_sablier');
    expect(t.p().troques!.carte_marine).toBeDefined();
    expect(t.d.pnjObjets![site.pnj!]).toEqual(['carte_marine']);
    expect(t.p().pnjDernier!.issue).toBe('succes');
    expect(t.p().pnjDernier!.incertain).toBe(false);
    expect(t.p().pnjDernier!.lignes.length).toBeGreaterThanOrEqual(1);
    // Le même témoin ne reprend pas un objet qu'il a déjà reçu (même d'un autre joueur) ; il accepte un autre objet.
    t.p().objets = ['carte_marine', 'piece_ancre']; t.p().vusPNJ = []; t.set('pnj_dialogue');
    expect(t.opts()).not.toContain('choix:0:carte_marine');
    expect(t.opts()).toContain('choix:0:piece_ancre');
  });

it('collection et vue : « Mes cartes » n’est plus dans les indices', () => {
    const t = prepare('vue-1', 'eiffel');
    t.set('deplacement');
    const v = archives.vueJoueur(t.d, t.id) as unknown as { 
      secrets: { libelle: string }[]; 
      donnees: { 
        objets: { cat: string; cede: string | null }[]; 
        atlantideOuverte: boolean; 
        camp: string; 
      }; 
    };
    expect(v.secrets.find((s: { libelle: string }) => s.libelle === 'Mes cartes')).toBeUndefined();
    expect(v.donnees.objets.filter((o: { cat: string }) => o.cat === 'relique')).toHaveLength(3);
    expect(v.donnees.objets.filter((o: { cat: string }) => o.cat === 'echange')).toHaveLength(5);
    expect(v.donnees.atlantideOuverte).toBe(false);
    expect(NOEUD_PAR_ID[v.donnees.camp].type).toBe('secondaire');
  });
}); // <-- Fermeture correcte du describe "camp de base, fouilles, objets et troc"

describe('moteur générique + Archives (dépôt en mémoire, horloge simulée)', () => {
  it('1 humain + 3 IA : la partie va au bout via soumettreAction / jouerIA / tick', async () => {
    const joueurs = [0, 1, 2, 3].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i > 0 }));
    let stocke: EtatStocke | null = null;
    let horloge = Date.parse('2026-11-24T20:00:00Z');
    const vues = new Map<string, unknown>();
    const depot: Depot = {
      charger: async () => (stocke ? structuredClone(stocke) : null),
      creer: async (_s, s) => { stocke = { ...s, version: 0 }; },
      sauver: async (_s, v, etat, echeance) => {
        if (!stocke || stocke.version !== v) return false;
        stocke = { ...stocke, etat: structuredClone(etat), echeance, version: v + 1 };
        return true;
      },
      joueurs: async () => joueurs,
      joueurDeUser: async (_s, u) => (u === 'u-j0' ? 'j0' : null),
      journaliser: async () => {},
    };
    const deps: Deps = { depot, maintenant: () => horloge, diffuseur: { console: async () => {}, joueur: async (_s, id, d) => void vues.set(id, d.vue) } };
    await demarrerPartie(deps, 'a1', 'archives', 'classique', { toursMax: 30 });
    const rng = creerRng('integ');
    const etatCourant = () => (stocke as unknown as EtatStocke).etat as EtatAR;
    for (let pas = 0; pas < 3000 && !archives.resultat(etatCourant()); pas++) {
      await jouerIA(deps, 'a1');
      if (archives.resultat(etatCourant())) break;
      const att = archives.attente(etatCourant());
      if (att.attendus.includes('j0') && rng.suivant() > 0.03) {
        const a = descRandom(archives.vueJoueur(etatCourant(), 'j0').actions, rng)!;
        await soumettreAction(deps, 'a1', 'u-j0', a);
      } else {
        horloge = Math.max(horloge, Date.parse((stocke as unknown as EtatStocke).echeance!)) + 1;
        await tick(deps, 'a1');
      }
    }
    expect(archives.resultat(etatCourant())).not.toBeNull();
    const d = etatCourant();
    for (const p of d.joueurs) {
      const v = vues.get(p.id) as { secrets: { libelle: string; valeur: string }[]; donnees: { nbCartes: number } };
      expect(v.secrets.find((s) => s.libelle === 'Mes cartes')).toBeUndefined();
      expect(v.donnees.nbCartes).toBe(p.main.length);
    }
  }, 120_000);

  it('rythme des IA : chaque tour d’IA est diffusé séparément, avec une pause entre deux', async () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `b${i}`, pseudo: `Bot${i}`, place: i, ia: true }));
    let stocke: EtatStocke | null = null;
    const depot: Depot = {
      charger: async () => (stocke ? structuredClone(stocke) : null),
      creer: async (_s, s) => { stocke = { ...s, version: 0 }; },
      sauver: async (_s, v, etat, echeance) => {
        if (!stocke || stocke.version !== v) return false;
        stocke = { ...stocke, etat: structuredClone(etat), echeance, version: v + 1 };
        return true;
      },
      joueurs: async () => joueurs, joueurDeUser: async () => null, journaliser: async () => {},
    };
    let pauses = 0; let diffusions = 0; let horloge = 1_000_000;
    const deps: Deps = { depot, maintenant: () => horloge, pause: async (ms) => { pauses++; horloge += ms; }, diffuseur: { console: async () => { diffusions++; }, joueur: async () => {} } };
    await demarrerPartie(deps, 'r1', 'archives', 'classique', { toursMax: 30 });
    let appels = 0;
    while (archives.resultat((stocke as unknown as EtatStocke).etat as EtatAR) === null && appels++ < 400) { await jouerIA(deps, 'r1'); horloge += 6000; }
    expect(pauses).toBeGreaterThan(2);
    expect(horloge - 1_000_000).toBeGreaterThanOrEqual(pauses * 8000);
    expect(diffusions).toBeGreaterThan(pauses);
    expect(archives.resultat((stocke as unknown as EtatStocke).etat as EtatAR)).not.toBeNull();
  }, 60_000);
});

describe('8 PNJ par joueur, collection, réfutation de tous', () => {
  const nouvelle = (seed: string, n = 4) => {
    const joueurs = Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    return structuredClone(archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
  };

  it('chaque joueur n’a que 8 PNJ sur 17, tirés au hasard et différents d’un joueur / d’une partie à l’autre', () => {
    const jeux = new Set<string>();
    for (let k = 0; k < 6; k++) {
      const d = nouvelle(`pnj8-${k}`);
      for (const p of d.joueurs) {
        expect(p.pnjActifs).toHaveLength(8);
        for (const code of p.pnjActifs!) expect(PNJ_PAR_CODE[code]).toBeDefined();
        expect(p.pnjActifs).toContain('roi_atlante'); // le Gardien d'Atlantide est toujours là
        jeux.add([...p.pnjActifs!].sort().join(','));
        const v = archives.vueJoueur(d, p.id).donnees as { pnj: { code: string }[]; noeuds: { pnj: string | null }[] };
        expect(v.pnj).toHaveLength(8);
        expect(v.pnj.map((x) => x.code).sort()).toEqual([...p.pnjActifs!].sort());
        // Sur la carte, seuls les 8 sites de SES témoins en affichent un.
        expect(v.noeuds.filter((n) => n.pnj).map((n) => n.pnj).sort()).toEqual([...p.pnjActifs!].sort());
      }
    }
    expect(jeux.size).toBeGreaterThan(5);
  });

  it('un site dont le PNJ n’est pas dans la partie du joueur n’offre ni dialogue ni option « interroger »', () => {
    const d = nouvelle('pnj-absent');
    const p = d.joueurs.find((x) => x.id === d.ordre[d.actif])!;
    d.joueurs.forEach((x) => { x.debut = false; });
    const absent = PNJS.find((k) => !p.pnjActifs!.includes(k.code))!;
    const site = NOEUDS.find((n) => n.pnj === absent.code)!;
    p.noeud = site.id; d.etape = 'hypothese';
    const desc = archives.vueJoueur(d, p.id).actions[0];
    expect(desc.type === 'choix' && desc.options.map((o) => o.valeur)).not.toContain('pnj');
  });

  it('collection : un objet d’échange pris par un autre enquêteur passe à « pris » (✗) chez les autres, pas chez lui (✓)', () => {
    const d = nouvelle('collec');
    const [a, b] = d.joueurs;
    const objet = 'longue_vue';
    const vue = (id: string) => (archives.vueJoueur(d, id).donnees as { objets: { id: string; possede: boolean; pris: boolean }[] }).objets.find((o) => o.id === objet)!;
    // Au départ : caché, ni trouvé ni pris.
    d.cachettes = { colisee: objet };
    expect(vue(a.id).pris).toBe(false);
    // `a` le trouve : il le possède, `b` voit qu'il n'est plus disponible.
    delete d.cachettes.colisee; a.objets = [objet];
    expect(vue(a.id).possede).toBe(true); expect(vue(a.id).pris).toBe(false);
    expect(vue(b.id).possede).toBe(false); expect(vue(b.id).pris).toBe(true);
    // Les reliques restent toujours disponibles pour tous.
    const rel = (archives.vueJoueur(d, b.id).donnees as { objets: { cat: string; pris: boolean }[] }).objets.filter((o) => o.cat === 'relique');
    for (const r of rel) expect(r.pris).toBe(false);
  });

  /** Hypothèse de `id` portant sur 2 cartes détenues par 2 joueurs différents (les autres cartes viennent de la solution ou de sa main). */
  const hypotheseDouble = (d: EtatAR, id: string) => {
    const autres = d.joueurs.filter((x) => x.id !== id);
    const [x, y] = [autres[0], autres[1]];
    const h = { suspect: d.solution.suspect, artefact: d.solution.artefact, lieu: 'colisee', mobile: d.solution.mobile } as Record<string, string>;
    const poser = (carte: string) => { const cat = CARTES.find((k) => k.id === carte)!.cat; h[cat] = carte; };
    // On retire la carte « lieu » des mains pour maîtriser qui réfute.
    for (const j of d.joueurs) j.main = j.main.filter((k) => k !== 'colisee');
    const cx = x.main.find((k) => CARTES.find((c) => c.id === k)!.cat === 'suspect')!;
    const cy = y.main.find((k) => CARTES.find((c) => c.id === k)!.cat === 'artefact')!;
    poser(cx); poser(cy);
    return { h, x, y, cx, cy };
  };

  it('une hypothèse est réfutée par CHACUN des joueurs qui le peuvent, et l’auteur reçoit toutes les cartes', () => {
    let d = nouvelle('refut-tous', 4);
    d.joueurs.forEach((x) => { x.debut = false; });
    const id = d.ordre[d.actif];
    const { h, x, y, cx, cy } = hypotheseDouble(d, id);
    // Les deux réfutants n'ont qu'une carte concernée chacun : elles partent automatiquement.
    d.joueurs.find((j) => j.id === id)!.noeud = 'colisee';
    d.brouillon = h as never; d.etape = 'h_mobile';
    d = archives.appliquer(d, id, { id: 'mobile', valeur: h.mobile }, creerRng('rt')).etat as EtatAR;
    expect(d.phase).toBe('tour');
    const moi = d.joueurs.find((j) => j.id === id)!;
    expect(moi.refut!.reponses.map((r) => r.carte).sort()).toEqual([cx, cy].sort());
    expect(moi.montrees[cx]).toBe(x.id); expect(moi.montrees[cy]).toBe(y.id);
    expect(d.hypotheses.at(-1)!.refutePars).toHaveLength(2);
  });

  it('un réfutant humain qui a plusieurs cartes possibles choisit (la carte déjà montrée est signalée) ; une IA remontre toute seule une carte déjà vue', () => {
    let d = nouvelle('refut-prefere', 3);
    d.joueurs.forEach((x) => { x.debut = false; });
    const id = d.ordre[d.actif];
    const auteur = d.joueurs.find((j) => j.id === id)!;
    const q = d.joueurs.find((j) => j.id !== id)!;
    const r = d.joueurs.find((j) => j.id !== id && j.id !== q.id)!;
    // q détient un suspect ET un artefact ; r n'a rien à voir avec l'hypothèse.
    const sus = d.solution.suspect; const art = d.solution.artefact;
    const s2 = CARTES_PAR_CAT.suspect.find((k) => k.id !== sus)!.id;
    const a2 = CARTES_PAR_CAT.artefact.find((k) => k.id !== art)!.id;
    for (const j of d.joueurs) j.main = j.main.filter((k) => k !== s2 && k !== a2 && k !== 'colisee');
    q.main = [...q.main, s2, a2];
    auteur.noeud = 'colisee';
    const h = { suspect: s2, artefact: a2, lieu: 'colisee', mobile: d.solution.mobile };
    d.brouillon = h as never; d.etape = 'h_mobile';
    d = archives.appliquer(d, id, { id: 'mobile', valeur: h.mobile }, creerRng('p1')).etat as EtatAR;
    expect(d.phase).toBe('refutation');
    expect(d.refutation!.refuter).toBe(q.id);
    d = archives.appliquer(d, q.id, { id: 'montrer', valeur: a2 }, creerRng('p2')).etat as EtatAR;
    expect(d.phase).toBe('tour');
    // Même hypothèse plus tard : un HUMAIN choisit lui-même, mais la carte déjà montrée est signalée (👁) et proposée en premier.
    d.etape = 'h_mobile'; d.brouillon = { ...h } as never;
    d.joueurs.find((j) => j.id === id)!.noeud = 'colisee';
    d.joueurs.find((j) => j.id === id)!.quotas = {};
    d.hypCeTour = false;
    d = archives.appliquer(d, id, { id: 'mobile', valeur: h.mobile }, creerRng('p3')).etat as EtatAR;
    expect(d.phase).toBe('refutation');
    const desc = archives.vueJoueur(d, q.id).actions[0] as { options: { valeur: string; badge?: string; image?: string }[] };
    expect(desc.options[0].valeur).toBe(a2);
    expect(desc.options[0].badge).toContain('Déjà montrée');
    expect(desc.options.find((o) => o.valeur === s2)!.badge).toBeUndefined();
    expect(desc.options.every((o) => !!o.image)).toBe(true); // vignettes
    d = archives.appliquer(d, q.id, { id: 'montrer', valeur: a2 }, creerRng('p4')).etat as EtatAR;
    expect(d.phase).toBe('tour');
    const moi = d.joueurs.find((j) => j.id === id)!;
    expect(moi.refut!.reponses).toEqual([{ par: q.pseudo, parPerso: q.perso, carte: a2 }]);
    // Une IA, elle, remontre toute seule une carte déjà vue.
    d.joueurs.find((j) => j.id === q.id)!.ia = true;
    d.etape = 'h_mobile'; d.brouillon = { ...h } as never; d.hypCeTour = false;
    d.joueurs.find((j) => j.id === id)!.quotas = {}; d.joueurs.find((j) => j.id === id)!.noeud = 'colisee';
    d = archives.appliquer(d, id, { id: 'mobile', valeur: h.mobile }, creerRng('p5')).etat as EtatAR;
    expect(d.phase).toBe('tour');
  });
});


describe('matrice des 17 PNJ : choix, fiabilité, coût, troc', () => {
  const nouvelle = (seed: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; x.vusPNJ = []; x.perso = 'archeologue'; });
    const id = d.ordre[d.actif];
    return { d, id, p: () => d.joueurs.find((x) => x.id === id)! };
  };
  const options = (d: EtatAR, id: string) => (archives.vueJoueur(d, id).actions[0] as { options: { valeur: string }[] }).options.map((o) => o.valeur);

  it('chaque témoin a 1 à 3 choix (4 pour le seul Gardien), un coût de 1 à 3 jours, une fiabilité de 1 à 5', () => {
    for (const k of PNJS) {
      expect(k.choix.length).toBeGreaterThanOrEqual(1);
      expect(k.choix.length).toBeLessThanOrEqual(k.code === 'roi_atlante' ? 4 : 3);
      expect(k.cout).toBeGreaterThanOrEqual(1); expect(k.cout).toBeLessThanOrEqual(3);
      expect(k.confiance).toBeGreaterThanOrEqual(1); expect(k.confiance).toBeLessThanOrEqual(5);
    }
    expect(PNJ_PAR_CODE.roi_atlante.choix).toHaveLength(4);
    expect(PNJS.filter((k) => k.choix.length === 4)).toHaveLength(1);
  });

  it('fiabilité n/5 = n chances sur 5 que l’indice soit vrai', () => {
    expect(pVrai(PNJ_PAR_CODE.guide)).toBeCloseTo(0.4); // 2/5
    expect(pVrai(PNJ_PAR_CODE.antiquaire)).toBeCloseTo(0.6); // 3/5
    expect(pVrai(PNJ_PAR_CODE.archiviste)).toBe(1); // 5/5
    expect(pVrai(PNJ_PAR_CODE.roi_atlante)).toBe(1);
  });

  it('l’entretien coûte le temps du témoin ; sans assez de jours, plus aucun choix (seulement « partir »)', () => {
    const t = nouvelle('mx-cout');
    t.p().noeud = 'alexandrie'; t.d.etape = 'pnj_dialogue'; // Grand Archiviste : 3 jours
    expect(options(t.d, t.id)).toEqual(['choix:0', 'choix:1', 'choix:2', 'partir']);
    const avant = t.p().jours;
    const d2 = archives.appliquer(t.d, t.id, { id: 'pnj', valeur: 'choix:1' }, creerRng('c1')).etat as EtatAR;
    expect(d2.joueurs.find((x) => x.id === t.id)!.jours).toBe(avant + 3);
    const u = nouvelle('mx-cout2');
    u.p().noeud = 'alexandrie'; u.d.etape = 'pnj_dialogue'; u.p().jours = u.d.toursMax - 2; // 2 jours restants < 3
    expect(options(u.d, u.id)).toEqual(['partir']);
  });

  it('un témoin qui refuse le troc ne propose jamais d’échange, un qui l’accepte oui (jamais de reliques)', () => {
    const t = nouvelle('mx-troc');
    t.p().objets = ['carte_marine', 'relique_sablier'];
    t.p().noeud = 'alexandrie'; t.d.etape = 'pnj_dialogue'; // Grand Archiviste : refuse le troc
    expect(options(t.d, t.id).some((v) => v.split(':').length === 3)).toBe(false);
    t.p().noeud = 'pyramides'; // Historien : accepte
    const o = options(t.d, t.id);
    expect(o).toContain('choix:0:carte_marine');
    expect(o.some((v) => v.includes('relique'))).toBe(false);
  });

  it('indice « Fouilles » : écarte des sites sans objet caché (vrai à 100 % avec le troc) ; « Chronologie » : écarte un lieu par son époque', () => {
    const t = nouvelle('mx-types');
    t.d.cachettes = { colisee: 'carte_marine', petra: 'piece_ancre' };
    t.p().noeud = 'eiffel'; t.p().objets = ['longue_vue']; t.d.etape = 'pnj_dialogue'; // Ingénieur : choix 1 = Fouilles
    const d2 = archives.appliquer(t.d, t.id, { id: 'pnj', valeur: 'choix:1:longue_vue' }, creerRng('f1')).etat as EtatAR;
    const info = d2.joueurs.find((x) => x.id === t.id)!.infos.at(-1)!;
    expect(info.libelle).toContain('Fouilles');
    expect(info.valeur).toContain('rien n’y est caché');
    expect(info.valeur).not.toContain('Colisée'); expect(info.valeur).not.toContain('Petra'); // sûr : jamais un site qui cache un objet
    const u = nouvelle('mx-chrono');
    u.p().noeud = 'pyramides'; u.d.etape = 'pnj_dialogue'; // Historien : choix 0 = Chronologie
    const d3 = archives.appliquer(u.d, u.id, { id: 'pnj', valeur: 'choix:0' }, creerRng('f2')).etat as EtatAR;
    const info2 = d3.joueurs.find((x) => x.id === u.id)!.infos.at(-1)!;
    expect(info2.libelle).toContain('Chronologie');
    expect(info2.valeur).toContain('chronologies sont formelles');
    expect(info2.valeur).toMatch(/\(.+\)/); // l'époque est donnée
  });
});


describe('budget de 6 jours par tour, hypothèse à 3 jours, accusation à 15 jours', () => {
  const nouvelle = (seed: string, toursMax = 80) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({ toursMax }), rng: creerRng(seed) }).etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; x.perso = 'archeologue'; });
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    const opts = () => { const a = archives.vueJoueur(d, id).actions[0]; return a && a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    return { d, id, p, opts };
  };

  it('chaque tour commence avec 6 jours ; un trajet en consomme 0 à 4 ; il n’en reste que le solde pour agir', () => {
    const t = nouvelle('bud-1');
    t.p().noeud = 'eiffel'; t.d.etape = 'deplacement';
    expect((archives.vueJoueur(t.d, t.id).donnees as { budget: number }).budget).toBe(6);
    // 3 jours de trajet (Eiffel → Pyramides) : il reste 3 jours, juste assez pour une hypothèse.
    let d = archives.appliquer(t.d, t.id, { id: 'dest', valeur: 'pyramides' }, creerRng('b1')).etat as EtatAR;
    const moi = d.joueurs.find((x) => x.id === t.id)!;
    expect(moi.jours).toBe(3); expect(moi.budget).toBe(3);
    const o = (archives.vueJoueur(d, t.id).actions[0] as { options: { valeur: string }[] }).options.map((x) => x.valeur);
    expect(o).toContain('oui');
    // 4 jours de trajet : il n'en reste que 2 : plus d'hypothèse possible, mais des fouilles oui.
    const u = nouvelle('bud-2');
    u.p().noeud = 'stonehenge'; u.d.etape = 'deplacement';
    d = archives.appliquer(u.d, u.id, { id: 'dest', valeur: 'chichen' }, creerRng('b2')).etat as EtatAR; // 4 jours
    expect(d.joueurs.find((x) => x.id === u.id)!.budget).toBe(2);
    const o2 = (archives.vueJoueur(d, u.id).actions[0] as { options: { valeur: string }[] }).options.map((x) => x.valeur);
    expect(o2).not.toContain('oui');
    expect(o2).toContain('fouille_approfondie'); expect(o2).toContain('fouille_rapide');
  });

  it('une hypothèse coûte 3 jours ; deux hypothèses sur place épuisent le budget et finissent le tour d’actions', () => {
    const t = nouvelle('bud-3');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese';
    const hyp = (d: EtatAR) => {
      const sol = d.solution;
      d.brouillon = { suspect: sol.suspect, artefact: sol.artefact, mobile: sol.mobile } as never; d.etape = 'h_mobile';
      return archives.appliquer(d, t.id, { id: 'mobile', valeur: sol.mobile }, creerRng('h')).etat as EtatAR;
    };
    let d = hyp(t.d);
    if (d.phase === 'refutation') d = archives.avancer(d, creerRng('r')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === t.id)!.jours).toBe(3);
    expect(d.joueurs.find((x) => x.id === t.id)!.budget).toBe(3);
    expect(d.etape).toBe('hypothese'); // il reste 3 jours : une 2e hypothèse est possible
    d = hyp(d);
    if (d.phase === 'refutation') d = archives.avancer(d, creerRng('r2')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === t.id)!.jours).toBe(6);
    expect(d.joueurs.find((x) => x.id === t.id)!.budget).toBe(0);
    // Plus rien d'autre à faire que « terminer » (et pas d'accusation le même tour qu'une hypothèse) : le tour se ferme tout seul.
    expect(d.ordre[d.actif]).not.toBe(t.id);
    expect(d.etape).toBe('deplacement');
  });

  it('fouille lourde : la table n’apprend que le TYPE de résultat, jamais l’objet ni l’élément innocenté ; la fouille légère est discrète', () => {
    const t = nouvelle('bud-4');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese'; t.d.cachettes = { colisee: 'carte_marine' };
    let d = archives.appliquer(t.d, t.id, { id: 'hypothese', valeur: 'fouille_approfondie' }, creerRng('f')).etat as EtatAR;
    const moi = d.joueurs.find((x) => x.id === t.id)!;
    expect(moi.jours).toBe(2); expect(moi.budget).toBe(4);
    expect(moi.actions![0].texte).toContain('un artefact');
    expect(moi.actions![0].texte).not.toContain('Carte Marine');
    expect(d.journal.join(' ')).not.toContain('Carte Marine');
    // Sans objet : « un indice qui innocente » ou « sans succès », jamais le détail.
    const u = nouvelle('bud-5');
    u.p().noeud = 'colisee'; u.d.etape = 'hypothese'; u.d.cachettes = {};
    d = archives.appliquer(u.d, u.id, { id: 'hypothese', valeur: 'fouille_approfondie' }, creerRng('f2')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === u.id)!.actions![0].texte).toMatch(/un indice qui innocente|sans succès/);
    // Fouille légère : 1 jour, aucune ligne publique.
    const v = nouvelle('bud-6');
    v.p().noeud = 'colisee'; v.d.etape = 'hypothese';
    d = archives.appliquer(v.d, v.id, { id: 'hypothese', valeur: 'fouille_rapide' }, creerRng('f3')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === v.id)!.jours).toBe(1);
    expect(d.joueurs.find((x) => x.id === v.id)!.actions ?? []).toHaveLength(0);
  });

  it('accusation : 15 jours du sablier ; avec moins de 15 jours restants elle reste possible (quitte ou double) : juste = victoire', () => {
    const accuser = (restants: number, juste: boolean) => {
      const t = nouvelle(`acc-${restants}-${juste}`);
      t.p().noeud = t.p().campId; t.d.etape = 'fin';
      t.p().jours = t.d.toursMax - restants;
      const sol = t.d.solution;
      const faux = (cat: 'suspect' | 'artefact' | 'lieu' | 'mobile') => CARTES_PAR_CAT[cat].find((k) => k.id !== sol[cat])!.id;
      const choix = { a_suspect: juste ? sol.suspect : faux('suspect'), a_artefact: sol.artefact, a_lieu: sol.lieu, a_mobile: sol.mobile };
      let d = t.d;
      const rng = creerRng('acc');
      d = archives.appliquer(d, t.id, { id: 'fin', valeur: 'accuser' }, rng).etat as EtatAR;
      for (const [k, v] of Object.entries(choix)) d = archives.appliquer(d, t.id, { id: k, valeur: v }, rng).etat as EtatAR;
      return { d, id: t.id };
    };
    const ok = accuser(40, true);
    expect(archives.resultat(ok.d)!.vainqueurs).toEqual([ok.id]);
    expect(ok.d.joueurs.find((x) => x.id === ok.id)!.jours).toBe(ok.d.toursMax - 40 + 15);
    const tard = accuser(10, true);
    expect(archives.resultat(tard.d)!.vainqueurs).toEqual([tard.id]); // moins de 15 jours : la bonne accusation gagne quand même
    const rate = accuser(10, false);
    expect(rate.d.joueurs.find((x) => x.id === rate.id)!.elimine).toBe(true); // et la mauvaise élimine
    // L'option est proposée avec un avertissement.
    const t = nouvelle('acc-warn');
    t.p().noeud = t.p().campId; t.d.etape = 'fin'; t.p().jours = t.d.toursMax - 10;
    const lib = (archives.vueJoueur(t.d, t.id).actions[0] as { options: { valeur: string; libelle: string }[] }).options.find((o) => o.valeur === 'accuser')!.libelle;
    expect(lib).toContain('quitte ou double');
  });

  it('un tour sans aucune dépense coûte 1 jour (la table ne reste jamais bloquée) ; le budget se renouvelle à chaque tour', () => {
    const t = nouvelle('bud-7');
    t.p().noeud = 'colisee'; t.d.etape = 'fin';
    const avant = t.p().jours;
    const d = archives.appliquer(t.d, t.id, { id: 'fin', valeur: 'terminer' }, creerRng('t')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === t.id)!.jours).toBe(avant + 1);
    const suivant = d.joueurs.find((x) => x.id === d.ordre[d.actif])!;
    expect(suivant.budget).toBe(6);
  });

  it('le Gardien du secret est incorruptible : aucun troc, même avec des objets d’échange', () => {
    const t = nouvelle('bud-8');
    t.p().noeud = 'atlantide'; t.p().objets = ['carte_marine', 'piece_ancre']; t.d.etape = 'pnj_dialogue';
    expect(PNJ_PAR_CODE.roi_atlante.troc).toBe(false);
    expect(t.opts().some((v) => v.split(':').length === 3)).toBe(false);
    expect(t.opts()).toContain('choix:0');
  });
});


describe('retour immédiat des fouilles, enquête identifiée, rejouer avec les mêmes personnages', () => {
  const nouvelle = (seed: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; x.perso = 'archeologue'; });
    const id = d.ordre[d.actif];
    return { d, id, p: () => d.joueurs.find((x) => x.id === id)! };
  };
  const fouiller = (t: ReturnType<typeof nouvelle>, valeur: string, seed: string) => archives.appliquer(t.d, t.id, { id: 'hypothese', valeur }, creerRng(seed)).etat as EtatAR;
  const vueFouille = (d: EtatAR, id: string) => (archives.vueJoueur(d, id).donnees as { fouilleDernier: { n: number; issue: string; lourde: boolean; objet: { id: string; nom: string } | null; carte: { id: string; nom: string } | null; lignes: string[] } | null }).fouilleDernier;

  it('fouille lourde avec un objet : la carte de l’objet est montrée tout de suite (au joueur seul) ; la table ne voit que le signal générique', () => {
    const t = nouvelle('fr-1');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese'; t.d.cachettes = { colisee: 'carte_marine' };
    const d = fouiller(t, 'fouille_approfondie', 'a');
    const f = vueFouille(d, t.id)!;
    expect(f.issue).toBe('objet'); expect(f.lourde).toBe(true);
    expect(f.objet!.id).toBe('carte_marine'); expect(f.objet!.nom.length).toBeGreaterThan(2);
    // Les autres joueurs ne reçoivent rien de ce détail, et la console reste générique.
    const autre = d.joueurs.find((x) => x.id !== t.id)!;
    expect(vueFouille(d, autre.id)).toBeNull();
    expect(JSON.stringify(archives.vueConsole(d).donnees)).not.toContain('Carte Marine');
  });

  it('fouille lourde sans objet : un indice (carte écartée affichée) ou explicitement « rien » ; fouille légère : piste brute', () => {
    const issues = new Set<string>();
    for (let k = 0; k < 40; k++) {
      const t = nouvelle(`fr-2-${k}`);
      t.p().noeud = 'colisee'; t.d.etape = 'hypothese'; t.d.cachettes = {};
      const f = vueFouille(fouiller(t, 'fouille_approfondie', `b${k}`), t.id)!;
      issues.add(f.issue);
      if (f.issue === 'indice') expect(f.lignes.length).toBeGreaterThanOrEqual(1);
      expect(['indice', 'rien']).toContain(f.issue);
    }
    expect(issues.has('indice')).toBe(true);
    const u = nouvelle('fr-3');
    u.p().noeud = 'colisee'; u.d.etape = 'hypothese';
    const f2 = vueFouille(fouiller(u, 'fouille_rapide', 'c'), u.id)!;
    expect(f2.issue).toBe('piste'); expect(f2.lourde).toBe(false);
    expect(f2.lignes.join(' ')).toContain('Piste brute');
  });

  it('chaque fouille a un numéro distinct (pour ne montrer la fenêtre qu’une fois) et le résultat reste mémorisé sous le même numéro', () => {
    const t = nouvelle('fr-4');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese';
    let d = fouiller(t, 'fouille_rapide', 'd');
    const n1 = vueFouille(d, t.id)!.n;
    d = archives.appliquer(d, t.id, { id: 'hypothese', valeur: 'fouille_approfondie' }, creerRng('e')).etat as EtatAR;
    expect(vueFouille(d, t.id)!.n).toBeGreaterThan(n1);
    d.etape = 'fin';
    d = archives.appliquer(d, t.id, { id: 'fin', valeur: 'terminer' }, creerRng('f')).etat as EtatAR;
    // Le résultat reste en mémoire (même numéro : la fenêtre ne se rouvre pas) jusqu'au prochain tour de ce joueur.
    expect(vueFouille(d, t.id)!.n).toBeGreaterThan(n1);
  });

  it('rejouer : même config.persos = mêmes personnages, mais une autre enquête (solution, cartes, identifiant) ; sans persos = nouveaux personnages', () => {
    const joueurs = [0, 1, 2, 3].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const premier = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('rej-1') }).etat as EtatAR;
    const persos = archives.persosDe!(premier);
    expect(Object.keys(persos)).toHaveLength(4);
    const memes = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({ persos }), rng: creerRng('rej-2') }).etat as EtatAR;
    expect(archives.persosDe!(memes)).toEqual(persos);
    expect(memes.partie).toBeDefined(); expect(memes.partie).not.toBe(premier.partie);
    expect(JSON.stringify(memes.solution)).not.toBe(JSON.stringify(premier.solution));
    // Sans persos imposés : tirage libre ; au moins une partie sur 10 donne une autre distribution.
    let differe = false;
    for (let k = 0; k < 10; k++) {
      const e = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(`rej-n-${k}`) }).etat as EtatAR;
      if (JSON.stringify(archives.persosDe!(e)) !== JSON.stringify(persos)) differe = true;
    }
    expect(differe).toBe(true);
    // Un personnage inconnu est ignoré (retiré au hasard), jamais de doublon.
    const bancal = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({ persos: { j0: 'inconnu', j1: persos.j1 } }), rng: creerRng('rej-3') }).etat as EtatAR;
    const valeurs = Object.values(archives.persosDe!(bancal));
    expect(new Set(valeurs).size).toBe(4);
    expect(archives.persosDe!(bancal).j1).toBe(persos.j1);
  });
});


describe('accusation de n’importe où, fermeture automatique du tour', () => {
  const nouvelle = (seed: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; x.perso = 'archeologue'; });
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    const opts = (e = d) => { const a = archives.vueJoueur(e, id).actions[0]; return a && a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    return { d, id, p, opts };
  };

  it('on peut accuser depuis n’importe quel lieu (pas seulement le camp), tant qu’aucune hypothèse n’a été faite ce tour', () => {
    const t = nouvelle('acc-any-1');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese';
    expect(t.p().campId).not.toBe('colisee');
    expect(t.opts()).toContain('accuser');
    t.d.etape = 'fin';
    expect(t.opts()).toContain('accuser');
    // Accusation complète depuis le Colisée : la bonne gagne.
    const sol = t.d.solution; const rng = creerRng('a');
    let d = archives.appliquer(t.d, t.id, { id: 'fin', valeur: 'accuser' }, rng).etat as EtatAR;
    for (const [k, v] of [['a_suspect', sol.suspect], ['a_artefact', sol.artefact], ['a_lieu', sol.lieu], ['a_mobile', sol.mobile]] as const) d = archives.appliquer(d, t.id, { id: k, valeur: v }, rng).etat as EtatAR;
    expect(archives.resultat(d)!.vainqueurs).toEqual([t.id]);
  });

  it('pas d’accusation dans le même tour qu’une hypothèse ; elle revient au tour suivant', () => {
    const t = nouvelle('acc-any-2');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese';
    const sol = t.d.solution;
    t.d.brouillon = { suspect: sol.suspect, artefact: sol.artefact, mobile: sol.mobile } as never; t.d.etape = 'h_mobile';
    let d = archives.appliquer(t.d, t.id, { id: 'mobile', valeur: sol.mobile }, creerRng('h')).etat as EtatAR;
    if (d.phase === 'refutation') d = archives.avancer(d, creerRng('r')).etat as EtatAR;
    expect(d.hypCeTour).toBe(true);
    if (d.ordre[d.actif] === t.id) expect(t.opts(d)).not.toContain('accuser'); // il reste du budget : menu sans accusation
    // Tour suivant (celui du même joueur ou d'un autre) : l'accusation est de nouveau offerte.
    d.etape = 'fin'; d.hypCeTour = false;
    d.actif = d.ordre.indexOf(t.id);
    expect(t.opts(d)).toContain('accuser');
  });

  it('quand la seule action possible est « terminer mon tour », le tour se ferme tout seul', () => {
    // Trajet de 3 jours + hypothèse (3 jours) = 6 jours : plus rien à faire, accusation interdite ce tour-ci → fermeture automatique.
    const t = nouvelle('auto-1');
    t.p().noeud = 'eiffel'; t.d.etape = 'deplacement';
    let d = archives.appliquer(t.d, t.id, { id: 'dest', valeur: 'pyramides' }, creerRng('x')).etat as EtatAR; // 3 jours
    const sol = d.solution;
    d.brouillon = { suspect: sol.suspect, artefact: sol.artefact, mobile: sol.mobile } as never; d.etape = 'h_mobile';
    d = archives.appliquer(d, t.id, { id: 'mobile', valeur: sol.mobile }, creerRng('y')).etat as EtatAR;
    if (d.phase === 'refutation') d = archives.avancer(d, creerRng('z')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === t.id)!.budget).toBe(0);
    expect(d.ordre[d.actif]).not.toBe(t.id);
    // À l'inverse, sans hypothèse l'accusation reste possible : le joueur garde la main pour choisir.
    const u = nouvelle('auto-2');
    u.p().noeud = 'colisee'; u.d.etape = 'hypothese';
    const e = archives.appliquer(u.d, u.id, { id: 'hypothese', valeur: 'fouille_approfondie' }, creerRng('f')).etat as EtatAR;
    expect(e.ordre[e.actif]).toBe(u.id);
    expect(u.opts(e)).toContain('accuser');
  });
});


describe('une hypothèse par tour, vignettes, 14 personnages jouables et leurs pouvoirs', () => {
  const nouvelle = (seed: string, perso = 'archeologue') => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; });
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().perso = perso;
    const opts = (e = d) => { const a = archives.vueJoueur(e, id).actions[0]; return a && a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    return { d, id, p, opts };
  };

  it('une seule hypothèse par tour : même avec 6 jours, la 2e n’est pas proposée', () => {
    const t = nouvelle('h1-1');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese';
    expect(t.opts()).toContain('oui');
    const sol = t.d.solution;
    t.d.brouillon = { suspect: sol.suspect, artefact: sol.artefact, mobile: sol.mobile } as never; t.d.etape = 'h_mobile';
    let d = archives.appliquer(t.d, t.id, { id: 'mobile', valeur: sol.mobile }, creerRng('a')).etat as EtatAR;
    if (d.phase === 'refutation') d = archives.avancer(d, creerRng('b')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === t.id)!.budget).toBe(3); // il reste 3 jours…
    if (d.ordre[d.actif] === t.id) {
      expect(t.opts(d)).not.toContain('oui'); // …mais pas de 2e hypothèse ce tour-ci
      expect(archives.valider(d, t.id, { id: 'hypothese', valeur: 'oui' }).ok).toBe(false);
    }
    // Tour suivant du même joueur : l'hypothèse est de nouveau possible (quota de 2 par lieu).
    d.hypCeTour = false; d.etape = 'hypothese'; d.actif = d.ordre.indexOf(t.id); d.phase = 'tour';
    d.joueurs.find((x) => x.id === t.id)!.budget = 6;
    expect(t.opts(d)).toContain('oui');
  });

  it('les choix d’hypothèse, d’accusation et de réfutation portent la vignette de la carte', () => {
    const t = nouvelle('h1-2');
    t.p().noeud = 'colisee'; t.d.etape = 'h_suspect';
    const a = archives.vueJoueur(t.d, t.id).actions[0] as { options: { valeur: string; image?: string }[] };
    expect(a.options.length).toBeGreaterThan(3);
    expect(a.options.filter((o) => !o.valeur.startsWith('__')).every((o) => /^\/archives\/persos\/.+\.webp$/.test(o.image ?? ''))).toBe(true);
    t.d.etape = 'a_artefact';
    const b = archives.vueJoueur(t.d, t.id).actions[0] as { options: { image?: string }[] };
    expect(b.options.filter((o) => !(o as { valeur?: string }).valeur?.startsWith('__')).every((o) => (o.image ?? '').startsWith('/archives/'))).toBe(true);
    expect(b.options.length).toBeGreaterThan(3);
  });

  it('Passe-droit : l’Envoyé Diplomatique paie ses entretiens 1 jour de moins (minimum 1)', () => {
    const t = nouvelle('pw-1', 'envoye_diplomatique');
    t.p().noeud = 'alexandrie'; t.d.etape = 'pnj_dialogue'; // Grand Archiviste : 3 jours
    const avant = t.p().jours;
    const d = archives.appliquer(t.d, t.id, { id: 'pnj', valeur: 'choix:1' }, creerRng('p')).etat as EtatAR;
    expect(d.joueurs.find((x) => x.id === t.id)!.jours).toBe(avant + 2);
    const u = nouvelle('pw-2', 'archeologue');
    u.p().noeud = 'alexandrie'; u.d.etape = 'pnj_dialogue';
    const e = archives.appliquer(u.d, u.id, { id: 'pnj', valeur: 'choix:1' }, creerRng('p')).etat as EtatAR;
    expect(e.joueurs.find((x) => x.id === u.id)!.jours).toBe(3);
  });

  it('Décryptage : la Cryptographe tire 2 indices par piste analysée au camp', () => {
    const compte = (perso: string) => {
      const t = nouvelle('pw-3', perso);
      t.p().noeud = t.p().campId; t.p().pistes = ['colisee', 'eiffel']; t.d.etape = 'camp';
      const avant = t.p().infos.length;
      const d = archives.appliquer(t.d, t.id, { id: 'camp', valeur: 'analyser' }, creerRng('x')).etat as EtatAR;
      return d.joueurs.find((x) => x.id === t.id)!.infos.length - avant;
    };
    expect(compte('cryptographe')).toBeGreaterThan(compte('archeologue'));
  });

  it('Cure de repos : le Médecin Naturaliste regagne 8 jours au lieu de 5', () => {
    const repos = (perso: string) => {
      const t = nouvelle('pw-4', perso);
      t.p().noeud = t.p().campId; t.p().jours = 60; t.d.etape = 'camp';
      t.d.joueurs.find((x) => x.id !== t.id)!.jours = 5;
      const d = archives.appliquer(t.d, t.id, { id: 'camp', valeur: 'ressourcer' }, creerRng('x')).etat as EtatAR;
      return d.joueurs.find((x) => x.id === t.id)!.jours;
    };
    expect(repos('medecin_naturaliste')).toBe(52);
    expect(repos('archeologue')).toBe(55);
  });

  it('Mécénat : le Directeur de Banque commence avec un objet d’échange, retiré des cachettes', () => {
    let vu = false;
    for (let k = 0; k < 40 && !vu; k++) {
      const joueurs = [0, 1, 2, 3, 4, 5].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
      const d = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(`meca-${k}`) }).etat as EtatAR;
      const f = d.joueurs.find((x) => x.perso === 'financier');
      if (!f) continue;
      vu = true;
      expect((f.objets ?? []).length).toBe(1);
      expect(OBJET_PAR_ID[f.objets![0]].cat).toBe('echange');
      expect(Object.values(d.cachettes!)).not.toContain(f.objets![0]);
      expect(Object.keys(d.cachettes!).length).toBe(7);
    }
    expect(vu).toBe(true);
  });

  it('un résultat de témoin a un numéro propre (la fenêtre ne se rouvre pas pendant le tour)', () => {
    const t = nouvelle('pn-1');
    t.p().noeud = 'pyramides'; t.d.etape = 'pnj_dialogue';
    const d = archives.appliquer(t.d, t.id, { id: 'pnj', valeur: 'choix:0' }, creerRng('n')).etat as EtatAR;
    const n1 = d.joueurs.find((x) => x.id === t.id)!.pnjDernier!.n;
    expect(n1).toBeGreaterThan(0);
    // Le numéro ne change pas quand les jours bougent après coup (fouille, etc.).
    d.etape = 'fin';
    const e = archives.appliquer(d, t.id, { id: 'fin', valeur: 'fouille_rapide' }, creerRng('m')).etat as EtatAR;
    expect(e.joueurs.find((x) => x.id === t.id)!.pnjDernier!.n).toBe(n1);
  });
});


describe('pourcentages d’innocence et « Brouiller la piste »', () => {
  const nouvelle = (seed: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; x.perso = 'archeologue'; });
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    const options = (e = d) => (archives.vueJoueur(e, id).actions[0] as { options: { valeur: string; libelle: string; image?: string; badge?: string }[] }).options;
    return { d, id, p, options };
  };

  it('chaque choix d’hypothèse affiche le % d’innocence quand un témoignage en donne un (comme le carnet)', () => {
    const t = nouvelle('inn-1');
    t.p().noeud = 'colisee'; t.d.etape = 'h_suspect';
    const cible = CARTES_PAR_CAT.suspect.find((k) => k.id !== t.d.solution.suspect && !t.p().innocentes.includes(k.id) && !t.p().main.includes(k.id))!;
    t.p().doutes = { [cible.id]: 60 };
    const o = t.options().find((x) => x.valeur === cible.id)!;
    expect(o.badge).toBe('🛡 60 % innocent');
    expect(t.options().filter((x) => x.badge?.startsWith('🛡')).length).toBe(1);
  });

  it('une seule possibilité restante : « Brouiller la piste » propose une carte déjà innocentée à la place', () => {
    const t = nouvelle('brou-1');
    t.p().noeud = 'colisee'; t.d.etape = 'h_suspect';
    const sol = t.d.solution.suspect;
    t.p().innocentes = [...new Set([...t.p().innocentes, ...CARTES_PAR_CAT.suspect.filter((k) => k.id !== sol).map((k) => k.id)])];
    expect(t.options().map((o) => o.valeur)).toContain('__brouiller');
    expect(t.options().filter((o) => !o.valeur.startsWith('__')).map((o) => o.valeur)).toEqual([sol]);
    // Étape « brouiller » : seulement des cartes déjà innocentées, avec vignette, plus un retour.
    let d = archives.appliquer(t.d, t.id, { id: 'suspect', valeur: '__brouiller' }, creerRng('b')).etat as EtatAR;
    expect(d.etape).toBe('h_suspect_b');
    const o2 = t.options(d);
    expect(o2.some((o) => o.valeur === sol)).toBe(false);
    expect(o2.filter((o) => !o.valeur.startsWith('__')).every((o) => !!o.image && o.badge === '100 % innocent')).toBe(true);
    expect(o2.map((o) => o.valeur)).toContain('__retour');
    // Retour : on revient au choix normal.
    const r = archives.appliquer(d, t.id, { id: 'suspect_b', valeur: '__retour' }, creerRng('r')).etat as EtatAR;
    expect(r.etape).toBe('h_suspect');
    // Choix d'une carte innocentée : l'hypothèse continue avec ELLE (jamais avec le vrai coupable).
    const leurre = o2.find((o) => !o.valeur.startsWith('__'))!.valeur;
    d = archives.appliquer(d, t.id, { id: 'suspect_b', valeur: leurre }, creerRng('c')).etat as EtatAR;
    expect(d.etape).toBe('h_artefact');
    expect(d.brouillon.suspect).toBe(leurre);
    d = archives.appliquer(d, t.id, { id: 'artefact', valeur: t.options(d).find((o) => !o.valeur.startsWith('__'))!.valeur }, creerRng('d')).etat as EtatAR;
    d = archives.appliquer(d, t.id, { id: 'mobile', valeur: t.options(d).find((o) => !o.valeur.startsWith('__'))!.valeur }, creerRng('e')).etat as EtatAR;
    expect(d.hypotheses.at(-1)!.suspect).toBe(leurre);
    expect(d.hypotheses.at(-1)!.suspect).not.toBe(sol);
  });

  it('« Brouiller la piste » est disponible dès le début de la partie (cartes de sa main), pas seulement quand il ne reste qu’une possibilité', () => {
    const t = nouvelle('brou-2');
    t.p().noeud = 'colisee'; t.d.etape = 'h_suspect';
    expect(t.p().innocentes.length).toBeLessThanOrEqual(t.p().main.length + 1);
    expect(t.options().filter((o) => !o.valeur.startsWith('__')).length).toBeGreaterThan(1); // plusieurs possibilités restantes
    expect(t.options().map((o) => o.valeur)).toContain('__brouiller');
    const d = archives.appliquer(t.d, t.id, { id: 'suspect', valeur: '__brouiller' }, creerRng('b')).etat as EtatAR;
    const o2 = t.options(d).filter((o) => !o.valeur.startsWith('__'));
    expect(o2.length).toBeGreaterThan(0);
    for (const o of o2) expect(t.p().main.includes(o.valeur) || t.p().innocentes.includes(o.valeur)).toBe(true);
  });
});


describe('Rester où je suis : retour possible', () => {
  const nouvelle = (seed: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const d = structuredClone(setupTousPnj({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) }).etat as EtatAR);
    d.joueurs.forEach((x) => { x.debut = false; x.perso = 'archeologue'; });
    const id = d.ordre[d.actif];
    return { d, id, p: () => d.joueurs.find((x) => x.id === id)! };
  };
  const opts = (d: EtatAR, id: string) => (archives.vueJoueur(d, id).actions[0] as { options: { valeur: string }[] }).options.map((o) => o.valeur);

  it('après « rester » sans rien dépenser, on peut annuler et revenir au choix du déplacement', () => {
    const t = nouvelle('ret-1');
    t.p().noeud = 'colisee'; t.d.etape = 'deplacement';
    let d = archives.appliquer(t.d, t.id, { id: 'dest', valeur: 'colisee' }, creerRng('a')).etat as EtatAR;
    expect(d.etape).toBe('hypothese');
    expect(opts(d, t.id)).toContain('__retour_dep');
    d = archives.appliquer(d, t.id, { id: 'hypothese', valeur: '__retour_dep' }, creerRng('b')).etat as EtatAR;
    expect(d.etape).toBe('deplacement');
    expect(d.joueurs.find((x) => x.id === t.id)!.budget).toBe(6);
    expect(d.joueurs.find((x) => x.id === t.id)!.jours).toBe(0);
    expect(d.joueurs.find((x) => x.id === t.id)!.actions ?? []).toHaveLength(0); // « Reste à… » retiré de la console
    // On peut alors réellement bouger.
    expect(opts(d, t.id)).toContain('stonehenge');
  });

  it('plus de retour dès que quelque chose a été dépensé (trajet, fouille, hypothèse)', () => {
    const t = nouvelle('ret-2');
    t.p().noeud = 'colisee'; t.d.etape = 'hypothese';
    const d = archives.appliquer(t.d, t.id, { id: 'hypothese', valeur: 'fouille_rapide' }, creerRng('c')).etat as EtatAR;
    expect(opts(d, t.id)).not.toContain('__retour_dep');
    const u = nouvelle('ret-3');
    u.p().noeud = 'eiffel'; u.d.etape = 'deplacement';
    const e = archives.appliquer(u.d, u.id, { id: 'dest', valeur: 'stonehenge' }, creerRng('d')).etat as EtatAR; // 1 jour
    expect(opts(e, u.id)).not.toContain('__retour_dep');
  });
});
