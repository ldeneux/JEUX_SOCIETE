/**
 * IA des peuples (joueurs virtuels). Elle joue comme un humain : sa main, ses ressources, les territoires et les offres visibles. Elle ne triche pas.
 * Priorités en phase Expansion : défendre un territoire menacé, prendre pied sur un territoire libre, aménager (renouvelable), attaquer le plus faible.
 */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import { PEUPLE_CONSOLE_PAR_CODE, TERRITOIRES, TERRITOIRE_PAR_ID, type Ressource } from '../eldoria/monde';
import { carteDuPeuple, gainRessource, type CarteDef } from './catalogue';
import type { EtatB } from './etat';
import { CLES, POSES_MAX_PAR_TERRITOIRE, forceTerritoire, joueurDe, totalRessources, validerB } from './regles';

export function iaB(d: EtatB, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  const j = joueurDe(d, joueurId);
  if (!j || d.fin || j.pret || d.t < j.iaPret) return null;
  const essai = (a: ActionJoueur): ActionJoueur | null => (validerB(d, joueurId, a).ok ? a : null);
  const pret: ActionJoueur = { id: 'pret', valeur: {} };

  if (d.phase === 'marche') {
    const mienne = d.marche.offres.find((o) => o.de === joueurId && !o.conclue);
    const riche = [...CLES].sort((a, b) => j.ressources[b] - j.ressources[a])[0];
    const pauvre = [...CLES].sort((a, b) => j.ressources[a] - j.ressources[b])[0];
    if (mienne && d.marche.revele) {
      for (const [avec, donne] of Object.entries(mienne.contres)) {
        const a = essai({ id: 'accepter', valeur: { offre: mienne.id, avec } });
        if (a && donne !== mienne.donne) return a;
      }
    }
    for (const o of d.marche.offres) {
      if (o.de === joueurId || o.conclue || o.contres[joueurId]) continue;
      if (o.donne === pauvre || j.ressources[riche] < 2 || riche === o.donne) continue;
      const a = essai({ id: 'contrer', valeur: { offre: o.id, donne: riche } });
      if (a) return a;
    }
    if (!mienne && j.ressources[riche] >= 3 && rng.suivant() < 0.5 && riche !== pauvre) {
      const a = essai({ id: 'offrir', valeur: { donne: riche } });
      if (a) return a;
    }
    return pret;
  }

  if (d.phase !== 'expansion') return null;
  const cartes = j.main.map((code) => carteDuPeuple(j.peuple, code)).filter((c): c is CarteDef => !!c && c.cout <= totalRessources(j));
  const forces = cartes.filter((c) => c.type === 'Communauté' || c.type === 'Guide');
  const natal = PEUPLE_CONSOLE_PAR_CODE[j.peuple].biomeNatal;
  const mes = d.territoires.filter((t) => t.proprietaire === joueurId);

  // 1. Défendre : le territoire menacé qui a le plus de retard.
  const menaces = mes.map((t) => ({ t, f: forceTerritoire(d, t.id) })).filter((x) => x.f.menace).sort((a, b) => (b.f.attaque - b.f.defense) - (a.f.attaque - a.f.defense));
  if (menaces.length && forces.length) {
    const c = [...forces].sort((a, b) => (b.resilience ?? 0) - (a.resilience ?? 0))[0];
    const a = essai({ id: 'jouer', valeur: { carte: c.code, territoire: menaces[0].t.id } });
    if (a) return a;
  }

  // 2. Prendre pied sur un territoire libre (de préférence dans son biome natal, puis proche de ses terres).
  const libres = d.territoires.filter((t) => t.proprietaire === null);
  if (libres.length && forces.length) {
    libres.sort((a, b) => Number(TERRITOIRE_PAR_ID[b.id].biome === natal) - Number(TERRITOIRE_PAR_ID[a.id].biome === natal));
    const choix = rng.suivant() < 0.7 ? libres[0] : rng.tirer(libres);
    const c = [...forces].sort((a, b) => (b.resilience ?? 0) - (a.resilience ?? 0) || a.cout - b.cout)[0];
    const a = essai({ id: 'jouer', valeur: { carte: c.code, territoire: choix.id } });
    if (a) return a;
  }

  // 3. Aménager, de préférence en renouvelable.
  // Les IA ne surexploitent pas une planète fragile : l'extractif seulement si l'Équilibre est confortable.
  for (const c of cartes.filter((x) => x.type === 'Aménagement' && (/renouvelable/i.test(x.famille ?? '') || d.equilibre >= 65)).sort((a, b) => Number(/renouvelable/i.test(b.famille ?? '')) - Number(/renouvelable/i.test(a.famille ?? '')))) {
    const cible = mes.find((t) => t.amenagement === 'none') ?? mes.find((t) => t.amenagement !== (/renouvelable/i.test(c.famille ?? '') ? 'renewable' : 'extractive'));
    if (!cible) break;
    const a = essai({ id: 'jouer', valeur: { carte: c.code, territoire: cible.id } });
    if (a) return a;
  }

  // 4. Réserves, espèces, ressources.
  for (const c of cartes.filter((x) => x.type === 'Réserve' || x.type === 'Espèce')) {
    const cible = c.type === 'Réserve' ? mes.find((t) => t.reserve === 0 && t.amenagement !== 'extractive') : mes.find((t) => t.reserve > 0);
    if (!cible) continue;
    const a = essai({ id: 'jouer', valeur: { carte: c.code, territoire: cible.id } });
    if (a) return a;
  }
  const res = cartes.find((x) => x.type === 'Ressource' && gainRessource(x));
  if (res && totalRessources(j) <= 3) {
    const a = essai({ id: 'jouer', valeur: { carte: res.code } });
    if (a) return a;
  }

  // 5. Attaquer le territoire adverse le plus faible, si l'on a de quoi dépasser sa défense.
  if (forces.length && rng.suivant() < 0.6) {
    const cibles = TERRITOIRES.map((def) => d.territoires.find((t) => t.id === def.id)!)
      .filter((t) => t.proprietaire !== null && t.proprietaire !== joueurId)
      .map((t) => ({ t, f: forceTerritoire(d, t.id) }))
      .filter((x) => d.poses.filter((p) => p.territoire === x.t.id && p.joueurId === joueurId).length < POSES_MAX_PAR_TERRITOIRE)
      .sort((a, b) => (a.f.defense - a.f.attaque) - (b.f.defense - b.f.attaque));
    if (cibles.length) {
      const c = [...forces].sort((a, b) => (b.pression ?? 0) - (a.pression ?? 0))[0];
      const a = essai({ id: 'jouer', valeur: { carte: c.code, territoire: cibles[0].t.id } });
      if (a) return a;
    }
  }
  return pret;
}
