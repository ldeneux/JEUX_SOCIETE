/**
 * ELDORIA : LES ROYAUMES BRISÉS — contenu du jeu (fiche projet gameplay v1).
 * Les valeurs chiffrées sont des valeurs de départ à équilibrer par les tests (cf. fiche §17).
 */

export type TypeCarte = 'Unité' | 'Héros' | 'Relique' | 'Réaction' | 'Piège' | 'Intrigue' | 'Événement';
export type Rarete = 'C' | 'R' | 'L';

export interface CarteDef {
  id: string;
  faction: string;
  nom: string;
  type: TypeCarte;
  cout: number;
  puiss: number | null;
  rar: Rarete;
  texte: string;
  tags: string[];
}

export interface FactionDef {
  id: string;
  nom: string;
  seigneur: string;
  passif: string;
  ambition: string;
  couleur: string;
}

export const FACTIONS: FactionDef[] = [
  { id: 'aurelia', nom: 'Aurelia', seigneur: 'Roi-Régent Alaric', passif: 'Vos Unités en garnison gagnent +1 Puissance.', ambition: 'Domination', couleur: '#2b52b8' },
  { id: 'drakhar', nom: 'Drakhar', seigneur: 'Empereur Vorgath', passif: 'Vos Dragons coûtent 1 énergie de moins (minimum 1).', ambition: 'Renaissance', couleur: '#a3241a' },
  { id: 'sylvaris', nom: 'Sylvaris', seigneur: 'Dame Elenwë', passif: 'Quand vous réussissez l’exploration d’une Ruine ou d’un Sanctuaire, piochez 1 carte.', ambition: 'Survie', couleur: '#12805a' },
  { id: 'karadorn', nom: 'Karadorn', seigneur: 'Maître-Forgeron Thrain', passif: 'Vos Reliques coûtent 1 énergie de moins (minimum 1).', ambition: 'Richesse', couleur: '#946033' },
  { id: 'nocthyr', nom: 'Nocthyr', seigneur: 'Archi-Liche Mordrath', passif: 'Une fois par Âge, remettez en main une Unité de votre défausse.', ambition: 'Connaissance interdite', couleur: '#43286b' },
];

const FACTION_DE: Record<string, string> = { A: 'aurelia', D: 'drakhar', S: 'sylvaris', K: 'karadorn', N: 'nocthyr' };
const k = (id: string, nom: string, type: TypeCarte, cout: number, puiss: number | null, rar: Rarete, texte: string, tags: string[] = []): CarteDef =>
  ({ id, faction: FACTION_DE[id[0]], nom, type, cout, puiss, rar, texte, tags });

