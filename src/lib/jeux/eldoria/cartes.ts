/**
 * EFFETS DES CARTES. Une seule table `EFFETS`, indexée par :
 *   <id carte>       jouer l'effet (Événement, Intrigue, Réaction) ; `prep` = true : seulement choisir les cibles
 *   engage:<id>      « Quand engagé »     age:<id> | age:cristal:<id>   « Début d'Âge »
 *   cap:<id>         capacité activée     sys:*  mécanismes internes (équiper, piège, pacte…)
 * Un gestionnaire retourne `true` quand il a fini, `false` s'il attend une décision (il sera rappelé).
 */
import { CARTES, CRISTAL_PAR_ID, LIEUX, estDragon } from './donnees';
import {
  J, adversaires, aEnJeu, garnison, info, log, nomCarte, nomLieu, nouvelId, provincesDe, puissanceUnite, relique, reliquesEnJeu,
  uniteParUid, unitesDe, porteur, type Ctx, type Frame, type UniteEL,
} from './etat';
import {
  NON, choisi, conclurePacte, coutCarte, defausserAuHasard, defausserCarteMain, defausserUnite, gagnerEnergie, gagnerReserve, mettreEnJeu,
  need, peutEtreCiblePar, peutProposerPacte, piocher, reliqueProtegee, renvoyerEnMain, retirerDeLaMain, perdreCristal,
} from './actions';

export type Handler = (c: Ctx, f: Frame, prep: boolean) => boolean;
export const EFFETS: Record<string, Handler> = {};

// ---------------------------------------------------------------- Aides
const optsJoueurs = (d: Ctx['d'], ids: string[]) => ids.map((id) => ({ valeur: id, libelle: J(d, id).pseudo }));
const optsUnites = (d: Ctx['d'], us: UniteEL[]) => us.map((u) => ({ valeur: u.uid, libelle: `${nomCarte(u.carte)} (${J(d, u.ctrl).pseudo})` }));
const optsCartes = (ids: string[]) => [...new Set(ids)].map((id) => ({ valeur: id, libelle: nomCarte(id) }));
const sans = (pool: string[], exclus: string[]) => { const r = [...pool]; for (const e of exclus) { const i = r.indexOf(e); if (i >= 0) r.splice(i, 1); } return r; };
const needAdv = (c: Ctx, f: Frame, cle: string, filtre: (j: ReturnType<typeof J>) => boolean = () => true, libelle = 'Quel joueur ?') =>
  need(c, f, cle, { libelle, options: optsJoueurs(c.d, adversaires(c.d, f.joueur).filter(filtre).map((j) => j.id)) });
const mod = (c: Ctx, k: string, j: string, v: number, exp: 'tour' | 'age' | 'proprio' | 'combat', x?: string) => c.d.mods.push({ k, j, v, exp, x, age: c.d.age });
const vole = (c: Ctx, j: ReturnType<typeof J>) => { j.stats.vols++; };

/** Unités adverses engagées dans le combat en cours, que ce joueur peut cibler avec une Réaction. */
const engagesAdverses = (c: Ctx, joueur: string) => {
  const cb = c.d.combat;
  if (!cb) return [];
  return cb.engages.map((uid) => uniteParUid(c.d, uid)).filter((u): u is UniteEL => !!u && u.ctrl !== joueur && peutEtreCiblePar(c.d, u, true));
};

// ---------------------------------------------------------------- Mécanismes internes
EFFETS['sys:relique'] = (c, f) => {
  const { d } = c; const me = J(d, f.joueur);
  const u = need(c, f, 'unite', { libelle: `Équiper ${nomCarte(f.ctx.carte)} sur quelle Unité ?`, options: optsUnites(d, unitesDe(d, me.id).filter((x) => !x.relique)) });
  if (u === undefined) return false;
  const r = { uid: nouvelId(d, 'r'), carte: f.ctx.carte as string, proprio: me.id, sur: (u as string | null) };
  d.reliques.push(r);
  if (u) uniteParUid(d, u)!.relique = r.uid;
  log(c, `${me.pseudo} équipe ${nomCarte(r.carte)}.`);
  for (const k08 of unitesDe(d, me.id).filter((x) => x.carte === 'K08')) { void k08; piocher(c, me, 1); }
  return true;
};

