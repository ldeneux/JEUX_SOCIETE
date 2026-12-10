/**
 * IA DE BATAILLE NAVALE. Ne triche pas : elle n'utilise que ce que son joueur voit (`visiblesPour`) et ses alliés connus.
 * Rythme : après chaque ordre, l'IA attend 1,5 à 4 s de TEMPS DE JEU (`iaPret`, écrit par `appliquerBN`).
 */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import type { EtatBN, NavireBN } from './etat';
import { ligneLibre } from './carte';
import { CLASSES, PARAMS } from './parametres';
import { allieConnu, carteDe, distance, joueurDe, naviresVivants, portee, pvMax, visiblesPour } from './regles';

export function iaBN(d: EtatBN, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  const j = joueurDe(d, joueurId);
  if (!j || j.elimine || d.vainqueur || d.t < j.iaPret) return null;
  const carte = carteDe(d);
  const miens = naviresVivants(d, joueurId);
  const pret = (n: NavireBN) => d.t >= n.verrou && !n.act;
  const vus = visiblesPour(d, joueurId);
  const ennemis = d.navires.filter((n) => vus.has(n.id) && !allieConnu(d, joueurId, n.joueurId));
  const plusProche = (n: NavireBN, liste: NavireBN[]) => liste.reduce<NavireBN | null>((m, e) => (!m || distance(n, e) < distance(n, m) ? e : m), null);

  const bouger = (n: NavireBN): ActionJoueur | null => {
    const cible = plusProche(n, ennemis);
    for (let essai = 0; essai < 14; essai++) {
      let a = rng.suivant() * Math.PI * 2;
      if (cible && rng.suivant() < 0.5) a = Math.atan2(cible.y - n.y, cible.x - n.x) + (rng.suivant() - 0.5) * 0.8;
      const L = portee(n) * (essai < 10 ? 0.5 + 0.5 * rng.suivant() : 0.25);
      const x = n.x + Math.cos(a) * L;
      const y = n.y + Math.sin(a) * L;
      if (ligneLibre(carte, n.x, n.y, x, y)) return { id: 'deplacer', valeur: { navire: n.id, x, y } };
    }
    return null;
  };

  // 1. Obligation de bouger : l'IA ne se fait jamais pénaliser.
  if (d.t - j.dernierMouv > PARAMS.obligationBouger - 18) {
    const ordre = [...miens].filter(pret).sort((a, b) => CLASSES[b.classe].allure - CLASSES[a.classe].allure);
    for (const n of ordre) { const a = bouger(n); if (a) return a; }
  }

  // 2. Tirer sur un ennemi visible à portée, en anticipant sa trajectoire.
  let meilleur: { n: NavireBN; e: NavireBN; dist: number } | null = null;
  for (const n of miens) {
    if (!pret(n) || n.torp < 1) continue;
    for (const e of ennemis) {
      const dist = distance(n, e);
      if (dist <= PARAMS.torpille.portee - 2 && ligneLibre(carte, n.x, n.y, e.x, e.y) && (!meilleur || dist < meilleur.dist)) meilleur = { n, e, dist };
    }
  }
  if (meilleur && rng.suivant() < 0.8) {
    const { n, e, dist } = meilleur;
    const vol = dist / PARAMS.torpille.vitesse;
    const r = e.mouv ? Math.min(vol, Math.max(0, e.mouv.fin - d.t)) : 0;
    return { id: 'tirer', valeur: { navire: n.id, x: e.x + (e.mouv?.vx ?? 0) * r, y: e.y + (e.mouv?.vy ?? 0) * r } };
  }

  // 3. Réparer quand il n'y a pas d'ennemi proche.
  for (const n of miens) {
    if (pret(n) && n.pv < pvMax(n) * 0.5 && !ennemis.some((e) => distance(n, e) < 30)) return { id: 'reparer', valeur: { navire: n.id } };
  }

  // 4. Soutien : ravitailler un allié à court de torpilles, ou lancer le sonar quand rien n'est en vue.
  for (const s of miens) {
    if (s.classe !== 'soutien' || !pret(s)) continue;
    const besoin = d.navires.find((c) => !c.coule && c.id !== s.id && allieConnu(d, joueurId, c.joueurId)
      && c.torp <= CLASSES[c.classe].torpilles * 0.4 && c.ravRecus < PARAMS.ravitaillement.maxParNavire
      && !c.mouv && d.t >= c.verrou && !c.act && distance(s, c) <= PARAMS.ravitaillement.distance);
    if (besoin) return { id: 'ravitailler', valeur: { navire: s.id, cible: besoin.id } };
    if (d.t >= s.sonarPret && ennemis.length === 0 && rng.suivant() < 0.3) return { id: 'sonar', valeur: { navire: s.id } };
  }

  // 5. Manœuvrer : de temps en temps, un navire prêt se déplace.
  if (rng.suivant() < 0.6) {
    const prets = miens.filter(pret);
    if (prets.length) return bouger(rng.tirer(prets));
  }
  return null;
}