export const CARTES_LISTE: CarteDef[] = [
  // ---------------------------------------------------------------- Aurelia
  k('A01', 'Écuyer', 'Unité', 1, 1, 'C', 'Si défaussé, piochez 1 carte.'),
  k('A02', 'Fantassin du Royaume', 'Unité', 2, 3, 'C', '+1 Puissance en défense.'),
  k('A03', 'Archer Royal', 'Unité', 2, 2, 'C', 'En défense, l’attaquant perd 1 Puissance.'),
  k('A04', 'Chevalier', 'Unité', 2, 3, 'C', 'Aucun effet.'),
  k('A05', 'Garde Royal', 'Unité', 3, 3, 'C', 'Garnison : +2 Puissance à la province.'),
  k('A06', 'Cavalier Lourd', 'Unité', 4, 6, 'R', '+1 Puissance si vous contrôlez 3 provinces ou plus.'),
  k('A07', 'Bâtisseur', 'Unité', 2, 1, 'C', 'Engagé dans une conquête réussie : piochez 1 carte.'),
  k('A08', 'Capitaine de la Garde', 'Unité', 3, 4, 'R', 'Vos autres Unités en garnison gagnent +1 Puissance.'),
  k('A09', 'Sire Roland', 'Héros', 4, 5, 'R', 'Vos autres Unités engagées avec lui gagnent +1 Puissance.'),
  k('A10', 'Reine Éliane', 'Héros', 6, 5, 'L', 'Début de tour : +1 énergie par tranche de 3 provinces contrôlées.'),
  k('A11', 'Épée du Serment', 'Relique', 3, null, 'C', 'Équipe : +2 Puissance.'),
  k('A12', 'Étendard d’Aurelia', 'Relique', 4, null, 'R', 'Vos Unités gagnent +1 Puissance en défense.'),
  k('A13', 'Rempart', 'Réaction', 3, null, 'C', 'Défense : +3 Puissance à la garnison attaquée.'),
  k('A14', 'Contre-attaque', 'Réaction', 2, null, 'C', 'Défense : si l’attaquant échoue, piochez 1 carte et gagnez 1 énergie.'),
  k('A15', 'Fosse Royale', 'Piège', 2, null, 'C', 'Sur une de vos provinces : les Unités qui l’attaquent perdent 2 Puissance.'),
  k('A16', 'Décret Royal', 'Intrigue', 2, null, 'C', 'Désignez un Lieu : personne d’autre ne peut l’attaquer jusqu’à votre prochain tour.'),
  k('A17', 'Ambassade', 'Intrigue', 2, null, 'C', 'Proposez un Pacte ; si accepté, chacun pioche 2 cartes au lieu de 1.'),
  k('A18', 'Impôt Royal', 'Intrigue', 3, null, 'R', 'Chaque adversaire avec moins de provinces que vous perd 1 énergie de réserve.'),
  k('A19', 'Levée en Masse', 'Événement', 3, null, 'R', 'Mettez en jeu 2 Unités de coût 2 ou moins de votre main, gratuitement.'),
  k('A20', 'Croisade Royale', 'Événement', 6, null, 'L', 'Ce tour, toutes vos Unités gagnent +2 Puissance.'),
  // ---------------------------------------------------------------- Drakhar
  k('D01', 'Kobold Pillard', 'Unité', 1, 1, 'C', 'Frénésie : +2 Puissance quand il attaque un joueur.'),
  k('D02', 'Guerrier Écailleux', 'Unité', 2, 3, 'C', '+1 Puissance contre les provinces de joueurs.'),
  k('D03', 'Archer Draconique', 'Unité', 2, 2, 'C', 'Quand engagé, épuisez une Unité adverse de Puissance 2 ou moins.'),
  k('D04', 'Berserker', 'Unité', 3, 5, 'C', 'Épuisé après chaque engagement, même réussi.'),
  k('D05', 'Chevaucheur de Wyverne', 'Unité', 3, 4, 'C', 'Volant : immunisé aux Pièges.'),
  k('D06', 'Forgeron de Flamme', 'Unité', 2, 1, 'C', 'Sacrifice : une Unité engagée gagne +3 Puissance.'),
  k('D07', 'Dragonnet', 'Unité', 3, 4, 'R', 'Dragon. +1 Puissance au début de chaque Âge (max 7).', ['dragon']),
  k('D08', 'Wyverne Ancienne', 'Unité', 5, 7, 'R', 'Dragon. Quand elle conquiert un Lieu, un adversaire défausse 1 carte.', ['dragon']),
  k('D09', 'Général Kargash', 'Héros', 4, 5, 'R', 'Vos Unités engagées avec lui gagnent +1 Puissance en attaque.'),
  k('D10', 'Ignarax, Dragon Rouge', 'Héros', 7, 9, 'L', 'Dragon. Quand engagé, chaque adversaire défausse 1 carte.', ['dragon']),
  k('D11', 'Lame Draconique', 'Relique', 3, null, 'C', 'Équipe : +2 Puissance (+3 si Dragon).'),
  k('D12', 'Œuf d’Aetherion', 'Relique', 4, null, 'R', 'Début d’Âge : défaussez-le pour mettre en jeu un Dragonnet de votre deck, gratuitement.'),
  k('D13', 'Souffle de Dragon', 'Réaction', 3, null, 'C', 'Défaussez une Unité adverse engagée de Puissance 3 ou moins.'),
  k('D14', 'Embuscade Draconique', 'Piège', 2, null, 'C', 'Sur un Lieu : -3 Puissance aux Unités adverses qui s’y engagent.'),
  k('D15', 'Feu de Barrage', 'Réaction', 1, null, 'C', 'Défense : une Unité adverse en attaque perd 2 Puissance.'),
  k('D16', 'Pillage', 'Intrigue', 2, null, 'C', 'Après une attaque réussie contre un joueur, volez-lui 1 carte au hasard.'),
  k('D17', 'Racket', 'Intrigue', 2, null, 'C', 'Volez 1 énergie de réserve à un joueur.'),
  k('D18', 'Marque de Guerre', 'Intrigue', 3, null, 'R', 'Désignez un joueur : vos Unités gagnent +1 Puissance contre lui jusqu’au prochain Âge.'),
  k('D19', 'Pluie de Feu', 'Événement', 4, null, 'R', 'Toutes les garnisons adverses perdent 2 Puissance ce tour.'),
  k('D20', 'Réveil des Dragons', 'Événement', 6, null, 'L', 'Mettez en jeu jusqu’à 2 Dragons de votre main, gratuitement.'),
  // ---------------------------------------------------------------- Sylvaris
  k('S01', 'Éclaireur Elfe', 'Unité', 1, 1, 'C', 'Quand engagé, regardez le prochain Lieu de la pioche.'),
  k('S02', 'Archère Sylvestre', 'Unité', 2, 3, 'C', '+1 Puissance en défense.'),
  k('S03', 'Esprit des Bois', 'Unité', 2, 2, 'C', 'Ne peut pas être ciblé par les Réactions adverses.'),
  k('S04', 'Druide', 'Unité', 2, 1, 'C', 'Quand engagé, piochez 1 carte.'),
  k('S05', 'Gardien Ent', 'Unité', 4, 5, 'C', 'Garnison : +2 Puissance à la province.'),
  k('S06', 'Loup Spectral', 'Unité', 2, 3, 'C', 'Si une de vos provinces est attaquée, il rejoint sa garnison gratuitement.'),
  k('S07', 'Chasseuse de Cristaux', 'Unité', 3, 3, 'R', '+2 Puissance sur un Lieu à cristal.'),
  k('S08', 'Arbre-Mère', 'Unité', 5, 6, 'R', 'En jeu : les Intrigues ciblant vos cristaux coûtent +1.'),
  k('S09', 'Eryndor, Archer-Roi', 'Héros', 4, 4, 'R', 'Quand engagé : +1 Puissance ou piochez 1 carte (au choix).'),
  k('S10', 'Esprit de la Forêt-Mère', 'Héros', 6, 7, 'L', 'Après une exploration réussie, récupérez 1 carte de votre défausse.'),
  k('S11', 'Arc de Lierre', 'Relique', 2, null, 'C', 'Équipe : +2 Puissance en défense.'),
  k('S12', 'Graine d’Aetherion', 'Relique', 3, null, 'R', 'Début d’Âge : piochez 1 carte ; +1 énergie en réserve si vous possédez un cristal.'),
  k('S13', 'Brume Trompeuse', 'Réaction', 3, null, 'C', 'Renvoyez en main une Unité adverse engagée.'),
  k('S14', 'Ronces Vivantes', 'Piège', 2, null, 'C', 'Sur un Lieu : la première Unité adverse qui s’y engage est épuisée et ne compte pas.'),
  k('S15', 'Esquive Sylvestre', 'Réaction', 1, null, 'C', 'Défense : une Unité de la garnison échappe à la défausse.'),
  k('S16', 'Chuchotement des Arbres', 'Intrigue', 2, null, 'C', 'Regardez la main d’un adversaire.'),
  k('S17', 'Pacte Naturel', 'Intrigue', 2, null, 'C', 'Proposez un Pacte de 2 Âges ; chaque partie pioche 1 carte.'),
  k('S18', 'Racines Voleuses', 'Intrigue', 3, null, 'R', 'Volez une Relique non équipée à un adversaire.'),
  k('S19', 'Renaissance', 'Événement', 4, null, 'R', 'Remettez 3 cartes de votre défausse dans votre main.'),
  k('S20', 'Éveil de la Forêt', 'Événement', 6, null, 'L', 'Vos provinces gagnent +3 de garnison jusqu’au prochain Âge ; piochez 2.'),
  // ---------------------------------------------------------------- Karadorn
  k('K01', 'Mineur', 'Unité', 1, 1, 'C', 'Quand engagé, gagnez 1 énergie en réserve (max 2).'),
  k('K02', 'Guerrier Nain', 'Unité', 2, 3, 'C', 'Garnison : +1 Puissance.'),
  k('K03', 'Chasseur de Dragons', 'Unité', 2, 2, 'C', '+3 Puissance contre les Dragons.'),
  k('K04', 'Gardien de Forge', 'Unité', 3, 3, 'C', 'Garnison : vos Reliques ne peuvent pas être volées.'),
  k('K05', 'Marteleur', 'Unité', 3, 4, 'C', 'Garnison : +2 Puissance à la province.'),
  k('K06', 'Golem de Pierre', 'Unité', 4, 6, 'R', 'Jamais défaussé par un échec d’exploration.'),
  k('K07', 'Ingénieur de Siège', 'Unité', 3, 2, 'R', 'Quand engagé : réduisez de 2 la Difficulté du Lieu ou la Défense de la garnison attaquée.'),
  k('K08', 'Forgeron Runique', 'Unité', 2, 1, 'C', 'Quand vous jouez une Relique, piochez 1 carte.'),
  k('K09', 'Brann Marteau-d’Or', 'Héros', 4, 5, 'R', 'Équipé d’une Relique : +3 Puissance.'),
  k('K10', 'Durgan, Roi sous la Montagne', 'Héros', 7, 6, 'L', 'Vos Reliques sont protégées du Vol ; vos garnisons gagnent +2.'),
  k('K11', 'Armure de Mithril', 'Relique', 3, null, 'C', 'Équipe : +2 Puissance en défense ; ne peut pas être volée.'),
  k('K12', 'Forge d’Aetherion', 'Relique', 5, null, 'R', 'Début d’Âge : prenez en main une Relique de votre deck.'),
  k('K13', 'Porte de Fer', 'Réaction', 3, null, 'C', 'Défense : +4 Puissance à la garnison attaquée.'),
  k('K14', 'Piège à Pointes', 'Piège', 2, null, 'C', 'Sur une province : si l’attaque échoue, défaussez l’Unité adverse la plus forte engagée.'),
  k('K15', 'Contre-Rune', 'Réaction', 2, null, 'C', 'Annulez une Intrigue jouée contre vous.'),
  k('K16', 'Marché Noir', 'Intrigue', 2, null, 'C', 'Échangez une Relique avec un joueur consentant ; chacun pioche 1.'),
  k('K17', 'Commerce de Cristaux', 'Intrigue', 3, null, 'C', 'Échange de cristal 1 contre 1 avec un joueur consentant ; chacun gagne 1 énergie.'),
  k('K18', 'Prélèvement', 'Intrigue', 3, null, 'R', 'Gagnez 1 énergie par Relique adverse en jeu (max 3).'),
  k('K19', 'Fortification', 'Événement', 3, null, 'R', 'Vos garnisons gagnent +3 jusqu’au prochain tour adverse.'),
  k('K20', 'Chef-d’œuvre', 'Événement', 5, null, 'L', 'Mettez en jeu gratuitement une Relique de votre deck, équipée à une Unité ; piochez 2.'),
  // ---------------------------------------------------------------- Nocthyr
  k('N01', 'Squelette', 'Unité', 1, 1, 'C', 'Si défaussé, remettez-le en main (une fois par tour).'),
  k('N02', 'Voleur d’Ombre', 'Unité', 2, 2, 'C', 'Engagé avec succès : volez 1 énergie de réserve à un adversaire.'),
  k('N03', 'Nécromancien', 'Unité', 3, 2, 'C', 'Quand engagé : remettez en main une Unité de coût 2 ou moins de votre défausse.'),
  k('N04', 'Goule', 'Unité', 2, 3, 'C', 'Quand elle défausse une Unité adverse, gagnez 1 énergie.'),
  k('N05', 'Chevalier Mort', 'Unité', 3, 4, 'C', 'Ne peut pas être épuisé par les effets adverses.'),
  k('N06', 'Spectre', 'Unité', 3, 3, 'C', 'Quand engagé, révélez tous les Pièges adverses sur ce Lieu.'),
  k('N07', 'Vampire Mage', 'Unité', 4, 5, 'R', 'Quand engagé : une Unité adverse engagée perd 2 Puissance.'),
  k('N08', 'Dragon Squelette', 'Unité', 6, 8, 'R', 'Dragon. Si défaussé, payez 2 pour le remettre en main.', ['dragon']),
  k('N09', 'Vael, Sorcier-Espion', 'Héros', 3, 3, 'R', 'Quand engagé : regardez la main d’un adversaire et défaussez-en 1 carte.'),
  k('N10', 'Nyssara, Reine des Ombres', 'Héros', 6, 6, 'L', 'Une fois par Âge, remettez en jeu une Unité de coût 4 ou moins de votre défausse.'),
  k('N11', 'Dague Empoisonnée', 'Relique', 2, null, 'C', 'Équipe : +2 Puissance ; si l’Unité est défaussée, piochez 1 carte.'),
  k('N12', 'Grimoire Interdit', 'Relique', 4, null, 'R', 'Début d’Âge : regardez les 3 premières cartes de votre deck, prenez-en 1 en main.'),
  k('N13', 'Contresort', 'Réaction', 2, null, 'C', 'Annulez une Réaction ou un Événement adverse.'),
  k('N14', 'Rituel Piégé', 'Piège', 3, null, 'C', 'Sur un Lieu : la première Unité adverse de coût 3 ou moins qui s’y engage est défaussée.'),
  k('N15', 'Drain de Vie', 'Réaction', 2, null, 'C', 'Une Unité adverse engagée perd 3 Puissance ; gagnez 1 énergie.'),
  k('N16', 'Vol à la Tire', 'Intrigue', 2, null, 'C', 'Volez 1 carte au hasard dans la main d’un adversaire.'),
  k('N17', 'Corruption', 'Intrigue', 3, null, 'C', 'Prenez le contrôle d’une Unité adverse de coût 2 ou moins jusqu’à la fin de l’Âge.'),
  k('N18', 'Vol de Cristal', 'Intrigue', 4, null, 'R', 'Volez un cristal à un joueur qui en possède 2 ou plus ; coût -1 si c’est le Porteur.'),
  k('N19', 'Nuit Éternelle', 'Événement', 3, null, 'R', 'Ce tour, les Réactions adverses coûtent +2.'),
  k('N20', 'Armée des Morts', 'Événement', 6, null, 'L', 'Remettez en jeu jusqu’à 3 Unités de votre défausse.'),
  // Dragon Sauvage : gagné en conquérant un Repaire (n'appartient à aucun deck)
  { id: 'X01', faction: 'neutre', nom: 'Dragon Sauvage', type: 'Unité', cout: 0, puiss: 5, rar: 'C', texte: 'Dragon. Gagné en conquérant un Repaire.', tags: ['dragon'] },
];