EFFETS['sys:piege'] = (c, f) => {
  const { d } = c; const me = J(d, f.joueur);
  const carte = f.ctx.carte as string;
  const surProvince = carte === 'A15' || carte === 'K14';
  const lieux = surProvince ? provincesDe(d, me.id) : [...d.riviere, ...provincesDe(d, me.id)];
  const l = need(c, f, 'lieu', { libelle: `Où poser ${nomCarte(carte)} (face cachée) ?`, options: lieux.map((id) => ({ valeur: id, libelle: nomLieu(id) })) });
  if (l === undefined) return false;
  if (l) { d.pieges.push({ uid: nouvelId(d, 'p'), carte, proprio: me.id, lieu: l, revele: false }); log(c, `${me.pseudo} pose un Piège.`); }
  return true;
};

EFFETS['sys:n08'] = (c, f) => {
  const me = J(c.d, f.joueur);
  if (me.energie < 2 || !me.defausse.includes('N08')) return true;
  const r = need(c, f, 'paie', { libelle: 'Dragon Squelette : payer 2 énergie pour le remettre en main ?', options: [{ valeur: 'oui', libelle: 'Payer 2' }, { valeur: NON, libelle: 'Non' }], facultatif: NON });
  if (r === undefined) return false;
  if (r === 'oui') { me.energie -= 2; const i = me.defausse.lastIndexOf('N08'); if (i >= 0) { me.defausse.splice(i, 1); me.main.push('N08'); } }
  return true;
};

// ---------------------------------------------------------------- Événements
EFFETS.A19 = (c, f, prep) => {
  const me = J(c.d, f.joueur); const pris: string[] = [];
  for (let i = 0; i < 2; i++) {
    const v = need(c, f, `u${i}`, { libelle: `Unité ${i + 1} à mettre en jeu gratuitement`, options: optsCartes(sans(me.main.filter((id) => CARTES[id].type === 'Unité' && CARTES[id].cout <= 2), pris)), facultatif: NON });
    if (v === undefined) return false;
    if (!choisi(v)) break;
    pris.push(v!);
  }
  if (prep) return true;
  for (const id of pris) if (retirerDeLaMain(me, id)) mettreEnJeu(c, me, id);
  return true;
};
EFFETS.A20 = (c, f, prep) => { if (!prep) mod(c, 'croisade', f.joueur, 2, 'tour'); return true; };
EFFETS.D19 = (c, f, prep) => { if (!prep) mod(c, 'pluie', f.joueur, 2, 'tour'); return true; };
EFFETS.D20 = (c, f, prep) => {
  const me = J(c.d, f.joueur); const pris: string[] = [];
  for (let i = 0; i < 2; i++) {
    const v = need(c, f, `u${i}`, { libelle: `Dragon ${i + 1} à mettre en jeu gratuitement`, options: optsCartes(sans(me.main.filter((id) => estDragon(id)), pris)), facultatif: NON });
    if (v === undefined) return false;
    if (!choisi(v)) break;
    pris.push(v!);
  }
  if (prep) return true;
  for (const id of pris) if (retirerDeLaMain(me, id)) mettreEnJeu(c, me, id);
  return true;
};
EFFETS.S19 = (c, f, prep) => {
  const me = J(c.d, f.joueur); const pris: string[] = [];
  for (let i = 0; i < 3; i++) {
    const v = need(c, f, `u${i}`, { libelle: `Carte ${i + 1} à reprendre dans la défausse`, options: optsCartes(sans(me.defausse, pris)), facultatif: NON });
    if (v === undefined) return false;
    if (!choisi(v)) break;
    pris.push(v!);
  }
  if (prep) return true;
  for (const id of pris) { const i = me.defausse.indexOf(id); if (i >= 0) { me.defausse.splice(i, 1); me.main.push(id); } }
  return true;
};
EFFETS.S20 = (c, f, prep) => { if (!prep) { mod(c, 'eveil', f.joueur, 3, 'age'); piocher(c, J(c.d, f.joueur), 2); } return true; };
EFFETS.K19 = (c, f, prep) => { if (!prep) mod(c, 'garnison', f.joueur, 3, 'proprio'); return true; };
EFFETS.K20 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const r = need(c, f, 'rel', { libelle: 'Relique de votre deck à mettre en jeu', options: optsCartes(me.deck.filter((id) => CARTES[id].type === 'Relique')) });
  if (r === undefined) return false;
  const u = r ? need(c, f, 'unite', { libelle: 'Équiper sur quelle Unité ?', options: optsUnites(d, unitesDe(d, me.id).filter((x) => !x.relique)) }) : null;
  if (u === undefined) return false;
  if (prep) return true;
  if (r) {
    const i = me.deck.indexOf(r);
    if (i >= 0) {
      me.deck.splice(i, 1);
      const rel = { uid: nouvelId(d, 'r'), carte: r, proprio: me.id, sur: u as string | null };
      d.reliques.push(rel);
      if (u) uniteParUid(d, u)!.relique = rel.uid;
    }
  }
  piocher(c, me, 2);
  return true;
};
EFFETS.N19 = (c, f, prep) => { if (!prep) mod(c, 'reactions_adv', f.joueur, 2, 'tour'); return true; };
EFFETS.N20 = (c, f, prep) => {
  const me = J(c.d, f.joueur); const pris: string[] = [];
  for (let i = 0; i < 3; i++) {
    const v = need(c, f, `u${i}`, { libelle: `Unité ${i + 1} à remettre en jeu`, options: optsCartes(sans(me.defausse.filter((id) => CARTES[id].type === 'Unité' || CARTES[id].type === 'Héros'), pris)), facultatif: NON });
    if (v === undefined) return false;
    if (!choisi(v)) break;
    pris.push(v!);
  }
  if (prep) return true;
  for (const id of pris) { const i = me.defausse.indexOf(id); if (i >= 0) { me.defausse.splice(i, 1); mettreEnJeu(c, me, id); } }
  return true;
};

