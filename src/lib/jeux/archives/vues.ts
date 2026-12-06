import type { VueConsole, VueJoueur } from '../contract';
import { CARTE_PAR_ID, CATEGORIES, CARTES_PAR_CAT, NOEUD_PAR_ID, NOEUDS, OBJET_PAR_ID, OBJETS, PERSO_PAR_CODE, PNJS } from './donnees';
import { BUDGET_TOUR, COUT_ACCUSATION, indicesAtlantideDispo, indicesAtlantideTotal, nbReliques, coutPnjPour, gainRessourcement, ICONE_INDICE, budgetDe, QUOTA_HYPOTHESES, choixDisponibles, objetsTroquables, SEUIL_RESSOURCEMENT, accesAtlantide, peutSeRessourcer, descripteursAR, destinations, destinationsRaccourci, joueur, joueurActif, joursRestants, enFinDeSablier, nbEcartees, nomCarte, pVrai, pnjPour, porteeDe, sitesBloques, trajetsDe, type ActionPub, type EtatAR, type JoueurAR } from './regles';

/** `pct` : certitude d'innocence. 100 % (main, carte montrée, indice certain) : grisée d'office. Moins (témoignage non vérifié, ex. 60 %) : jamais grisée, le joueur décide. */
export interface LigneCarnet { id: string; nom: string; statut: 'main' | 'montree' | 'innocente' | 'incertaine' | 'inconnue'; detail?: string; pct?: number }

/** Carnet d'enquête automatique : uniquement des faits que ce joueur connaît réellement. */
export function carnetDe(d: EtatAR, p: JoueurAR) {
  return CATEGORIES.map(({ cat, titre }) => ({
    cat,
    titre,
    cartes: CARTES_PAR_CAT[cat].map((k): LigneCarnet => {
      if (p.main.includes(k.id)) return { id: k.id, nom: k.nom, statut: 'main', pct: 100 };
      const detenteur = p.montrees[k.id];
      if (detenteur) return { id: k.id, nom: k.nom, statut: 'montree', detail: joueur(d, detenteur)?.pseudo, pct: 100 };
      if (p.innocentes.includes(k.id)) return { id: k.id, nom: k.nom, statut: 'innocente', pct: 100 };
      if (p.doutes?.[k.id]) return { id: k.id, nom: k.nom, statut: 'incertaine', pct: p.doutes[k.id] };
      return { id: k.id, nom: k.nom, statut: 'inconnue' };
    }),
  }));
}

const TITRES_ETAPE: Record<string, string> = {
  pouvoir: 'Pouvoir spécial', raccourci: 'Raccourci temporel', detection: 'Détection d’anomalie', deplacement: 'À toi d’enquêter',
  camp: 'Camp de base', hypothese: 'Une hypothèse ?', h_suspect: 'Ton hypothèse', h_artefact: 'Ton hypothèse', h_mobile: 'Ton hypothèse',
  fin: 'Fin de ton tour', a_suspect: 'Ton accusation', a_artefact: 'Ton accusation', a_lieu: 'Ton accusation', a_mobile: 'Ton accusation',
};

/** Action publique mise en forme pour la console (cartes d'hypothèse avec nom + id d'image). */
function actionConsole(a: ActionPub) {
  return {
    type: a.type, icone: a.icone, texte: a.texte, jours: a.jours ?? null,
    hyp: a.hyp ? {
      refutee: a.hyp.refutee,
      cartes: (['suspect', 'artefact', 'lieu', 'mobile'] as const).map((cat) => ({ cat, carte: a.hyp![cat], nom: nomCarte(a.hyp![cat]) })),
    } : null,
  };
}

/** Noms de tous les joueurs qui ont réfuté une hypothèse (séparés par des virgules), ou null si personne. */
function nomsRefuteurs(d: EtatAR, h: EtatAR['hypotheses'][number]): string | null {
  const ids = h.refutePars ?? (h.refutePar ? [h.refutePar] : []);
  return ids.length ? ids.map((id) => joueur(d, id)?.pseudo ?? '?').join(', ') : null;
}

