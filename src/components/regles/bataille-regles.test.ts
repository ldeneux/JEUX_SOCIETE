import { describe, expect, it } from 'vitest';
import { CLASSES, PARAMS } from '@/lib/jeux/bataille/parametres';
import { CHIFFRES, NAVIRES } from './decks/bataille-donnees';

/** La règle illustrée reste synchronisée avec les paramètres réels du jeu. */
describe('règle « Bataille navale » : synchronisation avec le moteur', () => {
  it('le tableau des navires reprend les paramètres du jeu', () => {
    expect(NAVIRES.map((n) => n.code).sort()).toEqual(Object.keys(CLASSES).sort());
    for (const n of NAVIRES) {
      const c = CLASSES[n.code];
      expect([n.nom, n.pv, n.allure, n.torpilles, n.degats, n.points, n.role]).toEqual([c.nom, c.pv, c.allure, c.torpilles, c.degats, c.points, c.role]);
    }
  });
  it('les durées et distances de la règle sont celles du moteur', () => {
    expect(CHIFFRES).toMatchObject({
      verrouDeplacement: PARAMS.verrouDeplacement, verrouTir: PARAMS.verrouTir, exposition: PARAMS.exposition, obligationBouger: PARAMS.obligationBouger,
      porteeTorpille: PARAMS.torpille.portee, reparationPctParSeconde: PARAMS.reparation.partParSeconde * 100,
      ravitaillementDistance: PARAMS.ravitaillement.distance, ravitaillementDuree: PARAMS.ravitaillement.duree, ravitaillementMax: PARAMS.ravitaillement.maxParNavire,
      sonarRayon: PARAMS.sonar.rayon, vueProximite: PARAMS.vueProximite,
      reconnaissanceDistance: PARAMS.reconnaissance.distance, reconnaissanceDuree: PARAMS.reconnaissance.duree,
    });
  });
});
