/**
 * IA d'Eldoria. Elle ne lit que ce qu'un joueur voit : sa main, le plateau public, ses propres informations.
 * Stratégie : déployer ses meilleures unités, équiper, explorer la cible la plus rentable qu'elle peut réussir, réagir en défense.
 */
import type { ActionJoueur, Rng } from '../contract';
import { CARTES, LIEUX } from './donnees';
import { J, adversaires, defenseProvince, difficulteLieu, joueurActif, puissanceUnite, unitesDe, type EtatEL, type JoueurEL } from './etat';
import { ciblesExploration, descripteursEL } from './regles';

const engageables = (d: EtatEL, j: JoueurEL) => unitesDe(d, j.id).filter((u) => !u.epuise && u.prov === null);
const puissanceDispo = (d: EtatEL, j: JoueurEL) => engageables(d, j).reduce((s, u) => s + puissanceUnite(d, u, 'attaque'), 0);

const VALEUR_LIEU: Record<string, number> = { cristal: 12, province: 6, repaire: 5, ruine: 4, sanctuaire: 3 };

/** Besoin de Puissance et intérêt d'une cible d'exploration. */
function evaluer(d: EtatEL, j: JoueurEL, valeur: string): { besoin: number; score: number } {
  if (valeur === 'nihilrax') return { besoin: 0, score: 1 };
  const [genre, id] = valeur.split(':');
  if (genre === 'lieu') return { besoin: difficulteLieu(d, id, j.id), score: VALEUR_LIEU[LIEUX[id].type] + (d.lieuxEtat[id].corrompu ? 2 : 0) };
  return { besoin: defenseProvince(d, id) + 1, score: 7 };
}

function meilleureCible(d: EtatEL, j: JoueurEL, rng: Rng): string | null {
  const P = puissanceDispo(d, j);
  const faisables = ciblesExploration(d, j).filter((o) => o.valeur !== 'retour').map((o) => ({ ...o, ...evaluer(d, j, o.valeur) })).filter((o) => o.valeur === 'nihilrax' || o.besoin <= P);
  if (!faisables.length) return null;
  faisables.sort((a, b) => b.score - a.score + (rng.suivant() - 0.5));
  return faisables[0].valeur;
}

function scoreCarte(d: EtatEL, j: JoueurEL, k: string, rng: Rng): number {
  const def = CARTES[k];
  const r = rng.suivant();
  switch (def.type) {
    case 'Unité': return 10 + (def.puiss ?? 0) * 1.5 - def.cout * 0.2;
    case 'Héros': return 11 + (def.puiss ?? 0);
    case 'Relique': return 8;
    case 'Piège': return r < 0.5 ? 4 : -1;
    case 'Intrigue': return r < 0.3 ? 3 : -1;
    case 'Événement': return ['A19', 'D20', 'N20', 'S19'].includes(k) ? 5 : r < 0.3 ? 2 : -1;
    default: return -1;
  }
}

export function iaEL(d: EtatEL, id: string, rng: Rng): ActionJoueur | null {
  const j = J(d, id);
  const desc = descripteursEL(d, j)[0];
  if (!desc || desc.type !== 'choix') return null;
  const vals = desc.options.map((o) => o.valeur);
  const rep = (valeur: string): ActionJoueur => ({ id: desc.id, valeur });

  switch (desc.id) {
    case 'mulligan': return rep('garder');
    case 'objectif': return rep(rng.tirer(vals));
    case 'defausse': return rep(vals[vals.length - 1]);

    case 'decision': {
      if (vals.includes('oui') && (vals.includes('non') || vals.some((v) => v.startsWith('__')))) return rep(rng.suivant() < 0.65 ? 'oui' : vals.find((v) => v !== 'oui')!);
      const dec = d.decisions[0];
      const sansFacultatif = vals.filter((v) => v !== dec.facultatif);
      if (dec.facultatif && (rng.suivant() < 0.2 || !sansFacultatif.length)) return rep(dec.facultatif);
      return rep(rng.tirer(sansFacultatif));
    }

    case 'reaction': {
      const jouables = vals.filter((v) => v !== 'passer');
      const defend = d.combat?.defenseur === id;
      if (jouables.length && rng.suivant() < (defend ? 0.85 : 0.5)) return rep(rng.tirer(jouables));
      return rep('passer');
    }

    case 'action': {
      const jouables = vals.filter((v) => v.startsWith('jouer:'));
      const notes = jouables.map((v) => ({ v, s: scoreCarte(d, j, v.slice(6), rng) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
      if (notes.length) return rep(notes[0].v);
      const caps = vals.filter((v) => v.startsWith('cap:'));
      if (caps.length && rng.suivant() < 0.5) return rep(rng.tirer(caps));
      const pactes = vals.filter((v) => v.startsWith('pacte:'));
      if (pactes.length && rng.suivant() < 0.3) return rep(rng.tirer(pactes));
      if (vals.includes('explorer') && meilleureCible(d, j, rng)) return rep('explorer');
      const rappels = vals.filter((v) => v.startsWith('rappeler:'));
      if (rappels.length && !engageables(d, j).length && rng.suivant() < 0.4) return rep(rng.tirer(rappels));
      return rep('finir');
    }

    case 'cible': {
      const v = meilleureCible(d, j, rng);
      return rep(v && vals.includes(v) ? v : vals.find((x) => x !== 'retour') ?? 'retour');
    }

    case 'engager': {
      const b = d.brouillon;
      const [genre, idc] = (b.cible ?? '').split(':');
      const besoin = b.cible === 'nihilrax' ? Infinity : genre === 'lieu' ? difficulteLieu(d, idc, id) : defenseProvince(d, idc) + 1;
      const engages = b.engages.map((uid) => d.unites.find((u) => u.uid === uid)!).filter(Boolean);
      const total = engages.reduce((s, u) => s + puissanceUnite(d, u, 'attaque', { engages, typeCible: genre === 'prov' ? 'province' : 'lieu', cibleId: idc }) + (b.bonus[u.uid] ?? 0), 0);
      if (engages.length && total >= besoin + 1 && vals.includes('fin')) return rep('fin');
      const libres = vals.filter((v) => v.startsWith('eng:'))
        .map((v) => ({ v, p: puissanceUnite(d, d.unites.find((u) => u.uid === v.slice(4))!, 'attaque') })).sort((a, b) => b.p - a.p);
      if (libres.length) return rep(libres[0].v);
      if (engages.length && vals.includes('fin')) return rep('fin');
      return rep('retour');
    }
  }
  return rep(rng.tirer(vals));
}

export { adversaires, joueurActif };