/** Données privées du téléphone : carnet, plateau, PNJ et ce que ce joueur peut faire sur la carte. Aucune solution ici. */
function donneesJoueur(d: EtatAR, j: JoueurAR, perso: (typeof PERSO_PAR_CODE)[string]) {
  const actif = d.phase === 'fin' ? null : joueurActif(d);
  const monTour = !!actif && actif.id === j.id && !j.elimine && d.phase === 'tour';
  const peutBouger = monTour && (d.etape === 'deplacement' || d.etape === 'raccourci');
  const dests: Record<string, number> = {};
  if (peutBouger) {
    if (d.etape === 'raccourci') for (const n of destinationsRaccourci(d, j)) dests[n.id] = 0;
    else for (const { n, dist } of destinations(d, j)) dests[n.id] = dist;
  }
  // Durée du trajet le plus court vers chaque monument (visible même hors de ton tour, pour préparer ton prochain déplacement).
  const trajets: Record<string, number> = {};
  for (const [id, jours] of trajetsDe(d, j)) trajets[id] = jours;
  return {
    carnet: carnetDe(d, j),
    alternatives: j.alternatives.map((a) => `${nomCarte(a.a)} ou ${nomCarte(a.b)}`),
    position: NOEUD_PAR_ID[j.noeud].nom,
    positionId: j.noeud,
    pouvoir: `${perso.pouvoir} : ${perso.resume}`,
    pouvoirUtilise: j.pouvoirUtilise,
    manche: d.manche,
    toursMax: d.toursMax,
    joursRestants: joursRestants(d, j),
    dernierJour: enFinDeSablier(d, j),
    refut: j.refut ?? null,
    /** Tant qu'un joueur doit encore choisir sa carte, l'auteur attend : la fenêtre de réfutation s'ouvre quand tout le monde a répondu. */
    refutEnCours: d.phase === 'refutation',
    partie: d.partie ?? '',
    /** Résultat de la dernière fouille : privé, affiché tout de suite au joueur qui fouille. */
    fouilleDernier: j.fouilleDernier ? {
      n: j.fouilleDernier.n, lieu: j.fouilleDernier.lieu, lourde: j.fouilleDernier.lourde, issue: j.fouilleDernier.issue, lignes: j.fouilleDernier.lignes,
      objet: j.fouilleDernier.objet ? { id: j.fouilleDernier.objet, nom: OBJET_PAR_ID[j.fouilleDernier.objet]?.nom ?? '', cat: OBJET_PAR_ID[j.fouilleDernier.objet]?.cat ?? 'echange' } : null,
      carte: j.fouilleDernier.carte ? { id: j.fouilleDernier.carte, cat: CARTE_PAR_ID[j.fouilleDernier.carte]?.cat ?? 'suspect', nom: nomCarte(j.fouilleDernier.carte) } : null,
    } : null,
    horloges: [...d.joueurs].sort((a, b) => a.jours - b.jours).map((x) => ({ id: x.id, pseudo: x.pseudo, perso: x.perso, restants: joursRestants(d, x), elimine: x.elimine, actif: !!actif && actif.id === x.id, moi: x.id === j.id })),
    quotaMax: QUOTA_HYPOTHESES,
    supremeDispo: indicesAtlantideDispo(j) > 0,
    /** Clés (reliques) possédées, indices à 100 % déjà obtenus et encore disponibles à l'Atlantide. */
    atlantide: { cles: nbReliques(j), accordes: j.indicesAtlantide ?? 0, disponibles: indicesAtlantideDispo(j), total: indicesAtlantideTotal(nbReliques(j)) },
    etape: d.etape,
    monTour,
    actif: actif ? { id: actif.id, pseudo: actif.pseudo } : null,
    nbCartes: j.main.length,
    dialogue: monTour && d.etape === 'pnj_dialogue' && pnjPour(j, j.noeud)
      ? (() => {
        const k = pnjPour(j, j.noeud)!;
        return {
          code: k.code, nom: k.nom, role: k.role, parole: k.parole, confiance: k.confiance, ecartees: nbEcartees(j), pVrai: Math.round(pVrai(k) * 100),
          premier: !!j.debut, specialite: k.specialite ?? null, lieu: NOEUD_PAR_ID[j.noeud].nom,
          cout: coutPnjPour(j, k), troc: k.troc, trocNote: k.trocNote, trocObjets: objetsTroquables(d, j, k),
          /** Seuls les choix utiles et payables sont proposés (jamais de choix vide). */
          choix: choixDisponibles(d, j, k).map(({ i, ch }) => ({ i, label: ch.label, type: ch.type, detail: ch.detail, icone: ICONE_INDICE[ch.type] })),
          manqueDeJours: joursRestants(d, j) < coutPnjPour(j, k),
        };
      })()
      : null,
    pnjDernier: j.pnjDernier ?? null,
    narration: d.narration,
    chronique: d.journal.slice(-8),
    hypotheses: d.hypotheses.slice(-6).reverse().map((h) => ({
      manche: h.manche,
      auteur: d.joueurs.find((x) => x.id === h.auteur)?.pseudo ?? '?',
      cartes: [['suspect', h.suspect], ['artefact', h.artefact], ['lieu', h.lieu], ['mobile', h.mobile]].map(([cat, id]) => ({ cat, id, nom: nomCarte(id) })),
      refute: nomsRefuteurs(d, h),
    })),
    dests,
    destsMode: d.etape === 'raccourci' ? 'raccourci' : 'pas',
    trajets,
    portee: porteeDe(d, j),
    bloques: sitesBloques(d, j),
    camp: j.campId ?? null,
    /** Ressourcement au camp (sous 30 jours restants : +5 jours contre le tour). */
    /** Budget de jours de CE tour (6 à répartir entre trajet et actions) et coût de l'accusation (15 jours du sablier). */
    budget: budgetDe(j), budgetMax: BUDGET_TOUR, coutAccusation: COUT_ACCUSATION,
    ressourcement: { seuil: SEUIL_RESSOURCEMENT, gain: gainRessourcement(j), dispo: peutSeRessourcer(d, j) },
    pistes: j.pistes?.length ?? 0,
    atlantideOuverte: accesAtlantide(j),
    /** Collection : les 3 reliques d'accès à l'Atlantide et les 5 objets d'échange (possédés, ou déjà troqués contre une information). */
    objets: OBJETS.map((o) => {
      const possede = (j.objets ?? []).includes(o.id);
      const cede = j.troques?.[o.id] ?? null;
      // Un objet d'échange n'existe qu'en un exemplaire : s'il n'est plus caché et que ce n'est pas moi, un autre enquêteur l'a pris.
      const pris = o.cat === 'echange' && !possede && !cede && !!d.cachettes && !Object.values(d.cachettes).includes(o.id);
      return { id: o.id, nom: o.nom, cat: o.cat, resume: o.resume, possede, cede, pris };
    }),
    noeuds: NOEUDS.map((n) => ({
      fouille: j.fouilles?.[n.id] ?? null, camp: n.id === j.campId,
      id: n.id, nom: n.nom, type: n.type, x: n.x, y: n.y, region: n.region, epoque: n.epoque, role: n.role, ferme: d.fermes.includes(n.id),
      visite: j.lieuxVisites.includes(n.id), pnj: pnjPour(j, n.id)?.code ?? null,
      quota: j.quotas?.[n.id] ?? 0, bloque: !!j.bloques?.[n.id], acces: n.id !== 'atlantide' || accesAtlantide(j),
    })),
    pions: d.joueurs.map((p) => ({ id: p.id, pseudo: p.pseudo, perso: p.perso, noeud: p.noeud, elimine: p.elimine, moi: p.id === j.id })),
    pnj: PNJS.filter((p) => !j.pnjActifs || j.pnjActifs.includes(p.code)).map((p) => {
      const site = NOEUDS.find((n) => n.pnj === p.code);
      return { code: p.code, nom: p.nom, role: p.role, confiance: p.confiance, specialite: p.specialite ?? null, types: p.choix.map((x) => x.type), cout: p.cout, troc: p.troc, noeud: site?.id ?? null, lieu: site?.nom ?? null, vu: j.vusPNJ.includes(p.code), ici: pnjPour(j, j.noeud)?.code === p.code };
    }),
  };
}