export const CARTES: Record<string, CarteDef> = Object.fromEntries(CARTES_LISTE.map((c) => [c.id, c]));
export const estDragon = (id: string) => CARTES[id].tags.includes('dragon');
export const cartesDeFaction = (f: string) => CARTES_LISTE.filter((c) => c.faction === f);

/** Deck de 50 : 3 exemplaires par commune, 2 par rare, 1 par légendaire. */
export function deckDe(faction: string): string[] {
  return cartesDeFaction(faction).flatMap((c) => Array.from({ length: c.rar === 'C' ? 3 : c.rar === 'R' ? 2 : 1 }, () => c.id));
}

// ---------------------------------------------------------------- Lieux

export type TypeLieu = 'province' | 'sanctuaire' | 'ruine' | 'repaire' | 'cristal';
export interface LieuDef { id: string; nom: string; type: TypeLieu; diff: number; cristal?: string }

const L = (id: string, nom: string, type: TypeLieu, diff: number): LieuDef => ({ id, nom, type, diff });

export const LIEUX_ORDINAIRES: LieuDef[] = [
  L('plaines', 'Plaines d’Aurelia', 'province', 4), L('foret', 'Forêt Murmurante', 'province', 4), L('collines', 'Collines de Brume', 'province', 4),
  L('vallee', 'Vallée des Rois', 'province', 5), L('port', 'Port de Lunemer', 'province', 5), L('marais', 'Marais Noirs', 'province', 5),
  L('oasis', 'Oasis de Zahara', 'province', 5), L('steppes', 'Steppes Écarlates', 'province', 5),
  L('forteresse', 'Forteresse du Nord', 'province', 6), L('fjords', 'Fjords de Skornheim', 'province', 6),
  L('autel', 'Autel du Crépuscule', 'sanctuaire', 4), L('source', 'Source Murmurante', 'sanctuaire', 4),
  L('bosquet', 'Bosquet Sacré', 'sanctuaire', 5), L('chapelle', 'Chapelle de l’Aube', 'sanctuaire', 5),
  L('crypte', 'Crypte Oubliée', 'ruine', 5), L('forgeab', 'Forge Abandonnée', 'ruine', 5),
  L('cite', 'Cité Engloutie', 'ruine', 6), L('biblio', 'Bibliothèque Brisée', 'ruine', 6),
  L('wyverne', 'Aire de la Wyverne', 'repaire', 6), L('wyrm', 'Caverne du Wyrm', 'repaire', 7),
];

