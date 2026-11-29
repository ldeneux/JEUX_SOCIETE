/** VUES d'Eldoria : le plateau est public (sauf mains, decks, objectifs, pièges non révélés) ; la main et l'objectif sont privés. */
import type { VueConsole, VueJoueur } from '../contract';
import { CARTES, CRISTAL_PAR_ID, FACTIONS, FLEAU_PAR_ID, LIEUX, OBJECTIF_PAR_ID } from './donnees';
import {
  J, defenseProvince, difficulteLieu, evaluerObjectif, garnison, joueurActif, nomCarte, nomLieu, prestigeFinal, prestigePublic, provincesDe,
  puissanceUnite, unitesDe, type EtatEL,
} from './etat';
import { descripteursEL } from './regles';

const nomFaction = (id: string) => FACTIONS.find((f) => f.id === id)!.nom;

export function tablePublique(d: EtatEL) {
  const actif = d.phase === 'jeu' ? joueurActif(d) : null;
  return {
    tour: d.tour, totalTours: d.totalTours, cycle: d.cycle, cyclesTotal: d.cyclesTotal, age: d.age, acte: d.acte,
    actif: actif?.id ?? null,
    etape: d.phase === 'jeu' ? d.etape : d.phase,
    fleau: d.fleauCourant ? { id: d.fleauCourant, nom: FLEAU_PAR_ID[d.fleauCourant].nom, texte: FLEAU_PAR_ID[d.fleauCourant].texte } : null,
    assaut: d.assaut.actif ? { puissance: d.assaut.puissance, total: Object.values(d.assaut.contributions).reduce((s, v) => s + v, 0), contributions: Object.fromEntries(Object.entries(d.assaut.contributions).map(([id, v]) => [J(d, id).pseudo, v])) } : null,
    riviere: d.riviere.map((id) => ({
      id, nom: nomLieu(id), type: LIEUX[id].type, diff: difficulteLieu(d, id), corrompu: d.lieuxEtat[id].corrompu,
      protege: d.lieuxEtat[id].protege ? J(d, d.lieuxEtat[id].protege!).pseudo : null,
      cristal: LIEUX[id].cristal ? { nom: CRISTAL_PAR_ID[LIEUX[id].cristal!].nom, pouvoir: CRISTAL_PAR_ID[LIEUX[id].cristal!].pouvoir, condition: CRISTAL_PAR_ID[LIEUX[id].cristal!].condition, prestige: CRISTAL_PAR_ID[LIEUX[id].cristal!].prestige } : null,
    })),
    pocheLieux: d.pocheLieux.length,
    joueurs: d.joueurs.map((j) => ({
      id: j.id, pseudo: j.pseudo, faction: j.faction, factionNom: nomFaction(j.faction), prestige: prestigePublic(d, j),
      reserve: j.reserve, energie: actif?.id === j.id ? j.energie : null, main: j.main.length, deck: j.deck.length, defausse: j.defausse.length,
      cristaux: j.cristaux, pacte: j.pacte && j.pacte.fin >= d.age ? J(d, j.pacte.avec).pseudo : null,
      provinces: provincesDe(d, j.id).map((p) => ({ id: p, nom: nomLieu(p), defense: defenseProvince(d, p), garnison: garnison(d, p).map((u) => ({ carte: u.carte, puissance: puissanceUnite(d, u, 'defense') })) })),
      unites: unitesDe(d, j.id).filter((u) => !u.prov).map((u) => ({ uid: u.uid, carte: u.carte, puissance: puissanceUnite(d, u, 'attaque'), epuise: u.epuise, relique: d.reliques.find((r) => r.uid === u.relique)?.carte ?? null })),
      reliques: d.reliques.filter((r) => r.proprio === j.id).map((r) => ({ carte: r.carte, equipee: !!r.sur })),
      pieges: d.pieges.filter((p) => p.proprio === j.id).map((p) => ({ lieu: nomLieu(p.lieu), carte: p.revele ? p.carte : null })),
    })),
    combat: d.combat && {
      attaquant: d.combat.attaquant === '__nihilrax' ? 'Nihilrax' : J(d, d.combat.attaquant).pseudo,
      cible: d.combat.cible ? nomLieu(d.combat.cible) : 'Nihilrax', type: d.combat.type,
      engages: d.combat.engages.map((uid) => d.unites.find((u) => u.uid === uid)).filter(Boolean).map((u) => ({ carte: u!.carte, puissance: puissanceUnite(d, u!, 'attaque') })),
      horde: d.combat.hordePuiss ?? null,
    },
    pile: d.fenetre ? d.fenetre.pile.map((f) => ({ carte: f.carte, joueur: J(d, f.joueur).pseudo })) : [],
    journal: d.journal.slice(-16),
  };
}