export function vueJoueurAR(d: EtatAR, id: string): VueJoueur {
  const j = joueur(d, id);
  if (!j) throw new Error('Joueur inconnu');
  const perso = PERSO_PAR_CODE[j.perso];
  const actions = descripteursAR(d, j);
  const base = {
    carte: { code: j.perso, nom: perso.nom },
    secrets: [...j.infos],
    donnees: donneesJoueur(d, j, perso),
  };

  if (d.phase === 'fin') {
    const gagne = d.vainqueur!.vainqueurs.includes(id);
    return {
      ...base, ecran: 'fin', titre: d.vainqueur!.titre, actions: [],
      message: `${d.vainqueur!.histoire}\n${d.vainqueur!.vainqueurs.length ? (gagne ? 'Victoire !' : 'Une autre enquêtrice a vu juste.') : 'Personne n’a trouvé la solution.'}`,
    };
  }
  if (d.phase === 'refutation' && actions.length) {
    const h = d.hypCourante!;
    return {
      ...base, ecran: 'action', titre: 'Réfute l’hypothèse', actions,
      message: `${joueur(d, h.auteur)!.pseudo} suspecte ${nomCarte(h.suspect)}, avec ${nomCarte(h.artefact)}, à ${nomCarte(h.lieu)}, par ${nomCarte(h.mobile).toLowerCase()}.`,
    };
  }
  if (actions.length) return { ...base, ecran: 'action', titre: TITRES_ETAPE[d.etape] ?? 'À toi', actions };

  const actif = joueurActif(d);
  const recent = d.journal.slice(-4).join('\n');
  return {
    ...base,
    ecran: 'attente',
    titre: j.elimine ? 'Tu es écarté(e) de l’enquête' : d.phase === 'refutation' ? 'Réfutation en cours…' : `Tour de ${actif.pseudo}`,
    message: j.elimine ? `Tes cartes servent encore à réfuter.\n${recent}` : recent,
    actions: [],
  };
}

