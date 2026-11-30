import { describe, expect, it } from 'vitest';
import { creerRng, type Descripteur } from '../contract';
import { archives, type EtatAR } from './index';
import { CARTES, CARTES_PAR_CAT, DEPART, NOEUDS, NOEUD_PAR_ID, PERSOS, PNJS, PNJ_PAR_CODE, SUSPECTS_SEULS, VOISINS, LIAISONS, OBJETS, RELIQUES, distances } from './donnees';
import { candidats } from './ia';
import { accesAtlantide, joursDesPaliers } from './regles';

type Mode = 'classique' | 'course' | 'vivantes';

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
  // Réfutation : toujours par le premier joueur de la table (après l'auteur) qui possède une carte de l'hypothèse.
  for (const h of d.hypotheses) {
    const cartes = [h.suspect, h.artefact, h.lieu, h.mobile];
    const n = d.ordre.length;
    const debut = d.ordre.indexOf(h.auteur);
    let attendu: string | null = null;
    for (let k = 1; k < n; k++) {
      const q = d.joueurs.find((x) => x.id === d.ordre[(debut + k) % n])!;
      if (q.main.some((id) => cartes.includes(id))) { attendu = q.id; break; }
    }
    expect(h.refutePar).toBe(attendu);
  }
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
    expect(CARTES).toHaveLength(54);
    expect(new Set(CARTES.map((c) => c.id)).size).toBe(CARTES.length);
    expect(PERSOS).toHaveLength(10);
    expect(NOEUDS.filter((n) => n.type === 'lieu')).toHaveLength(12);
    expect(NOEUDS.filter((n) => n.type === 'secondaire')).toHaveLength(5);
    expect(PNJS).toHaveLength(15);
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

  it('IA seules : parties terminées, et la solution est trouvée dans la grande majorité des cas', () => {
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
    expect(resolues / total).toBeGreaterThan(0.75);
  }, 240_000);

  it('humains aléatoires + IA mélangés', () => {
    for (let i = 0; i < 20; i++) expect(jouer(`mix-${i}`, 'vivantes', 5, 2).fini).toBe(true);
  }, 120_000);
});

