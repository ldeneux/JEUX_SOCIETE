/**
 * Aides à la décision de l'écran joueur (fonctions pures, testables) : analyse d'une carte, fiche d'un territoire, conseils.
 * Tout est déduit des données de la partie : aucune règle n'est inventée ici, ces textes ne font que les rendre lisibles.
 */
import { BIOMES, RESSOURCES, TERRITOIRE_PAR_ID, type Ressource } from '@/lib/jeux/eldoria/monde';
import { PEUPLE_CONSOLE_PAR_CODE } from '@/lib/jeux/eldoria/monde';
import { SEUIL_HARMONIE_EQUILIBRE, SEUIL_HARMONIE_RENOUVELABLES, SEUIL_PROSPERITE } from '@/lib/jeux/biomes/regles';
import type { CarteVue, DonneesJoueurB, TerritoireVue } from '@/lib/jeux/biomes/vues';

export const NOM_RES = Object.fromEntries(RESSOURCES.map((r) => [r.cle, r.nom])) as Record<Ressource, string>;
export const ICONE_RES = Object.fromEntries(RESSOURCES.map((r) => [r.cle, r.icone])) as Record<Ressource, string>;
export const estForce = (c: CarteVue) => c.type === 'Communauté' || c.type === 'Guide';
export const estAmenagement = (c: CarteVue) => c.type === 'Aménagement' || c.type === 'Réserve' || c.type === 'Espèce';
export const sansCible = (c: CarteVue) => c.type === 'Ressource';
const total = (bio: DonneesJoueurB) => Object.values(bio.moi.ressources).reduce((s, v) => s + v, 0);

export function conditionTexte(code: string): string {
  const m = [code.includes('S') && 'sécheresse (−1 eau/terres)', code.includes('F') && 'froid extrême (−1 terres)', code.includes('P') && 'pluies (+1 eau/terres)'].filter(Boolean);
  return m.length ? m.join(', ') : 'tempéré';
}

export interface AnalyseCarte { strategie: string; forces: string[]; faiblesses: string[] }
export function analyserCarte(c: CarteVue): AnalyseCarte {
  const forces: string[] = [];
  const faiblesses: string[] = [];
  let strategie = '';
  if (estForce(c)) {
    strategie = `Pose ${c.pression ?? 0} de pression et ${c.resilience ?? 0} de résilience sur un territoire : fondez-vous sur une terre libre, renforcez un territoire menacé ou attaquez un voisin dont la résilience est plus faible que votre pression cumulée.`;
    if ((c.pression ?? 0) >= 4) forces.push(`Forte pression offensive (${c.pression}).`);
    if ((c.resilience ?? 0) >= 4) forces.push(`Défense solide (${c.resilience}) : difficile à déloger.`);
    if (c.cout <= 1) forces.push('Coût faible : elle laisse des ressources pour une autre action.');
    if (c.impact > 0) forces.push(`Fait remonter l'Équilibre (+${c.impact} %).`);
    if ((c.pression ?? 0) <= 2) faiblesses.push(`Attaque modeste (${c.pression}) : peu efficace pour arracher seule un territoire.`);
    if ((c.resilience ?? 0) <= 2) faiblesses.push(`Défense fragile (${c.resilience}) : à protéger par d'autres communautés.`);
    faiblesses.push('Une pression adverse supérieure à la résilience totale du territoire le fait basculer à la fin de la phase.');
  } else if (c.type === 'Aménagement') {
    const ren = /renouvelable/i.test(c.famille ?? '');
    strategie = ren ? "Un aménagement renouvelable avance l'objectif Harmonie (2 requis) et protège la planète." : "Un aménagement extractif rapporte du minerai à chaque récolte, mais coûte 2 % d'Équilibre par tour.";
    if (ren) forces.push('Compte pour l\'Harmonie (2 aménagements renouvelables).'); else forces.push('Produit un minerai de plus à chaque récolte.');
    if (c.impact > 0) forces.push(`Fait remonter l'Équilibre (+${c.impact} %).`);
    if (!ren) faiblesses.push("Chaque tour, il abîme l'Équilibre de 2 % : dangereux sous 40 %.");
    if (c.impact < 0) faiblesses.push(`Coûte ${Math.abs(c.impact)} % d'Équilibre dès la pose.`);
    faiblesses.push("Détruit si le territoire est conquis.");
  } else if (c.type === 'Ressource') {
    strategie = 'Une ressource immédiate : utile pour financer le prochain coup quand il vous manque un matériau.';
    forces.push('Aucun territoire nécessaire, gain instantané.');
    faiblesses.push('Occupe une place en main sans améliorer votre position sur la carte.');
  } else if (c.type === 'Réserve') {
    strategie = "Une réserve naturelle fait remonter l'Équilibre à chaque tour et interdit l'extractif sur ce territoire.";
    forces.push("Gain d'Équilibre à chaque tour tant que vous tenez le territoire.");
    faiblesses.push("Ne produit rien d'autre et disparaît si le territoire est conquis.");
  } else {
    strategie = 'Une espèce rare à installer dans une de vos réserves : elle améliore votre bilan écologique.';
    forces.push("Nécessite une réserve : cohérente avec une stratégie d'Harmonie.");
    faiblesses.push("Inutilisable tant que vous n'avez pas de réserve.");
  }
  if (c.cout >= 3) faiblesses.push(`Coût élevé : ${c.cout} ressources.`);
  if (c.impact < 0 && !faiblesses.some((f) => f.includes("d'Équilibre"))) faiblesses.push(`Abîme l'Équilibre (${c.impact} %).`);
  return { strategie, forces: forces.length ? forces : ['Effet simple et sans risque.'], faiblesses };
}

