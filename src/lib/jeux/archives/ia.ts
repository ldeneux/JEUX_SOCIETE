/**
 * IA d'enquêteur. Elle ne triche pas : elle raisonne uniquement sur ses cartes, ce qu'on lui a montré,
 * ses indices, et l'historique PUBLIC des hypothèses (qui a tenté quoi, qui a réfuté).
 */
import type { ActionJoueur, Rng } from '../contract';
import { CARTES_PAR_CAT, CATEGORIES, NOEUD_PAR_ID, type Categorie } from './donnees';
import { BUDGET_TOUR, COUT_ACCUSATION, COUT_HYPOTHESE, aAnalyser, descripteursAR, joueur, joursRestants, pnjPour, trajetsDe, type EtatAR, type JoueurAR } from './regles';

/** Cartes encore possibles dans la solution pour une catégorie, selon ce que ce joueur sait. */
export function candidats(d: EtatAR, p: JoueurAR, cat: Categorie): string[] {
  // Une hypothèse personnelle que personne n'a pu réfuter : ce qui n'est pas dans ma main est dans la solution.
  for (const h of d.hypotheses) {
    if (h.auteur === p.id && h.refutePar === null && !p.main.includes(h[cat])) return [h[cat]];
  }
  let base = CARTES_PAR_CAT[cat].map((k) => k.id).filter((id) => !p.innocentes.includes(id));
  for (const alt of p.alternatives.filter((x) => x.cat === cat)) {
    const r = base.filter((id) => id === alt.a || id === alt.b);
    if (r.length) base = r;
  }
  return base.length ? base : CARTES_PAR_CAT[cat].map((k) => k.id);
}

export function iaAR(d: EtatAR, id: string, rng: Rng): ActionJoueur | null {
  const p = joueur(d, id);
  if (!p) return null;
  const desc = descripteursAR(d, p)[0];
  if (!desc || desc.type !== 'choix') return null;
  const valeurs = desc.options.map((o) => o.valeur);
  const rep = (valeur: string): ActionJoueur => ({ id: desc.id, valeur });
  const pick = (cat: Categorie) => rng.tirer(candidats(d, p, cat));
  const certain = () => CATEGORIES.every((x) => candidats(d, p, x.cat).length === 1);

  switch (desc.id) {
    case 'pouvoir': {
      if (p.perso === 'agent_temporel') return rep('oui');
      const pnjLibre = Object.values(NOEUD_PAR_ID).some((n) => { const k = pnjPour(p, n.id); return !!k && !p.vusPNJ.includes(k.code); });
      return rep(pnjLibre && d.manche >= 2 && rng.suivant() < 0.5 ? 'oui' : 'non');
    }
    case 'supreme':
    case 'categorie': {
      let meilleure: Categorie = 'artefact';
      let max = -1;
      for (const x of CATEGORIES) {
        const n = candidats(d, p, x.cat).length;
        if (n > max) { max = n; meilleure = x.cat; }
      }
      return rep(meilleure);
    }
    case 'dest': {
      const dist = trajetsDe(d, p);
      const lieuxPossibles = candidats(d, p, 'lieu');
      let meilleur = valeurs[0];
      let score = -Infinity;
      for (const v of valeurs) {
        const n = NOEUD_PAR_ID[v];
        let s = rng.suivant() * 2 - (dist.get(v) ?? 0) * 0.6;
        // Une hypothèse coûte 3 jours sur un budget de 6 : au-delà de 3 jours de trajet, impossible d'en formuler une ce tour-ci.
        if (n.type === 'lieu' && (dist.get(v) ?? 0) > BUDGET_TOUR - COUT_HYPOTHESE) s -= 4;
        if (v === p.campId && v !== p.noeud && certain()) s += 20; // l'accusation finale se fait depuis le camp de base
        if (v === p.campId && v !== p.noeud && aAnalyser(p)) s += 6; // pistes à recouper ou reliques à déchiffrer
        if (v === 'atlantide' && p.atlantideDebloquee) s += 7;
        if (v === p.campId && v !== p.noeud && joursRestants(d, p) < 30) s += 5; // se ressourcer au camp quand le sablier est critique
        if (v === p.campId && v !== p.noeud && joursRestants(d, p) <= COUT_ACCUSATION + 3 * BUDGET_TOUR) s += 30; // rentrer au camp pour pouvoir accuser (15 jours)
        const k = pnjPour(p, v); // seulement les témoins de MA partie
        if (n.type === 'secondaire') s += !k || p.vusPNJ.includes(k.code) ? -3 : 8;
        else {
          if (k && !p.vusPNJ.includes(k.code)) s += 1.5;
          s += lieuxPossibles.includes(v) ? 6 : 1;
          s -= 1.5 * d.hypotheses.filter((h) => h.auteur === p.id && h.lieu === v).length;
        }
        if (s > score) { score = s; meilleur = v; }
      }
      return rep(meilleur);
    }
    case 'camp': {
      if (valeurs.includes('analyser')) return rep('analyser');
      if (valeurs.includes('ressourcer') && rng.suivant() < 0.6) return rep('ressourcer');
      if (valeurs.includes('fouille_approfondie') && rng.suivant() < 0.5) return rep('fouille_approfondie');
      return rep(valeurs.includes('pnj') ? 'pnj' : 'quitter');
    }
    case 'pnj_dialogue': {
      const trocs = valeurs.filter((v) => v.split(':').length === 3);
      if (trocs.length && rng.suivant() < 0.8) return rep(rng.tirer(trocs));
      const simples = valeurs.filter((v) => v.startsWith('choix:') && v.split(':').length === 2);
      return rep(simples.length ? rng.tirer(simples) : 'partir');
    }
    case 'hypothese':
      if (valeurs.includes('supreme')) return rep('supreme');
      if (valeurs.includes('fouille_approfondie') && rng.suivant() < 0.2) return rep('fouille_approfondie');
      if (valeurs.includes('fouille_rapide') && rng.suivant() < 0.05) return rep('fouille_rapide');
      return rep(valeurs.includes('pnj') && rng.suivant() < 0.4 ? 'pnj' : valeurs.includes('oui') ? 'oui' : 'non');
    case 'suspect': return rep(pick('suspect'));
    case 'artefact': return rep(pick('artefact'));
    case 'mobile': return rep(pick('mobile'));
    case 'fin':
      if (valeurs.includes('fouille_approfondie') && rng.suivant() < 0.15) return rep('fouille_approfondie');
      if (valeurs.includes('fouille_rapide') && rng.suivant() < 0.05) return rep('fouille_rapide');
      return rep(valeurs.includes('accuser') && (certain() || d.manche >= d.toursMax || joursRestants(d, p) <= COUT_ACCUSATION + 2 * BUDGET_TOUR) ? 'accuser' : 'terminer'); // à court de temps : on tente le tout pour le tout avant d'être éliminé
    case 'a_suspect': return rep(pick('suspect'));
    case 'a_artefact': return rep(pick('artefact'));
    case 'a_lieu': return rep(pick('lieu'));
    case 'a_mobile': return rep(pick('mobile'));
    case 'montrer': {
      const auteur = joueur(d, d.hypCourante!.auteur)!;
      const dejaVues = valeurs.filter((v) => auteur.montrees[v] === p.id); // montrer deux fois la même carte ne révèle rien de plus
      return rep(rng.tirer(dejaVues.length ? dejaVues : valeurs));
    }
  }
  return rep(rng.tirer(valeurs));
}
