/* eslint-disable */
/**
 * Données du diaporama « Loups-Garous : Édition Ravensburg », extraites de src/lib/jeux/loupgarou/roles.ts et roles-info.ts.
 * Fichier généré : il rend le module « Règle du jeu » autonome (aucun import du jeu). À régénérer si les rôles changent.
 */
export interface RoleCarte { code: string; nom: string; camp: string; min: number; resume: string; image: string }

export const ROLES: RoleCarte[] = [
  {"code":"villageois","nom":"Villageois","camp":"Village","min":4,"resume":"Aucun pouvoir, mais ta voix compte. Observe, débats, vote.","image":"/ravensburg/mini/villageois.webp"},
  {"code":"loup_garou","nom":"Loup-garou","camp":"Loups-garous","min":4,"resume":"Chaque nuit, la meute dévore un habitant. Reste discret le jour.","image":"/ravensburg/mini/loup_garou.webp"},
  {"code":"voyante","nom":"Voyante","camp":"Village","min":6,"resume":"Chaque nuit, découvre le véritable rôle d’un joueur.","image":"/ravensburg/mini/voyante.webp"},
  {"code":"medium","nom":"Médium","camp":"Village","min":8,"resume":"Une fois dans la partie, interroge un défunt : tu apprends son rôle.","image":"/ravensburg/mini/medium.webp"},
  {"code":"petite_fille","nom":"Petite Fille","camp":"Village","min":7,"resume":"Tu captes des fragments du chat des loups, mais à moitié effacés.","image":"/ravensburg/mini/petite_fille.webp"},
  {"code":"renard","nom":"Renard","camp":"Village","min":8,"resume":"Flaire un joueur et ses deux voisins : y a-t-il un loup parmi eux ? Sans loup, ton flair s’éteint.","image":"/ravensburg/mini/renard.webp"},
  {"code":"montreur_ours","nom":"Montreur d’ours","camp":"Village","min":8,"resume":"Chaque matin, ton ours grogne si l’un de tes voisins vivants est un loup.","image":"/ravensburg/mini/montreur_ours.webp"},
  {"code":"corbeau","nom":"Corbeau","camp":"Village","min":8,"resume":"Chaque nuit, désigne un joueur : il aura 2 votes contre lui au prochain vote.","image":"/ravensburg/mini/corbeau.webp"},
  {"code":"juge","nom":"Juge","camp":"Village","min":9,"resume":"Une fois, impose un second vote le jour même.","image":"/ravensburg/mini/juge.webp"},
  {"code":"salvateur","nom":"Salvateur","camp":"Village","min":8,"resume":"Chaque nuit, protège un joueur des loups. Jamais le même deux nuits de suite.","image":"/ravensburg/mini/salvateur.webp"},
  {"code":"ancien","nom":"Ancien","camp":"Village","min":7,"resume":"Tu survis à la première attaque des loups.","image":"/ravensburg/mini/ancien.webp"},
  {"code":"idiot","nom":"Idiot du village","camp":"Village","min":7,"resume":"Si le village te vote, tu es gracié… mais tu perds ton droit de vote.","image":"/ravensburg/mini/idiot.webp"},
  {"code":"bouc_emissaire","nom":"Bouc émissaire","camp":"Village","min":7,"resume":"En cas d’égalité au vote, c’est toi qui meurs.","image":"/ravensburg/mini/bouc_emissaire.webp"},
  {"code":"aubergiste","nom":"Aubergiste","camp":"Village","min":9,"resume":"Héberge un joueur : intouchable cette nuit, mais il ne peut pas agir.","image":"/ravensburg/mini/aubergiste.webp"},
  {"code":"servante","nom":"Servante dévouée","camp":"Village","min":9,"resume":"Après une mort, tu peux prendre le rôle du défunt.","image":"/ravensburg/mini/servante.webp"},
  {"code":"cupidon","nom":"Cupidon","camp":"Village","min":6,"resume":"Nuit 1 : lie deux amoureux. Si l’un meurt, l’autre le suit.","image":"/ravensburg/mini/cupidon.webp"},
  {"code":"sorciere","nom":"Sorcière","camp":"Village","min":6,"resume":"Une potion de vie, une potion de mort. Tu vois les victimes de la nuit.","image":"/ravensburg/mini/sorciere.webp"},
  {"code":"chasseur","nom":"Chasseur","camp":"Village","min":6,"resume":"Si tu meurs, tu emportes quelqu’un avec toi.","image":"/ravensburg/mini/chasseur.webp"},
  {"code":"comedien","nom":"Comédien","camp":"Village","min":9,"resume":"Tu reçois 3 pouvoirs au hasard : un par nuit, une fois chacun.","image":"/ravensburg/mini/comedien.webp"},
  {"code":"loup_blanc","nom":"Loup blanc","camp":"Loups-garous","min":8,"resume":"Loup solitaire : une nuit sur deux, tu peux dévorer un des tiens. Tu gagnes seul.","image":"/ravensburg/mini/loup_blanc.webp"},
  {"code":"infect","nom":"Infect Père des Loups","camp":"Loups-garous","min":8,"resume":"Une fois, infecte la victime des loups : elle rejoint la meute au lieu de mourir.","image":"/ravensburg/mini/infect.webp"},
  {"code":"grand_mechant_loup","nom":"Grand Méchant Loup","camp":"Loups-garous","min":8,"resume":"Tant qu’aucun loup n’est mort, la meute fait une seconde victime.","image":"/ravensburg/mini/grand_mechant_loup.webp"},
  {"code":"joueur_flute","nom":"Joueur de flûte","camp":"Solitaire","min":9,"resume":"Enchante 2 joueurs par nuit. Tu gagnes quand tous les vivants sont enchantés.","image":"/ravensburg/mini/joueur_flute.webp"},
  {"code":"pyromane","nom":"Pyromane","camp":"Solitaire","min":9,"resume":"Asperge des joueurs, puis embrase-les tous d’un coup. Dernier survivant, tu gagnes.","image":"/ravensburg/mini/pyromane.webp"},
  {"code":"voleur","nom":"Voleur","camp":"Village","min":6,"resume":"Nuit 1 : échange ton rôle contre l’une des deux cartes posées au centre.","image":"/ravensburg/mini/voleur.webp"},
  {"code":"enfant_sauvage","nom":"Enfant sauvage","camp":"Village","min":7,"resume":"Choisis un modèle : s’il meurt, tu deviens Loup-garou.","image":"/ravensburg/mini/enfant_sauvage.webp"},
  {"code":"ange","nom":"Ange","camp":"Solitaire","min":8,"resume":"Tu gagnes seul si le village t’élimine au tout premier vote.","image":"/ravensburg/mini/ange.webp"},
  {"code":"dracula","nom":"Dracula","camp":"Solitaire","min":10,"resume":"Chaque nuit, pose une Marque vampirique secrète. Après plusieurs marques, la victime te sert, en gardant son identité et ses pouvoirs.","image":"/ravensburg/mini/dracula.webp"},
  {"code":"chien_loup","nom":"Chien-loup","camp":"Village","min":7,"resume":"Nuit 1 : choisis ton camp, village ou loups.","image":"/ravensburg/mini/chien_loup.webp"}
];