function titreVue(d: EtatEL, id: string, nbActions: number): string {
  if (d.phase === 'mulligan') return 'Ta main de départ';
  if (d.phase === 'objectif') return 'Ton objectif secret';
  if (d.decisions.length) return d.decisions[0].joueur === id ? 'Un choix t’attend' : 'Un joueur réfléchit…';
  if (d.fenetre) return nbActions ? 'Fenêtre de Réaction' : 'Fenêtre de Réaction…';
  const actif = joueurActif(d);
  return actif.id === id ? `Ton tour — ${d.etape === 'cible' ? 'cible' : d.etape === 'engagement' ? 'engagement' : 'action'}` : `Tour de ${actif.pseudo}`;
}

export function vueJoueurEL(d: EtatEL, id: string): VueJoueur {
  const j = J(d, id);
  const actions = descripteursEL(d, j);
  const obj = j.objectif ? OBJECTIF_PAR_ID[j.objectif] : null;
  const prog = evaluerObjectif(d, j);
  const base = {
    carte: { code: j.faction, nom: nomFaction(j.faction) },
    secrets: [
      ...(obj ? [{ libelle: 'Objectif secret', valeur: `${obj.nom} — ${obj.accompli}\nProgression actuelle : ${prog === 6 ? 'accompli' : prog === 3 ? 'à moitié' : 'pas encore'}` }] : []),
      ...j.infos,
    ],
    donnees: {
      eldoria: true,
      table: tablePublique(d),
      moi: {
        id: j.id, faction: j.faction, factionNom: nomFaction(j.faction), main: j.main, energie: j.energie, reserve: j.reserve,
        objectif: obj ? { id: obj.id, nom: obj.nom, accompli: obj.accompli, moitie: obj.moitie, progression: prog } : null,
        lord: FACTIONS.find((f) => f.id === j.faction)!,
      },
    },
  };
  if (d.phase === 'fin') {
    const gagne = d.vainqueur!.vainqueurs.includes(id);
    return {
      ...base, ecran: 'fin', titre: d.vainqueur!.titre, actions: [],
      message: `${d.vainqueur!.detail}\n${d.joueurs.map((x) => `${x.pseudo} : ${d.vainqueur!.scores[x.id]} prestige`).join('\n')}\n${gagne ? 'Victoire !' : ''}`.trim(),
    };
  }
  const recent = d.journal.slice(-4).join('\n');
  return { ...base, ecran: actions.length ? 'action' : 'attente', titre: titreVue(d, id, actions.length), message: d.phase === 'mulligan' ? j.main.map(nomCarte).join(', ') : recent, actions };
}

export function vueConsoleEL(d: EtatEL): VueConsole {
  const fin = d.phase === 'fin';
  return {
    ecran: d.phase,
    titre: fin ? d.vainqueur!.titre : d.phase === 'jeu' ? `Tour ${d.tour} / ${d.totalTours} · Âge ${d.age} · tour de ${joueurActif(d).pseudo}` : d.phase === 'mulligan' ? 'Mise en place : les mains' : 'Mise en place : les objectifs',
    narration: d.narration,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [nomFaction(j.faction)] })),
    donnees: {
      eldoria: true,
      table: tablePublique(d),
      fin: fin ? {
        scores: d.vainqueur!.scores, detail: d.vainqueur!.detail, vainqueurs: d.vainqueur!.vainqueurs,
        objectifs: d.joueurs.map((j) => ({ pseudo: j.pseudo, nom: j.objectif ? OBJECTIF_PAR_ID[j.objectif].nom : '—', points: evaluerObjectif(d, j), prestige: prestigeFinal(d, j) })),
      } : null,
    },
  };
}

export { CARTES };