describe('règles', () => {
  it('une accusation fausse écarte le joueur, une juste fait gagner', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('acc') });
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
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('pouv') });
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
    expect((v.donnees as any).dialogue.confiance).toBe(5);
    expect((v.donnees as any).dialogue.parole.length).toBeGreaterThan(10);
    e = archives.appliquer(e, id, { id: 'pnj', valeur: 'ecouter' }, creerRng('p2')).etat as EtatAR;
    expect(e.etape).toBe('fin');
    const moi = e.joueurs.find((x) => x.id === id)!;
    expect(moi.vusPNJ).toContain('historien');
    expect(moi.pnjDernier!.issue).toBe('ecoute');
    expect(moi.pnjDernier!.lignes.length).toBeGreaterThanOrEqual(1);
    // Partir sans l'interroger ne le « consomme » pas.
    let f = structuredClone(base);
    f.joueurs.find((x) => x.id === id)!.noeud = 'pyramides'; f.etape = 'pnj_dialogue';
    f = archives.appliquer(f, id, { id: 'pnj', valeur: 'partir' }, creerRng('p3')).etat as EtatAR;
    expect(f.joueurs.find((x) => x.id === id)!.vusPNJ).toHaveLength(0);
    expect(f.etape).toBe('fin');
    // Presser un PNJ peu fiable (2/5) échoue souvent : on vérifie que les deux issues existent.
    const issues = new Set<string>();
    for (let k = 0; k < 40; k++) {
      let g = structuredClone(base);
      g.joueurs.find((x) => x.id === id)!.noeud = 'angkor'; g.etape = 'pnj_dialogue'; // Pilleur de tombes : 2/5
      g = archives.appliquer(g, id, { id: 'pnj', valeur: 'presser' }, creerRng(`pr${k}`)).etat as EtatAR;
      issues.add(g.joueurs.find((x) => x.id === id)!.pnjDernier!.issue);
    }
    expect([...issues].sort()).toEqual(['echec', 'succes']);
  });

  it('le collectionneur démarre avec un mobile innocenté', () => {
    for (let i = 0; i < 40; i++) {
      const joueurs = Array.from({ length: 6 }, (_, k) => ({ id: `j${k}`, pseudo: `P${k}`, place: k }));
      const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(`col-${i}`) });
      const d = etat as EtatAR;
      const c = d.joueurs.find((p) => p.perso === 'collectionneur');
      if (!c) continue;
      expect(c.innocentes.filter((k) => CARTES_PAR_CAT.mobile.some((m) => m.id === k)).length).toBeGreaterThanOrEqual(1);
      expect(c.infos.length).toBeGreaterThanOrEqual(1);
      return;
    }
  });

  it('GDD V3 : camp de base aléatoire sur un site secondaire, premier tour = interroger le PNJ ou quitter', () => {
    const joueurs = [0, 1, 2, 3].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('v3-debut') });
    const d = etat as EtatAR;
    for (const p of d.joueurs) expect(NOEUD_PAR_ID[p.noeud].type).toBe('secondaire');
    const id = d.ordre[d.actif];
    expect(d.etape).toBe('pnj_dialogue');
    const v = archives.vueJoueur(d, id);
    expect((v.donnees as any).dialogue.premier).toBe(true);
    // « Quitter le lieu » mène directement au déplacement.
    const e = archives.appliquer(d, id, { id: 'pnj', valeur: 'partir' }, creerRng('x')).etat as EtatAR;
    expect(e.etape).toBe('deplacement');
    expect(e.joueurs.find((x) => x.id === id)!.debut).toBe(false);
  });

  it('GDD V3 : quota de 2 hypothèses par lieu, rouvert après 2 autres lieux', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('v3-quota') });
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

  it('GDD V3 : Atlantide fermée tant que les 3 reliques ne sont pas analysées ; consultation suprême unique et exacte', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('v3-atl') });
    let d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().debut = false; p().perso = 'explorateur'; p().main = p().main.filter((k) => k !== 'fragment'); p().vusPNJ = []; p().noeud = 'pyramides'; d.etape = 'deplacement';
    const dests = () => { const a = archives.vueJoueur(d, id).actions[0]; return a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    expect(dests()).not.toContain('atlantide');
    p().vusPNJ = ['marin']; // l'ancien accès par le Marin n'existe plus
    expect(dests()).not.toContain('atlantide');
    p().objets = [...RELIQUES]; // les 3 reliques en poche, pas encore analysées au camp
    expect(dests()).not.toContain('atlantide');
    p().atlantideDebloquee = true;
    expect(dests()).toContain('atlantide');
    // Consultation suprême : une catégorie, résultat toujours exact, une seule fois.
    p().noeud = 'atlantide'; d.etape = 'hypothese';
    const hy = archives.vueJoueur(d, id).actions[0];
    expect(hy.type === 'choix' && hy.options.map((o) => o.valeur)).toContain('supreme');
    d = archives.appliquer(d, id, { id: 'hypothese', valeur: 'supreme' }, creerRng('s')).etat as EtatAR;
    expect(d.etape).toBe('supreme');
    d = archives.appliquer(d, id, { id: 'supreme', valeur: 'lieu' }, creerRng('s2')).etat as EtatAR;
    const sol = d.solution;
    const apprises = p().innocentes.filter((k) => CARTES_PAR_CAT.lieu.some((l) => l.id === k));
    expect(apprises).not.toContain(sol.lieu);
    expect(p().supremeUtilise).toBe(true);
    d.etape = 'hypothese';
    const hy2 = archives.vueJoueur(d, id).actions[0];
    expect(hy2.type === 'choix' && hy2.options.map((o) => o.valeur)).not.toContain('supreme');
  });

  it('GDD V3 : un humain reçoit des témoignages de 2 cartes écartées, parfois faux (≈ 70 % vrais), sans auto-coche', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const tous = CARTES_PAR_CAT.artefact.concat(CARTES_PAR_CAT.suspect, CARTES_PAR_CAT.lieu, CARTES_PAR_CAT.mobile);
    let vrais = 0; let total = 0;
    for (let k = 0; k < 300; k++) {
      const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(`v3-pnj-${k}`) });
      let d = structuredClone(etat as EtatAR);
      const id = d.ordre[d.actif];
      const p = d.joueurs.find((x) => x.id === id)!;
      p.debut = false; p.perso = 'archeologue'; p.noeud = 'taj'; p.vusPNJ = []; d.etape = 'pnj_dialogue'; // Antiquaire : 4 étoiles
      const avant = p.innocentes.length;
      d = archives.appliquer(d, id, { id: 'pnj', valeur: 'ecouter' }, creerRng(`pp${k}`)).etat as EtatAR;
      const q = d.joueurs.find((x) => x.id === id)!;
      expect(q.innocentes.length).toBe(avant); // rien n'est coché tout seul
      const info = q.infos[q.infos.length - 1];
      expect(info.libelle).toContain('★★★★☆'); // niveau de confiance affiché
      const m = /« (.+) n(?:’ont|’a) rien à voir/.exec(info.valeur)!;
      const noms = m[1].split(/, | et /);
      expect(noms).toHaveLength(2); // deux cartes écartées d'un coup (pas « A ou B »)
      const sol = Object.values(d.solution).map((c) => tous.find((x) => x.id === c)!.nom);
      total++; if (!noms.some((n) => sol.includes(n))) vrais++;
    }
    expect(vrais / total).toBeGreaterThan(0.62);
    expect(vrais / total).toBeLessThan(0.88);
  });

  it('un voyage coûte 1 à 3 jours sur le sablier personnel, rester sur place 1 jour ; le moins avancé joue', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('temps') });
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
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('filtre') });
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
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('refut') });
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
    if (moi.refut!.carte) { expect(moi.refut!.par).toBe(autre.pseudo); expect(moi.montrees[moi.refut!.carte]).toBe(autre.id); }
  });

  it('sablier personnel vide : accusation obligatoire, sans retour possible, puis fin', () => {
    const joueurs = [0, 1].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({ toursMax: 10 }), rng: creerRng('v3-fin') });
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
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('dep') });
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
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) });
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

  it('le Cartographe (raccourci) va partout pour 1 jour, sauf sites fermés et Atlantide tant qu’elle est bloquée', () => {
    const { d, p, dests } = prepare('rac', 'archeologue', 'eiffel');
    d.etape = 'raccourci';
    p().perso = 'cartographe';
    p().vusPNJ = []; p().main = p().main.filter((k) => k !== 'fragment');
    d.fermes = ['muraille'];
    expect(dests()).toContain('moai');
    expect(dests()).toContain('opera');
    expect(dests()).not.toContain('muraille');
    expect(dests()).not.toContain('eiffel');
    // Atlantide : bloquée tant que les 3 reliques ne sont pas analysées, même pour le Cartographe
    expect(dests()).not.toContain('atlantide');
    p().atlantideDebloquee = true;
    expect(dests()).toContain('atlantide');
  });

  it('depuis Atlantide (routes de 4 jours ou plus), un enquêteur standard peut repartir vers Machu Picchu, Moaï ou Gizeh', () => {
    const { dests } = prepare('atl', 'archeologue', 'atlantide');
    const o = dests().filter((x) => x !== 'atlantide');
    expect(o.length).toBeGreaterThan(0);
    expect(o.every((x) => ['machu', 'moai', 'pyramides'].includes(x))).toBe(true);
  });
});

