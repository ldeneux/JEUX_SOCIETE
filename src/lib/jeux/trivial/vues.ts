/** VUES du Quiz. La question et les choix sont publics (lus à voix haute) ; la bonne réponse et les explications n'apparaissent qu'à la révélation. */
import type { VueConsole, VueJoueur } from '../contract';
import { BANQUES, editionJouable, type ThemeTr } from './banque';
import type { Tranche } from './config';
import type { EtatTr } from './etat';
import { EDITIONS_TR } from './editions';
import { banqueJoueur, cibles, courant, joueurDe, partsDe, pret } from './regles';

export interface JoueurTrVue { id: string; pseudo: string; ia: boolean; courant: boolean; tranche: Tranche | null; bonnes: number; posees: number; valides: number; parTheme: Record<string, number>; gemmes: string[]; attendu: boolean; themes: ThemeVue[]; partsRequises: number; edition: string; editionNom: string }
export interface ThemeVue { id: string; nom: string; emoji?: string; couleur?: string; image?: string }
export interface RevelationVue {
  bonne: number; reponse: number | null; correct: boolean; orale: string; detail: string; expl: string[]; image?: string;
}
export interface InfosTr {
  edition: string; phase: string; mode: string; tour: number; objectif: number; partsRequises: number; nbThemes: number;
  courantId: string | null; restant: number;
  joueurs: JoueurTrVue[];
  theme: ThemeVue | null;
  propositions: ThemeVue[];
  question: { texte: string; choix: string[]; difficulte: number; niveau?: string } | null;
  revelation: RevelationVue | null;
  themes: ThemeVue[];
  editionParJoueur: boolean;
  journal: { n: number; texte: string }[];
  fin: { titre: string; resume: string; vainqueurs: string[]; scores: { id: string; pseudo: string; bonnes: number; posees: number; valides: number }[] } | null;
}
export interface DonneesTrivialJoueur extends InfosTr { moi: { id: string; tranche: Tranche | null; tranches: Tranche[]; monTour: boolean; attendu: boolean; editionChoisie: boolean }; editions: { code: string; nom: string }[] }

const themeVue = (t: ThemeTr): ThemeVue => ({ id: t.id, nom: t.nom, emoji: t.emoji, couleur: t.couleur, image: t.image });

export function attendusAge(d: EtatTr): string[] { return d.phase === 'age' ? d.joueurs.filter((j) => !pret(d, j)).map((j) => j.id) : []; }

export function infos(d: EtatTr): InfosTr {
  const b = banqueJoueur(d, courant(d));
  const q = d.courante;
  const cour = d.fin || d.phase === 'age' ? null : courant(d).id;
  const attendusA = attendusAge(d);
  const themeCourant = q ? b.themes.find((t) => t.id === q.theme) : undefined;
  const restants: Record<string, number> = { age: 60, theme: 20, question: d.config.tempsTour, revelation: d.config.tempsRevelation };
  return {
    edition: d.config.edition ?? 'classique', phase: d.phase, mode: d.mode, tour: d.tour, objectif: d.config.objectif, partsRequises: d.partsRequises, nbThemes: d.nbThemes,
    courantId: cour, restant: restants[d.phase] ?? 0,
    joueurs: d.joueurs.map((j) => ({
      id: j.id, pseudo: j.pseudo, ia: j.ia, courant: j.id === cour, tranche: j.tranche, bonnes: j.bonnes, posees: j.posees,
      valides: j.valides.length, parTheme: j.parTheme, gemmes: j.valides, attendu: attendusA.includes(j.id),
      themes: banqueJoueur(d, j).themes.map(themeVue), partsRequises: partsDe(d, j),
      edition: j.edition ?? d.config.edition ?? 'classique', editionNom: EDITIONS_TR.find((e) => e.code === (j.edition ?? d.config.edition ?? 'classique'))?.nom ?? '',
    })),
    theme: themeCourant ? themeVue(themeCourant) : null,
    propositions: d.propositions.map((id) => b.themes.find((t) => t.id === id)).filter((t): t is ThemeTr => !!t).map(themeVue),
    question: q && (d.phase === 'question' || d.phase === 'revelation') ? { texte: q.texte, choix: q.choix, difficulte: q.difficulte, niveau: q.niveau } : null,
    // La bonne réponse et les explications ne sortent QU'à la révélation.
    revelation: q && d.phase === 'revelation' ? { bonne: q.bonne, reponse: q.reponse, correct: !!q.correct, orale: q.orale, detail: q.detail, expl: q.expl, image: q.image } : null,
    themes: b.themes.map(themeVue),
    editionParJoueur: !!d.config.editionParJoueur,
    journal: d.journal.slice(-6).reverse(),
    fin: d.fin ? { titre: d.fin.titre, resume: d.fin.resume, vainqueurs: d.fin.vainqueurs, scores: d.fin.scores } : null,
  };
}

/** Texte lu par la narration vocale de la console (uniquement pendant la question, la révélation et la fin). */
function narration(d: EtatTr): string | undefined {
  if (d.fin) return `${d.fin.titre} ${d.fin.resume}`;
  const q = d.courante;
  if (!q) return undefined;
  if (d.phase === 'question') return `${courant(d).pseudo}, à toi. ${q.texte} ${q.choix.map((c, i) => `${'ABCD'[i]} : ${c}.`).join(' ')}`;
  if (d.phase === 'revelation') return `${q.correct ? 'Bonne réponse' : 'La bonne réponse était'} : ${q.choix[q.bonne]}. ${q.orale}`;
  return undefined;
}

const TITRE = 'TRIVIAL POURSUIT';

export function vueJoueurTr(d: EtatTr, joueurId: string): VueJoueur {
  const j = joueurDe(d, joueurId)!;
  const cour = !d.fin && d.phase !== 'age' && courant(d).id === joueurId;
  const donnees: DonneesTrivialJoueur = { ...infos(d), moi: { id: j.id, tranche: j.tranche, tranches: j.tranche ? cibles(d, j) : [], monTour: cour, attendu: attendusAge(d).includes(j.id), editionChoisie: !!j.edition },
    editions: d.phase === 'age' && d.config.editionParJoueur ? EDITIONS_TR.filter((e) => BANQUES[e.code] && editionJouable(e.code)).map(({ code, nom }) => ({ code, nom })) : [] };
  const gagnant = !!d.fin?.vainqueurs.includes(joueurId);
  return {
    ecran: d.fin ? 'fin' : d.phase, titre: d.fin ? d.fin.titre : TITRE,
    message: d.fin ? (gagnant ? 'Victoire !' : 'Partie terminée') : undefined,
    secrets: [], actions: [], donnees: { trivial: donnees } as unknown as Record<string, unknown>,
  };
}

export function vueConsoleTr(d: EtatTr): VueConsole {
  return {
    ecran: d.fin ? 'fin' : d.phase, titre: d.fin ? d.fin.titre : TITRE, narration: narration(d),
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [`${j.bonnes} ✓`] })),
    donnees: { trivial: infos(d) } as unknown as Record<string, unknown>,
  };
}