export function vueConsoleAR(d: EtatAR): VueConsole {
  const actif = d.phase === 'fin' ? null : joueurActif(d);
  const h = d.hypCourante;
  const fin = d.phase === 'fin';
  return {
    ecran: d.phase,
    titre: fin ? d.vainqueur!.titre : d.phase === 'refutation' ? 'Réfutation en cours' : `Manche ${d.manche} · tour de ${actif!.pseudo}`,
    narration: d.narration,
    joueurs: d.joueurs.map((j) => ({
      id: j.id, pseudo: j.pseudo, place: j.place, vivant: !j.elimine,
      badges: [PERSO_PAR_CODE[j.perso].nom, j.elimine ? 'écarté' : '', fin && j.ia ? '🤖' : ''].filter(Boolean),
    })),
    donnees: {
      noeuds: NOEUDS.map((n) => ({ id: n.id, nom: n.nom, type: n.type, x: n.x, y: n.y, epoque: n.epoque, ferme: d.fermes.includes(n.id), pnj: null })),
      pions: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, perso: j.perso, noeud: j.noeud, elimine: j.elimine })),
      actif: actif?.id ?? null,
      manche: d.manche,
      toursMax: d.toursMax,
      joursRestants: Math.max(0, d.toursMax - d.manche + 1),
      horloges: d.joueurs.map((x) => ({ id: x.id, restants: joursRestants(d, x) })),
      etape: d.etape,
      journal: d.journal.slice(-14),
      /** Console : la réfutation est ANONYME (ni qui, ni quelle carte). Une carte = { cat, carte (id pour l'image), nom }. */
      enqueteurs: d.joueurs.map((j) => ({
        id: j.id, pseudo: j.pseudo, perso: j.perso, role: PERSO_PAR_CODE[j.perso].nom,
        restants: joursRestants(d, j), critique: joursRestants(d, j) < SEUIL_RESSOURCEMENT, elimine: j.elimine,
        lieu: NOEUD_PAR_ID[j.noeud].nom, actif: !!actif && actif.id === j.id,
        actions: (j.actions ?? []).map(actionConsole),
      })),
      zoom: d.derniere ? (() => {
        const j = joueur(d, d.derniere.joueur)!;
        return { joueur: j.pseudo, perso: j.perso, role: PERSO_PAR_CODE[j.perso].nom, lieu: NOEUD_PAR_ID[j.noeud].nom, restants: joursRestants(d, j), enVerification: d.phase === 'refutation', ...actionConsole(d.derniere.action) };
      })() : null,
      seuilRessourcement: SEUIL_RESSOURCEMENT,
      hypothese: h && {
        auteur: joueur(d, h.auteur)!.pseudo, suspect: nomCarte(h.suspect), artefact: nomCarte(h.artefact),
        lieu: nomCarte(h.lieu), mobile: nomCarte(h.mobile), refutee: !!h.refutePar,
        resolue: d.phase !== 'refutation',
      },
      solution: fin
        ? Object.fromEntries((['suspect', 'artefact', 'lieu', 'mobile'] as const).map((k) => [k, { id: d.solution[k], nom: nomCarte(d.solution[k]) }]))
        : null,
      histoire: fin ? d.vainqueur!.histoire : null,
      vainqueurs: fin ? d.vainqueur!.vainqueurs : [],
      roles: fin ? d.joueurs.map((j) => ({ id: j.id, role: j.perso, nom: PERSO_PAR_CODE[j.perso].nom })) : [],
    },
  };
}