describe('nouvelles cartes et durée de la partie', () => {
  it('4 suspects, 4 artefacts et 4 mobiles ajoutés ; les nouveaux suspects ne sont pas des enquêteurs jouables', () => {
    for (const id of ['envoye_diplomatique', 'cryptographe', 'medecin_naturaliste', 'financier']) {
      expect(CARTES_PAR_CAT.suspect.some((k) => k.id === id)).toBe(true);
      expect(PERSOS.some((p) => p.code === id)).toBe(false);
    }
    expect(SUSPECTS_SEULS).toHaveLength(4);
    for (const id of ['sablier_eclipse', 'miroir_obsidienne', 'codex_scelle', 'anneau_marees']) expect(CARTES_PAR_CAT.artefact.some((k) => k.id === id)).toBe(true);
    for (const id of ['diversion', 'chantage', 'collection_privee', 'initie_ordre_sacre']) expect(CARTES_PAR_CAT.mobile.some((k) => k.id === id)).toBe(true);
    // jamais attribués comme enquêteurs : 6 joueurs, 12 parties
    for (let i = 0; i < 12; i++) {
      const joueurs = Array.from({ length: 6 }, (_, k) => ({ id: `j${k}`, pseudo: `P${k}`, place: k }));
      const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(`nv-${i}`) });
      for (const p of (etat as EtatAR).joueurs) expect(PERSOS.some((x) => x.code === p.perso)).toBe(true);
    }
  });

  it('chaque carte a son illustration référencée (suspects, artefacts, mobiles)', async () => {
    const { imgCarte } = await import('./images');
    expect(imgCarte('suspect', 'financier')).toBe('/archives/persos/financier.webp');
    expect(imgCarte('artefact', 'anneau_marees')).toBe('/archives/artefacts/anneau_marees.webp');
    expect(imgCarte('mobile', 'initie_ordre_sacre')).toBe('/archives/motifs/initie_ordre_sacre.webp');
  });

  it('durée : préréglages 60 / 80 / 100 jours, réglage libre 4 à 120, paliers proportionnels', () => {
    const opt = archives.manifeste.options.find((o) => o.code === 'toursMax')!;
    expect(opt.type === 'nombre' && opt.preselections!.map((p) => p.valeur)).toEqual([60, 80, 100]);
    for (const v of [60, 80, 100, 4, 120, 37]) expect(archives.configSchema.parse({ toursMax: v }).toursMax).toBe(v);
    expect(() => archives.configSchema.parse({ toursMax: 3 })).toThrow();
    expect(() => archives.configSchema.parse({ toursMax: 121 })).toThrow();
    expect(joursDesPaliers(60)).toEqual([45, 30, 15, 8]);
    expect(joursDesPaliers(80)).toEqual([60, 40, 20, 10]);
    expect(joursDesPaliers(100)).toEqual([75, 50, 25, 13]);
    for (const v of [60, 100]) {
      const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
      const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({ toursMax: v }), rng: creerRng(`dur-${v}`) });
      expect((etat as EtatAR).toursMax).toBe(v);
    }
  });
});

