/**
 * Données de la règle « Bataille navale », recopiées des paramètres du jeu SANS l'importer (le module de règles reste autonome).
 * Le test `bataille-regles.test.ts` signale tout écart avec src/lib/jeux/bataille/parametres.ts.
 */
export const NAVIRES = [
  { code: 'cuirasse', nom: 'Cuirassé', pv: 185, allure: 1.2, torpilles: 3, degats: 45, points: 3, role: 'Lent et dévastateur' },
  { code: 'fregate', nom: 'Frégate', pv: 120, allure: 1.7, torpilles: 5, degats: 30, points: 2, role: 'Polyvalente' },
  { code: 'eclaireur', nom: 'Éclaireur', pv: 65, allure: 2.4, torpilles: 8, degats: 14, points: 1, role: 'Rapide et fragile' },
  { code: 'soutien', nom: 'Soutien', pv: 100, allure: 1.5, torpilles: 4, degats: 12, points: 2, role: 'Sonar et ravitaillement' },
] as const;

export const CHIFFRES = {
  verrouDeplacement: 10,
  verrouTir: 30,
  exposition: 10,
  obligationBouger: 60,
  porteeTorpille: 32,
  reparationPctParSeconde: 1,
  ravitaillementDistance: 4,
  ravitaillementDuree: 5,
  ravitaillementMax: 2,
  sonarRayon: 20,
  vueProximite: 6,
  reconnaissanceDistance: 8,
  reconnaissanceDuree: 5,
  dureePartieMinutes: 15,
} as const;