// ---------------------------------------------------------------- Intrigues
EFFETS.A16 = (c, f, prep) => {
  const { d } = c;
  const options = [...d.riviere, ...Object.keys(d.lieuxEtat).filter((id) => d.lieuxEtat[id].proprio)].map((id) => ({ valeur: id, libelle: nomLieu(id) }));
  const l = need(c, f, 'lieu', { libelle: 'Quel Lieu protéger ?', options });
  if (l === undefined) return false;
  if (prep) return true;
  if (l) { d.lieuxEtat[l].protege = f.joueur; log(c, `${J(d, f.joueur).pseudo} place ${nomLieu(l)} sous Décret Royal.`); }
  return true;
};

const pacte = (ages: number, pioche: number): Handler => (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const t = needAdv(c, f, 'cible', (j) => peutProposerPacte(d, me, j), 'Proposer un Pacte à…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  if (prep) return true;
  if (!t) return true;
  const rep = need(c, f, 'accepte', { joueur: t, libelle: `${me.pseudo} propose un Pacte de ${ages} Âge${ages > 1 ? 's' : ''}. Accepter ?`, options: [{ valeur: 'oui', libelle: 'Accepter' }, { valeur: 'non', libelle: 'Refuser' }], force: true });
  if (rep === undefined) return false;
  me.pacteAge = d.age;
  if (rep === 'oui') conclurePacte(c, me, J(d, t), ages, pioche);
  else log(c, `${J(d, t).pseudo} refuse le Pacte.`);
  return true;
};
EFFETS.A17 = pacte(1, 2);
EFFETS.S17 = pacte(2, 1);

EFFETS.A18 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const cibles = adversaires(d, me.id).filter((j) => provincesDe(d, j.id).length < provincesDe(d, me.id).length);
  f.ctx.cibles = cibles.map((j) => j.id);
  if (prep) return true;
  for (const j of cibles) j.reserve = Math.max(0, j.reserve - 1);
  log(c, `${me.pseudo} lève l’Impôt Royal.`);
  return true;
};
EFFETS.D16 = (c, f, prep) => { if (!prep) mod(c, 'pillage', f.joueur, 1, 'tour'); return true; };
EFFETS.D17 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const t = needAdv(c, f, 'cible', (j) => j.reserve > 0, 'Voler 1 énergie de réserve à…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  if (prep) return true;
  if (t && J(d, t).reserve > 0) { J(d, t).reserve -= 1; me.energie += 1; vole(c, me); log(c, `${me.pseudo} extorque 1 énergie à ${J(d, t).pseudo}.`); }
  return true;
};
EFFETS.D18 = (c, f, prep) => {
  const t = needAdv(c, f, 'cible', () => true, 'Désigner quel joueur ?');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  if (prep) return true;
  if (t) mod(c, 'marque', f.joueur, 1, 'age', t);
  return true;
};
EFFETS.S16 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const t = needAdv(c, f, 'cible', () => true, 'Regarder la main de…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  if (prep) return true;
  if (t) info(c, me, `Main de ${J(d, t).pseudo}`, J(d, t).main.map(nomCarte).join(', ') || '(vide)');
  return true;
};
EFFETS.S18 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const volable = (pj: string) => d.reliques.filter((r) => r.proprio === pj && !r.sur && !reliqueProtegee(d, pj, r));
  const t = needAdv(c, f, 'cible', (j) => volable(j.id).length > 0, 'Voler une Relique à…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  const r = t ? need(c, f, 'rel', { libelle: 'Quelle Relique voler ?', options: volable(t).map((x) => ({ valeur: x.uid, libelle: nomCarte(x.carte) })) }) : null;
  if (r === undefined) return false;
  if (prep) return true;
  const rel = r ? relique(d, r) : undefined;
  if (rel && !rel.sur) { rel.proprio = me.id; vole(c, me); log(c, `${me.pseudo} dérobe ${nomCarte(rel.carte)}.`); }
  return true;
};
EFFETS.K16 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const libres = (pj: string) => d.reliques.filter((r) => r.proprio === pj && !r.sur && !reliqueProtegee(d, pj, r));
  if (!libres(me.id).length) return true;
  const t = needAdv(c, f, 'cible', (j) => libres(j.id).length > 0, 'Échanger une Relique avec…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  const miennne = t ? need(c, f, 'moi', { libelle: 'Quelle Relique donner ?', options: libres(me.id).map((x) => ({ valeur: x.uid, libelle: nomCarte(x.carte) })) }) : null;
  if (miennne === undefined) return false;
  const sienne = t ? need(c, f, 'lui', { libelle: 'Quelle Relique demander ?', options: libres(t).map((x) => ({ valeur: x.uid, libelle: nomCarte(x.carte) })) }) : null;
  if (sienne === undefined) return false;
  if (prep) return true;
  if (!t || !miennne || !sienne) return true;
  const ok = need(c, f, 'accepte', { joueur: t, libelle: `${me.pseudo} propose d’échanger ${nomCarte(relique(d, miennne)!.carte)} contre ${nomCarte(relique(d, sienne)!.carte)}. Accepter ?`, options: [{ valeur: 'oui', libelle: 'Accepter' }, { valeur: 'non', libelle: 'Refuser' }], force: true });
  if (ok === undefined) return false;
  if (ok === 'oui') {
    relique(d, miennne)!.proprio = t; relique(d, sienne)!.proprio = me.id;
    piocher(c, me, 1); piocher(c, J(d, t), 1);
    log(c, `${me.pseudo} et ${J(d, t).pseudo} échangent des Reliques.`);
  }
  return true;
};
EFFETS.K17 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  if (!me.cristaux.length) return true;
  const t = needAdv(c, f, 'cible', (j) => j.cristaux.length > 0, 'Échanger un cristal avec…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  const mien = t ? need(c, f, 'moi', { libelle: 'Quel cristal donner ?', options: me.cristaux.map((x) => ({ valeur: x, libelle: CRISTAL_PAR_ID[x].nom })) }) : null;
  if (mien === undefined) return false;
  const sien = t ? need(c, f, 'lui', { libelle: 'Quel cristal demander ?', options: J(d, t).cristaux.map((x) => ({ valeur: x, libelle: CRISTAL_PAR_ID[x].nom })) }) : null;
  if (sien === undefined) return false;
  if (prep) return true;
  if (!t || !mien || !sien) return true;
  const ok = need(c, f, 'accepte', { joueur: t, libelle: `${me.pseudo} propose d’échanger le ${CRISTAL_PAR_ID[mien].nom} contre le ${CRISTAL_PAR_ID[sien].nom}. Accepter ?`, options: [{ valeur: 'oui', libelle: 'Accepter' }, { valeur: 'non', libelle: 'Refuser' }], force: true });
  if (ok === undefined) return false;
  if (ok === 'oui') {
    const o = J(d, t);
    me.cristaux = me.cristaux.filter((x) => x !== mien).concat(sien);
    o.cristaux = o.cristaux.filter((x) => x !== sien).concat(mien);
    me.energie += 1; gagnerReserve(c, o, 1);
    log(c, `${me.pseudo} et ${o.pseudo} échangent des cristaux.`, true);
  }
  return true;
};
EFFETS.K18 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  if (prep) return true;
  const n = Math.min(3, d.reliques.filter((r) => r.proprio !== me.id).length);
  me.energie += n;
  log(c, `${me.pseudo} prélève ${n} énergie.`);
  return true;
};
EFFETS.N16 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const t = needAdv(c, f, 'cible', (j) => j.main.length > 0, 'Voler une carte à…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  if (prep) return true;
  if (t && J(d, t).main.length) {
    const o = J(d, t); const k = c.rng.tirer(o.main);
    o.main.splice(o.main.indexOf(k), 1); me.main.push(k); vole(c, me);
    log(c, `${me.pseudo} subtilise une carte à ${o.pseudo}.`);
  }
  return true;
};
EFFETS.N17 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const cibles = d.unites.filter((u) => u.ctrl !== me.id && CARTES[u.carte].cout <= 2 && u.carte !== 'X01');
  const u = need(c, f, 'unite', { libelle: 'Corrompre quelle Unité (coût 2 ou moins) ?', options: optsUnites(d, cibles) });
  if (u === undefined) return false;
  f.ctx.cibles = u ? [uniteParUid(d, u)!.ctrl] : [];
  if (prep) return true;
  const un = u ? uniteParUid(d, u) : undefined;
  if (un) { un.ctrl = me.id; un.prov = null; un.retourAge = d.age; log(c, `${me.pseudo} corrompt ${nomCarte(un.carte)}.`); }
  return true;
};
EFFETS.N18 = (c, f, prep) => {
  const { d } = c; const me = J(d, f.joueur);
  const t = needAdv(c, f, 'cible', (j) => j.cristaux.length >= 2, 'Voler un cristal à…');
  if (t === undefined) return false;
  f.ctx.cibles = t ? [t] : [];
  const cr = t ? need(c, f, 'cristal', { libelle: 'Quel cristal voler ?', options: J(d, t).cristaux.map((x) => ({ valeur: x, libelle: CRISTAL_PAR_ID[x].nom })) }) : null;
  if (cr === undefined) return false;
  if (prep) return true;
  if (t && cr && J(d, t).cristaux.includes(cr)) {
    J(d, t).cristaux = J(d, t).cristaux.filter((x) => x !== cr); me.cristaux.push(cr); vole(c, me);
    log(c, `${me.pseudo} vole le ${CRISTAL_PAR_ID[cr].nom} à ${J(d, t).pseudo} !`, true);
  }
  return true;
};