describe('camp de base, fouilles, objets et troc', () => {
  const prepare = (seed: string, noeud: string) => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng(seed) });
    let d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const p = () => d.joueurs.find((x) => x.id === id)!;
    p().debut = false; p().perso = 'archeologue'; p().noeud = noeud; p().vusPNJ = [];
    const opts = () => { const a = archives.vueJoueur(d, id).actions[0]; return a && a.type === 'choix' ? a.options.map((o) => o.valeur) : []; };
    const agir = (aid: string, valeur: string) => { d = archives.appliquer(d, id, { id: aid, valeur }, creerRng(`${seed}:${aid}:${valeur}`)).etat as EtatAR; };
    return { get d() { return d; }, set(e: EtatAR['etape']) { d.etape = e; }, id, p, opts, agir };
  };

  it('8 objets (3 reliques + 5 objets d’échange) sont cachés sur 8 sites différents (lieux et sites secondaires, jamais l’Atlantide)', () => {
    const { d } = prepare('obj-1', 'eiffel');
    const lieux = Object.keys(d.cachettes!);
    expect(lieux).toHaveLength(8);
    expect(lieux).not.toContain('atlantide');
    expect(lieux.every((l) => NOEUD_PAR_ID[l])).toBe(true);
    // sur de nombreuses parties, les sites secondaires reçoivent aussi des objets
    let secondaires = 0;
    for (let i = 0; i < 20; i++) secondaires += Object.keys(prepare(`obj-s${i}`, 'eiffel').d.cachettes!).filter((l) => NOEUD_PAR_ID[l].type === 'secondaire').length;
    expect(secondaires).toBeGreaterThan(20);
    expect(Object.values(d.cachettes!).sort()).toEqual(OBJETS.map((o) => o.id).sort());
    expect(OBJETS.filter((o) => o.cat === 'relique')).toHaveLength(3);
    expect(OBJETS.filter((o) => o.cat === 'echange')).toHaveLength(5);
  });

  it('fouille rapide (+1 jour) puis approfondie (+2 jours) : une fois chacune par lieu, état persistant', () => {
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

  it('une fouille approfondie révèle l’objet caché ici (une seule fois) ; le bonus de ravitaillement ramène son coût à 1 jour', () => {
    const t = prepare('fou-2', 'colisee');
    t.set('hypothese'); t.d.cachettes = { colisee: 'piece_ancre' };
    t.p().bonus = 'fouille';
    expect(t.opts().includes('fouille_approfondie')).toBe(true);
    const a = archives.vueJoueur(t.d, t.id).actions[0];
    expect(a.type === 'choix' && a.options.find((o) => o.valeur === 'fouille_approfondie')!.libelle).toContain('+1 jour');
    t.agir('hypothese', 'fouille_approfondie');
    expect(t.p().jours).toBe(1);
    expect(t.p().bonus).toBeNull();
    expect(t.p().objets).toContain('piece_ancre');
    expect(t.d.cachettes!.colisee).toBeUndefined(); // un objet d'échange est pris : le suivant ne le trouvera pas
    const objets = (archives.vueJoueur(t.d, t.id).donnees as { objets: { id: string; possede: boolean }[] }).objets;
    expect(objets.find((o) => o.id === 'piece_ancre')!.possede).toBe(true);
    expect(objets).toHaveLength(8);
  });

  it('les reliques restent sur place : chaque enquêteur peut les découvrir à son tour', () => {
    const t = prepare('rel-sur-place', 'colisee');
    t.set('hypothese'); t.d.cachettes = { colisee: 'relique_cloche' };
    t.agir('hypothese', 'fouille_approfondie');
    expect(t.p().objets).toContain('relique_cloche');
    expect(t.d.cachettes!.colisee).toBe('relique_cloche'); // toujours là
    // un autre enquêteur la découvre aussi
    const autre = t.d.joueurs.find((x) => x.id !== t.id)!;
    expect(autre.objets).not.toContain('relique_cloche');
    t.d.actif = t.d.ordre.indexOf(autre.id);
    autre.debut = false; autre.noeud = 'colisee'; t.d.etape = 'hypothese';
    const d2 = archives.appliquer(t.d, autre.id, { id: 'hypothese', valeur: 'fouille_approfondie' }, creerRng('autre')).etat as EtatAR;
    expect(d2.joueurs.find((x) => x.id === autre.id)!.objets).toContain('relique_cloche');
    expect(d2.cachettes!.colisee).toBe('relique_cloche');
  });

  it('on fouille aussi les sites secondaires (fin de tour et camp)', () => {
    const site = NOEUDS.find((n) => n.type === 'secondaire' && n.id !== 'bigben')!;
    const t = prepare('fou-sec', site.id);
    t.p().campId = 'bigben'; t.d.cachettes = { [site.id]: 'carte_marine' };
    t.set('fin');
    expect(t.opts()).toContain('fouille_approfondie');
    t.agir('fin', 'fouille_approfondie');
    expect(t.p().objets).toContain('carte_marine');
    expect(t.d.etape).toBe('fin');
  });

  it('l’accusation finale ne se fait que depuis le camp de base (sauf sablier vide)', () => {
    const t = prepare('acc-1', 'colisee');
    t.p().campId = 'bigben'; t.set('fin');
    expect(t.opts()).toContain('terminer');
    expect(t.opts()).not.toContain('accuser');
    const u = prepare('acc-2', 'bigben');
    u.p().campId = 'bigben'; u.set('fin');
    expect(u.opts()).toContain('accuser');
    // sablier vide : accusation obligatoire, où que l'on soit
    const v = prepare('acc-3', 'colisee');
    v.p().campId = 'bigben'; v.p().jours = v.d.toursMax; v.set('a_suspect');
    expect(v.opts().length).toBeGreaterThan(0);
  });

  it('une hypothèse se fait toujours dans le lieu où l’on se trouve', () => {
    const t = prepare('hyp-lieu', 'colisee');
    t.set('hypothese');
    t.agir('hypothese', 'oui');
    const choix = t.d.etape;
    expect(choix).toBe('h_suspect');
    t.agir('suspect', t.opts()[0]); t.agir('artefact', t.opts()[0]); t.agir('mobile', t.opts()[0]);
    const h = t.d.hypotheses[t.d.hypotheses.length - 1];
    expect(h.lieu).toBe('colisee');
  });

  it('réfutation : le premier joueur qui détient une carte doit en montrer une, de préférence une carte déjà montrée à l’auteur', () => {
    const joueurs = [0, 1, 2].map((i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i }));
    const { etat } = archives.setup({ joueurs, mode: 'classique', config: archives.configSchema.parse({}), rng: creerRng('ref-1') });
    let d = structuredClone(etat as EtatAR);
    const id = d.ordre[d.actif];
    const auteur = d.joueurs.find((x) => x.id === id)!;
    const suivant = d.joueurs.find((x) => x.id === d.ordre[(d.actif + 1) % 3])!;
    auteur.debut = false; auteur.noeud = 'colisee'; d.etape = 'h_mobile';
    const s = CARTES_PAR_CAT.suspect.find((k) => !d.joueurs.some((j) => j.main.includes(k.id)))!.id;
    const a = CARTES_PAR_CAT.artefact.map((k) => k.id).find((k) => !d.joueurs.some((j) => j.main.includes(k)))!;
    const m1 = CARTES_PAR_CAT.mobile[0].id;
    for (const j of d.joueurs) j.main = j.main.filter((k) => k !== m1);
    suivant.main.push(s, m1); // il peut réfuter avec deux cartes
    auteur.montrees[s] = suivant.id; // s lui a déjà été montrée
    d.brouillon = { suspect: s, artefact: a };
    d = archives.appliquer(d, id, { id: 'mobile', valeur: m1 }, creerRng('r')).etat as EtatAR;
    expect(d.phase).toBe('refutation');
    expect(d.refutation!.refuter).toBe(suivant.id);
    const act = archives.vueJoueur(d, suivant.id).actions[0];
    expect(act.type === 'choix' && act.options[0].valeur).toBe(s); // la carte déjà montrée est proposée en premier
    expect(act.type === 'choix' && act.options[0].libelle).toContain('déjà montrée');
  });

  it('carnet : 100 % (main, carte montrée, indice certain) ; un témoignage donne une fiabilité < 100 % sans griser', () => {
    const t = prepare('doute-1', 'eiffel');
    t.set('deplacement');
    const k = CARTES_PAR_CAT.suspect.find((c) => !t.p().main.includes(c.id))!.id;
    t.p().doutes = { [k]: 60 };
    const carnet = (archives.vueJoueur(t.d, t.id).donnees as { carnet: { cat: string; cartes: { id: string; statut: string; pct?: number }[] }[] }).carnet;
    const lignes = carnet.flatMap((s) => s.cartes);
    const l = lignes.find((x) => x.id === k)!;
    expect(l.statut).toBe('incertaine');
    expect(l.pct).toBe(60);
    for (const m of t.p().main) expect(lignes.find((x) => x.id === m)!.pct).toBe(100);
  });

  it('camp de base : revenir ravitaille (+1 jour de portée au prochain trajet), rester est gratuit, l’analyse coûte 1 jour', () => {
    const t = prepare('camp-1', 'eiffel');
    t.p().campId = 'bigben'; t.p().pistes = ['colisee', 'eiffel'];
    t.set('deplacement');
    t.agir('dest', 'bigben'); // eiffel → bigben : 2 jours
    expect(t.p().jours).toBe(2);
    expect(t.d.etape).toBe('camp');
    expect(t.opts()).toContain('bonus_portee');
    expect(t.opts()).toContain('bonus_fouille');
    expect(t.opts()).toContain('analyser');
    const infos0 = t.p().infos.length;
    t.agir('camp', 'analyser');
    expect(t.p().jours).toBe(3);
    expect(t.p().pistes).toEqual([]);
    expect(t.p().infos.length).toBe(infos0 + 2); // deux pistes brutes → deux indices confirmés
    expect(t.opts()).not.toContain('analyser');
    t.agir('camp', 'bonus_portee');
    expect(t.p().bonus).toBe('portee');
    expect(t.opts()).not.toContain('bonus_portee');
    t.agir('camp', 'quitter');
    expect(t.d.etape).toBe('fin');
    // Prochain trajet : 5 jours possibles au lieu de 4 ; le bonus est consommé par le trajet.
    t.set('deplacement');
    expect((archives.vueJoueur(t.d, t.id).donnees as { portee: number }).portee).toBe(5);
    expect(t.opts()).toContain('chichen'); // bigben → chichen : 5 jours
    t.agir('dest', 'chichen');
    expect(t.p().bonus).toBeNull();
    // Rester au camp ne coûte rien.
    const u = prepare('camp-2', 'bigben');
    u.p().campId = 'bigben'; u.p().pistes = ['colisee']; u.set('deplacement');
    u.agir('dest', 'bigben');
    expect(u.p().jours).toBe(0);
    expect(u.d.etape).toBe('camp');
  });

  it('3 reliques réunies puis analysées au camp de base : l’Atlantide s’ouvre', () => {
    const t = prepare('rel-1', 'bigben');
    t.p().campId = 'bigben'; t.p().objets = [...RELIQUES]; t.set('camp');
    expect(accesAtlantide(t.p())).toBe(false);
    expect(t.opts()).toContain('analyser');
    t.agir('camp', 'analyser');
    expect(t.p().atlantideDebloquee).toBe(true);
    expect(accesAtlantide(t.p())).toBe(true);
    const deux = prepare('rel-2', 'bigben');
    deux.p().campId = 'bigben'; deux.p().objets = [RELIQUES[0], RELIQUES[1]]; deux.set('camp');
    expect(deux.opts()).not.toContain('analyser'); // il en manque une
  });

  it('troc chez un témoin : l’objet est perdu, des informations sûres sont livrées ; un témoin ne reprend jamais le même objet ; les reliques ne se troquent pas', () => {
    const site = NOEUDS.find((n) => n.type === 'secondaire' && n.pnj)!;
    const t = prepare('troc-1', site.id);
    t.p().campId = 'eiffel'; // pas de camp ici
    t.p().objets = ['carte_marine', 'piece_ancre', 'relique_sablier'];
    t.set('pnj_dialogue');
    expect(t.opts()).toContain('troc:carte_marine');
    expect(t.opts()).toContain('troc:piece_ancre');
    expect(t.opts().some((v) => v.includes('relique'))).toBe(false);
    t.agir('pnj', 'troc:carte_marine');
    expect(t.p().objets).not.toContain('carte_marine');
    expect(t.p().objets).toContain('relique_sablier');
    expect(t.p().troques!.carte_marine).toBeDefined();
    expect(t.d.pnjObjets![site.pnj!]).toEqual(['carte_marine']);
    expect(t.p().pnjDernier!.issue).toBe('succes');
    expect(t.p().pnjDernier!.incertain).toBe(false);
    expect(t.p().pnjDernier!.lignes.length).toBeGreaterThanOrEqual(2);
    // Le même témoin ne reprend pas un objet qu'il a déjà reçu (même d'un autre joueur) ; il accepte un autre objet.
    t.p().objets = ['carte_marine', 'piece_ancre']; t.p().vusPNJ = []; t.set('pnj_dialogue');
    expect(t.opts()).not.toContain('troc:carte_marine');
    expect(t.opts()).toContain('troc:piece_ancre');
  });

  it('collection et vue : « Mes cartes » n’est plus dans les indices', () => {
    const t = prepare('vue-1', 'eiffel');
    t.set('deplacement');
    const v = archives.vueJoueur(t.d, t.id) as { secrets: { libelle: string }[]; donnees: { objets: { cat: string; cede: string | null }[]; atlantideOuverte: boolean; camp: string } };
    expect(v.secrets.find((s) => s.libelle === 'Mes cartes')).toBeUndefined();
    expect(v.donnees.objets.filter((o) => o.cat === 'relique')).toHaveLength(3);
    expect(v.donnees.objets.filter((o) => o.cat === 'echange')).toHaveLength(5);
    expect(v.donnees.atlantideOuverte).toBe(false);
    expect(NOEUD_PAR_ID[v.donnees.camp].type).toBe('secondaire');
  });
});

