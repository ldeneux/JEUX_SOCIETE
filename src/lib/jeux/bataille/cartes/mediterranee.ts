/**
 * Carte « Méditerranée » — générée par outils/build_carte.py (Natural Earth 50m, domaine public).
 * Grille 165 x 80 cases, 1 case = 0,2° de latitude (~22 km). Origine : coin haut-gauche, y vers le bas (le nord est en haut).
 * `landBits` : 1 bit par case (1 = terre), ligne par ligne, bit de poids fort en premier, base64.
 * `departs` : points de départ (en cases) ; le moteur les ajuste vers la mer libre la plus proche.
 */
import type { DonneesCarte } from '../carte';

export const MEDITERRANEE: DonneesCarte = {
  id: 'mediterranee',
  nom: 'Méditerranée',
  cols: 165,
  rows: 80,
  bbox: {"lon0": -6.0, "lon1": 36.0, "lat0": 30.0, "lat1": 46.0},
  departs: [
    { nom: 'Baléares', x: 37, y: 36 },
    { nom: 'Tyrrhénienne', x: 69, y: 32 },
    { nom: 'Ionienne', x: 95, y: 47 },
    { nom: 'Crète', x: 124, y: 57 },
    { nom: 'Levant', x: 150, y: 61 },
    { nom: 'Libye', x: 82, y: 63 },
  ],
  landBits: 'AAA////////////////////+AA+AAAD/////////v//////////AAf4AAAf////////x//////////4AP/gAAD////////4P//////////AA//AAAf////////B//////////4AA/4AAD////////8Ff////////+AAH4AAAf////////AD/////////AAA4AAAH////////4Af////////wAAHAAAA//////4//AB////////+AAAAAAAH/////+B/8AP////////wAAAAAAA//////gD/4A////////+AAAAAAAH/////wAf/gB////////gAAAA8MB///7/4AD/+AH///////8AAAAH/////8B+AAP/4Af//////+AAAAA//////ADAAB//AAP//////wAAAAH/////4AAAEH/8AF//////+AAAAA//////AAABgf/gAD//////gAAAAH/////4AAAcD/+AAH/////4AAAAA//////gAAHgH/4AAf/////gAAAAH/////4AAAcAf/gAA/////+AAAAA//////AAADgB//4AH/////wAAH/H/////wAAAcAH//AAP////+AAD/8/////4AAABAAf/4AD/////4AB///////+AAAAAAA//gAf/////wA///////+AAAABgAA//gD///////////////AAAABeAAD/+Af//+/4H////////4AAAAPwAAP/8D//8g+Af///////+AAAAB+AAAf/wf//gRCP////////gAAAAHwAAD/PD/+cAf/////////4AAAAA+AAAPwYP/ygL//////////ABGAAHwAAAOBA/+AMf/////////wA8AAA+AAABwAP/4AH/////////+AHgAAHwAAAPgAf/gA3/////////wAAAAA+AAAA8AB/8AG/////////+BAAAAGAAAAHgAH/gA3/////////4IAAAAAAAAA8AA/+EAf/////////BAAAAAAAAAOAAH/8AH/////////wAAAAAAAAABwAAP/wN/////////8AAAAAAAAAAcAAI5+A//////////AAAAAAAACw/AAAH34A/////////4AAAAAAAAf/IAAB/mQB/////////AAAAAAAAD/4AAAn8AA/////////AAAAAAAAAH+AAAAfwEB////////wAAAAAADAAP4AAAD4AAP///////8AAAAACB8AA/AAAAfACB////////gAAA8H//kAB4AAAC4AAB//////AgAAD/3///gACAAAADgAAp/D/93wAAAf/////4AAAAAAAAAAAH4H+A4AAAP/////+AAAAAAAAgAAYfAfwCAAAH//////wAAAAAAAAAACAABgAIAAB///////AAIAAAAAAAAAAAAAHAAB///////8AAAAAAAAAAAAAAAA8AAf///////gAAAAAAAOACAAAAIHwIH///////8AAAAAAAB/wAAAA+A///////////gAAAAAAAAfgAAAfwH//////////8AAAAAAAAAAAAAD4A///////////AAAAAAAAAAAAAAOAH//////////wAAAAAAAAAAAAAAAA//////////8AAAAAAAAAAAAAAAAP//////////AAAAAAAAAAAAAAAAB//////////8AAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAf//////////+AAAAAAAAAAAAAAAH///////////8AAAAAAAAAAAAAAA////////////4gAAAADgAAAAAAAH/////////////wAAAD/AAAAAAAB//////////////AAAB/8AAAAAAAP//////////////AAAf/gAAAAAAB//////////////4AAH//gAAAAAAP//////////////AAA///wAAAAAD//////////////8AAH///AAAAAAf//////////////gAA////4AA/AH///////////////AAD////4AfwB////////////////wAf////8H///////////////////gH/////7////////////////////A//////////////////////////8P/////////////////////////////////////////////////////////////////',
};