export interface CristalDef {
  id: string; nom: string; palier: 1 | 2 | 3 | 4; prestige: number; lieu: string; diff: number; condition: string; pouvoir: string;
}

export const CRISTAUX: CristalDef[] = [
  { id: 'forge', nom: 'Cristal de Forge', palier: 1, prestige: 1, lieu: 'Mine d’Orrun', diff: 5, condition: '—', pouvoir: 'Vos Reliques équipées gagnent +1 Puissance.' },
  { id: 'vie', nom: 'Cristal de Vie', palier: 1, prestige: 1, lieu: 'Source de Vie', diff: 5, condition: '—', pouvoir: 'Début d’Âge : piochez 1 carte.' },
  { id: 'mers', nom: 'Cristal des Mers', palier: 1, prestige: 1, lieu: 'Récif des Léviathans', diff: 6, condition: '—', pouvoir: 'Vos Unités ignorent les Pièges adverses.' },
  { id: 'lune', nom: 'Cristal de Lune', palier: 2, prestige: 2, lieu: 'Temple de la Lune', diff: 7, condition: 'Âges pairs uniquement', pouvoir: 'Vos Intrigues coûtent 1 de moins.' },
  { id: 'tempetes', nom: 'Cristal des Tempêtes', palier: 2, prestige: 2, lieu: 'Col des Tempêtes', diff: 7, condition: 'Toutes les Unités engagées sont épuisées ensuite, même en cas de réussite', pouvoir: 'Une fois par Âge : +3 Puissance à une Unité engagée.' },
  { id: 'soleil', nom: 'Cristal du Soleil', palier: 2, prestige: 2, lieu: 'Temple Solaire', diff: 7, condition: 'Impossible si vous avez joué une Intrigue ce tour', pouvoir: 'Vos garnisons gagnent +2 Puissance.' },
  { id: 'secrets', nom: 'Cristal des Secrets', palier: 2, prestige: 2, lieu: 'Tour des Mages', diff: 8, condition: 'Il faut avoir joué une Intrigue ce tour', pouvoir: 'Début d’Âge : regardez la main d’un adversaire.' },
  { id: 'ancetres', nom: 'Cristal des Ancêtres', palier: 3, prestige: 3, lieu: 'Tombeaux des Ancêtres', diff: 8, condition: 'Engager au moins 1 Héros', pouvoir: 'Vos Héros coûtent 1 de moins ; une fois par Âge, remettez un Héros défaussé en main.' },
  { id: 'dragon', nom: 'Cristal du Dragon', palier: 3, prestige: 3, lieu: 'Col du Dragon Rouge', diff: 9, condition: '— (Difficulté 6 si vous contrôlez un Dragon)', pouvoir: 'Vos Dragons gagnent +2 Puissance.' },
  { id: 'roi', nom: 'Cristal du Roi', palier: 3, prestige: 3, lieu: 'Le Trône', diff: 9, condition: 'Contrôler au moins 3 provinces', pouvoir: 'Début de tour : +1 énergie.' },
  { id: 'destinee', nom: 'Cristal de Destinée', palier: 4, prestige: 4, lieu: 'Observatoire des Destins', diff: 10, condition: '—', pouvoir: 'Une fois par Âge : regardez la prochaine carte Fléau, vous pouvez la remettre dessous.' },
  { id: 'origine', nom: 'Cristal d’Origine', palier: 4, prestige: 4, lieu: 'Ruines d’Aetherion', diff: 12, condition: 'Au moins 5 autres cristaux déjà conquis', pouvoir: 'Début d’Âge : +1 énergie en réserve ; départage les égalités au décompte.' },
];
export const CRISTAL_PAR_ID = Object.fromEntries(CRISTAUX.map((c) => [c.id, c])) as Record<string, CristalDef>;