// ---------------------------------------------------------------- Intégration par le moteur générique
import { demarrerPartie, jouerIA, soumettreAction, tick, type Depot, type Deps, type EtatStocke } from '../moteur';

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
        horloge = Math.max(horloge, Date.parse((stocke as unknown as EtatStocke).echeance!)) + 1; // le minuteur expire
        await tick(deps, 'a1');
      }
    }
    expect(archives.resultat(etatCourant())).not.toBeNull();
    // Chaque téléphone ne reçoit que SA main, jamais celle d'un autre.
    const d = etatCourant();
    for (const p of d.joueurs) {
      const v = vues.get(p.id) as { secrets: { libelle: string; valeur: string }[]; donnees: { nbCartes: number } };
      expect(v.secrets.find((s) => s.libelle === 'Mes cartes')).toBeUndefined(); // la main s'affiche au camp de base, plus dans les indices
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
    // Un appel est borné en durée : la console relance périodiquement (ici toutes les 6 s simulées).
    let appels = 0;
    while (archives.resultat((stocke as unknown as EtatStocke).etat as EtatAR) === null && appels++ < 400) { await jouerIA(deps, 'r1'); horloge += 6000; }
    expect(pauses).toBeGreaterThan(2);
    expect(horloge - 1_000_000).toBeGreaterThanOrEqual(pauses * 8000); // 8 s entre deux tours d'IA
    expect(diffusions).toBeGreaterThan(pauses); // une diffusion par tour d'IA, pas une seule pour toute la table
    expect(archives.resultat((stocke as unknown as EtatStocke).etat as EtatAR)).not.toBeNull();
  }, 60_000);
});