export interface Pose { ok: boolean; raison: string; verbe: string }
/** La carte choisie peut-elle être posée sur ce territoire ? (indication : le serveur valide.) */
export function peutPoser(c: CarteVue | null, t: TerritoireVue | null, bio: DonneesJoueurB): Pose {
  if (!c) return { ok: false, raison: 'Choisissez une carte dans votre main.', verbe: 'Jouer' };
  if (bio.temps.phase !== 'expansion') return { ok: false, raison: 'On joue ses cartes pendant la phase 3, Expansion.', verbe: 'Jouer' };
  if (total(bio) < c.cout) return { ok: false, raison: `Ressources insuffisantes (il faut ${c.cout}, vous avez ${total(bio)}).`, verbe: 'Jouer' };
  if (sansCible(c)) return { ok: true, raison: 'Aucune cible nécessaire : gain immédiat.', verbe: 'Jouer' };
  if (!t) return { ok: false, raison: 'Choisissez un territoire sur la carte.', verbe: 'Jouer' };
  if (estForce(c)) {
    if (!t.proprio) return { ok: true, raison: 'Territoire libre : votre communauté le fonde.', verbe: 'Fonder' };
    if (t.moi) return { ok: true, raison: 'Territoire à vous : la résilience augmente.', verbe: 'Renforcer' };
    return { ok: true, raison: `Territoire adverse : pression cumulée contre résilience ${t.defense}.`, verbe: 'Attaquer' };
  }
  if (!t.moi) return { ok: false, raison: 'Cette carte se pose sur un territoire qui vous appartient.', verbe: 'Poser' };
  if (c.type === 'Aménagement' && /extractif/i.test(c.famille ?? '') && t.reserve > 0) return { ok: false, raison: "Une réserve naturelle interdit l'extractif.", verbe: 'Aménager' };
  if (c.type === 'Réserve' && t.amenagement === 'extractive') return { ok: false, raison: "Retirez d'abord l'aménagement extractif.", verbe: 'Poser' };
  if (c.type === 'Espèce' && t.reserve === 0) return { ok: false, raison: "Une espèce s'installe dans une réserve.", verbe: 'Poser' };
  return { ok: true, raison: 'Conditions réunies.', verbe: c.type === 'Aménagement' ? 'Aménager' : 'Poser' };
}