// ---------------------------------------------------------------- Réactions
EFFETS.A13 = (c, f, prep) => { if (!prep) mod(c, 'def_bonus', f.joueur, 3, 'combat'); return true; };
EFFETS.K13 = (c, f, prep) => { if (!prep) mod(c, 'def_bonus', f.joueur, 4, 'combat'); return true; };
EFFETS.A14 = (c, f, prep) => { if (!prep) mod(c, 'contre', f.joueur, 1, 'combat'); return true; };
EFFETS.S15 = (_c, _f, _prep) => true; // la garnison n'est jamais défaussée par le combat : sans effet dans cette version

const cibleEngagee = (cle: string, libelle: string, filtre: (c: Ctx, u: UniteEL) => boolean, appliquer: (c: Ctx, f: Frame, u: UniteEL) => void): Handler =>
  (c, f, prep) => {
    const u = need(c, f, cle, { libelle, options: optsUnites(c.d, engagesAdverses(c, f.joueur).filter((x) => filtre(c, x))), force: true });
    if (u === undefined) return false;
    if (prep) return true;
    const un = u ? uniteParUid(c.d, u) : undefined;
    if (un && c.d.combat?.engages.includes(un.uid)) appliquer(c, f, un);
    return true;
  };
EFFETS.D13 = cibleEngagee('unite', 'Défausser quelle Unité adverse engagée (Puissance 3 ou moins) ?',
  (c, u) => puissanceUnite(c.d, u, 'attaque') <= 3, (c, f, u) => defausserUnite(c, u, f.joueur));
