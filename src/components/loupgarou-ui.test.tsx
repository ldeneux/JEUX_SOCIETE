import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { creerRng } from '../lib/jeux/contract';
import { loupgarou, type EtatLG } from '../lib/jeux/loupgarou';
import { LoupGarouJoueur } from './LoupGarouJoueur';

describe('rendu de l’interface joueur Loup-Garou', () => {
  it('bandeau du rôle, cartographie avec dos de carte, matrice, mode furtif', () => {
    const joueurs = Array.from({ length: 10 }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i }));
    const { etat } = loupgarou.setup({ joueurs, mode: 'classique', config: loupgarou.configSchema.parse({}), rng: creerRng('ui-lg') } as never);
    const d = etat as EtatLG;
    const vue = loupgarou.vueJoueur(d, 'j0');
    const html = renderToString(<LoupGarouJoueur code="ABCD" vue={vue} version={1} pseudos={{}} secondes={20} pseudo="Camille" />);
    for (const t of ['Votre rôle secret', 'Cartographie de la table', 'Analyse des votes', 'Zone d’action', 'Phase actuelle']) expect(html).toContain(t);
    expect(html).toContain('/ravensburg/mini/dos.webp'); // joueurs inconnus : dos de carte
    expect(html).toContain('Rôle inconnu');
    expect(html).toContain('Mode furtif'); // nuit 1 : écran de brouillage
  });
});