/** Le Lieu à cristal est identifié par `c_<cristal>` dans la pioche de Lieux. */
export const LIEUX_CRISTAL: LieuDef[] = CRISTAUX.map((c) => ({ id: `c_${c.id}`, nom: c.lieu, type: 'cristal' as const, diff: c.diff, cristal: c.id }));
export const LIEUX: Record<string, LieuDef> = Object.fromEntries([...LIEUX_ORDINAIRES, ...LIEUX_CRISTAL].map((l) => [l.id, l]));

// ---------------------------------------------------------------- Objectifs secrets

export interface ObjectifDef { id: string; nom: string; cat: string; accompli: string; moitie: string }
const O = (id: string, nom: string, cat: string, accompli: string, moitie: string): ObjectifDef => ({ id, nom, cat, accompli, moitie });

export const OBJECTIFS: ObjectifDef[] = [
  O('O01', 'Seigneur des Provinces', 'Conquête', 'Contrôler 6 provinces', '3 provinces'),
  O('O02', 'Le Trône', 'Conquête', 'Posséder le Cristal du Roi', '—'),
  O('O03', 'Forteresse', 'Conquête', '3 provinces avec garnison de Puissance 5 ou plus', '2 provinces'),
  O('O04', 'Conquérant', 'Conquête', 'Réussir 4 attaques contre des provinces de joueurs (cumul)', '2'),
  O('O05', 'Rempart', 'Conquête', 'Ne perdre aucune province et finir avec 2 ou plus', 'Perdre une seule province'),
  O('O06', 'Explorateur', 'Exploration', 'Réussir l’exploration de 8 Lieux (cumul)', '4'),
  O('O07', 'Chasseur de ruines', 'Exploration', 'Conquérir 3 Ruines (cumul)', '2'),
  O('O08', 'Pèlerin', 'Exploration', 'Conquérir 3 Sanctuaires (cumul)', '2'),
  O('O09', 'Pisteur de cristaux', 'Exploration', 'Conquérir 3 Lieux à cristal (cumul)', '2'),
  O('O10', 'Collectionneur', 'Collection', 'Cristaux d’une valeur totale de 6 prestige ou plus', '3'),
  O('O11', 'Maître des Reliques', 'Collection', '3 Reliques en jeu', '2'),
  O('O12', 'Gardien des Fragments', 'Collection', 'Finir avec 3 cristaux', '2'),
  O('O13', 'Arsenal', 'Collection', '6 Unités en jeu', '4'),
  O('O14', 'Seigneur des Dragons', 'Dragons', 'Contrôler 2 Dragons', '1'),
  O('O15', 'Dompteur', 'Dragons', 'Conquérir 2 Repaires (cumul)', '1'),
  O('O16', 'Diplomate', 'Diplomatie', 'Conclure 3 Pactes (cumul)', '2'),
  O('O17', 'Éminence grise', 'Intrigue', 'Jouer 6 Intrigues (cumul)', '3'),
  O('O18', 'Voleur de génie', 'Intrigue', 'Réussir 4 effets de vol (cumul)', '2'),
  O('O19', 'Purificateur', 'Défense du monde', 'Conquérir 2 Lieux corrompus (cumul)', '1'),
  O('O20', 'Défenseur du Monde', 'Défense du monde', 'Meilleur contributeur contre Nihilrax', 'Deuxième contributeur'),
];
export const OBJECTIF_PAR_ID = Object.fromEntries(OBJECTIFS.map((o) => [o.id, o])) as Record<string, ObjectifDef>;