EFFETS.D15 = cibleEngagee('unite', 'Quelle Unité en attaque perd 2 Puissance ?', () => true,
  (c, _f, u) => { c.d.combat!.penalites[u.uid] = (c.d.combat!.penalites[u.uid] ?? 0) + 2; });
EFFETS.N15 = cibleEngagee('unite', 'Quelle Unité engagée perd 3 Puissance ?', () => true,
  (c, f, u) => { c.d.combat!.penalites[u.uid] = (c.d.combat!.penalites[u.uid] ?? 0) + 3; gagnerEnergie(c, J(c.d, f.joueur), 1); });
EFFETS.S13 = cibleEngagee('unite', 'Renvoyer en main quelle Unité engagée ?', () => true, (c, _f, u) => renvoyerEnMain(c, u));

const annuler = (types: string[]): Handler => (c, f, prep) => {
  if (prep) return true;
  const cible = c.d.file.find((x) => !x.annule && x.joueur !== f.joueur && !x.carte.includes(':') && types.includes(CARTES[x.carte]?.type));
  if (cible) { cible.annule = true; log(c, `${nomCarte(f.carte)} annule ${nomCarte(cible.carte)} !`); }
  return true;
};
EFFETS.K15 = annuler(['Intrigue']);
EFFETS.N13 = annuler(['Réaction', 'Événement']);