export interface FicheTerritoire {
  nom: string;
  biome: string;
  ressource: string;
  proprietaire: string;
  type: 'mine' | 'enemy' | 'neutral';
  structures: { nom: string; danger: boolean }[];
  actionTitre: string;
  actionTexte: string;
  niveau: 'high' | 'medium' | 'low';
  niveauLibelle: string;
  conclusion: string;
}
export function ficheTerritoire(t: TerritoireVue, bio: DonneesJoueurB): FicheTerritoire {
  const def = TERRITOIRE_PAR_ID[t.id];
  const b = BIOMES[def.biome];
  const type = t.moi ? 'mine' : t.proprio ? 'enemy' : 'neutral';
  const natal = def.biome === bio.moi.biomeNatal;
  const structures: { nom: string; danger: boolean }[] = [];
  if (t.amenagementNom) structures.push({ nom: t.amenagementNom, danger: t.amenagement === 'extractive' });
  else if (t.amenagement !== 'none') structures.push({ nom: t.amenagement === 'renewable' ? 'Aménagement renouvelable' : 'Site extractif', danger: t.amenagement === 'extractive' });
  if (t.reserve > 0) structures.push({ nom: `Réserve naturelle (+${t.reserve} % Équilibre/tour)`, danger: false });
  if (t.especes > 0) structures.push({ nom: `${t.especes} espèce${t.especes > 1 ? 's' : ''} protégée${t.especes > 1 ? 's' : ''}`, danger: false });
  if (t.proprio) structures.push({ nom: `${t.communautes} communauté${t.communautes > 1 ? 's' : ''} · résilience ${t.defense}`, danger: false });
  if (t.attaque > 0) structures.push({ nom: `Pression adverse ${t.attaque}`, danger: t.moi && t.menace });
  structures.push({ nom: `Production : ${ICONE_RES[def.res]} ${NOM_RES[def.res]} · ${conditionTexte(t.condition)}`, danger: /[SF]/.test(t.condition) });
  if (!structures.length) structures.push({ nom: 'Aucune structure', danger: false });

  let actionTitre = '🛠️ À développer chez vous';
  let actionTexte = '';
  let niveau: FicheTerritoire['niveau'] = 'medium';
  let niveauLibelle = 'Intérêt moyen';
  let conclusion = '';
  if (type === 'mine') {
    if (t.menace) { actionTitre = '🛡️ À défendre en urgence'; actionTexte = `La pression adverse (${t.attaque}) dépasse votre résilience (${t.defense}) : posez une communauté ou un guide ici avant la fin de la phase.`; niveau = 'high'; niveauLibelle = 'Intérêt vital · menacé'; conclusion = 'Si vous ne renforcez pas ce territoire, il passera à l’adversaire et son aménagement sera détruit.'; }
    else if (t.amenagement === 'none') { actionTexte = `Construisez un aménagement renouvelable ici : il avance l'Harmonie (${bio.moi.stats.renouvelables}/${SEUIL_HARMONIE_RENOUVELABLES}) et protège l'Équilibre.`; niveau = 'high'; niveauLibelle = 'Intérêt élevé · à aménager'; conclusion = 'Un territoire que vous tenez déjà est le moyen le plus sûr de progresser vers l’Harmonie.'; }
    else { actionTexte = 'Territoire aménagé : maintenez une résilience supérieure à la pression adverse.'; niveau = 'medium'; niveauLibelle = 'Intérêt moyen · à protéger'; conclusion = 'Votre position est établie ; surveillez les attaques et le radar des adversaires.'; }
  } else if (type === 'neutral') {
    actionTitre = '🚩 Territoire libre';
    actionTexte = `Posez une communauté ou un guide pour fonder votre peuple ici. Il rapportera ${ICONE_RES[def.res]} ${NOM_RES[def.res]} à chaque récolte${natal ? ' (bonus du biome natal)' : ''}.`;
    niveau = natal ? 'high' : 'medium'; niveauLibelle = natal ? 'Intérêt élevé · biome natal' : 'Intérêt moyen · à conquérir';
    conclusion = `Il vous manque ${Math.max(0, SEUIL_PROSPERITE - bio.moi.stats.territoires)} territoire(s) pour la Prospérité : un territoire libre se prend sans combat.`;
  } else {
    actionTitre = '⚔️ Territoire adverse';
    actionTexte = `Pour le prendre, votre pression cumulée doit dépasser sa résilience (${t.defense}) à la fin de la phase d'expansion. Aujourd'hui ${t.attaque} de pression adverse s'y trouve déjà.`;
    niveau = t.defense <= 3 ? 'medium' : 'low'; niveauLibelle = t.defense <= 3 ? 'Intérêt moyen · attaquable' : 'Intérêt faible · bien défendu';
    conclusion = t.defense <= 3 ? 'Sa défense est faible : une ou deux cartes offensives peuvent suffire.' : 'Sa défense est solide : préférez un territoire libre ou renforcez vos positions.';
  }
  return { nom: def.nom, biome: `${b.icone} ${b.libelle}`, ressource: `${ICONE_RES[def.res]} ${NOM_RES[def.res]}`, proprietaire: t.moi ? `${bio.moi.nom} (vous)` : t.proprio ? PEUPLE_CONSOLE_PAR_CODE[t.proprio].nom : 'Libre', type, structures, actionTitre, actionTexte, niveau, niveauLibelle, conclusion };
}