// ---------------------------------------------------------------- Fléaux (Nihilrax)

export interface FleauDef { id: string; acte: 1 | 2 | 3; nom: string; texte: string }
export const FLEAUX: FleauDef[] = [
  { id: 'F01', acte: 1, nom: 'Brume d’Ombre', texte: 'Les Lieux révélés gagnent +1 Difficulté jusqu’au prochain Âge.' },
  { id: 'F02', acte: 1, nom: 'Cauchemars', texte: 'Chaque joueur défausse 1 carte au hasard.' },
  { id: 'F03', acte: 1, nom: 'Famine', texte: 'Chaque joueur perd 1 énergie de réserve.' },
  { id: 'F04', acte: 2, nom: 'Horde Noire', texte: 'Une Horde (Puissance 4) attaque la province du joueur qui en contrôle le plus.' },
  { id: 'F05', acte: 2, nom: 'Lieu Corrompu', texte: 'Un Lieu révélé gagne +3 Difficulté ; qui le conquiert gagne +1 prestige.' },
  { id: 'F06', acte: 2, nom: 'Pillards de l’Ombre', texte: 'Chaque joueur défausse une Relique non équipée ou paie 2 énergie.' },
  { id: 'F07', acte: 3, nom: 'Le Dévoreur traque', texte: 'Le Porteur doit défendre un cristal contre Puissance 7, sinon il le perd.' },
  { id: 'F08', acte: 3, nom: 'Éclipse', texte: 'Les Réactions coûtent +1 pour tous jusqu’au prochain Âge ; les Pièges sont révélés.' },
  { id: 'F09', acte: 3, nom: 'Armée des Ombres', texte: 'Une Horde (Puissance 6) attaque la province la plus faiblement gardée.' },
];
export const FLEAU_PAR_ID = Object.fromEntries(FLEAUX.map((f) => [f.id, f])) as Record<string, FleauDef>;

// ---------------------------------------------------------------- Paramètres (fiche §3)

/** Cycles et nombre de tours selon le nombre de joueurs. */
export const PARTIE_PAR_JOUEURS: Record<number, { cycles: number; ages: number }> = {
  2: { cycles: 30, ages: 10 }, 3: { cycles: 21, ages: 7 }, 4: { cycles: 15, ages: 5 }, 5: { cycles: 12, ages: 4 },
};
export const PALIERS_TOURS: Record<number, number> = { 1: 1, 2: 16, 3: 31, 4: 46 };
export const COULEUR_FACTION: Record<string, string> = Object.fromEntries(FACTIONS.map((f) => [f.id, f.couleur]));