/** Une Réaction peut-elle être jouée par `j` dans cette fenêtre ? */
export function reactionPossible(c: Ctx, joueur: string, carteId: string): boolean {
  const { d } = c;
  const w = d.fenetre;
  if (!w) return false;
  const defend = !!d.combat && d.combat.type === 'province' && d.combat.defenseur === joueur;
  switch (carteId) {
    case 'A13': case 'K13': case 'A14': case 'S15': return defend;
    case 'D15': return defend && engagesAdverses(c, joueur).length > 0;
    case 'D13': return engagesAdverses(c, joueur).some((u) => puissanceUnite(d, u, 'attaque') <= 3);
    case 'N15': case 'S13': return engagesAdverses(c, joueur).length > 0;
    case 'K15': return w.pile.some((f) => !f.annule && CARTES[f.carte]?.type === 'Intrigue' && f.joueur !== joueur && (f.ctx.cibles as string[] | undefined)?.includes(joueur));
    case 'N13': return w.pile.some((f) => !f.annule && f.joueur !== joueur && ['Réaction', 'Événement'].includes(CARTES[f.carte]?.type));
  }
  return false;
}

// ---------------------------------------------------------------- Quand engagé
EFFETS['engage:D03'] = (c, f) => {
  const { d } = c;
  const cibles = d.unites.filter((u) => u.ctrl !== f.joueur && !u.epuise && u.carte !== 'N05' && puissanceUnite(d, u, 'defense') <= 2);
  const u = need(c, f, 'unite', { libelle: 'Épuiser quelle Unité adverse (Puissance 2 ou moins) ?', options: optsUnites(d, cibles) });
  if (u === undefined) return false;
  if (u) uniteParUid(d, u)!.epuise = true;
  return true;
};
EFFETS['engage:S01'] = (c, f) => { const l = c.d.pocheLieux[0]; if (l) info(c, J(c.d, f.joueur), 'Prochain Lieu', nomLieu(l)); return true; };
EFFETS['engage:S04'] = (c, f) => { piocher(c, J(c.d, f.joueur), 1); return true; };
EFFETS['engage:K01'] = (c, f) => { gagnerReserve(c, J(c.d, f.joueur), 1); return true; };
EFFETS['engage:K07'] = (c, f) => {
  const cb = c.d.combat!;
  const options = [{ valeur: 'diff', libelle: 'Réduire de 2 la Difficulté du Lieu' }];
  if (cb.type === 'province') options.push({ valeur: 'def', libelle: 'Réduire de 2 la Défense de la garnison' });
  const v = need(c, f, 'choix', { libelle: 'Ingénieur de Siège :', options });
  if (v === undefined) return false;
  if (v === 'def') cb.reduitDef += 2; else cb.reduitDiff += 2;
  return true;
};
EFFETS['engage:N03'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const v = need(c, f, 'carte', { libelle: 'Remettre en main quelle Unité (coût 2 ou moins) ?', options: optsCartes(me.defausse.filter((id) => CARTES[id].type === 'Unité' && CARTES[id].cout <= 2)), facultatif: NON });
  if (v === undefined) return false;
  if (choisi(v)) { const i = me.defausse.indexOf(v!); if (i >= 0) { me.defausse.splice(i, 1); me.main.push(v!); } }
  return true;
};
EFFETS['engage:N06'] = (c, f) => { const cb = c.d.combat!; for (const p of c.d.pieges) if (p.lieu === cb.cible && p.proprio !== f.joueur) p.revele = true; return true; };
EFFETS['engage:N07'] = (c, _f) => { const cb = c.d.combat!; if (cb.type === 'province') cb.reduitDef += 2; return true; };
EFFETS['engage:N09'] = (c, f) => {
  const { d } = c; const me = J(d, f.joueur);
  const t = needAdv(c, f, 'cible', (j) => j.main.length > 0, 'Regarder la main de…');
  if (t === undefined) return false;
  const k = t ? need(c, f, 'carte', { libelle: 'Quelle carte lui faire défausser ?', options: optsCartes(J(d, t).main), force: true }) : null;
  if (k === undefined) return false;
  if (t) {
    info(c, me, `Main de ${J(d, t).pseudo}`, J(d, t).main.map(nomCarte).join(', '));
    if (k) defausserCarteMain(c, J(d, t), k);
  }
  return true;
};
EFFETS['engage:D10'] = (c, f) => { for (const j of adversaires(c.d, f.joueur)) defausserAuHasard(c, j); return true; };
EFFETS['engage:S09'] = (c, f) => {
  const cb = c.d.combat!;
  const v = need(c, f, 'choix', { libelle: 'Eryndor :', options: [{ valeur: 'plus', libelle: '+1 Puissance' }, { valeur: 'pioche', libelle: 'Piocher 1 carte' }], force: true });
  if (v === undefined) return false;
  if (v === 'plus') cb.bonusUnite[f.uid!] = (cb.bonusUnite[f.uid!] ?? 0) + 1; else piocher(c, J(c.d, f.joueur), 1);
  return true;
};

