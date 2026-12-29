import { describe, expect, it } from 'vitest';
import { creerRng } from './jeux/contract';
import { obtenirModule } from './jeux/registre';
import { JEUX_VOITURE, joueurAAfficher } from './voiture';

const joueurs = ['a', 'b', 'c'].map((id, place) => ({ id, pseudo: id, place, ia: false }));

describe('mode voiture', () => {
  it.each(JEUX_VOITURE)('%s : l’écran passe d’un joueur à l’autre', (code) => {
    const mod = obtenirModule(code);
    let etat = mod.setup({ joueurs, mode: mod.manifeste.modes[0].code, config: mod.configSchema.parse({}), rng: creerRng('v') }).etat;
    const vus = new Set<string>();
    for (let i = 0; i < 300 && !mod.resultat(etat) && vus.size < joueurs.length; i++) {
      const attendus = mod.attente(etat).attendus;
      const actif = joueurAAfficher(joueurs.map((j) => ({ ...j, attendu: attendus.includes(j.id) })), null)!;
      const action = attendus.length ? mod.ia!(etat, actif.id, creerRng(`v${i}`)) : null;
      if (attendus.length) vus.add(actif.id);
      etat = (action && mod.valider(etat, actif.id, action).ok ? mod.appliquer(etat, actif.id, action, creerRng(`a${i}`)) : mod.avancer(etat, creerRng(`n${i}`))).etat;
    }
    expect(vus.size).toBe(joueurs.length);
  });
});