export interface Conseil { cls: '' | 'goal' | 'threat'; tete: string; texte: string }
export function conseils(bio: DonneesJoueurB, terr: TerritoireVue | null, carte: CarteVue | null): Conseil[] {
  const eq = bio.equilibre;
  const st = bio.moi.stats;
  const gEq = Math.max(0, SEUIL_HARMONIE_EQUILIBRE - eq);
  const gT = Math.max(0, SEUIL_PROSPERITE - st.territoires);
  const gR = Math.max(0, SEUIL_HARMONIE_RENOUVELABLES - st.renouvelables);
  let but: string;
  if (st.victoire) but = 'Prospérité et Harmonie sont réunies : la victoire est imminente.';
  else if (gT === 0 && gR === 0) but = `Équilibre à ${eq} % : il manque ${gEq} points pour l'Harmonie. Posez des réserves et évitez l'extractif.`;
  else if (gR > 0 && bio.main.some((c) => c.type === 'Aménagement' && /renouvelable/i.test(c.famille ?? '') && c.jouable)) but = `Un aménagement renouvelable de votre main est jouable : il rapproche de l'Harmonie (${st.renouvelables}/${SEUIL_HARMONIE_RENOUVELABLES}).`;
  else if (gT > 0 && bio.main.some((c) => estForce(c) && c.jouable)) but = `Il vous manque ${gT} territoire${gT > 1 ? 's' : ''} pour la Prospérité : une communauté jouable peut fonder un territoire libre.`;
  else but = `Il manque ${gEq} % d'Équilibre, ${gT} territoire(s) et ${gR} aménagement(s) renouvelable(s). Récoltez, échangez sur la Route de la Soie et préparez le prochain tour.`;
  const items: Conseil[] = [{ cls: 'goal', tete: '🎯 Objectif & Conquête', texte: but }];

  const chef = [...bio.rivaux].sort((a, b) => b.territoires - a.territoires)[0];
  if (bio.menaces.length) {
    const m = bio.menaces[0];
    items.push({ cls: 'threat', tete: '⚠️ Réaction immédiate', texte: `${TERRITOIRE_PAR_ID[m.territoire].nom} est menacé (pression ${m.attaque} contre résilience ${m.defense}) : renforcez-le avant la fin de la phase d'expansion.` });
  } else if (chef) {
    items.push({ cls: 'threat', tete: `👁️ Réaction face à ${chef.nom}`, texte: chef.territoires >= 4 ? `Alerte : ${chef.nom} tient ${chef.territoires}/${SEUIL_PROSPERITE} territoires${chef.derniere ? ` (dernier coup : ${chef.derniere})` : ''}. Contestez-le ou accélérez vers l'Harmonie.` : `${chef.nom} mène avec ${chef.territoires} territoire${chef.territoires > 1 ? 's' : ''}${chef.derniere ? ` · ${chef.derniere}` : ''}. Gardez une carte offensive prête.` });
  }
  let aj = terr ? `Cible inspectée : ${ficheTerritoire(terr, bio).nom}. ` : '';
  if (bio.temps.phase === 'marche') aj += 'Le marché est ouvert : proposez un échange 1 contre 1 ou répondez en secret à une offre.';
  else if (bio.temps.phase !== 'expansion') aj += 'Phase de transition : préparez vos cartes pour l\'expansion.';
  else if (carte) { const p = peutPoser(carte, terr, bio); aj += `${carte.nom} : ${p.raison}`; }
  else aj += bio.main.length >= bio.maxMain ? `Main pleine (${bio.maxMain}/${bio.maxMain}) : jouez une carte pour piocher au prochain tour.` : 'Sélectionnez une carte pour voir où la jouer.';
  items.push({ cls: '', tete: '⚡ Ajustement immédiat', texte: aj });
  return items;
}