// ---------------------------------------------------------------- Début d'Âge
EFFETS['age:D07'] = (c, f) => { const u = uniteParUid(c.d, f.uid!); if (u && u.bonus < 3) u.bonus += 1; return true; };
EFFETS['age:D12'] = (c, f) => {
  const { d } = c; const me = J(d, f.joueur);
  const r = relique(d, f.uid!);
  if (!r) return true;
  const i = me.deck.indexOf('D07');
  if (i < 0) return true;
  const porteurOeuf = d.unites.find((x) => x.relique === r.uid);
  if (porteurOeuf) porteurOeuf.relique = null;
  d.reliques = d.reliques.filter((x) => x.uid !== r.uid);
  me.defausse.push('D12');
  me.deck.splice(i, 1);
  mettreEnJeu(c, me, 'D07');
  log(c, `${me.pseudo} fait éclore un Dragonnet.`);
  return true;
};
EFFETS['age:S12'] = (c, f) => { const me = J(c.d, f.joueur); piocher(c, me, 1); if (me.cristaux.length) gagnerReserve(c, me, 1); return true; };
EFFETS['age:K12'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const v = need(c, f, 'rel', { libelle: 'Forge d’Aetherion : quelle Relique prendre en main ?', options: optsCartes(me.deck.filter((id) => CARTES[id].type === 'Relique')) });
  if (v === undefined) return false;
  if (v) { me.deck.splice(me.deck.indexOf(v), 1); me.main.push(v); }
  return true;
};
EFFETS['age:N12'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const v = need(c, f, 'carte', { libelle: 'Grimoire Interdit : quelle carte prendre parmi les 3 premières ?', options: optsCartes(me.deck.slice(0, 3)), force: true });
  if (v === undefined) return false;
  if (v) { me.deck.splice(me.deck.indexOf(v), 1); me.main.push(v); }
  return true;
};
EFFETS['age:cristal:vie'] = (c, f) => { piocher(c, J(c.d, f.joueur), 1); return true; };
EFFETS['age:cristal:origine'] = (c, f) => { gagnerReserve(c, J(c.d, f.joueur), 1); return true; };
EFFETS['age:cristal:secrets'] = (c, f) => {
  const { d } = c; const me = J(d, f.joueur);
  const t = needAdv(c, f, 'cible', () => true, 'Cristal des Secrets : regarder la main de…');
  if (t === undefined) return false;
  if (t) info(c, me, `Main de ${J(d, t).pseudo}`, J(d, t).main.map(nomCarte).join(', ') || '(vide)');
  return true;
};

