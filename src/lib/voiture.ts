/** Jeux jouables sur un seul écran partagé (aucune main à cacher). */
export const JEUX_VOITURE: readonly string[] = ['trivial', 'flip7', 'blackjack', 'skyjo'];

/** Joueur à afficher : celui qu'on a touché s'il doit jouer, sinon le premier attendu. */
export function joueurAAfficher<J extends { id: string; attendu: boolean }>(joueurs: J[], choisi: string | null): J | undefined {
  const touche = joueurs.find((j) => j.id === choisi);
  return (touche?.attendu ? touche : joueurs.find((j) => j.attendu)) ?? touche ?? joueurs[0];
}
