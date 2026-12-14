/**
 * Fiches de présentation des navires (écran « Rôles » → onglet Bataille navale).
 * Les CHIFFRES (PV, allure, torpilles…) viennent de `parametres.ts` : ici, seulement les textes et les ressources visuelles.
 */
import type { Classe } from './parametres';

export interface NavireInfo {
  code: Classe;
  /** Rôle tactique en une ligne de texte libre. */
  resume: string;
  /** Pouvoir spécial (ou limite actuelle). */
  special: string;
  /** Image de rendu du modèle 3D (dossier public) — absente : on affiche la silhouette vectorielle. */
  image?: string;
  /** Modèle 3D (GLB optimisé : Draco + WebP) prêt pour la future console 3D. */
  glb?: string;
  /** `glb` = vrai modèle 3D fourni ; `provisoire` = pas encore de modèle 3D. */
  modele: 'glb' | 'provisoire';
}

export const FLOTTE_INFO: Record<Classe, NavireInfo> = {
  cuirasse: {
    code: 'cuirasse',
    resume: 'Peu de torpilles, mais très puissantes : un seul tir bien placé peut renverser une bataille. Lent, il a besoin d’escorte.',
    special: 'Aucun pouvoir : la puissance brute. Navire principal (au choix avec le porte-avions).',
    modele: 'provisoire',
  },
  porte_avions: {
    code: 'porte_avions',
    resume: 'Navire principal alternatif : très résistant, il frappe fort mais c’est la cible la plus précieuse du camp. Ne le laissez jamais seul.',
    special: 'Frappe aérienne et reconnaissance prévues (non codées pour l’instant : chiffres provisoires).',
    image: '/bataille/navires/porte_avions.webp',
    glb: '/bataille/modeles/porte_avions.glb',
    modele: 'glb',
  },
  destroyer: {
    code: 'destroyer',
    resume: 'Escorte lourde rapide et robuste : il protège le navire principal et traque les éclaireurs adverses.',
    special: 'Défense antiaérienne et artillerie prévues (non codées : chiffres provisoires).',
    image: '/bataille/navires/destroyer.webp',
    glb: '/bataille/modeles/destroyer.glb',
    modele: 'glb',
  },
  fregate: {
    code: 'fregate',
    resume: 'Le bon compromis entre vitesse, puissance et résistance : on la trouve partout où il faut boucher un trou.',
    special: 'Aucun pouvoir : polyvalence.',
    modele: 'provisoire',
  },
  eclaireur: {
    code: 'eclaireur',
    resume: 'Très rapide et plein de torpilles, mais 65 PV seulement : il harcèle, repère et sert d’appât. À ne pas laisser toucher.',
    special: 'Aucun pouvoir : la vitesse.',
    modele: 'provisoire',
  },
  soutien: {
    code: 'soutien',
    resume: 'Le navire d’appui : il ravitaille les alliés proches et étend la détection. Fragile et précieux, il se protège.',
    special: 'Sonar (révèle les furtifs dans un rayon de 20 cases) et ravitaillement des alliés à l’arrêt.',
    image: '/bataille/navires/soutien.webp',
    glb: '/bataille/modeles/soutien.glb',
    modele: 'glb',
  },
  amphibie: {
    code: 'amphibie',
    resume: 'Grande coque robuste qui encaisse : pensée pour les côtes, les hélicoptères et l’assaut.',
    special: 'Assaut amphibie prévu (non codé : chiffres provisoires).',
    modele: 'provisoire',
  },
  sous_marin: {
    code: 'sous_marin',
    resume: 'Discret et mortel : peu de PV, beaucoup de torpilles. Il frappe depuis l’ombre mais ne survit pas à une détection.',
    special: 'Furtivité et écoute passive prévues (non codées : chiffres provisoires).',
    modele: 'provisoire',
  },
};

/** Ordre d’affichage : navires principaux d’abord, puis les légers du plus lourd au plus léger. */
export const ORDRE_FLOTTE: Classe[] = ['cuirasse', 'porte_avions', 'destroyer', 'fregate', 'amphibie', 'sous_marin', 'soutien', 'eclaireur'];