// ---------------------------------------------------------------- Capacités activées (une fois par Âge)
EFFETS['cap:mordrath'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const v = need(c, f, 'carte', { libelle: 'Mordrath : quelle Unité reprendre en main ?', options: optsCartes(me.defausse.filter((id) => CARTES[id].type === 'Unité' || CARTES[id].type === 'Héros')) });
  if (v === undefined) return false;
  if (v) { me.defausse.splice(me.defausse.indexOf(v), 1); me.main.push(v); }
  return true;
};
EFFETS['cap:nyssara'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const v = need(c, f, 'carte', { libelle: 'Nyssara : quelle Unité (coût 4 ou moins) remettre en jeu ?', options: optsCartes(me.defausse.filter((id) => CARTES[id].type === 'Unité' && CARTES[id].cout <= 4)) });
  if (v === undefined) return false;
  if (v) { me.defausse.splice(me.defausse.indexOf(v), 1); mettreEnJeu(c, me, v); }
  return true;
};
EFFETS['cap:ancetres'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const v = need(c, f, 'carte', { libelle: 'Quel Héros défaussé reprendre en main ?', options: optsCartes(me.defausse.filter((id) => CARTES[id].type === 'Héros')) });
  if (v === undefined) return false;
  if (v) { me.defausse.splice(me.defausse.indexOf(v), 1); me.main.push(v); }
  return true;
};
EFFETS['cap:destinee'] = (c, f) => {
  const { d } = c; const me = J(d, f.joueur);
  const acte = Math.min(3, Math.max(1, d.acte));
  const pioche = d.fleau[acte].length ? d.fleau[acte] : d.fleau[Math.min(3, acte + 1)];
  const prochain = pioche?.[0];
  if (!prochain) return true;
  const v = need(c, f, 'dessous', { libelle: `Prochain Fléau : ${prochain}. Le remettre dessous ?`, options: [{ valeur: 'oui', libelle: 'Le remettre dessous' }, { valeur: NON, libelle: 'Le laisser' }], force: true });
  if (v === undefined) return false;
  info(c, me, 'Destinée', `Prochain Fléau : ${prochain}`);
  if (v === 'oui') pioche.push(pioche.shift()!);
  return true;
};

export const CAPACITES_DEF: { id: string; libelle: string; dispo: (c: Ctx, j: ReturnType<typeof J>) => boolean }[] = [
  { id: 'mordrath', libelle: 'Mordrath : reprendre une Unité de la défausse', dispo: (_c, j) => j.faction === 'nocthyr' && j.defausse.some((id) => ['Unité', 'Héros'].includes(CARTES[id].type)) },
  { id: 'nyssara', libelle: 'Nyssara : remettre en jeu une Unité (coût ≤ 4)', dispo: (c, j) => aEnJeu(c.d, j.id, 'N10') && j.defausse.some((id) => CARTES[id].type === 'Unité' && CARTES[id].cout <= 4) },
  { id: 'ancetres', libelle: 'Cristal des Ancêtres : reprendre un Héros défaussé', dispo: (_c, j) => j.cristaux.includes('ancetres') && j.defausse.some((id) => CARTES[id].type === 'Héros') },
  { id: 'destinee', libelle: 'Cristal de Destinée : voir le prochain Fléau', dispo: (_c, j) => j.cristaux.includes('destinee') },
];

export { porteur, reliquesEnJeu, garnison, coutCarte, perdreCristal, LIEUX };
