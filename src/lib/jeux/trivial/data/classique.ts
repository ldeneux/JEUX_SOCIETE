/** Banque de questions de l’édition Classique (générée par scripts/importer-trivial.ts depuis les classeurs Excel : ne pas modifier à la main). */
import type { Banque } from '../banque';

export const BANQUE_CLASSIQUE: Banque = {
 "edition": {
  "id": "ED_CLA",
  "nom": "Classique"
 },
 "themes": [
  {
   "id": "TH_CLA_DA",
   "nom": "Dessins animés",
   "emoji": "🎬",
   "couleur": "#f0a58f"
  },
  {
   "id": "TH_CLA_GEO",
   "nom": "Géographie",
   "emoji": "🌍",
   "couleur": "#3b82f6"
  },
  {
   "id": "TH_CLA_HIS",
   "nom": "Histoire",
   "emoji": "🏰",
   "couleur": "#ec4899"
  },
  {
   "id": "TH_CLA_SCI",
   "nom": "Sciences & nature",
   "emoji": "🔬",
   "couleur": "#facc15"
  },
  {
   "id": "TH_CLA_SPO",
   "nom": "Sport",
   "emoji": "⚽",
   "couleur": "#a855f7"
  }
 ],
 "questions": [
  {
   "id": "CLA-DA-001",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « La Reine des neiges », comment s’appelle le bonhomme de neige qui rêve de l’été ?",
   "bonne": "Olaf",
   "faux": [
    "Sven",
    "Kristoff",
    "Hans"
   ],
   "explFaux": [
    "Sven est le renne de Kristoff, pas un bonhomme de neige.",
    "Kristoff est un vendeur de glace, pas un bonhomme de neige.",
    "Hans est un prince, pas un bonhomme de neige."
   ],
   "orale": "C’est Olaf ! Anna et Elsa l’ont fabriqué quand elles étaient petites, et il adore les câlins bien chauds.",
   "detail": "Olaf est un bonhomme de neige magique créé par Elsa. Il chante qu’il rêve de passer l’été au soleil, et à la fin du film Elsa lui offre un petit nuage de neige pour qu’il ne fonde pas."
  },
  {
   "id": "CLA-DA-002",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Le Roi Lion », comment s’appelle le méchant oncle de Simba ?",
   "bonne": "Scar",
   "faux": [
    "Mufasa",
    "Timon",
    "Zazu"
   ],
   "explFaux": [
    "Mufasa est le papa de Simba, pas son méchant oncle.",
    "Timon est un suricate, le meilleur ami de Simba.",
    "Zazu est un oiseau, le majordome du roi."
   ],
   "orale": "C’est Scar ! Il est jaloux de son frère Mufasa et veut devenir roi à sa place.",
   "detail": "Dans le film de 1994, Scar s’allie aux hyènes pour prendre le trône des Terres du Lion et chasse Simba loin de sa famille."
  },
  {
   "id": "CLA-DA-003",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est Bambi, le héros du film de Disney ?",
   "bonne": "Un faon",
   "faux": [
    "Un lapin",
    "Un renardeau",
    "Un ourson"
   ],
   "explFaux": [
    "Panpan est un lapin, mais c’est l’ami de Bambi.",
    "Bambi n’est pas un renardeau.",
    "Bambi n’est pas un ourson."
   ],
   "orale": "Bambi est un faon, le petit d’un cerf. Dans la forêt, il se fait des amis comme Panpan le lapin et Fleur la mouffette.",
   "detail": "Le film sort en 1942 et s’inspire d’un roman de l’écrivain autrichien Felix Salten. Bambi y devient peu à peu le prince de la forêt."
  },
  {
   "id": "CLA-DA-004",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "De quelle couleur est Bob l’éponge ?",
   "bonne": "Jaune",
   "faux": [
    "Rose",
    "Vert",
    "Bleu"
   ],
   "explFaux": [
    "Le rose, c’est la couleur de Patrick, son meilleur ami.",
    "Bob l’éponge n’est pas vert.",
    "Bob l’éponge n’est pas bleu."
   ],
   "orale": "Bob l’éponge est jaune, avec un grand sourire et un pantalon carré.",
   "detail": "Il vit dans un ananas sous la mer, à Bikini Bottom, et travaille au Crabe Croustillant. Son meilleur ami, Patrick, est une étoile de mer rose."
  },
  {
   "id": "CLA-DA-005",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Toy Story », comment s’appelle le jouet cowboy ?",
   "bonne": "Woody",
   "faux": [
    "Buzz",
    "Rex",
    "Zig-Zag"
   ],
   "explFaux": [
    "Buzz l’Éclair est un ranger de l’espace.",
    "Rex est un dinosaure en plastique.",
    "Zig-Zag est un chien-saucisse à ressort."
   ],
   "orale": "C’est Woody, le shérif ! Il est le jouet préféré d’Andy, jusqu’à l’arrivée de Buzz l’Éclair.",
   "detail": "Toy Story, sorti en 1995, est le premier long métrage entièrement en images de synthèse. Woody est un cowboy en chiffon avec une ficelle dans le dos pour parler."
  },
  {
   "id": "CLA-DA-006",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans « Le Livre de la jungle », comment s’appelle le petit garçon élevé par les animaux ?",
   "bonne": "Mowgli",
   "faux": [
    "Baloo",
    "Bagheera",
    "Shere Khan"
   ],
   "explFaux": [
    "Baloo est l’ours qui aime chanter et se gratter le dos.",
    "Bagheera est la panthère noire, protectrice de Mowgli.",
    "Shere Khan est le tigre, l’ennemi de Mowgli."
   ],
   "orale": "C’est Mowgli ! Il a grandi dans la jungle avec une famille de loups et ses amis Baloo et Bagheera.",
   "detail": "L’histoire vient d’un livre de l’écrivain britannique Rudyard Kipling, publié en 1894. Le film de Disney date de 1967."
  },
  {
   "id": "CLA-DA-007",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel animal est Nemo, le héros du film de Pixar ?",
   "bonne": "Un poisson-clown",
   "faux": [
    "Un requin",
    "Un dauphin",
    "Un hippocampe"
   ],
   "explFaux": [
    "Il y a des requins dans le film, mais Nemo n’en est pas un.",
    "Nemo n’est pas un dauphin.",
    "Nemo n’est pas un hippocampe."
   ],
   "orale": "Nemo est un petit poisson-clown, orange avec des bandes blanches. Son papa Marin traverse l’océan pour le retrouver.",
   "detail": "« Le Monde de Nemo » est sorti en 2003. Sur sa route, Marin rencontre Dory, un poisson-chirurgien bleu à la mémoire très courte."
  },
  {
   "id": "CLA-DA-008",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Cars », comment s’appelle la voiture de course rouge ?",
   "bonne": "Flash McQueen",
   "faux": [
    "Martin",
    "Doc Hudson",
    "Sally"
   ],
   "explFaux": [
    "Martin est la dépanneuse rouillée, son meilleur ami.",
    "Doc Hudson est une vieille voiture de course devenue juge du village.",
    "Sally est la jolie voiture bleue du village."
   ],
   "orale": "C’est Flash McQueen, la voiture de course rouge qui rêve de gagner la Piston Cup.",
   "detail": "Dans le film de 2006, Flash se retrouve coincé à Radiator Springs, un petit village sur la route 66, où il se fait de nouveaux amis."
  },
  {
   "id": "CLA-DA-009",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Pokémon », quel Pokémon électrique jaune accompagne Sacha ?",
   "bonne": "Pikachu",
   "faux": [
    "Salamèche",
    "Carapuce",
    "Bulbizarre"
   ],
   "explFaux": [
    "Salamèche est un Pokémon de feu.",
    "Carapuce est un Pokémon d’eau.",
    "Bulbizarre est un Pokémon plante."
   ],
   "orale": "C’est Pikachu, la petite souris jaune qui lance des éclairs. Il refuse de rester dans sa Poké Ball.",
   "detail": "La série animée est diffusée au Japon depuis 1997. Pikachu est devenu la mascotte de toute la franchise."
  },
  {
   "id": "CLA-DA-010",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Dragon Ball », comment s’appelle le héros au grand appétit ?",
   "bonne": "Sangoku",
   "faux": [
    "Végéta",
    "Piccolo",
    "Krilin"
   ],
   "explFaux": [
    "Végéta est le prince des Saiyans, rival de Sangoku.",
    "Piccolo est un Namek à la peau verte.",
    "Krilin est le meilleur ami humain, chauve, de Sangoku."
   ],
   "orale": "C’est Sangoku ! Un guerrier d’origine extraterrestre, toujours prêt à se battre… et à manger.",
   "detail": "Dragon Ball est une œuvre du mangaka Akira Toriyama. Le manga commence en 1984, et le dessin animé est devenu très populaire en France à la fin des années 1980."
  },
  {
   "id": "CLA-DA-011",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans « Encanto », comment s’appelle la famille dont chaque membre reçoit un don magique ?",
   "bonne": "Madrigal",
   "faux": [
    "Rodríguez",
    "Montoya",
    "Navarro"
   ],
   "explFaux": [
    "Ce n’est pas le nom de famille du film.",
    "Ce n’est pas le nom de famille du film.",
    "Ce n’est pas le nom de famille du film."
   ],
   "orale": "C’est la famille Madrigal ! Sauf Mirabel, qui n’a pas de pouvoir… mais qui va sauver la maison magique.",
   "detail": "Le film Disney sort en 2021 et se passe en Colombie. Sa chanson « On ne parle pas de Bruno » est devenue un énorme tube."
  },
  {
   "id": "CLA-DA-012",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans « Là-haut », comment Carl voyage-t-il jusqu’en Amérique du Sud ?",
   "bonne": "Dans sa maison portée par des ballons",
   "faux": [
    "Dans un avion à hélices",
    "Dans un vieux bateau",
    "Dans un train à vapeur"
   ],
   "explFaux": [
    "Ce n’est pas le moyen de transport de Carl.",
    "Ce n’est pas le moyen de transport de Carl.",
    "Ce n’est pas le moyen de transport de Carl."
   ],
   "orale": "Carl attache des milliers de ballons à sa maison, qui s’envole jusqu’aux chutes du Paradis.",
   "detail": "Carl veut réaliser le rêve de sa femme Ellie. Il part à 78 ans, et se retrouve avec un jeune scout, Russell, caché sur sa terrasse."
  },
  {
   "id": "CLA-DA-013",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Vice-Versa », quelle émotion est représentée par le personnage jaune ?",
   "bonne": "La Joie",
   "faux": [
    "La Tristesse",
    "La Colère",
    "Le Dégoût"
   ],
   "explFaux": [
    "La Tristesse est bleue.",
    "La Colère est rouge.",
    "Le Dégoût est vert."
   ],
   "orale": "C’est la Joie, la première émotion de Riley. Elle essaie de garder Riley heureuse à tout prix.",
   "detail": "Dans le film de 2015, chaque émotion a sa couleur : la Tristesse est bleue, la Colère rouge, le Dégoût vert et la Peur violette."
  },
  {
   "id": "CLA-DA-014",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel studio japonais a créé « Le Voyage de Chihiro » ?",
   "bonne": "Le studio Ghibli",
   "faux": [
    "Toei Animation",
    "Pixar",
    "DreamWorks"
   ],
   "explFaux": [
    "Toei Animation produit surtout Dragon Ball et One Piece.",
    "Pixar est un studio américain.",
    "DreamWorks est un studio américain, celui de Shrek."
   ],
   "orale": "Le studio Ghibli, fondé notamment par Hayao Miyazaki. Le film raconte les aventures de Chihiro dans un monde d’esprits.",
   "detail": "« Le Voyage de Chihiro » est sorti en 2001. Il a gagné l’Oscar du meilleur film d’animation en 2003."
  },
  {
   "id": "CLA-DA-015",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Moi, moche et méchant », comment s’appelle le patron des Minions ?",
   "bonne": "Gru",
   "faux": [
    "Vector",
    "Docteur Nefario",
    "Bob"
   ],
   "explFaux": [
    "Vector est un autre super-méchant, rival de Gru.",
    "Le docteur Nefario est l’inventeur de Gru.",
    "Bob est un Minion, pas leur patron."
   ],
   "orale": "C’est Gru ! Il est un méchant au grand nez, mais trois petites filles vont lui ramollir le cœur.",
   "detail": "Le film est sorti en 2010. Les Minions sont devenus si populaires qu’ils ont eu leurs propres films, à partir de 2015."
  },
  {
   "id": "CLA-DA-016",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Zootopie », quel animal est Judy Hopps ?",
   "bonne": "Une lapine",
   "faux": [
    "Une renarde",
    "Une gazelle",
    "Une belette"
   ],
   "explFaux": [
    "Nick Wilde est un renard, mais Judy est une lapine.",
    "Gazelle est une chanteuse célèbre du film, pas Judy.",
    "Judy n’est pas une belette."
   ],
   "orale": "Judy est une lapine qui rêve de devenir policière. Son partenaire est Nick, un renard malin.",
   "detail": "Dans la ville de Zootopie, tous les animaux vivent ensemble. Le film de 2016 parle aussi de préjugés : on ne juge pas quelqu’un à cause de son espèce."
  },
  {
   "id": "CLA-DA-017",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Naruto », quel est le grand rêve de Naruto Uzumaki ?",
   "bonne": "Devenir Hokage",
   "faux": [
    "Devenir le roi des pirates",
    "Devenir maître Pokémon",
    "Devenir le plus fort des Saiyans"
   ],
   "explFaux": [
    "C’est le rêve de Luffy dans One Piece.",
    "C’est le but de Sacha dans Pokémon.",
    "Cela ressemble plus à l’ambition de Végéta dans Dragon Ball."
   ],
   "orale": "Naruto rêve de devenir Hokage, le chef de son village, pour que tout le monde le respecte.",
   "detail": "Le manga de Masashi Kishimoto commence en 1999. Naruto est rejeté par les villageois parce qu’un puissant esprit renard est scellé en lui."
  },
  {
   "id": "CLA-DA-018",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans « One Piece », quel pouvoir a Luffy après avoir mangé un fruit du démon ?",
   "bonne": "Son corps devient élastique",
   "faux": [
    "Il devient invisible",
    "Il contrôle le feu",
    "Il contrôle la glace"
   ],
   "explFaux": [
    "Luffy n’est pas invisible.",
    "Le feu est le pouvoir d’Ace, son frère.",
    "La glace est le pouvoir de l’amiral Aokiji."
   ],
   "orale": "Luffy a mangé le fruit Gomu Gomu : son corps est devenu élastique comme du caoutchouc.",
   "detail": "One Piece est le manga d’Eiichiro Oda, publié depuis 1997. Le prix à payer : Luffy ne sait plus nager, comme tous ceux qui ont mangé un fruit du démon."
  },
  {
   "id": "CLA-DA-019",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans la série « Arcane », quelles sont les deux villes qui s’opposent ?",
   "bonne": "Piltover et Zaun",
   "faux": [
    "Ionia et Shurima",
    "Bilgewater et Freljord",
    "Targon et Ixtal"
   ],
   "explFaux": [
    "Ce sont d’autres régions de l’univers de League of Legends.",
    "Ce sont d’autres régions de l’univers de League of Legends.",
    "Ce sont d’autres régions de l’univers de League of Legends."
   ],
   "orale": "Piltover, la ville riche, et Zaun, la ville des bas-fonds. La série vient de l’univers du jeu League of Legends.",
   "detail": "Arcane sort sur Netflix en 2021. Elle a été animée par le studio français Fortiche et a remporté un Emmy de la meilleure série d’animation en 2022."
  },
  {
   "id": "CLA-DA-020",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Demon Slayer », quel jeune garçon devient chasseur de démons pour sauver sa sœur ?",
   "bonne": "Tanjiro Kamado",
   "faux": [
    "Zenitsu Agatsuma",
    "Inosuke Hashibira",
    "Giyu Tomioka"
   ],
   "explFaux": [
    "Zenitsu est un chasseur peureux mais très rapide.",
    "Inosuke porte un masque de sanglier.",
    "Giyu est un Pilier, un chasseur de haut niveau."
   ],
   "orale": "C’est Tanjiro. Sa famille est tuée par un démon et sa sœur Nezuko est transformée en démon.",
   "detail": "Le manga de Koyoharu Gotōge a explosé grâce à l’anime en 2019. Le film « Le Train de l’infini » est devenu en 2020 le film le plus rentable de l’histoire du cinéma au Japon."
  },
  {
   "id": "CLA-DA-021",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film Pixar suit un professeur de musique, Joe Gardner, qui se retrouve entre la vie et la mort ?",
   "bonne": "Soul",
   "faux": [
    "Coco",
    "Luca",
    "En avant"
   ],
   "explFaux": [
    "« Coco » parle de la fête des Morts au Mexique.",
    "« Luca » se passe sur la côte italienne, avec des monstres marins.",
    "« En avant » suit deux frères elfes dans un monde de fantasy."
   ],
   "orale": "C’est « Soul » ! Joe rêve de jouer dans un grand club de jazz, mais il tombe dans le monde d’avant la vie.",
   "detail": "Le film est sorti en 2020 et a remporté deux Oscars en 2021 : meilleur film d’animation et meilleure musique originale."
  },
  {
   "id": "CLA-DA-022",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Dans « Les Simpson », comment s’appelle le bar où Homer retrouve ses amis ?",
   "bonne": "Chez Moe",
   "faux": [
    "Le Kwik-E-Mart",
    "Le Krusty Burger",
    "La centrale nucléaire"
   ],
   "explFaux": [
    "Le Kwik-E-Mart est l’épicerie d’Apu.",
    "Le Krusty Burger est un fast-food.",
    "La centrale nucléaire est le lieu de travail d’Homer."
   ],
   "orale": "Chez Moe ! Le barman, Moe Szyslak, n’est pas toujours très aimable.",
   "detail": "Les Simpson sont diffusés depuis 1989 : c’est la plus longue série d’animation américaine."
  },
  {
   "id": "CLA-DA-023",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle série d’animation pour adultes suit un scientifique génial et alcoolique avec son petit-fils ?",
   "bonne": "Rick et Morty",
   "faux": [
    "BoJack Horseman",
    "Futurama",
    "Archer"
   ],
   "explFaux": [
    "BoJack Horseman raconte la chute d’un acteur cheval.",
    "Futurama se passe au XXXIe siècle.",
    "Archer suit des agents secrets."
   ],
   "orale": "C’est « Rick et Morty » ! Rick, le grand-père, entraîne Morty dans des aventures folles à travers l’espace.",
   "detail": "La série est créée par Justin Roiland et Dan Harmon, et diffusée depuis 2013 sur la chaîne Adult Swim."
  },
  {
   "id": "CLA-DA-024",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film d’animation japonais de 2016, signé Makoto Shinkai, raconte l’échange de corps entre deux adolescents ?",
   "bonne": "Your Name",
   "faux": [
    "Le Voyage de Chihiro",
    "Akira",
    "Perfect Blue"
   ],
   "explFaux": [
    "« Le Voyage de Chihiro » est un film de Hayao Miyazaki, sorti en 2001.",
    "« Akira » est un film de science-fiction de 1988.",
    "« Perfect Blue » est un thriller psychologique de 1997."
   ],
   "orale": "C’est « Your Name ». Taki et Mitsuha, deux ados qui ne se sont jamais rencontrés, échangent leurs corps en dormant.",
   "detail": "Le film a rencontré un énorme succès mondial et a fait de Makoto Shinkai l’un des réalisateurs d’animation les plus connus."
  },
  {
   "id": "CLA-DA-025",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Dans « Les Griffin », comment s’appelle le chien qui parle et boit des martinis ?",
   "bonne": "Brian",
   "faux": [
    "Stewie",
    "Cleveland",
    "Quagmire"
   ],
   "explFaux": [
    "Stewie est le bébé de la famille.",
    "Cleveland est un voisin et ami de Peter.",
    "Quagmire est un autre voisin, très séducteur."
   ],
   "orale": "Brian est le chien de la famille Griffin. Il parle, boit des martinis et rêve de devenir écrivain.",
   "detail": "La série de Seth MacFarlane est diffusée depuis 1999. Stewie, lui, est le bébé machiavélique de la famille."
  },
  {
   "id": "CLA-DA-026",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel studio a réalisé « Toy Story » en 1995, le premier long métrage entièrement en images de synthèse ?",
   "bonne": "Pixar",
   "faux": [
    "DreamWorks",
    "Illumination",
    "Blue Sky"
   ],
   "explFaux": [
    "DreamWorks Animation est le studio de Shrek.",
    "Illumination est le studio des Minions.",
    "Blue Sky est le studio de L’Âge de glace."
   ],
   "orale": "C’est Pixar ! Toy Story a révolutionné le cinéma d’animation.",
   "detail": "Pixar est issu d’une division informatique de Lucasfilm, rachetée par Steve Jobs en 1986. Disney a acheté le studio en 2006."
  },
  {
   "id": "CLA-DA-027",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 1,
   "question": "Dans « Les Aristochats », comment s’appelle la chatte élégante qui vit à Paris avec ses trois chatons ?",
   "bonne": "Duchesse",
   "faux": [
    "Marie",
    "Perdita",
    "Nala"
   ],
   "explFaux": [
    "Marie est l’une des trois chatons, pas leur maman.",
    "Perdita est la maman dalmatienne des « 101 Dalmatiens ».",
    "Nala est une lionne du « Roi Lion »."
   ],
   "orale": "C’est Duchesse ! Elle vit à Paris avec ses chatons Toulouse, Berlioz et Marie.",
   "detail": "Le film sort en 1970. Duchesse et ses chatons sont aidés par O’Malley, un chat de gouttière qui adore le jazz."
  },
  {
   "id": "CLA-DA-028",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qui a créé Mickey Mouse en 1928 avec le dessinateur Ub Iwerks ?",
   "bonne": "Walt Disney",
   "faux": [
    "Tex Avery",
    "Hanna et Barbera",
    "Max Fleischer"
   ],
   "explFaux": [
    "Tex Avery est connu pour Droopy et Daffy Duck.",
    "Hanna et Barbera ont créé Tom et Jerry.",
    "Max Fleischer a créé Betty Boop."
   ],
   "orale": "C’est Walt Disney, avec Ub Iwerks. Mickey devient célèbre en 1928 avec « Steamboat Willie », un des premiers dessins animés sonores.",
   "detail": "Walt Disney a imaginé Mickey après avoir perdu les droits d’un autre personnage, Oswald le lapin chanceux."
  },
  {
   "id": "CLA-DA-029",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dessin animé japonais, arrivé en France en 1978, met en scène le pilote Actarus et un robot géant ?",
   "bonne": "Goldorak",
   "faux": [
    "Albator",
    "Capitaine Flam",
    "Candy"
   ],
   "explFaux": [
    "Albator est un pirate de l’espace.",
    "Capitaine Flam est un aventurier scientifique.",
    "Candy est une héroïne de dessin animé pour jeunes filles."
   ],
   "orale": "C’est Goldorak ! Actarus pilote ce robot géant pour défendre la Terre contre les armées de Véga.",
   "detail": "La série est diffusée sur Antenne 2 à partir de 1978. Elle a marqué toute une génération et provoqué des débats sur la violence dans les dessins animés."
  },
  {
   "id": "CLA-DA-030",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Kirikou et la Sorcière », sorti en 1998 ?",
   "bonne": "Michel Ocelot",
   "faux": [
    "Sylvain Chomet",
    "René Laloux",
    "Paul Grimault"
   ],
   "explFaux": [
    "Sylvain Chomet a réalisé « Les Triplettes de Belleville ».",
    "René Laloux a réalisé « La Planète sauvage ».",
    "Paul Grimault a réalisé « Le Roi et l’Oiseau »."
   ],
   "orale": "C’est Michel Ocelot. Son petit héros Kirikou est minuscule, mais très malin face à la sorcière Karaba.",
   "detail": "Le film s’inspire de contes d’Afrique de l’Ouest. Michel Ocelot a ensuite réalisé « Azur et Asmar » et « Dilili à Paris »."
  },
  {
   "id": "CLA-DA-031",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel canard de Disney, toujours en tenue de marin, est célèbre pour son caractère colérique ?",
   "bonne": "Donald",
   "faux": [
    "Picsou",
    "Daffy Duck",
    "Dingo"
   ],
   "explFaux": [
    "Picsou est l’oncle riche de Donald.",
    "Daffy Duck appartient à Warner, pas à Disney.",
    "Dingo est un chien, pas un canard."
   ],
   "orale": "C’est Donald, le canard au caractère explosif. Sa voix si particulière est reconnaissable entre mille.",
   "detail": "Il apparaît pour la première fois en 1934 et devient vite l’un des personnages Disney les plus populaires."
  },
  {
   "id": "CLA-DA-032",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel dinosaure orange était la vedette de l’émission « L’Île aux enfants » ?",
   "bonne": "Casimir",
   "faux": [
    "Nounours",
    "Pimprenelle",
    "Dino"
   ],
   "explFaux": [
    "Nounours est l’ours en peluche de « Bonne nuit les petits ».",
    "Pimprenelle est une petite fille de « Bonne nuit les petits ».",
    "Dino est le dinosaure de la famille Pierrafeu."
   ],
   "orale": "C’est Casimir ! Le gentil dinosaure orange de « L’Île aux enfants » est resté dans toutes les mémoires.",
   "detail": "L’émission est diffusée sur TF1 à partir de 1974. Casimir est devenu l’idole de toute une génération d’enfants."
  },
  {
   "id": "CLA-DA-033",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Dans « Bonne nuit les petits », qui passe chaque soir pour endormir les enfants avec son sable ?",
   "bonne": "Le marchand de sable",
   "faux": [
    "Le Père Fouettard",
    "Le Père Noël",
    "Le Petit Poucet"
   ],
   "explFaux": [
    "Dans la tradition, le Père Fouettard punit les enfants désobéissants.",
    "Le Père Noël passe une fois par an, pas chaque soir.",
    "Le Petit Poucet est un héros de conte, pas de cette série."
   ],
   "orale": "C’est le marchand de sable ! Nicolas, Pimprenelle et Nounours l’attendent avant d’aller se coucher.",
   "detail": "La série pour tout-petits est diffusée à partir de 1962 à la télévision française."
  },
  {
   "id": "CLA-DA-034",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel personnage de dessin animé demande « Quoi de neuf, docteur ? » en croquant une carotte ?",
   "bonne": "Bugs Bunny",
   "faux": [
    "Daffy Duck",
    "Titi",
    "Droopy"
   ],
   "explFaux": [
    "Daffy Duck est un canard noir et fou.",
    "Titi est un petit canari jaune.",
    "Droopy est un chien triste et flegmatique."
   ],
   "orale": "C’est Bugs Bunny, le lapin malin des Looney Tunes. Il se moque toujours de ses poursuivants.",
   "detail": "Bugs Bunny est un personnage des studios Warner Bros. Sa forme connue apparaît en 1940, dans le court-métrage « A Wild Hare »."
  },
  {
   "id": "CLA-GEO-001",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de la France ?",
   "bonne": "Paris",
   "faux": [
    "Lyon",
    "Marseille",
    "Lille"
   ],
   "explFaux": [
    "Lyon est une grande ville, pas la capitale.",
    "Marseille est un grand port.",
    "Lille est dans le nord."
   ],
   "orale": "Paris est la capitale, traversée par la Seine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-002",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quelle forme est la Terre ?",
   "bonne": "Presque une boule",
   "faux": [
    "Un carré",
    "Une assiette plate",
    "Un triangle"
   ],
   "explFaux": [
    "La Terre n’a pas de coins.",
    "La Terre n’est pas plate.",
    "La Terre n’a pas de pointes."
   ],
   "orale": "La Terre est presque ronde, comme un ballon.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-003",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville se trouve la tour Eiffel ?",
   "bonne": "Paris",
   "faux": [
    "Londres",
    "Rome",
    "Madrid"
   ],
   "explFaux": [
    "À Londres, on voit Big Ben.",
    "À Rome, on voit le Colisée.",
    "Madrid est en Espagne."
   ],
   "orale": "La tour Eiffel est à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-004",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quel continent vivent les lions en liberté, pour la plupart ?",
   "bonne": "L’Afrique",
   "faux": [
    "L’Europe",
    "L’Antarctique",
    "L’Océanie"
   ],
   "explFaux": [
    "Il n’y a pas de lions sauvages en Europe.",
    "Il y fait bien trop froid.",
    "Il n’y a pas de lions sauvages là-bas."
   ],
   "orale": "La plupart des lions vivent en Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-005",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on une terre entourée d’eau de tous les côtés ?",
   "bonne": "Une île",
   "faux": [
    "Une montagne",
    "Une forêt",
    "Un désert"
   ],
   "explFaux": [
    "Une montagne est un relief élevé.",
    "Une forêt est un ensemble d’arbres.",
    "Un désert est une région très sèche."
   ],
   "orale": "Une île a de l’eau tout autour.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-006",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où vivent les manchots à l’état sauvage ?",
   "bonne": "Surtout dans l’hémisphère Sud",
   "faux": [
    "Au pôle Nord",
    "Dans le Sahara",
    "Dans les Alpes"
   ],
   "explFaux": [
    "Les ours polaires y vivent, pas les manchots.",
    "C’est un désert très chaud.",
    "Il n’y a pas de manchots dans les Alpes."
   ],
   "orale": "Les manchots vivent surtout au sud, notamment en Antarctique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-007",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle couleur représente surtout la mer sur une carte ?",
   "bonne": "Le bleu",
   "faux": [
    "Le rouge",
    "Le vert",
    "Le marron"
   ],
   "explFaux": [
    "Le rouge sert souvent aux routes.",
    "Le vert montre souvent les plaines.",
    "Le marron montre les montagnes."
   ],
   "orale": "Sur les cartes, l’eau est dessinée en bleu.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-008",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouvent les grandes pyramides de Gizeh ?",
   "bonne": "L’Égypte",
   "faux": [
    "La Grèce",
    "La Chine",
    "Le Brésil"
   ],
   "explFaux": [
    "La Grèce est connue pour ses temples.",
    "La Chine a la Grande Muraille.",
    "Le Brésil est en Amérique du Sud."
   ],
   "orale": "Les pyramides de Gizeh sont en Égypte.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-009",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le plus grand désert de sable chaud d’Afrique ?",
   "bonne": "Le Sahara",
   "faux": [
    "L’Amazonie",
    "La banquise",
    "La Camargue"
   ],
   "explFaux": [
    "L’Amazonie est une forêt d’Amérique du Sud.",
    "La banquise est de la glace.",
    "La Camargue est une zone humide française."
   ],
   "orale": "Le Sahara couvre une grande partie du nord de l’Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-010",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays la pizza est-elle originaire ?",
   "bonne": "L’Italie",
   "faux": [
    "Le Japon",
    "Le Mexique",
    "L’Allemagne"
   ],
   "explFaux": [
    "Le Japon est connu pour les sushis.",
    "Le Mexique est connu pour les tacos.",
    "L’Allemagne est connue pour ses bretzels."
   ],
   "orale": "La pizza vient d’Italie, surtout de Naples.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-011",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle l’eau qui coule du haut d’une falaise ?",
   "bonne": "Une cascade",
   "faux": [
    "Un lac",
    "Une plage",
    "Une dune"
   ],
   "explFaux": [
    "Un lac est une eau calme.",
    "La plage est au bord de l’eau.",
    "Une dune est un tas de sable."
   ],
   "orale": "Une cascade est une chute d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-012",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel pays a pour drapeau un rond rouge sur fond blanc ?",
   "bonne": "Le Japon",
   "faux": [
    "La Suisse",
    "Le Canada",
    "La France"
   ],
   "explFaux": [
    "La Suisse a une croix blanche sur fond rouge.",
    "Le Canada a une feuille d’érable.",
    "La France a trois bandes."
   ],
   "orale": "Le drapeau du Japon représente le soleil.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-013",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelles sont les trois couleurs du drapeau français ?",
   "bonne": "Bleu, blanc, rouge",
   "faux": [
    "Vert, blanc, rouge",
    "Noir, jaune, rouge",
    "Bleu, jaune, rouge"
   ],
   "explFaux": [
    "Ce sont les couleurs de l’Italie.",
    "Ce sont les couleurs de la Belgique.",
    "Ce sont les couleurs de la Roumanie."
   ],
   "orale": "Le drapeau français est bleu, blanc et rouge.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-014",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un volcan peut cracher ?",
   "bonne": "De la lave",
   "faux": [
    "Du chocolat",
    "De la neige",
    "Du lait"
   ],
   "explFaux": [
    "Il n’y a pas de chocolat sous la terre.",
    "La neige tombe des nuages.",
    "Le lait vient des animaux."
   ],
   "orale": "La lave est de la roche fondue très chaude.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-015",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel animal symbolise souvent l’Australie ?",
   "bonne": "Le kangourou",
   "faux": [
    "Le panda",
    "Le tigre",
    "La girafe"
   ],
   "explFaux": [
    "Le panda vient de Chine.",
    "Le tigre vit en Asie.",
    "La girafe vit en Afrique."
   ],
   "orale": "Le kangourou est un emblème de l’Australie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-016",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel côté le soleil se lève-t-il ?",
   "bonne": "À l’est",
   "faux": [
    "À l’ouest",
    "Au nord",
    "Au sud"
   ],
   "explFaux": [
    "À l’ouest, il se couche.",
    "Le nord est la direction de la boussole.",
    "Au sud, on le voit à midi en France."
   ],
   "orale": "Le soleil se lève du côté est.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-017",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’on utilise pour trouver le nord ?",
   "bonne": "Une boussole",
   "faux": [
    "Un thermomètre",
    "Une balance",
    "Une règle"
   ],
   "explFaux": [
    "Il mesure la température.",
    "Elle mesure le poids.",
    "Elle mesure les longueurs."
   ],
   "orale": "L’aiguille de la boussole indique le nord.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-018",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Paris ?",
   "bonne": "La Seine",
   "faux": [
    "La Loire",
    "Le Rhône",
    "La Garonne"
   ],
   "explFaux": [
    "La Loire passe à Nantes et à Orléans.",
    "Le Rhône passe à Lyon.",
    "La Garonne passe à Toulouse."
   ],
   "orale": "La Seine traverse Paris.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-019",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans quel pays vit-on si l’on habite à Londres ?",
   "bonne": "Le Royaume-Uni",
   "faux": [
    "L’Espagne",
    "L’Italie",
    "L’Allemagne"
   ],
   "explFaux": [
    "Sa capitale est Madrid.",
    "Sa capitale est Rome.",
    "Sa capitale est Berlin."
   ],
   "orale": "Londres est la capitale du Royaume-Uni.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-020",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel océan sépare l’Europe de l’Amérique ?",
   "bonne": "L’océan Atlantique",
   "faux": [
    "L’océan Pacifique",
    "L’océan Indien",
    "L’océan Arctique"
   ],
   "explFaux": [
    "Il sépare l’Asie de l’Amérique.",
    "Il est au sud de l’Asie.",
    "Il entoure le pôle Nord."
   ],
   "orale": "Pour aller de France en Amérique, on traverse l’Atlantique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-021",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de l’Espagne ?",
   "bonne": "Madrid",
   "faux": [
    "Barcelone",
    "Séville",
    "Valence"
   ],
   "explFaux": [
    "Barcelone est la deuxième ville du pays.",
    "Séville est la grande ville d’Andalousie.",
    "Valence est sur la côte est."
   ],
   "orale": "Madrid est au centre de l’Espagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-022",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de l’Italie ?",
   "bonne": "Rome",
   "faux": [
    "Milan",
    "Venise",
    "Naples"
   ],
   "explFaux": [
    "Milan est la capitale économique.",
    "Venise est la ville des canaux.",
    "Naples est au sud."
   ],
   "orale": "Rome est la capitale de l’Italie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-023",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le plus grand océan du monde ?",
   "bonne": "Le Pacifique",
   "faux": [
    "L’Atlantique",
    "L’Indien",
    "L’Arctique"
   ],
   "explFaux": [
    "Il est le deuxième.",
    "Il est le troisième.",
    "C’est le plus petit."
   ],
   "orale": "Le Pacifique couvre environ un tiers de la planète.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-024",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle chaîne de montagnes sépare la France de l’Espagne ?",
   "bonne": "Les Pyrénées",
   "faux": [
    "Les Alpes",
    "Les Vosges",
    "Le Jura"
   ],
   "explFaux": [
    "Les Alpes séparent la France de l’Italie.",
    "Les Vosges sont dans l’est.",
    "Le Jura borde la Suisse."
   ],
   "orale": "Les Pyrénées forment la frontière avec l’Espagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-025",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le plus haut sommet des Alpes ?",
   "bonne": "Le mont Blanc",
   "faux": [
    "Le Cervin",
    "Le mont Ventoux",
    "Le puy de Dôme"
   ],
   "explFaux": [
    "Il est plus bas que le mont Blanc.",
    "Il est beaucoup plus bas.",
    "Il est dans le Massif central."
   ],
   "orale": "Le mont Blanc dépasse 4 800 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-026",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus long fleuve de France ?",
   "bonne": "La Loire",
   "faux": [
    "La Seine",
    "Le Rhône",
    "La Garonne"
   ],
   "explFaux": [
    "La Seine est plus courte.",
    "Il commence en Suisse et reste plus court.",
    "Elle est nettement plus courte."
   ],
   "orale": "La Loire mesure environ 1 000 kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-027",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de l’Allemagne ?",
   "bonne": "Berlin",
   "faux": [
    "Munich",
    "Hambourg",
    "Francfort"
   ],
   "explFaux": [
    "Munich est la capitale de la Bavière.",
    "Hambourg est un grand port.",
    "Francfort est une place financière."
   ],
   "orale": "Berlin est la capitale de l’Allemagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-028",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Portugal ?",
   "bonne": "Lisbonne",
   "faux": [
    "Porto",
    "Faro",
    "Coimbra"
   ],
   "explFaux": [
    "Porto est la deuxième grande ville.",
    "Faro est en Algarve.",
    "Coimbra est connue pour son université."
   ],
   "orale": "Lisbonne est au bord du Tage.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-029",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve la statue de la Liberté ?",
   "bonne": "Les États-Unis",
   "faux": [
    "Le Canada",
    "La France",
    "L’Angleterre"
   ],
   "explFaux": [
    "La statue est à New York.",
    "Elle fut offerte par la France, mais se dresse à New York.",
    "L’Angleterre n’est pas concernée."
   ],
   "orale": "La statue de la Liberté se dresse à New York.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-030",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle ligne imaginaire partage la Terre en hémisphères Nord et Sud ?",
   "bonne": "L’équateur",
   "faux": [
    "Le méridien de Greenwich",
    "Le tropique du Cancer",
    "Le cercle polaire"
   ],
   "explFaux": [
    "Il sépare l’Est et l’Ouest.",
    "Il est au nord de l’équateur.",
    "Il entoure les régions polaires."
   ],
   "orale": "L’équateur fait le tour de la Terre en son milieu.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-031",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de pays ont une frontière terrestre avec la France métropolitaine ?",
   "bonne": "Huit",
   "faux": [
    "Cinq",
    "Six",
    "Dix"
   ],
   "explFaux": [
    "Il y en a davantage.",
    "Six, c’est oublier les petits États.",
    "C’est trop."
   ],
   "orale": "Belgique, Luxembourg, Allemagne, Suisse, Italie, Espagne, Andorre et Monaco.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-032",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Sur quel continent se trouve le Brésil ?",
   "bonne": "L’Amérique du Sud",
   "faux": [
    "L’Afrique",
    "L’Asie",
    "L’Europe"
   ],
   "explFaux": [
    "Le Brésil est de l’autre côté de l’Atlantique.",
    "Le Brésil n’est pas en Asie.",
    "Le Portugal, dont on y parle la langue, est en Europe."
   ],
   "orale": "Le Brésil est le plus grand pays d’Amérique du Sud.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-033",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle mer borde le sud de la France ?",
   "bonne": "La Méditerranée",
   "faux": [
    "La mer du Nord",
    "La mer Baltique",
    "La mer Noire"
   ],
   "explFaux": [
    "Elle borde le nord.",
    "Elle est en Europe du Nord.",
    "Elle est à l’est de l’Europe."
   ],
   "orale": "La Méditerranée baigne Marseille et Nice.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-034",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Belgique ?",
   "bonne": "Bruxelles",
   "faux": [
    "Anvers",
    "Liège",
    "Bruges"
   ],
   "explFaux": [
    "Anvers est un grand port.",
    "Liège est en Wallonie.",
    "Bruges est connue pour ses canaux."
   ],
   "orale": "Bruxelles accueille aussi des institutions européennes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-035",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand pays du monde en superficie ?",
   "bonne": "La Russie",
   "faux": [
    "Le Canada",
    "La Chine",
    "Les États-Unis"
   ],
   "explFaux": [
    "Le Canada est deuxième.",
    "La Chine est plus petite.",
    "Ils sont plus petits que la Russie."
   ],
   "orale": "La Russie s’étend sur l’Europe et l’Asie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-036",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Grèce ?",
   "bonne": "Athènes",
   "faux": [
    "Thessalonique",
    "Sparte",
    "Olympie"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Sparte fut une cité antique célèbre.",
    "Olympie est le site des Jeux antiques."
   ],
   "orale": "Athènes abrite l’Acropole.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-037",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel détroit ou bras de mer sépare la France de l’Angleterre ?",
   "bonne": "La Manche",
   "faux": [
    "Le détroit de Gibraltar",
    "Le Bosphore",
    "Le détroit de Béring"
   ],
   "explFaux": [
    "Il sépare l’Espagne du Maroc.",
    "Il est en Turquie.",
    "Il sépare la Russie de l’Alaska."
   ],
   "orale": "La Manche se traverse en bateau ou par un tunnel.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-038",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville italienne circule-t-on en gondole ?",
   "bonne": "Venise",
   "faux": [
    "Florence",
    "Turin",
    "Palerme"
   ],
   "explFaux": [
    "Florence est traversée par l’Arno.",
    "Turin est au pied des Alpes.",
    "Palerme est en Sicile."
   ],
   "orale": "Venise est bâtie sur une lagune.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-039",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Japon ?",
   "bonne": "Tokyo",
   "faux": [
    "Kyoto",
    "Osaka",
    "Hiroshima"
   ],
   "explFaux": [
    "Kyoto fut l’ancienne capitale impériale.",
    "Osaka est une grande ville commerçante.",
    "Hiroshima est à l’ouest."
   ],
   "orale": "Tokyo est l’une des plus grandes métropoles du monde.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-040",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle île française de Méditerranée est surnommée l’île de Beauté ?",
   "bonne": "La Corse",
   "faux": [
    "La Sardaigne",
    "La Réunion",
    "L’île de Ré"
   ],
   "explFaux": [
    "Elle est italienne.",
    "Elle est dans l’océan Indien.",
    "Elle est dans l’Atlantique."
   ],
   "orale": "La Corse est surnommée l’île de Beauté.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-041",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale du Canada ?",
   "bonne": "Ottawa",
   "faux": [
    "Toronto",
    "Montréal",
    "Vancouver"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est la grande ville du Québec.",
    "Elle est sur la côte ouest."
   ],
   "orale": "Ottawa, en Ontario, est la capitale fédérale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-042",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Australie ?",
   "bonne": "Canberra",
   "faux": [
    "Sydney",
    "Melbourne",
    "Perth"
   ],
   "explFaux": [
    "C’est la ville la plus connue.",
    "Elle a été capitale provisoire.",
    "Elle est sur la côte ouest."
   ],
   "orale": "Canberra a été construite pour être la capitale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-043",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Le Caire ?",
   "bonne": "Le Nil",
   "faux": [
    "Le Niger",
    "Le Congo",
    "Le Jourdain"
   ],
   "explFaux": [
    "Il coule en Afrique de l’Ouest.",
    "Il coule en Afrique centrale.",
    "Il coule au Proche-Orient."
   ],
   "orale": "Le Nil se jette dans la Méditerranée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-044",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve le Machu Picchu ?",
   "bonne": "Le Pérou",
   "faux": [
    "Le Mexique",
    "Le Chili",
    "La Bolivie"
   ],
   "explFaux": [
    "Le Mexique a des sites mayas et aztèques.",
    "Le Chili est plus au sud.",
    "La Bolivie est voisine."
   ],
   "orale": "Cette cité inca est perchée dans les Andes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-045",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la monnaie du Royaume-Uni ?",
   "bonne": "La livre sterling",
   "faux": [
    "L’euro",
    "Le dollar",
    "Le franc suisse"
   ],
   "explFaux": [
    "Le Royaume-Uni ne l’a pas adopté.",
    "C’est la monnaie des États-Unis.",
    "C’est la monnaie de la Suisse."
   ],
   "orale": "Les Britanniques paient en livres sterling.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-046",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle chaîne de montagnes abrite l’Everest ?",
   "bonne": "L’Himalaya",
   "faux": [
    "Les Andes",
    "Les Rocheuses",
    "Le Caucase"
   ],
   "explFaux": [
    "Elles sont en Amérique du Sud.",
    "Elles sont en Amérique du Nord.",
    "Il est entre mer Noire et Caspienne."
   ],
   "orale": "L’Everest est à la frontière du Népal et de la Chine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-047",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel canal relie la Méditerranée à la mer Rouge ?",
   "bonne": "Le canal de Suez",
   "faux": [
    "Le canal de Panama",
    "Le canal du Midi",
    "Le canal de Corinthe"
   ],
   "explFaux": [
    "Il relie Atlantique et Pacifique.",
    "Il est en France.",
    "Il est en Grèce."
   ],
   "orale": "Le canal de Suez évite de contourner l’Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-048",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Norvège ?",
   "bonne": "Oslo",
   "faux": [
    "Stockholm",
    "Copenhague",
    "Helsinki"
   ],
   "explFaux": [
    "Capitale de la Suède.",
    "Capitale du Danemark.",
    "Capitale de la Finlande."
   ],
   "orale": "Oslo est au fond d’un fjord.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-049",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a la forme d’une botte ?",
   "bonne": "L’Italie",
   "faux": [
    "La Grèce",
    "Le Portugal",
    "La Croatie"
   ],
   "explFaux": [
    "La Grèce est très découpée.",
    "Il forme une bande rectangulaire.",
    "Elle a une forme de croissant."
   ],
   "orale": "La botte italienne s’avance dans la Méditerranée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-050",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Maroc ?",
   "bonne": "Rabat",
   "faux": [
    "Casablanca",
    "Marrakech",
    "Fès"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est une grande ville touristique.",
    "C’est une ancienne capitale."
   ],
   "orale": "Rabat est la capitale administrative.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-051",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand pays d’Afrique en superficie ?",
   "bonne": "L’Algérie",
   "faux": [
    "Le Soudan",
    "La République démocratique du Congo",
    "La Libye"
   ],
   "explFaux": [
    "Il l’était avant la partition de 2011.",
    "Elle est deuxième.",
    "Elle est plus petite."
   ],
   "orale": "L’Algérie dépasse 2 millions de kilomètres carrés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-052",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve la ville de Marrakech ?",
   "bonne": "Le Maroc",
   "faux": [
    "La Tunisie",
    "L’Égypte",
    "La Turquie"
   ],
   "explFaux": [
    "Sa capitale est Tunis.",
    "Sa capitale est Le Caire.",
    "Sa capitale est Ankara."
   ],
   "orale": "Marrakech est célèbre pour sa place Jemaa el-Fna.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-053",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Turquie ?",
   "bonne": "Ankara",
   "faux": [
    "Istanbul",
    "Izmir",
    "Antalya"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est un port égéen.",
    "C’est une station balnéaire."
   ],
   "orale": "Ankara est la capitale depuis 1923.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-054",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel désert s’étend sur la Mongolie et la Chine ?",
   "bonne": "Le désert de Gobi",
   "faux": [
    "Le Kalahari",
    "L’Atacama",
    "Le désert Mojave"
   ],
   "explFaux": [
    "Il est en Afrique australe.",
    "Il est au Chili.",
    "Il est aux États-Unis."
   ],
   "orale": "Le Gobi connaît des hivers glacials.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-055",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville est connue comme la « Grosse Pomme » ?",
   "bonne": "New York",
   "faux": [
    "Los Angeles",
    "Chicago",
    "Boston"
   ],
   "explFaux": [
    "On l’appelle la cité des Anges.",
    "On l’appelle la ville des vents.",
    "Elle n’a pas ce surnom."
   ],
   "orale": "New York est surnommée la Big Apple.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-056",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel est le plus petit État du monde ?",
   "bonne": "Le Vatican",
   "faux": [
    "Monaco",
    "Saint-Marin",
    "Le Liechtenstein"
   ],
   "explFaux": [
    "Monaco est deuxième.",
    "Il est plus grand.",
    "Il est plus grand."
   ],
   "orale": "Le Vatican couvre moins d’un demi-kilomètre carré.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-057",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Londres ?",
   "bonne": "La Tamise",
   "faux": [
    "La Seine",
    "Le Danube",
    "Le Rhin"
   ],
   "explFaux": [
    "Elle traverse Paris.",
    "Il traverse Vienne et Budapest.",
    "Il passe à Cologne."
   ],
   "orale": "La Tamise passe sous le Tower Bridge.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-058",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le Taj Mahal ?",
   "bonne": "L’Inde",
   "faux": [
    "Le Pakistan",
    "L’Iran",
    "Le Népal"
   ],
   "explFaux": [
    "Le monument est à Agra, en Inde.",
    "Son architecture inspire, mais il n’y est pas.",
    "Il est voisin de l’Inde."
   ],
   "orale": "Le Taj Mahal est un mausolée à Agra.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-059",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Argentine ?",
   "bonne": "Buenos Aires",
   "faux": [
    "Santiago",
    "Montevideo",
    "Córdoba"
   ],
   "explFaux": [
    "Capitale du Chili.",
    "Capitale de l’Uruguay.",
    "Grande ville argentine."
   ],
   "orale": "Buenos Aires borde le Río de la Plata.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-060",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel détroit sépare l’Espagne du Maroc ?",
   "bonne": "Le détroit de Gibraltar",
   "faux": [
    "Le détroit de Messine",
    "Le détroit d’Ormuz",
    "Le détroit de Magellan"
   ],
   "explFaux": [
    "Il sépare l’Italie de la Sicile.",
    "Il est dans le Golfe.",
    "Il est au sud de l’Amérique."
   ],
   "orale": "Il fait environ 14 kilomètres au plus étroit.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-061",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Nouvelle-Zélande ?",
   "bonne": "Wellington",
   "faux": [
    "Auckland",
    "Christchurch",
    "Queenstown"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "Elle est sur l’île du Sud.",
    "C’est une ville touristique."
   ],
   "orale": "Wellington est au sud de l’île du Nord.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-062",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays compte le plus grand nombre de fuseaux horaires, outre-mer compris ?",
   "bonne": "La France",
   "faux": [
    "La Russie",
    "Les États-Unis",
    "La Chine"
   ],
   "explFaux": [
    "Elle en compte onze.",
    "Ils viennent après la France.",
    "Elle utilise une seule heure officielle."
   ],
   "orale": "Grâce à ses outre-mer, la France en compte douze ou plus.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-063",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Suisse, au sens de ville fédérale ?",
   "bonne": "Berne",
   "faux": [
    "Zurich",
    "Genève",
    "Lausanne"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "Elle accueille des organisations internationales.",
    "Elle accueille le Comité olympique."
   ],
   "orale": "Berne est le siège du gouvernement.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-064",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle mer intérieure est la plus grande étendue d’eau fermée du monde ?",
   "bonne": "La mer Caspienne",
   "faux": [
    "La mer Morte",
    "La mer d’Aral",
    "Le lac Supérieur"
   ],
   "explFaux": [
    "Elle est beaucoup plus petite.",
    "Elle s’est fortement réduite.",
    "Il est bien plus petit."
   ],
   "orale": "La Caspienne borde cinq pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-065",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le site de Pétra ?",
   "bonne": "La Jordanie",
   "faux": [
    "La Syrie",
    "Le Liban",
    "Israël"
   ],
   "explFaux": [
    "La Syrie abrite Palmyre.",
    "Le Liban abrite Baalbek.",
    "Pétra est à l’est, en Jordanie."
   ],
   "orale": "Pétra est taillée dans la roche rose.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-066",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Kazakhstan ?",
   "bonne": "Astana",
   "faux": [
    "Almaty",
    "Tachkent",
    "Bichkek"
   ],
   "explFaux": [
    "C’est l’ancienne capitale.",
    "Capitale de l’Ouzbékistan.",
    "Capitale du Kirghizistan."
   ],
   "orale": "Astana a repris son nom en 2022.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-067",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays est le plus peuplé du monde depuis 2023, selon l’ONU ?",
   "bonne": "L’Inde",
   "faux": [
    "La Chine",
    "Les États-Unis",
    "L’Indonésie"
   ],
   "explFaux": [
    "Elle est passée deuxième.",
    "Ils sont troisièmes.",
    "Elle est quatrième."
   ],
   "orale": "L’Inde a dépassé la Chine en 2023.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-068",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel lac est le plus profond du monde ?",
   "bonne": "Le lac Baïkal",
   "faux": [
    "Le lac Tanganyika",
    "Le lac Supérieur",
    "Le lac Titicaca"
   ],
   "explFaux": [
    "Il est deuxième.",
    "Il est vaste mais moins profond.",
    "Il est haut perché, pas le plus profond."
   ],
   "orale": "Le Baïkal, en Sibérie, dépasse 1 600 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-069",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Corée du Sud ?",
   "bonne": "Séoul",
   "faux": [
    "Busan",
    "Pyongyang",
    "Incheon"
   ],
   "explFaux": [
    "C’est le grand port.",
    "Capitale de la Corée du Nord.",
    "C’est la ville de l’aéroport."
   ],
   "orale": "Séoul est traversée par le fleuve Han.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-070",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse le plus de capitales européennes ?",
   "bonne": "Le Danube",
   "faux": [
    "Le Rhin",
    "La Volga",
    "L’Elbe"
   ],
   "explFaux": [
    "Il en traverse bien moins.",
    "Elle reste en Russie.",
    "Elle n’en traverse pas autant."
   ],
   "orale": "Le Danube passe à Vienne, Bratislava, Budapest et Belgrade.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-071",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le désert d’Atacama ?",
   "bonne": "Le Chili",
   "faux": [
    "L’Argentine",
    "Le Mexique",
    "La Namibie"
   ],
   "explFaux": [
    "L’Atacama est à l’ouest des Andes.",
    "Il a d’autres déserts.",
    "Elle abrite le Namib."
   ],
   "orale": "L’Atacama est l’un des lieux les plus secs au monde.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-072",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Éthiopie ?",
   "bonne": "Addis-Abeba",
   "faux": [
    "Nairobi",
    "Khartoum",
    "Asmara"
   ],
   "explFaux": [
    "Capitale du Kenya.",
    "Capitale du Soudan.",
    "Capitale de l’Érythrée."
   ],
   "orale": "Addis-Abeba accueille l’Union africaine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-073",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus grande île du monde, hors continents ?",
   "bonne": "Le Groenland",
   "faux": [
    "Madagascar",
    "Bornéo",
    "La Nouvelle-Guinée"
   ],
   "explFaux": [
    "Elle est bien plus petite.",
    "Elle est troisième.",
    "Elle est deuxième."
   ],
   "orale": "Le Groenland est un territoire autonome du Danemark.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-074",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays d’Amérique du Sud a le portugais pour langue officielle ?",
   "bonne": "Le Brésil",
   "faux": [
    "L’Argentine",
    "La Colombie",
    "Le Pérou"
   ],
   "explFaux": [
    "On y parle espagnol.",
    "On y parle espagnol.",
    "On y parle espagnol notamment."
   ],
   "orale": "Le Brésil fut colonisé par le Portugal.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-075",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Où se trouve la ville de Dubaï ?",
   "bonne": "Aux Émirats arabes unis",
   "faux": [
    "Au Qatar",
    "En Arabie saoudite",
    "À Oman"
   ],
   "explFaux": [
    "Sa capitale est Doha.",
    "Dubaï n’y est pas.",
    "Sa capitale est Mascate."
   ],
   "orale": "Dubaï est l’un des sept émirats.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-076",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Islande ?",
   "bonne": "Reykjavik",
   "faux": [
    "Nuuk",
    "Tórshavn",
    "Tallinn"
   ],
   "explFaux": [
    "Capitale du Groenland.",
    "Chef-lieu des îles Féroé.",
    "Capitale de l’Estonie."
   ],
   "orale": "Reykjavik est chauffée en grande partie par géothermie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-077",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel canal relie l’Atlantique au Pacifique ?",
   "bonne": "Le canal de Panama",
   "faux": [
    "Le canal de Suez",
    "Le canal de Kiel",
    "Le canal de Corinthe"
   ],
   "explFaux": [
    "Il relie Méditerranée et mer Rouge.",
    "Il relie mer du Nord et Baltique.",
    "Il est en Grèce."
   ],
   "orale": "Il a été inauguré en 1914.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-078",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Colombie ?",
   "bonne": "Bogota",
   "faux": [
    "Medellín",
    "Quito",
    "Caracas"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Capitale de l’Équateur.",
    "Capitale du Venezuela."
   ],
   "orale": "Bogota est perchée à plus de 2 500 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-079",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle région d’Italie a pour chef-lieu Florence ?",
   "bonne": "La Toscane",
   "faux": [
    "La Lombardie",
    "La Vénétie",
    "La Campanie"
   ],
   "explFaux": [
    "Son chef-lieu est Milan.",
    "Son chef-lieu est Venise.",
    "Son chef-lieu est Naples."
   ],
   "orale": "Florence est la capitale de la Toscane.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-080",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays abrite les fjords de Geiranger ?",
   "bonne": "La Norvège",
   "faux": [
    "La Suède",
    "La Finlande",
    "Le Danemark"
   ],
   "explFaux": [
    "Elle a surtout des côtes basses et des archipels.",
    "Elle est connue pour ses lacs.",
    "Son relief est plat."
   ],
   "orale": "Le Geirangerfjord est classé à l’Unesco.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-081",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du département du Nord ?",
   "bonne": "Lille",
   "faux": [
    "Dunkerque",
    "Valenciennes",
    "Roubaix"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "C’est une grande ville de la métropole."
   ],
   "orale": "Lille est aussi le chef-lieu des Hauts-de-France.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-082",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département porte le numéro 69 ?",
   "bonne": "Le Rhône",
   "faux": [
    "La Loire",
    "L’Isère",
    "L’Ain"
   ],
   "explFaux": [
    "C’est le 42.",
    "C’est le 38.",
    "C’est le 01."
   ],
   "orale": "Le 69 est le Rhône, avec Lyon.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-083",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le point culminant du Massif central ?",
   "bonne": "Le puy de Sancy",
   "faux": [
    "Le puy de Dôme",
    "Le plomb du Cantal",
    "Le mont Lozère"
   ],
   "explFaux": [
    "Il est plus bas.",
    "Il est un peu moins haut.",
    "Il est moins élevé."
   ],
   "orale": "Le puy de Sancy approche 1 886 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-084",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Slovénie ?",
   "bonne": "Ljubljana",
   "faux": [
    "Bratislava",
    "Zagreb",
    "Sarajevo"
   ],
   "explFaux": [
    "Capitale de la Slovaquie.",
    "Capitale de la Croatie.",
    "Capitale de la Bosnie-Herzégovine."
   ],
   "orale": "Ljubljana est une petite capitale très verte.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-085",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département d’outre-mer est situé en Amérique du Sud ?",
   "bonne": "La Guyane",
   "faux": [
    "La Guadeloupe",
    "La Martinique",
    "Mayotte"
   ],
   "explFaux": [
    "C’est un archipel des Antilles.",
    "C’est une île des Antilles.",
    "Elle est dans l’océan Indien."
   ],
   "orale": "La Guyane a une longue frontière avec le Brésil.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-086",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel fleuve forme une partie de la frontière entre la France et l’Allemagne ?",
   "bonne": "Le Rhin",
   "faux": [
    "La Meuse",
    "La Moselle",
    "La Saône"
   ],
   "explFaux": [
    "Elle coule vers la Belgique.",
    "Elle rejoint le Rhin en Allemagne.",
    "Elle reste en France."
   ],
   "orale": "Le Rhin longe l’Alsace.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-087",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Vietnam ?",
   "bonne": "Hanoï",
   "faux": [
    "Hô Chi Minh-Ville",
    "Da Nang",
    "Phnom Penh"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est un port du centre.",
    "Capitale du Cambodge."
   ],
   "orale": "Hanoï est au nord du pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-088",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve la région de l’Andalousie ?",
   "bonne": "L’Espagne",
   "faux": [
    "Le Portugal",
    "L’Italie",
    "Le Mexique"
   ],
   "explFaux": [
    "Il est voisin.",
    "L’Andalousie n’y est pas.",
    "On y parle espagnol, mais ce n’est pas là."
   ],
   "orale": "L’Andalousie a pour capitale Séville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-089",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Canton du Valais, en Suisse ?",
   "bonne": "Sion",
   "faux": [
    "Martigny",
    "Brigue",
    "Monthey"
   ],
   "explFaux": [
    "C’est une ville importante du canton.",
    "Elle est dans le Haut-Valais.",
    "C’est une ville du Bas-Valais."
   ],
   "orale": "Sion est dominée par ses deux collines.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-090",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand département de France métropolitaine ?",
   "bonne": "La Gironde",
   "faux": [
    "Les Landes",
    "La Dordogne",
    "La Côte-d’Or"
   ],
   "explFaux": [
    "Elles sont un peu plus petites.",
    "Elle est plus petite.",
    "Elle est plus petite."
   ],
   "orale": "La Gironde couvre près de 10 000 kilomètres carrés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-091",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle ville est la préfecture de l’Isère ?",
   "bonne": "Grenoble",
   "faux": [
    "Vienne",
    "Chambéry",
    "Valence"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "Préfecture de la Savoie.",
    "Préfecture de la Drôme."
   ],
   "orale": "Grenoble est entourée de trois massifs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-092",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel fleuve se jette dans l’Atlantique à Saint-Nazaire ?",
   "bonne": "La Loire",
   "faux": [
    "La Vilaine",
    "La Charente",
    "La Gironde"
   ],
   "explFaux": [
    "Elle se jette plus au nord.",
    "Elle se jette près de Rochefort.",
    "C’est l’estuaire près de Royan."
   ],
   "orale": "L’estuaire de la Loire accueille le port de Saint-Nazaire.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-093",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Hongrie ?",
   "bonne": "Budapest",
   "faux": [
    "Bucarest",
    "Belgrade",
    "Sofia"
   ],
   "explFaux": [
    "Capitale de la Roumanie.",
    "Capitale de la Serbie.",
    "Capitale de la Bulgarie."
   ],
   "orale": "Budapest réunit Buda et Pest.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-094",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale administrative de la Birmanie ?",
   "bonne": "Naypyidaw",
   "faux": [
    "Rangoun",
    "Mandalay",
    "Vientiane"
   ],
   "explFaux": [
    "C’est l’ancienne capitale.",
    "C’est la deuxième ville.",
    "Capitale du Laos."
   ],
   "orale": "Naypyidaw est devenue capitale au milieu des années 2000.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-095",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pays est entièrement enclavé dans l’Afrique du Sud ?",
   "bonne": "Le Lesotho",
   "faux": [
    "L’Eswatini",
    "Le Botswana",
    "La Namibie"
   ],
   "explFaux": [
    "Il touche aussi le Mozambique.",
    "Il a d’autres voisins.",
    "Elle a une côte atlantique."
   ],
   "orale": "Le Lesotho est un royaume de montagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-096",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel département se trouve le mont Saint-Michel ?",
   "bonne": "La Manche",
   "faux": [
    "L’Ille-et-Vilaine",
    "Le Calvados",
    "Les Côtes-d’Armor"
   ],
   "explFaux": [
    "Elle borde la baie, sans le mont.",
    "Il est plus à l’est.",
    "Elles sont en Bretagne."
   ],
   "orale": "Le mont est en Normandie, dans la Manche.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-097",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus haute cascade du monde à chute ininterrompue ?",
   "bonne": "Le Salto Ángel",
   "faux": [
    "Les chutes du Niagara",
    "Les chutes Victoria",
    "Les chutes d’Iguazú"
   ],
   "explFaux": [
    "Elles sont larges mais peu hautes.",
    "Elles sont moins hautes.",
    "Elles sont moins hautes."
   ],
   "orale": "Au Venezuela, le Salto Ángel approche 980 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-098",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Lettonie ?",
   "bonne": "Riga",
   "faux": [
    "Vilnius",
    "Tallinn",
    "Minsk"
   ],
   "explFaux": [
    "Capitale de la Lituanie.",
    "Capitale de l’Estonie.",
    "Capitale de la Biélorussie."
   ],
   "orale": "Riga est la plus grande ville des pays baltes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-099",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel massif sépare l’Alsace de la Lorraine ?",
   "bonne": "Les Vosges",
   "faux": [
    "Le Jura",
    "Les Ardennes",
    "Le Morvan"
   ],
   "explFaux": [
    "Il longe la Suisse.",
    "Elles sont au nord.",
    "Il est en Bourgogne."
   ],
   "orale": "Les Vosges dominent la plaine d’Alsace.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-100",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle île de l’océan Indien est un département français avec le Piton de la Fournaise ?",
   "bonne": "La Réunion",
   "faux": [
    "Maurice",
    "Mayotte",
    "Les Seychelles"
   ],
   "explFaux": [
    "C’est un État indépendant.",
    "Elle n’a pas ce volcan.",
    "C’est un État indépendant."
   ],
   "orale": "Le Piton de la Fournaise est très actif.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-101",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est surnommée la Ville rose ?",
   "bonne": "Toulouse",
   "faux": [
    "Albi",
    "Montauban",
    "Perpignan"
   ],
   "explFaux": [
    "Elle est aussi en brique, mais on dit Albi la rouge.",
    "Elle n’a pas ce surnom officiel.",
    "On ne la surnomme pas ainsi."
   ],
   "orale": "Toulouse doit ce surnom à ses briques.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-102",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour son festival de cinéma sur la Croisette ?",
   "bonne": "Cannes",
   "faux": [
    "Nice",
    "Deauville",
    "Biarritz"
   ],
   "explFaux": [
    "Nice est connue pour sa promenade des Anglais.",
    "Son festival est consacré au cinéma américain.",
    "Elle est sur la côte basque."
   ],
   "orale": "Le Festival de Cannes se tient chaque printemps.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-103",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est connue pour ses apparitions et ses pèlerinages dans les Pyrénées ?",
   "bonne": "Lourdes",
   "faux": [
    "Lisieux",
    "Vézelay",
    "Rocamadour"
   ],
   "explFaux": [
    "Elle est en Normandie.",
    "Elle est en Bourgogne.",
    "Elle est dans le Lot."
   ],
   "orale": "Lourdes accueille des millions de visiteurs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-104",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville se trouve le palais des Papes ?",
   "bonne": "Avignon",
   "faux": [
    "Arles",
    "Nîmes",
    "Orange"
   ],
   "explFaux": [
    "Arles est connue pour ses arènes.",
    "Nîmes a la Maison carrée.",
    "Orange a son théâtre antique."
   ],
   "orale": "Les papes ont résidé à Avignon au 14e siècle.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-105",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est la capitale mondiale autoproclamée de la porcelaine française ?",
   "bonne": "Limoges",
   "faux": [
    "Quimper",
    "Gien",
    "Vallauris"
   ],
   "explFaux": [
    "Quimper est connue pour sa faïence.",
    "Gien est connue pour sa faïence.",
    "Vallauris est connue pour sa poterie."
   ],
   "orale": "La porcelaine de Limoges est réputée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-106",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment appelait-on le Sri Lanka autrefois ?",
   "bonne": "Ceylan",
   "faux": [
    "Siam",
    "Formose",
    "Perse"
   ],
   "explFaux": [
    "C’est l’ancien nom de la Thaïlande.",
    "C’est l’ancien nom de Taïwan.",
    "C’est l’ancien nom de l’Iran."
   ],
   "orale": "Le thé de Ceylan garde ce souvenir.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-107",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nom portait autrefois la Thaïlande ?",
   "bonne": "Le Siam",
   "faux": [
    "Le Tonkin",
    "L’Annam",
    "La Birmanie"
   ],
   "explFaux": [
    "C’était le nord du Vietnam.",
    "C’était le centre du Vietnam.",
    "C’est un pays voisin."
   ],
   "orale": "Le pays a pris le nom de Thaïlande en 1939, puis définitivement en 1949.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-108",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel est le nom actuel de la Perse ?",
   "bonne": "L’Iran",
   "faux": [
    "L’Irak",
    "La Syrie",
    "L’Afghanistan"
   ],
   "explFaux": [
    "C’est l’ancienne Mésopotamie.",
    "Son nom n’a pas ce lien.",
    "C’est un pays voisin."
   ],
   "orale": "Le nom Iran est officiel à l’international depuis 1935.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-109",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est réputée pour ses bêtises, des bonbons à la menthe ?",
   "bonne": "Cambrai",
   "faux": [
    "Arras",
    "Douai",
    "Amiens"
   ],
   "explFaux": [
    "Arras a ses cœurs en pain d’épices.",
    "Douai n’est pas connue pour ce bonbon.",
    "Amiens a ses macarons."
   ],
   "orale": "Les bêtises de Cambrai sont célèbres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-110",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle station thermale a donné son nom à un gouvernement de 1940 à 1944 ?",
   "bonne": "Vichy",
   "faux": [
    "Évian",
    "Vittel",
    "Aix-les-Bains"
   ],
   "explFaux": [
    "Évian est connue pour son eau et les accords de 1962.",
    "Vittel est connue pour son eau.",
    "C’est une station savoyarde."
   ],
   "orale": "Le gouvernement s’était installé à Vichy.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-111",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville accueille la cathédrale où furent sacrés de nombreux rois de France ?",
   "bonne": "Reims",
   "faux": [
    "Chartres",
    "Amiens",
    "Saint-Denis"
   ],
   "explFaux": [
    "Chartres est célèbre pour ses vitraux.",
    "Sa cathédrale est la plus vaste de France.",
    "C’est la nécropole des rois."
   ],
   "orale": "De nombreux sacres ont eu lieu à Reims.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-112",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Sur quelle côte se trouve Saint-Tropez ?",
   "bonne": "La Côte d’Azur",
   "faux": [
    "La Côte d’Opale",
    "La Côte d’Argent",
    "La Côte d’Émeraude"
   ],
   "explFaux": [
    "Elle est dans le Pas-de-Calais et le Nord.",
    "Elle longe l’Aquitaine.",
    "Elle est en Bretagne."
   ],
   "orale": "Saint-Tropez est dans le Var.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-113",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de la Creuse ?",
   "bonne": "Guéret",
   "faux": [
    "Aubusson",
    "Tulle",
    "Aurillac"
   ],
   "explFaux": [
    "Célèbre pour ses tapisseries, c’est une sous-préfecture.",
    "Préfecture de la Corrèze.",
    "Préfecture du Cantal."
   ],
   "orale": "Guéret est la préfecture de la Creuse.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-114",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour sa moutarde ?",
   "bonne": "Dijon",
   "faux": [
    "Beaune",
    "Mâcon",
    "Besançon"
   ],
   "explFaux": [
    "Beaune est connue pour ses hospices et ses vins.",
    "Mâcon est connue pour ses vins.",
    "Besançon est connue pour l’horlogerie."
   ],
   "orale": "La moutarde de Dijon est connue dans le monde entier.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-115",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville bretonne est entourée de remparts et liée aux corsaires ?",
   "bonne": "Saint-Malo",
   "faux": [
    "Brest",
    "Vannes",
    "Lorient"
   ],
   "explFaux": [
    "Brest est un grand port militaire.",
    "Elle a des remparts mais n’est pas la cité des corsaires.",
    "Lorient est liée à la Compagnie des Indes."
   ],
   "orale": "Surcouf est né à Saint-Malo.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-116",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pays s’appelait autrefois la Haute-Volta ?",
   "bonne": "Le Burkina Faso",
   "faux": [
    "Le Bénin",
    "Le Mali",
    "Le Ghana"
   ],
   "explFaux": [
    "Il s’appelait le Dahomey.",
    "Il s’appelait le Soudan français.",
    "Il s’appelait la Côte-de-l’Or."
   ],
   "orale": "La Haute-Volta a changé de nom en 1984.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-117",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle région produit-on le champagne ?",
   "bonne": "La Champagne",
   "faux": [
    "La Bourgogne",
    "L’Alsace",
    "Le Bordelais"
   ],
   "explFaux": [
    "Elle produit d’autres vins.",
    "Elle produit notamment du crémant.",
    "Il produit les vins de Bordeaux."
   ],
   "orale": "Seul le vin de Champagne porte ce nom.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-118",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est réputée pour ses nougats ?",
   "bonne": "Montélimar",
   "faux": [
    "Valence",
    "Privas",
    "Carpentras"
   ],
   "explFaux": [
    "Valence est voisine.",
    "Privas est connue pour ses marrons.",
    "Carpentras est connue pour ses berlingots."
   ],
   "orale": "Le nougat de Montélimar est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-119",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle principauté est célèbre pour son casino de Monte-Carlo ?",
   "bonne": "Monaco",
   "faux": [
    "Andorre",
    "Le Liechtenstein",
    "Le Luxembourg"
   ],
   "explFaux": [
    "Elle est dans les Pyrénées.",
    "Il est entre Suisse et Autriche.",
    "C’est un grand-duché."
   ],
   "orale": "Monte-Carlo est un quartier de Monaco.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-120",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel était le nom de Saint-Pétersbourg à l’époque soviétique, après 1924 ?",
   "bonne": "Leningrad",
   "faux": [
    "Stalingrad",
    "Kaliningrad",
    "Gorki"
   ],
   "explFaux": [
    "C’est aujourd’hui Volgograd.",
    "C’est l’ancienne Königsberg.",
    "C’est Nijni Novgorod."
   ],
   "orale": "La ville a retrouvé son nom en 1991.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-001",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui habitait dans les châteaux forts au Moyen Âge ?",
   "bonne": "Les seigneurs",
   "faux": [
    "Les astronautes",
    "Les dinosaures",
    "Les pompiers d’aujourd’hui"
   ],
   "explFaux": [
    "Il n’y avait pas de fusées à cette époque.",
    "Ils avaient disparu depuis très longtemps.",
    "Ce métier moderne n’existait pas ainsi."
   ],
   "orale": "Le seigneur vivait au château avec sa famille.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-002",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que portait un chevalier pour se protéger ?",
   "bonne": "Une armure",
   "faux": [
    "Un pyjama",
    "Un maillot de bain",
    "Une blouse de docteur"
   ],
   "explFaux": [
    "Un pyjama sert à dormir.",
    "Il ne protège pas des coups.",
    "Elle sert à soigner."
   ],
   "orale": "L’armure protégeait le corps au combat.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-003",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quels animaux géants ont vécu bien avant les humains ?",
   "bonne": "Les dinosaures",
   "faux": [
    "Les éléphants",
    "Les baleines",
    "Les girafes"
   ],
   "explFaux": [
    "Il y en a encore aujourd’hui.",
    "Elles vivent toujours dans les océans.",
    "Elles vivent toujours en Afrique."
   ],
   "orale": "Les grands dinosaures ont disparu il y a environ 66 millions d’années.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-004",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où les hommes préhistoriques s’abritaient-ils parfois ?",
   "bonne": "À l’entrée des grottes",
   "faux": [
    "Dans des gratte-ciel",
    "Dans des caravanes",
    "Dans des châteaux"
   ],
   "explFaux": [
    "Ils n’existaient pas encore.",
    "La roue n’était pas inventée.",
    "Les châteaux sont venus bien plus tard."
   ],
   "orale": "Ils utilisaient des grottes, des abris et des huttes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-005",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que les hommes préhistoriques ont appris à maîtriser ?",
   "bonne": "Le feu",
   "faux": [
    "L’électricité",
    "L’internet",
    "Le moteur"
   ],
   "explFaux": [
    "Elle est utilisée depuis peu dans l’histoire.",
    "C’est très récent.",
    "Il date de l’époque moderne."
   ],
   "orale": "Le feu servait à se chauffer et à cuire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-006",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui dirigeait un royaume ?",
   "bonne": "Le roi ou la reine",
   "faux": [
    "Le facteur",
    "Le boulanger",
    "Le jardinier"
   ],
   "explFaux": [
    "Il distribue le courrier.",
    "Il fait le pain.",
    "Il s’occupe des plantes."
   ],
   "orale": "Un royaume est dirigé par un roi ou une reine.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-007",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelait le chef des Gaulois qui affronta Jules César ?",
   "bonne": "Vercingétorix",
   "faux": [
    "Astérix",
    "Napoléon",
    "Charlemagne"
   ],
   "explFaux": [
    "C’est un héros de bande dessinée.",
    "Il a vécu bien plus tard.",
    "Il a vécu plusieurs siècles après."
   ],
   "orale": "Vercingétorix s’est rendu à Alésia.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-008",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que construisaient les Égyptiens pour certains de leurs pharaons ?",
   "bonne": "Des pyramides",
   "faux": [
    "Des igloos",
    "Des gares",
    "Des stades de football"
   ],
   "explFaux": [
    "Ce sont des abris de neige.",
    "Il n’y avait pas de trains.",
    "Le football moderne n’existait pas."
   ],
   "orale": "Les pyramides étaient des tombeaux.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-009",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelait-on les rois de l’Égypte ancienne ?",
   "bonne": "Les pharaons",
   "faux": [
    "Les tsars",
    "Les samouraïs",
    "Les vikings"
   ],
   "explFaux": [
    "C’était en Russie.",
    "C’étaient des guerriers japonais.",
    "C’étaient des navigateurs du Nord."
   ],
   "orale": "Le pharaon dirigeait l’Égypte.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-010",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi les chevaliers combattaient-ils souvent ?",
   "bonne": "Une épée",
   "faux": [
    "Une raquette",
    "Un parapluie",
    "Une cuillère"
   ],
   "explFaux": [
    "Elle sert au tennis.",
    "Il protège de la pluie.",
    "Elle sert à manger."
   ],
   "orale": "L’épée était l’arme typique du chevalier.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-011",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi se déplaçaient les chevaliers ?",
   "bonne": "Sur un cheval",
   "faux": [
    "À vélo",
    "En voiture",
    "En avion"
   ],
   "explFaux": [
    "Le vélo n’existait pas.",
    "La voiture n’existait pas.",
    "L’avion n’existait pas."
   ],
   "orale": "Le mot chevalier vient du cheval.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-012",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui étaient les Vikings ?",
   "bonne": "Des navigateurs venus du nord",
   "faux": [
    "Des bâtisseurs de pyramides",
    "Des empereurs de Chine",
    "Des cow-boys"
   ],
   "explFaux": [
    "C’étaient les Égyptiens.",
    "Ils vivaient très loin de la Chine.",
    "Les cow-boys sont bien plus récents."
   ],
   "orale": "Les Vikings venaient de Scandinavie.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-013",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment voyageait-on loin sur la mer autrefois ?",
   "bonne": "En bateau à voiles",
   "faux": [
    "En hélicoptère",
    "En métro",
    "En fusée"
   ],
   "explFaux": [
    "Il n’existait pas.",
    "Il n’existait pas.",
    "Elle sert à aller dans l’espace."
   ],
   "orale": "Le vent poussait les voiles.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-014",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui fut l’un des rois de France surnommé le Roi-Soleil ?",
   "bonne": "Louis XIV",
   "faux": [
    "Louis XVI",
    "Henri IV",
    "François Ier"
   ],
   "explFaux": [
    "Il régnait lors de la Révolution.",
    "On parle de lui pour la poule au pot.",
    "Il est lié à la Renaissance."
   ],
   "orale": "Louis XIV a fait agrandir Versailles.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-015",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle fête nationale célèbre-t-on le 14 juillet en France ?",
   "bonne": "La fête nationale",
   "faux": [
    "Noël",
    "Halloween",
    "Le Nouvel An"
   ],
   "explFaux": [
    "C’est le 25 décembre.",
    "C’est le 31 octobre.",
    "C’est le 1er janvier."
   ],
   "orale": "On fête le 14 juillet avec défilé et feux d’artifice.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-016",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi écrivait-on souvent autrefois avant le stylo ?",
   "bonne": "Une plume",
   "faux": [
    "Un clavier",
    "Une tablette tactile",
    "Un téléphone portable"
   ],
   "explFaux": [
    "Il est moderne.",
    "Elle est très récente.",
    "Il est récent."
   ],
   "orale": "On trempait la plume dans l’encre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-017",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un musée d’histoire montre ?",
   "bonne": "Des objets du passé",
   "faux": [
    "Des inventions du futur",
    "Seulement des jouets neufs",
    "Des légumes à vendre"
   ],
   "explFaux": [
    "Le futur n’existe pas encore.",
    "Ils ne racontent pas le passé.",
    "C’est un marché."
   ],
   "orale": "Les objets anciens racontent comment on vivait.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-018",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans les grottes de quel site voit-on des peintures préhistoriques célèbres ?",
   "bonne": "Lascaux",
   "faux": [
    "Versailles",
    "Carnac",
    "Alésia"
   ],
   "explFaux": [
    "C’est un château.",
    "On y voit des menhirs alignés.",
    "C’est un site de bataille gauloise."
   ],
   "orale": "Lascaux est en Dordogne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-019",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier homme à marcher sur la Lune ?",
   "bonne": "Neil Armstrong",
   "faux": [
    "Christophe Colomb",
    "Youri Gagarine",
    "Thomas Pesquet"
   ],
   "explFaux": [
    "Il a navigué vers l’Amérique.",
    "Il fut le premier dans l’espace.",
    "Cet astronaute français n’a pas marché sur la Lune."
   ],
   "orale": "Neil Armstrong y a marché en 1969.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-020",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui travaillait la terre au Moyen Âge ?",
   "bonne": "Les paysans",
   "faux": [
    "Les informaticiens",
    "Les pilotes",
    "Les cinéastes"
   ],
   "explFaux": [
    "Ce métier n’existait pas.",
    "Il n’y avait pas d’avions.",
    "Le cinéma n’existait pas."
   ],
   "orale": "La plupart des gens étaient des paysans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-021",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En quelle année a commencé la Révolution française ?",
   "bonne": "1789",
   "faux": [
    "1515",
    "1914",
    "1492"
   ],
   "explFaux": [
    "C’est la bataille de Marignan.",
    "C’est le début de la Première Guerre mondiale.",
    "C’est le voyage de Christophe Colomb."
   ],
   "orale": "La prise de la Bastille date de 1789.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-022",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a atteint l’Amérique en 1492 pour le compte de l’Espagne ?",
   "bonne": "Christophe Colomb",
   "faux": [
    "Magellan",
    "Marco Polo",
    "Vasco de Gama"
   ],
   "explFaux": [
    "Son expédition a fait le tour du monde plus tard.",
    "Il a voyagé en Asie.",
    "Il a rejoint l’Inde."
   ],
   "orale": "Colomb a traversé l’Atlantique en 1492.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-023",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel roi des Francs fut couronné empereur en l’an 800 ?",
   "bonne": "Charlemagne",
   "faux": [
    "Clovis",
    "Hugues Capet",
    "Saint Louis"
   ],
   "explFaux": [
    "Il a vécu environ trois siècles plus tôt.",
    "Il fut roi en 987.",
    "Il régna au 13e siècle."
   ],
   "orale": "Charlemagne fut couronné à Rome à Noël 800.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-024",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle prison parisienne fut prise le 14 juillet 1789 ?",
   "bonne": "La Bastille",
   "faux": [
    "La Conciergerie",
    "Le château d’If",
    "La Santé"
   ],
   "explFaux": [
    "Elle servit sous la Terreur.",
    "Il est à Marseille.",
    "Elle fut construite au 19e siècle."
   ],
   "orale": "La prise de la Bastille est un symbole de la Révolution.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-025",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier empereur des Français ?",
   "bonne": "Napoléon Bonaparte",
   "faux": [
    "Napoléon III",
    "Louis XVI",
    "Charles de Gaulle"
   ],
   "explFaux": [
    "Il fut le second empereur.",
    "Il était roi.",
    "Il fut président."
   ],
   "orale": "Napoléon fut sacré en 1804.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-026",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En quelle année a commencé la Première Guerre mondiale ?",
   "bonne": "1914",
   "faux": [
    "1939",
    "1870",
    "1918"
   ],
   "explFaux": [
    "C’est le début de la Seconde.",
    "C’est la guerre franco-prussienne.",
    "C’est la fin de la Première."
   ],
   "orale": "La guerre a duré de 1914 à 1918.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-027",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel jour commémore l’armistice de 1918 en France ?",
   "bonne": "Le 11 novembre",
   "faux": [
    "Le 8 mai",
    "Le 14 juillet",
    "Le 1er mai"
   ],
   "explFaux": [
    "Il marque la victoire de 1945.",
    "C’est la fête nationale.",
    "C’est la fête du Travail."
   ],
   "orale": "L’armistice a été signé le 11 novembre 1918.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-028",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle jeune femme a aidé à libérer Orléans en 1429 ?",
   "bonne": "Jeanne d’Arc",
   "faux": [
    "Marie-Antoinette",
    "Catherine de Médicis",
    "Aliénor d’Aquitaine"
   ],
   "explFaux": [
    "Elle vécut au 18e siècle.",
    "Elle vécut au 16e siècle.",
    "Elle vécut au 12e siècle."
   ],
   "orale": "Jeanne d’Arc a fait lever le siège d’Orléans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-029",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel peuple de l’Antiquité a construit le Colisée ?",
   "bonne": "Les Romains",
   "faux": [
    "Les Grecs",
    "Les Égyptiens",
    "Les Gaulois"
   ],
   "explFaux": [
    "Ils ont bâti le Parthénon.",
    "Ils ont bâti les pyramides.",
    "Ils n’ont pas construit ce monument."
   ],
   "orale": "Le Colisée fut inauguré vers l’an 80.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-030",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelait l’écriture de l’Égypte ancienne faite de signes dessinés ?",
   "bonne": "Les hiéroglyphes",
   "faux": [
    "L’alphabet latin",
    "Le braille",
    "Le morse"
   ],
   "explFaux": [
    "C’est le nôtre.",
    "Il est destiné à la lecture tactile.",
    "Il sert à transmettre des signaux."
   ],
   "orale": "Champollion les a déchiffrés en 1822.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-031",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel inventeur a mis au point l’imprimerie à caractères mobiles en Europe ?",
   "bonne": "Gutenberg",
   "faux": [
    "Edison",
    "Pasteur",
    "Léonard de Vinci"
   ],
   "explFaux": [
    "Il est connu pour l’ampoule.",
    "Il est connu pour la vaccination contre la rage.",
    "Il n’a pas inventé ce procédé."
   ],
   "orale": "Gutenberg travaillait à Mayence vers 1450.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-032",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel roi de France est lié à la victoire de Marignan en 1515 ?",
   "bonne": "François Ier",
   "faux": [
    "Louis XIV",
    "Henri IV",
    "Louis XI"
   ],
   "explFaux": [
    "Il naquit plus d’un siècle après.",
    "Il naquit en 1553.",
    "Il mourut en 1483."
   ],
   "orale": "Marignan eut lieu la première année de son règne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-033",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel mur séparait une ville allemande jusqu’en 1989 ?",
   "bonne": "Le mur de Berlin",
   "faux": [
    "La Grande Muraille",
    "Le mur d’Hadrien",
    "La ligne Maginot"
   ],
   "explFaux": [
    "Elle est en Chine.",
    "Il est en Grande-Bretagne.",
    "Ce sont des fortifications françaises."
   ],
   "orale": "Le mur de Berlin est tombé en novembre 1989.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-034",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle civilisation a inventé les Jeux olympiques antiques ?",
   "bonne": "La Grèce antique",
   "faux": [
    "Rome",
    "L’Égypte",
    "La Perse"
   ],
   "explFaux": [
    "Les Romains sont venus ensuite dans l’histoire des Jeux.",
    "Ils n’y sont pas nés.",
    "Ils n’y sont pas nés."
   ],
   "orale": "Ils se tenaient à Olympie.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-035",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a mis au point le premier vaccin contre la rage ?",
   "bonne": "Louis Pasteur",
   "faux": [
    "Marie Curie",
    "Alexander Fleming",
    "Gustave Eiffel"
   ],
   "explFaux": [
    "Elle a étudié la radioactivité.",
    "Il a découvert la pénicilline.",
    "Il était ingénieur."
   ],
   "orale": "Pasteur a soigné Joseph Meister en 1885.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-036",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel était le nom de la route commerciale entre la Chine et l’Europe ?",
   "bonne": "La route de la soie",
   "faux": [
    "La route du rhum",
    "La route 66",
    "La voie Appienne"
   ],
   "explFaux": [
    "C’est une course à la voile.",
    "Elle est aux États-Unis.",
    "C’est une route romaine."
   ],
   "orale": "On y échangeait soie, épices et idées.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-037",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui fut la dernière reine de France avant la chute de la monarchie en 1792 ?",
   "bonne": "Marie-Antoinette",
   "faux": [
    "Catherine de Médicis",
    "Anne d’Autriche",
    "Marie de Médicis"
   ],
   "explFaux": [
    "Elle vécut au 16e siècle.",
    "Elle était la mère de Louis XIV.",
    "Elle était la femme d’Henri IV."
   ],
   "orale": "Marie-Antoinette était l’épouse de Louis XVI.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-038",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la période avant l’invention de l’écriture ?",
   "bonne": "La Préhistoire",
   "faux": [
    "L’Antiquité",
    "Le Moyen Âge",
    "La Renaissance"
   ],
   "explFaux": [
    "Elle commence avec l’écriture.",
    "Il vient après l’Antiquité.",
    "Elle est bien plus tardive."
   ],
   "orale": "L’écriture marque le début de l’Histoire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-039",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel navigateur a lancé la première expédition qui fit le tour du monde ?",
   "bonne": "Magellan",
   "faux": [
    "Colomb",
    "Jacques Cartier",
    "James Cook"
   ],
   "explFaux": [
    "Il n’a pas fait le tour du monde.",
    "Il a exploré le Canada.",
    "Il vécut au 18e siècle."
   ],
   "orale": "Magellan mourut en route, Elcano termina le voyage.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-040",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel chef militaire a franchi les Alpes avec des éléphants ?",
   "bonne": "Hannibal",
   "faux": [
    "Jules César",
    "Attila",
    "Alexandre le Grand"
   ],
   "explFaux": [
    "Il n’est pas connu pour cet exploit.",
    "Il dirigeait les Huns.",
    "Ses campagnes allaient vers l’Orient."
   ],
   "orale": "Hannibal venait de Carthage.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-041",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année Napoléon a-t-il été vaincu à Waterloo ?",
   "bonne": "1815",
   "faux": [
    "1805",
    "1812",
    "1821"
   ],
   "explFaux": [
    "C’est la victoire d’Austerlitz.",
    "C’est la campagne de Russie.",
    "C’est l’année de sa mort."
   ],
   "orale": "Waterloo est en Belgique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-042",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel événement déclencha l’entrée des États-Unis dans la Seconde Guerre mondiale ?",
   "bonne": "L’attaque de Pearl Harbor",
   "faux": [
    "Le débarquement de Normandie",
    "L’invasion de la Pologne",
    "La bataille de Stalingrad"
   ],
   "explFaux": [
    "Il eut lieu en 1944.",
    "Elle déclencha la guerre en Europe en 1939.",
    "Elle opposa Allemands et Soviétiques."
   ],
   "orale": "L’attaque eut lieu en décembre 1941.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-043",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "À quelle date eut lieu le débarquement de Normandie ?",
   "bonne": "Le 6 juin 1944",
   "faux": [
    "Le 8 mai 1945",
    "Le 18 juin 1940",
    "Le 25 août 1944"
   ],
   "explFaux": [
    "C’est la capitulation allemande.",
    "C’est l’appel du général de Gaulle.",
    "C’est la libération de Paris."
   ],
   "orale": "On l’appelle le Jour J.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-044",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui lança un appel à continuer le combat le 18 juin 1940 ?",
   "bonne": "Charles de Gaulle",
   "faux": [
    "Philippe Pétain",
    "Jean Moulin",
    "Winston Churchill"
   ],
   "explFaux": [
    "Il demanda l’arrêt des combats.",
    "Il unifia la Résistance plus tard.",
    "Il dirigeait le Royaume-Uni."
   ],
   "orale": "L’appel fut diffusé par la BBC.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-045",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle loi de 1905 concerne les rapports entre l’État et les religions ?",
   "bonne": "La séparation des Églises et de l’État",
   "faux": [
    "La loi Jules Ferry sur l’école",
    "L’abolition de la peine de mort",
    "Le droit de vote des femmes"
   ],
   "explFaux": [
    "Elle date des années 1880.",
    "Elle date de 1981.",
    "Il date de 1944."
   ],
   "orale": "Cette loi est un pilier de la laïcité.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-046",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année les Françaises ont-elles obtenu le droit de vote ?",
   "bonne": "1944",
   "faux": [
    "1789",
    "1936",
    "1968"
   ],
   "explFaux": [
    "Les femmes n’ont pas obtenu le vote alors.",
    "Des femmes entrèrent au gouvernement, sans droit de vote.",
    "C’est plus de vingt ans trop tard."
   ],
   "orale": "Elles ont voté pour la première fois en 1945.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-047",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a aboli définitivement l’esclavage dans les colonies françaises en 1848 ?",
   "bonne": "La Deuxième République",
   "faux": [
    "Napoléon Ier",
    "Louis XIV",
    "La Troisième République"
   ],
   "explFaux": [
    "Il l’avait rétabli en 1802.",
    "Le Code noir date de son règne.",
    "Elle commence en 1870."
   ],
   "orale": "Victor Schœlcher a porté ce décret.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-048",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle bataille de 1916 est devenue le symbole de la Grande Guerre en France ?",
   "bonne": "Verdun",
   "faux": [
    "Austerlitz",
    "Azincourt",
    "Diên Biên Phu"
   ],
   "explFaux": [
    "C’est une bataille de Napoléon.",
    "Elle date de 1415.",
    "Elle date de 1954."
   ],
   "orale": "La bataille de Verdun a duré dix mois.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-049",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la confrontation entre les États-Unis et l’URSS après 1945 ?",
   "bonne": "La guerre froide",
   "faux": [
    "La guerre de Cent Ans",
    "La guerre de Sécession",
    "La guerre éclair"
   ],
   "explFaux": [
    "Elle opposa France et Angleterre.",
    "Elle divisa les États-Unis au 19e siècle.",
    "C’est une tactique militaire."
   ],
   "orale": "Les deux blocs ne se sont pas combattus directement.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-050",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel empire avait pour capitale Constantinople jusqu’en 1453 ?",
   "bonne": "L’Empire byzantin",
   "faux": [
    "L’Empire aztèque",
    "L’Empire mongol",
    "L’Empire carolingien"
   ],
   "explFaux": [
    "Sa capitale était Tenochtitlan.",
    "Constantinople n’était pas sa capitale.",
    "Son centre était à Aix-la-Chapelle."
   ],
   "orale": "Les Ottomans ont pris la ville en 1453.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-051",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier président des États-Unis ?",
   "bonne": "George Washington",
   "faux": [
    "Abraham Lincoln",
    "Thomas Jefferson",
    "Benjamin Franklin"
   ],
   "explFaux": [
    "Il fut le seizième.",
    "Il fut le troisième.",
    "Il ne fut jamais président."
   ],
   "orale": "Washington prit ses fonctions en 1789.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-052",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle guerre opposa principalement la France et l’Angleterre de 1337 à 1453 ?",
   "bonne": "La guerre de Cent Ans",
   "faux": [
    "La guerre de Trente Ans",
    "La guerre de Sept Ans",
    "Les guerres de Religion"
   ],
   "explFaux": [
    "Elle eut lieu au 17e siècle.",
    "Elle eut lieu au 18e siècle.",
    "Elles divisèrent la France au 16e siècle."
   ],
   "orale": "Elle a en réalité duré 116 ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-053",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel texte fut proclamé en août 1789 ?",
   "bonne": "La Déclaration des droits de l’homme et du citoyen",
   "faux": [
    "Le Code civil",
    "L’édit de Nantes",
    "La Constitution de la Ve République"
   ],
   "explFaux": [
    "Il date de 1804.",
    "Il date de 1598.",
    "Elle date de 1958."
   ],
   "orale": "Ce texte affirme la liberté et l’égalité en droits.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-054",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel roi signa l’édit de Nantes en 1598 ?",
   "bonne": "Henri IV",
   "faux": [
    "Louis XIV",
    "François Ier",
    "Charles IX"
   ],
   "explFaux": [
    "Il le révoqua en 1685.",
    "Il mourut en 1547.",
    "Il mourut en 1574."
   ],
   "orale": "L’édit accordait des droits aux protestants.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-055",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année a eu lieu la révolution russe qui porta les bolcheviks au pouvoir ?",
   "bonne": "1917",
   "faux": [
    "1905",
    "1924",
    "1945"
   ],
   "explFaux": [
    "La révolution de 1905 ne les porta pas au pouvoir.",
    "C’est la mort de Lénine.",
    "C’est la fin de la Seconde Guerre mondiale."
   ],
   "orale": "Les bolcheviks ont pris le pouvoir en octobre 1917.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-056",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel leader sud-africain fut emprisonné 27 ans avant de devenir président ?",
   "bonne": "Nelson Mandela",
   "faux": [
    "Desmond Tutu",
    "Martin Luther King",
    "Gandhi"
   ],
   "explFaux": [
    "Il était archevêque.",
    "Il était américain.",
    "Il a mené la lutte en Inde."
   ],
   "orale": "Mandela fut élu en 1994.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-057",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui mena la marche du sel en 1930 ?",
   "bonne": "Gandhi",
   "faux": [
    "Nehru",
    "Mao Zedong",
    "Hô Chi Minh"
   ],
   "explFaux": [
    "Il devint Premier ministre plus tard.",
    "Il est lié à la Longue Marche.",
    "Il est lié au Vietnam."
   ],
   "orale": "La marche contestait un impôt britannique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-058",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville japonaise reçut la première bombe atomique ?",
   "bonne": "Hiroshima",
   "faux": [
    "Nagasaki",
    "Tokyo",
    "Kyoto"
   ],
   "explFaux": [
    "Elle fut touchée trois jours après.",
    "Elle subit d’autres bombardements.",
    "Elle fut épargnée."
   ],
   "orale": "C’était le 6 août 1945.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-059",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle République est en place en France depuis 1958 ?",
   "bonne": "La Cinquième",
   "faux": [
    "La Quatrième",
    "La Troisième",
    "La Sixième"
   ],
   "explFaux": [
    "Elle prit fin en 1958.",
    "Elle prit fin en 1940.",
    "Elle n’existe pas."
   ],
   "orale": "La Constitution de 1958 a fondé la Ve République.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-060",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel traité de 1919 fut signé avec l’Allemagne après la Grande Guerre ?",
   "bonne": "Le traité de Versailles",
   "faux": [
    "Le traité de Rome",
    "Le traité de Maastricht",
    "Le traité de Verdun"
   ],
   "explFaux": [
    "Il date de 1957.",
    "Il date de 1992.",
    "Il date de 843."
   ],
   "orale": "Il fut signé dans la galerie des Glaces.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-061",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel traité de 1992 a créé l’Union européenne ?",
   "bonne": "Le traité de Maastricht",
   "faux": [
    "Le traité de Rome",
    "Le traité de Lisbonne",
    "Le traité de Versailles"
   ],
   "explFaux": [
    "Il créa la Communauté économique européenne.",
    "Il a réformé l’Union plus tard.",
    "Il date de 1919."
   ],
   "orale": "Il a aussi préparé la monnaie unique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-062",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année l’euro est-il arrivé en pièces et billets ?",
   "bonne": "2002",
   "faux": [
    "1999",
    "1992",
    "2005"
   ],
   "explFaux": [
    "L’euro existait alors sans pièces ni billets.",
    "C’est le traité de Maastricht.",
    "C’est trop tard."
   ],
   "orale": "Les billets ont circulé le 1er janvier 2002.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-063",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle catastrophe nucléaire eut lieu en 1986 ?",
   "bonne": "Tchernobyl",
   "faux": [
    "Fukushima",
    "Three Mile Island",
    "Hiroshima"
   ],
   "explFaux": [
    "Elle date de 2011.",
    "Elle date de 1979.",
    "C’est un bombardement de 1945."
   ],
   "orale": "Tchernobyl est en Ukraine.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-064",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui fut le dernier dirigeant de l’Union soviétique ?",
   "bonne": "Mikhaïl Gorbatchev",
   "faux": [
    "Boris Eltsine",
    "Léonid Brejnev",
    "Nikita Khrouchtchev"
   ],
   "explFaux": [
    "Il présida la Russie.",
    "Il mourut en 1982.",
    "Il quitta le pouvoir en 1964."
   ],
   "orale": "Gorbatchev démissionna fin 1991.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-065",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel président français fut élu en 1981 ?",
   "bonne": "François Mitterrand",
   "faux": [
    "Valéry Giscard d’Estaing",
    "Jacques Chirac",
    "Georges Pompidou"
   ],
   "explFaux": [
    "Il fut battu cette année-là.",
    "Il fut élu en 1995.",
    "Il fut élu en 1969."
   ],
   "orale": "Mitterrand resta quatorze ans à l’Élysée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-066",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui porta la loi abolissant la peine de mort en France en 1981 ?",
   "bonne": "Robert Badinter",
   "faux": [
    "Simone Veil",
    "Jack Lang",
    "Pierre Mauroy"
   ],
   "explFaux": [
    "Elle porta la loi sur l’IVG.",
    "Il était ministre de la Culture.",
    "Il était Premier ministre, pas garde des Sceaux."
   ],
   "orale": "Badinter était ministre de la Justice.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-067",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle guerre s’acheva avec les accords d’Évian en 1962 ?",
   "bonne": "La guerre d’Algérie",
   "faux": [
    "La guerre d’Indochine",
    "La guerre de Corée",
    "La guerre du Vietnam"
   ],
   "explFaux": [
    "Elle finit avec les accords de Genève en 1954.",
    "L’armistice date de 1953.",
    "Elle finit dans les années 1970."
   ],
   "orale": "L’Algérie devint indépendante en 1962.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-068",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel mouvement secoua la France au printemps 1968 ?",
   "bonne": "Mai 68",
   "faux": [
    "La Commune",
    "Le Front populaire",
    "La Fronde"
   ],
   "explFaux": [
    "Elle date de 1871.",
    "Il date de 1936.",
    "Elle date du 17e siècle."
   ],
   "orale": "Étudiants et salariés ont manifesté et fait grève.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-069",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année l’Allemagne fut-elle réunifiée ?",
   "bonne": "1990",
   "faux": [
    "1989",
    "1991",
    "1985"
   ],
   "explFaux": [
    "C’est la chute du mur.",
    "C’est la fin de l’URSS.",
    "L’Allemagne était encore divisée."
   ],
   "orale": "La réunification date du 3 octobre 1990.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-070",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel gouvernement lança les premiers congés payés en France en 1936 ?",
   "bonne": "Le Front populaire",
   "faux": [
    "Le Cartel des gauches",
    "Le régime de Vichy",
    "Le Gouvernement provisoire"
   ],
   "explFaux": [
    "Il date de 1924.",
    "Il date de 1940.",
    "Il date de 1944."
   ],
   "orale": "Léon Blum dirigeait le gouvernement.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-071",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier humain dans l’espace ?",
   "bonne": "Youri Gagarine",
   "faux": [
    "Neil Armstrong",
    "Alan Shepard",
    "John Glenn"
   ],
   "explFaux": [
    "Il marcha sur la Lune en 1969.",
    "Il vola quelques semaines après.",
    "Il fit une orbite en 1962."
   ],
   "orale": "Gagarine vola le 12 avril 1961.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-072",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle civilisation précolombienne avait Tenochtitlan pour capitale ?",
   "bonne": "Les Aztèques",
   "faux": [
    "Les Incas",
    "Les Mayas",
    "Les Olmèques"
   ],
   "explFaux": [
    "Leur capitale était Cuzco.",
    "Ils avaient plusieurs cités.",
    "Ils sont bien plus anciens."
   ],
   "orale": "Mexico est bâtie sur ce site.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-073",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel roi des Francs fut baptisé à Reims ?",
   "bonne": "Clovis",
   "faux": [
    "Pépin le Bref",
    "Charles Martel",
    "Dagobert"
   ],
   "explFaux": [
    "Il devint roi en 751.",
    "Il était maire du palais.",
    "Il n’est pas connu pour ce baptême."
   ],
   "orale": "Le baptême eut lieu autour de l’an 500.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-074",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle épidémie ravagea l’Europe au milieu du 14e siècle ?",
   "bonne": "La peste noire",
   "faux": [
    "La grippe espagnole",
    "Le choléra de 1832",
    "La variole de Boston"
   ],
   "explFaux": [
    "Elle date de 1918.",
    "Il est bien plus tardif.",
    "Elle n’a pas ravagé l’Europe médiévale."
   ],
   "orale": "Elle tua une grande partie de la population.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-075",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "En quelle année commença la prise de pouvoir de Fidel Castro à Cuba ?",
   "bonne": "1959",
   "faux": [
    "1949",
    "1962",
    "1969"
   ],
   "explFaux": [
    "C’est la proclamation de la Chine populaire.",
    "C’est la crise des missiles.",
    "C’est le premier pas sur la Lune."
   ],
   "orale": "La révolution cubaine triompha en janvier 1959.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-076",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays lança le premier satellite artificiel, Spoutnik ?",
   "bonne": "L’URSS",
   "faux": [
    "Les États-Unis",
    "La France",
    "La Chine"
   ],
   "explFaux": [
    "Ils ont suivi en 1958.",
    "Son premier satellite date de 1965.",
    "Son premier satellite date de 1970."
   ],
   "orale": "Spoutnik fut lancé en 1957.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-077",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel ministre français donna son nom à la déclaration du 9 mai 1950 ?",
   "bonne": "Robert Schuman",
   "faux": [
    "Jean Monnet",
    "Aristide Briand",
    "Jacques Delors"
   ],
   "explFaux": [
    "Il inspira le projet mais n’était pas ministre.",
    "Il mourut en 1932.",
    "Il agit bien plus tard."
   ],
   "orale": "La déclaration Schuman est célébrée chaque 9 mai.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-078",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel événement du 11 septembre 2001 marqua le début du 21e siècle ?",
   "bonne": "Des attentats aux États-Unis",
   "faux": [
    "La chute du mur de Berlin",
    "La création de l’euro",
    "La fin de l’URSS"
   ],
   "explFaux": [
    "Elle date de 1989.",
    "Elle n’a pas eu lieu ce jour-là.",
    "Elle date de 1991."
   ],
   "orale": "Les tours jumelles de New York furent détruites.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-079",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui fit la première traversée de la Manche en avion, en 1909 ?",
   "bonne": "Louis Blériot",
   "faux": [
    "Charles Lindbergh",
    "Roland Garros",
    "Clément Ader"
   ],
   "explFaux": [
    "Il traversa l’Atlantique en 1927.",
    "Il traversa la Méditerranée.",
    "Il fit des essais de vol plus tôt."
   ],
   "orale": "Blériot relia Calais à Douvres.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-080",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle résistante et ethnologue entra au Panthéon en 2015 avec trois autres résistants ?",
   "bonne": "Germaine Tillion",
   "faux": [
    "Lucie Aubrac",
    "Joséphine Baker",
    "Marie Curie"
   ],
   "explFaux": [
    "Elle n’y est pas entrée.",
    "Elle y entra en 2021.",
    "Elle y entra en 1995."
   ],
   "orale": "Germaine Tillion fut déportée à Ravensbrück.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-081",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "En quelle année mourut Louis XIV ?",
   "bonne": "1715",
   "faux": [
    "1643",
    "1685",
    "1774"
   ],
   "explFaux": [
    "C’est le début de son règne.",
    "C’est la révocation de l’édit de Nantes.",
    "C’est la mort de Louis XV."
   ],
   "orale": "Il régna 72 ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-082",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle bataille de 1415 fut une lourde défaite française ?",
   "bonne": "Azincourt",
   "faux": [
    "Bouvines",
    "Marignan",
    "Rocroi"
   ],
   "explFaux": [
    "C’est une victoire de 1214.",
    "C’est une victoire de 1515.",
    "C’est une victoire de 1643."
   ],
   "orale": "Les archers anglais y jouèrent un grand rôle.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-083",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel roi remporta la bataille de Bouvines en 1214 ?",
   "bonne": "Philippe Auguste",
   "faux": [
    "Saint Louis",
    "Philippe le Bel",
    "Louis VII"
   ],
   "explFaux": [
    "Il naquit cette année-là.",
    "Il régna à la fin du siècle.",
    "Il mourut en 1180."
   ],
   "orale": "Cette victoire renforça le pouvoir royal.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-084",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui fut le principal ministre de Louis XIII ?",
   "bonne": "Richelieu",
   "faux": [
    "Mazarin",
    "Colbert",
    "Sully"
   ],
   "explFaux": [
    "Il servit surtout Anne d’Autriche et Louis XIV.",
    "Il servit Louis XIV.",
    "Il servit Henri IV."
   ],
   "orale": "Richelieu fonda aussi l’Académie française.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-085",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel coup d’État porta Bonaparte au pouvoir en 1799 ?",
   "bonne": "Le 18 Brumaire",
   "faux": [
    "Le 9 Thermidor",
    "Le 2 Décembre",
    "Les Trois Glorieuses"
   ],
   "explFaux": [
    "Il fit tomber Robespierre.",
    "C’est le coup d’État de 1851.",
    "C’est la révolution de 1830."
   ],
   "orale": "Le Consulat succéda au Directoire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-086",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel texte de 1804 organise le droit des personnes et des biens ?",
   "bonne": "Le Code civil",
   "faux": [
    "La Charte de 1814",
    "Le Concordat",
    "Le Code noir"
   ],
   "explFaux": [
    "C’est une constitution royale.",
    "Il règle les rapports avec l’Église.",
    "Il concernait l’esclavage."
   ],
   "orale": "On l’appelle aussi Code Napoléon.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-087",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui dirigea la France comme empereur de 1852 à 1870 ?",
   "bonne": "Napoléon III",
   "faux": [
    "Napoléon II",
    "Louis-Philippe",
    "Adolphe Thiers"
   ],
   "explFaux": [
    "Il ne régna pas réellement.",
    "Il fut roi de 1830 à 1848.",
    "Il présida après 1871."
   ],
   "orale": "Son règne s’acheva après Sedan.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-088",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel baron transforma Paris sous le Second Empire ?",
   "bonne": "Haussmann",
   "faux": [
    "Eiffel",
    "Le Corbusier",
    "Vauban"
   ],
   "explFaux": [
    "Il construisit des ouvrages métalliques.",
    "Il vécut au 20e siècle.",
    "Il fortifia des villes sous Louis XIV."
   ],
   "orale": "Haussmann perça de grands boulevards.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-089",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle insurrection parisienne eut lieu au printemps 1871 ?",
   "bonne": "La Commune",
   "faux": [
    "La Fronde",
    "La Terreur",
    "Juillet 1830"
   ],
   "explFaux": [
    "Elle date du 17e siècle.",
    "Elle date de la Révolution.",
    "Ce fut en été et plus tôt."
   ],
   "orale": "Elle fut écrasée pendant la Semaine sanglante.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-090",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel officier fut au cœur d’une affaire judiciaire célèbre à la fin du 19e siècle ?",
   "bonne": "Alfred Dreyfus",
   "faux": [
    "Ferdinand Foch",
    "Georges Boulanger",
    "Philippe Pétain"
   ],
   "explFaux": [
    "Il devint maréchal.",
    "C’est une autre crise politique.",
    "Il est connu pour Verdun et Vichy."
   ],
   "orale": "Zola prit sa défense avec « J’accuse ».",
   "detail": ""
  },
  {
   "id": "CLA-HIS-091",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelles lois des années 1880 ont rendu l’école primaire gratuite et obligatoire ?",
   "bonne": "Les lois Ferry",
   "faux": [
    "La loi Guizot",
    "La loi Falloux",
    "La loi Haby"
   ],
   "explFaux": [
    "Elle date de 1833 et n’impose pas l’obligation.",
    "Elle date de 1850.",
    "Elle date de 1975."
   ],
   "orale": "L’enseignement public devint aussi laïque.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-092",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui fut assassiné à la veille de la mobilisation de 1914 ?",
   "bonne": "Jean Jaurès",
   "faux": [
    "Georges Clemenceau",
    "Aristide Briand",
    "Léon Blum"
   ],
   "explFaux": [
    "Il dirigea le gouvernement en 1917.",
    "Il mourut en 1932.",
    "Il mourut en 1950."
   ],
   "orale": "Jaurès plaidait pour la paix.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-093",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel homme d’État surnommé le Tigre dirigea la France à la fin de la Grande Guerre ?",
   "bonne": "Georges Clemenceau",
   "faux": [
    "Raymond Poincaré",
    "Aristide Briand",
    "Ferdinand Foch"
   ],
   "explFaux": [
    "Il était président de la République.",
    "Il n’avait pas ce surnom.",
    "Il commandait les armées."
   ],
   "orale": "Clemenceau devint aussi le Père la Victoire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-094",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui unifia la Résistance et fut arrêté à Caluire en 1943 ?",
   "bonne": "Jean Moulin",
   "faux": [
    "Pierre Brossolette",
    "Henri Frenay",
    "Guy Môquet"
   ],
   "explFaux": [
    "Il fut arrêté en 1944.",
    "Il dirigea le mouvement Combat.",
    "Il fut fusillé en 1941."
   ],
   "orale": "Il présida le Conseil national de la Résistance.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-095",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle défaite de 1954 précéda la fin de la guerre d’Indochine ?",
   "bonne": "Diên Biên Phu",
   "faux": [
    "Mers el-Kébir",
    "Sedan",
    "Suez"
   ],
   "explFaux": [
    "C’est une attaque de 1940.",
    "C’est en 1870 et en 1940.",
    "C’est une crise de 1956."
   ],
   "orale": "La défaite ouvrit la voie aux accords de Genève.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-096",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui devint le premier président de la Ve République ?",
   "bonne": "Charles de Gaulle",
   "faux": [
    "René Coty",
    "Vincent Auriol",
    "Georges Pompidou"
   ],
   "explFaux": [
    "Il fut le dernier de la IVe.",
    "Il fut président de la IVe.",
    "Il lui succéda en 1969."
   ],
   "orale": "De Gaulle entra en fonction en janvier 1959.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-097",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle loi de 1975 est associée à Simone Veil ?",
   "bonne": "La légalisation de l’IVG",
   "faux": [
    "L’abolition de la peine de mort",
    "La majorité à 18 ans",
    "La semaine de 35 heures"
   ],
   "explFaux": [
    "Elle date de 1981.",
    "Elle date de 1974.",
    "Elle date des années 1998 à 2000."
   ],
   "orale": "La loi fut promulguée en janvier 1975.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-098",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel traité de 843 partagea l’empire de Charlemagne ?",
   "bonne": "Le traité de Verdun",
   "faux": [
    "Le traité de Troyes",
    "Le traité de Westphalie",
    "Le traité d’Utrecht"
   ],
   "explFaux": [
    "Il date de 1420.",
    "Il date de 1648.",
    "Il date de 1713."
   ],
   "orale": "Trois petits-fils se partagèrent l’empire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-099",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle reine fut successivement reine de France puis d’Angleterre ?",
   "bonne": "Aliénor d’Aquitaine",
   "faux": [
    "Blanche de Castille",
    "Anne de Bretagne",
    "Isabeau de Bavière"
   ],
   "explFaux": [
    "Elle fut reine de France seulement.",
    "Elle fut deux fois reine de France.",
    "Elle fut reine de France."
   ],
   "orale": "Aliénor épousa Louis VII puis Henri II.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-100",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel mur construit à partir de 1961 symbolisa la division de l’Europe ?",
   "bonne": "Le mur de Berlin",
   "faux": [
    "La ligne Maginot",
    "Le mur de l’Atlantique",
    "La ligne Siegfried"
   ],
   "explFaux": [
    "Elle date des années 1930.",
    "Il date de l’Occupation.",
    "Ce sont des fortifications allemandes d’avant 1961."
   ],
   "orale": "Il resta debout 28 ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-101",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président français est mort en fonction en 1974 ?",
   "bonne": "Georges Pompidou",
   "faux": [
    "Charles de Gaulle",
    "René Coty",
    "François Mitterrand"
   ],
   "explFaux": [
    "Il avait démissionné en 1969.",
    "Il avait quitté le pouvoir en 1959.",
    "Il fut élu en 1981."
   ],
   "orale": "Une élection anticipée suivit sa mort.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-102",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle nouvelle monnaie la France mit-elle en circulation en 1960 ?",
   "bonne": "Le nouveau franc",
   "faux": [
    "L’euro",
    "L’écu",
    "La livre tournois"
   ],
   "explFaux": [
    "Il arriva bien plus tard.",
    "C’était une unité de compte européenne plus tardive.",
    "C’est une monnaie ancienne."
   ],
   "orale": "Un nouveau franc valait cent anciens francs.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-103",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle actrice a prêté ses traits au buste de Marianne à la fin des années 1960 ?",
   "bonne": "Brigitte Bardot",
   "faux": [
    "Édith Piaf",
    "Simone Signoret",
    "Romy Schneider"
   ],
   "explFaux": [
    "Elle était chanteuse et mourut en 1963.",
    "Elle n’est pas connue pour ce buste.",
    "Elle n’a pas été ce modèle."
   ],
   "orale": "Le buste fut sculpté par Aslan.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-104",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel paquebot français, lancé en 1960, fut un symbole national ?",
   "bonne": "Le France",
   "faux": [
    "Le Normandie",
    "Le Titanic",
    "Le Liberté"
   ],
   "explFaux": [
    "Il datait des années 1930.",
    "Il était britannique.",
    "C’était un ancien navire allemand rebaptisé."
   ],
   "orale": "Le paquebot France reliait Le Havre à New York.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-105",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel avion supersonique franco-britannique vola pour la première fois en 1969 ?",
   "bonne": "Le Concorde",
   "faux": [
    "La Caravelle",
    "Le Mirage",
    "L’Airbus A300"
   ],
   "explFaux": [
    "C’est un avion moyen-courrier plus ancien.",
    "C’est un avion militaire.",
    "Il n’est pas supersonique."
   ],
   "orale": "Le Concorde vola commercialement jusqu’en 2003.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-106",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel tunnel fut inauguré en 1994 entre la France et l’Angleterre ?",
   "bonne": "Le tunnel sous la Manche",
   "faux": [
    "Le tunnel du Mont-Blanc",
    "Le tunnel du Fréjus",
    "Le tunnel du Saint-Gothard"
   ],
   "explFaux": [
    "Il relie la France à l’Italie.",
    "Il relie aussi la France à l’Italie.",
    "Il est en Suisse."
   ],
   "orale": "La reine Élisabeth II et François Mitterrand l’inaugurèrent.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-107",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel roi des Belges abdiqua en 1951 ?",
   "bonne": "Léopold III",
   "faux": [
    "Baudouin",
    "Albert Ier",
    "Albert II"
   ],
   "explFaux": [
    "Il lui succéda.",
    "Il mourut en 1934.",
    "Il régna à partir de 1993."
   ],
   "orale": "Sa conduite pendant la guerre avait divisé le pays.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-108",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle souveraine fut couronnée à Londres en 1953 ?",
   "bonne": "Élisabeth II",
   "faux": [
    "Victoria",
    "Margaret",
    "Juliana"
   ],
   "explFaux": [
    "Elle régna au 19e siècle.",
    "C’était la sœur de la reine.",
    "Elle était reine des Pays-Bas."
   ],
   "orale": "La cérémonie fut suivie à la télévision.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-109",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui lança en 1954 un appel en faveur des sans-abri pendant un hiver très froid ?",
   "bonne": "L’abbé Pierre",
   "faux": [
    "Sœur Emmanuelle",
    "Coluche",
    "Le père Joseph Wresinski"
   ],
   "explFaux": [
    "Son action est surtout connue au Caire.",
    "Il lança les Restos du Cœur en 1985.",
    "Il fonda ATD Quart Monde sans cet appel radio."
   ],
   "orale": "L’abbé Pierre a fondé Emmaüs.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-110",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président américain fut assassiné à Dallas en 1963 ?",
   "bonne": "John F. Kennedy",
   "faux": [
    "Richard Nixon",
    "Dwight Eisenhower",
    "Robert Kennedy"
   ],
   "explFaux": [
    "Il démissionna en 1974.",
    "Il mourut de maladie en 1969.",
    "Il n’était pas président."
   ],
   "orale": "L’attentat eut lieu le 22 novembre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-111",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel plan américain aida à reconstruire l’Europe après 1945 ?",
   "bonne": "Le plan Marshall",
   "faux": [
    "Le plan Monnet",
    "Le New Deal",
    "Le plan Schuman"
   ],
   "explFaux": [
    "C’est un plan français.",
    "Il visait la crise des années 1930.",
    "Il concerne le charbon et l’acier."
   ],
   "orale": "Il fut annoncé en 1947.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-112",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle conférence de février 1945 réunit Roosevelt, Churchill et Staline ?",
   "bonne": "Yalta",
   "faux": [
    "Potsdam",
    "Téhéran",
    "Munich"
   ],
   "explFaux": [
    "Elle eut lieu en été, sans Roosevelt.",
    "Elle date de 1943.",
    "Elle date de 1938."
   ],
   "orale": "Yalta est en Crimée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-113",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant mort en 1975 précéda Juan Carlos à la tête de l’Espagne ?",
   "bonne": "Franco",
   "faux": [
    "Salazar",
    "Mussolini",
    "Alphonse XIII"
   ],
   "explFaux": [
    "Il dirigeait le Portugal.",
    "Il dirigeait l’Italie.",
    "Il quitta le trône en 1931."
   ],
   "orale": "Juan Carlos devint roi à la mort de Franco.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-114",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle révolution renversa la dictature au Portugal en 1974 ?",
   "bonne": "La révolution des Œillets",
   "faux": [
    "La révolution de Velours",
    "La révolution orange",
    "Le printemps de Prague"
   ],
   "explFaux": [
    "Elle eut lieu à Prague en 1989.",
    "Elle eut lieu en Ukraine.",
    "Il date de 1968 en Tchécoslovaquie."
   ],
   "orale": "Des œillets fleurissaient les fusils.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-115",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nom porte le mouvement réformateur écrasé à Prague en 1968 ?",
   "bonne": "Le printemps de Prague",
   "faux": [
    "La révolution de Velours",
    "Solidarność",
    "L’insurrection de Budapest"
   ],
   "explFaux": [
    "Elle date de 1989.",
    "C’est un syndicat polonais.",
    "Elle date de 1956."
   ],
   "orale": "Les chars du pacte de Varsovie y mirent fin.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-116",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel syndicat polonais Lech Wałęsa dirigea-t-il ?",
   "bonne": "Solidarność",
   "faux": [
    "La Pravda",
    "Le Komintern",
    "La Stasi"
   ],
   "explFaux": [
    "C’est un journal soviétique.",
    "C’est une internationale communiste.",
    "C’est la police politique est-allemande."
   ],
   "orale": "Wałęsa devint ensuite président.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-117",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chancelier allemand signa le traité de l’Élysée avec de Gaulle en 1963 ?",
   "bonne": "Konrad Adenauer",
   "faux": [
    "Willy Brandt",
    "Helmut Schmidt",
    "Helmut Kohl"
   ],
   "explFaux": [
    "Il devint chancelier en 1969.",
    "Il devint chancelier en 1974.",
    "Il devint chancelier en 1982."
   ],
   "orale": "Ce traité scella la réconciliation franco-allemande.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-118",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En quelle année la majorité est-elle passée de 21 à 18 ans en France ?",
   "bonne": "1974",
   "faux": [
    "1968",
    "1981",
    "1958"
   ],
   "explFaux": [
    "La réforme n’était pas encore votée.",
    "Elle était déjà faite.",
    "La majorité était à 21 ans."
   ],
   "orale": "La loi fut votée sous Giscard d’Estaing.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-119",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui fut la première femme Premier ministre en France ?",
   "bonne": "Édith Cresson",
   "faux": [
    "Simone Veil",
    "Élisabeth Borne",
    "Françoise Giroud"
   ],
   "explFaux": [
    "Elle fut ministre et présidente du Parlement européen.",
    "Elle fut la deuxième, en 2022.",
    "Elle fut secrétaire d’État."
   ],
   "orale": "Édith Cresson fut nommée en 1991.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-120",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la période de forte croissance après 1945 en France ?",
   "bonne": "Les Trente Glorieuses",
   "faux": [
    "Les Années folles",
    "La Belle Époque",
    "Le Grand Siècle"
   ],
   "explFaux": [
    "Ce sont les années 1920.",
    "Elle précède 1914.",
    "C’est le 17e siècle."
   ],
   "orale": "L’expression vient de Jean Fourastié.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-001",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de pattes a une araignée ?",
   "bonne": "Huit",
   "faux": [
    "Six",
    "Quatre",
    "Dix"
   ],
   "explFaux": [
    "Six pattes, ce sont les insectes.",
    "C’est le cas du chien ou du chat.",
    "Le crabe en a dix."
   ],
   "orale": "L’araignée a huit pattes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-002",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fabriquent les abeilles ?",
   "bonne": "Du miel",
   "faux": [
    "Du lait",
    "De la soie",
    "Du beurre"
   ],
   "explFaux": [
    "Le lait vient des mammifères.",
    "La soie vient surtout d’un ver.",
    "Le beurre vient du lait."
   ],
   "orale": "Les abeilles fabriquent le miel avec le nectar.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-003",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel organe bat dans ta poitrine ?",
   "bonne": "Le cœur",
   "faux": [
    "L’estomac",
    "Le cerveau",
    "Le rein"
   ],
   "explFaux": [
    "Il sert à digérer.",
    "Il est dans la tête.",
    "Il filtre le sang."
   ],
   "orale": "Le cœur envoie le sang dans tout le corps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-004",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que devient une chenille ?",
   "bonne": "Un papillon",
   "faux": [
    "Une grenouille",
    "Un escargot",
    "Un oiseau"
   ],
   "explFaux": [
    "La grenouille vient d’un têtard.",
    "L’escargot naît déjà escargot.",
    "L’oiseau sort d’un œuf."
   ],
   "orale": "La chenille se transforme en papillon.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-005",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le petit de la grenouille ?",
   "bonne": "Le têtard",
   "faux": [
    "Le poussin",
    "Le veau",
    "Le faon"
   ],
   "explFaux": [
    "C’est le petit de la poule.",
    "C’est le petit de la vache.",
    "C’est le petit du cerf."
   ],
   "orale": "Le têtard grandit puis devient grenouille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-006",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel astre nous éclaire le jour ?",
   "bonne": "Le Soleil",
   "faux": [
    "La Lune",
    "Mars",
    "Une comète"
   ],
   "explFaux": [
    "On la voit surtout la nuit.",
    "C’est une planète.",
    "On en voit rarement."
   ],
   "orale": "Le Soleil est une étoile.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-007",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que faut-il à une plante pour pousser ?",
   "bonne": "De l’eau et de la lumière",
   "faux": [
    "Du chocolat",
    "Le noir complet",
    "Du sable sec seulement"
   ],
   "explFaux": [
    "Les plantes n’en mangent pas.",
    "Sans lumière elle s’abîme.",
    "Sans eau elle meurt."
   ],
   "orale": "L’eau et la lumière aident la plante à grandir.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-008",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi respirons-nous ?",
   "bonne": "Les poumons",
   "faux": [
    "Les genoux",
    "Les oreilles",
    "Les cheveux"
   ],
   "explFaux": [
    "Ce sont des articulations.",
    "Elles servent à entendre.",
    "Ils ne respirent pas."
   ],
   "orale": "L’air entre dans les poumons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-009",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est le plus grand du monde ?",
   "bonne": "La baleine bleue",
   "faux": [
    "L’éléphant",
    "La girafe",
    "Le requin blanc"
   ],
   "explFaux": [
    "C’est le plus gros animal terrestre.",
    "C’est le plus haut animal terrestre.",
    "Il est bien plus petit."
   ],
   "orale": "La baleine bleue peut dépasser 25 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-010",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que l’eau devient quand elle gèle ?",
   "bonne": "De la glace",
   "faux": [
    "De la vapeur",
    "Du sable",
    "De l’huile"
   ],
   "explFaux": [
    "Cela arrive quand elle chauffe.",
    "Le sable vient des roches.",
    "L’eau ne devient pas de l’huile."
   ],
   "orale": "Le froid transforme l’eau en glace.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-011",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal pond des œufs ?",
   "bonne": "La poule",
   "faux": [
    "La vache",
    "Le chien",
    "Le lapin"
   ],
   "explFaux": [
    "Elle met au monde un veau.",
    "Il met au monde des chiots.",
    "Il met au monde des lapereaux."
   ],
   "orale": "La poule pond des œufs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-012",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quoi est faite la pluie ?",
   "bonne": "D’eau",
   "faux": [
    "De lait",
    "De jus",
    "De sable"
   ],
   "explFaux": [
    "Le lait ne tombe pas du ciel.",
    "Ce n’est pas du jus.",
    "Le sable reste au sol."
   ],
   "orale": "La pluie est faite de gouttes d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-013",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sens utilise-t-on avec le nez ?",
   "bonne": "L’odorat",
   "faux": [
    "La vue",
    "L’ouïe",
    "Le goût"
   ],
   "explFaux": [
    "Elle utilise les yeux.",
    "Elle utilise les oreilles.",
    "Il utilise surtout la langue."
   ],
   "orale": "Le nez sert à sentir les odeurs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-014",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel arbre donne des glands ?",
   "bonne": "Le chêne",
   "faux": [
    "Le sapin",
    "Le pommier",
    "Le palmier"
   ],
   "explFaux": [
    "Il donne des cônes.",
    "Il donne des pommes.",
    "Il donne par exemple des dattes."
   ],
   "orale": "Les glands poussent sur le chêne.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-015",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle planète habitons-nous ?",
   "bonne": "La Terre",
   "faux": [
    "Mars",
    "Vénus",
    "Jupiter"
   ],
   "explFaux": [
    "Aucun humain n’y habite.",
    "Il y fait bien trop chaud.",
    "C’est une géante gazeuse."
   ],
   "orale": "Nous vivons sur la Terre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-016",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal dort la tête en bas ?",
   "bonne": "La chauve-souris",
   "faux": [
    "Le cheval",
    "La vache",
    "Le hérisson"
   ],
   "explFaux": [
    "Il dort souvent debout.",
    "Elle dort couchée.",
    "Il dort en boule."
   ],
   "orale": "La chauve-souris s’accroche par les pattes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-017",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle saison vient après l’hiver ?",
   "bonne": "Le printemps",
   "faux": [
    "L’automne",
    "L’été",
    "La saison des pluies"
   ],
   "explFaux": [
    "Il vient avant l’hiver.",
    "Il vient après le printemps.",
    "Ce n’est pas une de nos quatre saisons."
   ],
   "orale": "Après l’hiver vient le printemps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-018",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on un animal qui mange seulement des plantes ?",
   "bonne": "Un herbivore",
   "faux": [
    "Un carnivore",
    "Un omnivore",
    "Un insectivore"
   ],
   "explFaux": [
    "Il mange de la viande.",
    "Il mange de tout.",
    "Il mange des insectes."
   ],
   "orale": "La vache est un herbivore.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-019",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Combien de couleurs cite-t-on d’habitude dans l’arc-en-ciel ?",
   "bonne": "Sept",
   "faux": [
    "Trois",
    "Cinq",
    "Douze"
   ],
   "explFaux": [
    "Il y en a davantage.",
    "On en cite plus.",
    "C’est trop."
   ],
   "orale": "Du rouge au violet, on en cite sept.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-020",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que mange surtout le panda géant ?",
   "bonne": "Du bambou",
   "faux": [
    "Du poisson",
    "Des bananes",
    "Du fromage"
   ],
   "explFaux": [
    "Ce n’est pas sa nourriture habituelle.",
    "Ce sont surtout les singes qu’on imagine avec.",
    "Il n’en mange pas."
   ],
   "orale": "Le panda passe des heures à manger du bambou.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-021",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de planètes compte le système solaire ?",
   "bonne": "Huit",
   "faux": [
    "Neuf",
    "Sept",
    "Dix"
   ],
   "explFaux": [
    "Pluton n’est plus comptée depuis 2006.",
    "Il en manque une.",
    "C’est trop."
   ],
   "orale": "Il y a huit planètes autour du Soleil.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-022",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle planète est surnommée la planète rouge ?",
   "bonne": "Mars",
   "faux": [
    "Vénus",
    "Jupiter",
    "Neptune"
   ],
   "explFaux": [
    "On l’appelle l’étoile du Berger.",
    "Elle est surtout rayée.",
    "Elle est bleue."
   ],
   "orale": "La rouille de son sol donne à Mars sa couleur.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-023",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "À quelle température l’eau pure bout-elle au niveau de la mer ?",
   "bonne": "100 °C",
   "faux": [
    "50 °C",
    "0 °C",
    "200 °C"
   ],
   "explFaux": [
    "L’eau est chaude mais ne bout pas.",
    "Elle gèle à cette température.",
    "C’est bien au-dessus."
   ],
   "orale": "L’eau bout à 100 degrés Celsius.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-024",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel gaz les plantes absorbent-elles pour la photosynthèse ?",
   "bonne": "Le dioxyde de carbone",
   "faux": [
    "L’oxygène",
    "L’hélium",
    "Le méthane"
   ],
   "explFaux": [
    "Elles en rejettent grâce à la photosynthèse.",
    "Il n’intervient pas.",
    "Il n’intervient pas."
   ],
   "orale": "Les plantes captent le CO2 et libèrent de l’oxygène.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-025",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le plus grand organe du corps humain ?",
   "bonne": "La peau",
   "faux": [
    "Le foie",
    "Le cerveau",
    "Le cœur"
   ],
   "explFaux": [
    "C’est le plus gros organe interne.",
    "Il est plus petit.",
    "Il a la taille d’un poing."
   ],
   "orale": "La peau couvre tout le corps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-026",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus grosse planète du système solaire ?",
   "bonne": "Jupiter",
   "faux": [
    "Saturne",
    "Neptune",
    "La Terre"
   ],
   "explFaux": [
    "Elle est deuxième.",
    "Elle est plus petite.",
    "Elle est bien plus petite."
   ],
   "orale": "Jupiter est la géante du système solaire.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-027",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel animal est un mammifère ?",
   "bonne": "Le dauphin",
   "faux": [
    "Le requin",
    "Le crocodile",
    "Le manchot"
   ],
   "explFaux": [
    "C’est un poisson.",
    "C’est un reptile.",
    "C’est un oiseau."
   ],
   "orale": "Le dauphin allaite son petit et respire de l’air.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-028",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien d’os compte environ un squelette adulte ?",
   "bonne": "206",
   "faux": [
    "50",
    "500",
    "1000"
   ],
   "explFaux": [
    "C’est bien trop peu.",
    "C’est trop.",
    "C’est beaucoup trop."
   ],
   "orale": "Un adulte a environ 206 os.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-029",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle force nous attire vers le sol ?",
   "bonne": "La gravité",
   "faux": [
    "Le magnétisme",
    "Le frottement",
    "L’électricité"
   ],
   "explFaux": [
    "Il agit sur les aimants.",
    "Il freine le mouvement.",
    "Ce n’est pas elle qui nous retient."
   ],
   "orale": "La gravité nous garde au sol.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-030",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le satellite naturel de la Terre ?",
   "bonne": "La Lune",
   "faux": [
    "Titan",
    "Europe",
    "Le Soleil"
   ],
   "explFaux": [
    "C’est une lune de Saturne.",
    "C’est une lune de Jupiter.",
    "C’est une étoile."
   ],
   "orale": "La Lune tourne autour de la Terre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-031",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la formule de l’eau ?",
   "bonne": "H2O",
   "faux": [
    "CO2",
    "O2",
    "NaCl"
   ],
   "explFaux": [
    "C’est le dioxyde de carbone.",
    "C’est le dioxygène.",
    "C’est le sel de cuisine."
   ],
   "orale": "Deux atomes d’hydrogène et un d’oxygène.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-032",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel animal est le plus rapide à la course sur terre ?",
   "bonne": "Le guépard",
   "faux": [
    "Le lion",
    "Le cheval",
    "Le lévrier"
   ],
   "explFaux": [
    "Il est moins rapide.",
    "Il est plus lent que le guépard.",
    "Il est rapide mais moins."
   ],
   "orale": "Le guépard dépasse 90 km/h sur de courtes distances.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-033",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la transformation de l’eau liquide en vapeur ?",
   "bonne": "L’évaporation",
   "faux": [
    "La condensation",
    "La fusion",
    "La solidification"
   ],
   "explFaux": [
    "C’est l’inverse.",
    "C’est le passage de solide à liquide.",
    "C’est le passage à l’état solide."
   ],
   "orale": "La chaleur fait évaporer l’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-034",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel organe filtre le sang et produit l’urine ?",
   "bonne": "Le rein",
   "faux": [
    "Le poumon",
    "L’estomac",
    "La rate"
   ],
   "explFaux": [
    "Il échange des gaz.",
    "Il digère.",
    "Elle ne fabrique pas l’urine."
   ],
   "orale": "Nous avons généralement deux reins.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-035",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel scientifique est associé à la chute d’une pomme et à la gravitation ?",
   "bonne": "Isaac Newton",
   "faux": [
    "Albert Einstein",
    "Galilée",
    "Charles Darwin"
   ],
   "explFaux": [
    "Il est connu pour la relativité.",
    "Il est connu pour ses observations du ciel.",
    "Il est connu pour l’évolution."
   ],
   "orale": "Newton a formulé la loi de la gravitation.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-036",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel oiseau ne sait pas voler ?",
   "bonne": "L’autruche",
   "faux": [
    "L’aigle",
    "L’hirondelle",
    "Le pigeon"
   ],
   "explFaux": [
    "C’est un grand planeur.",
    "C’est une grande voyageuse.",
    "Il vole très bien."
   ],
   "orale": "L’autruche court très vite mais ne vole pas.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-037",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les animaux sans colonne vertébrale ?",
   "bonne": "Les invertébrés",
   "faux": [
    "Les vertébrés",
    "Les mammifères",
    "Les amphibiens"
   ],
   "explFaux": [
    "Ils en ont une.",
    "Ce sont des vertébrés.",
    "Ce sont des vertébrés."
   ],
   "orale": "Insectes et vers sont des invertébrés.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-038",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le métal liquide à température ambiante le plus connu ?",
   "bonne": "Le mercure",
   "faux": [
    "Le fer",
    "L’or",
    "L’aluminium"
   ],
   "explFaux": [
    "Il est solide.",
    "Il est solide.",
    "Il est solide."
   ],
   "orale": "Le mercure servait dans les thermomètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-039",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle partie de la plante puise l’eau dans le sol ?",
   "bonne": "Les racines",
   "faux": [
    "Les feuilles",
    "Les fleurs",
    "Les fruits"
   ],
   "explFaux": [
    "Elles captent surtout la lumière.",
    "Elles servent à la reproduction.",
    "Ils contiennent les graines."
   ],
   "orale": "Les racines absorbent l’eau et les sels minéraux.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-040",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de dents de lait a en général un enfant ?",
   "bonne": "Vingt",
   "faux": [
    "Dix",
    "Trente-deux",
    "Quarante"
   ],
   "explFaux": [
    "C’est trop peu.",
    "C’est le nombre chez l’adulte complet.",
    "C’est trop."
   ],
   "orale": "La dentition de lait compte vingt dents.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-041",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel est le symbole chimique de l’or ?",
   "bonne": "Au",
   "faux": [
    "Or",
    "Ag",
    "Go"
   ],
   "explFaux": [
    "Ce n’est pas un symbole chimique.",
    "C’est l’argent.",
    "Ce symbole n’existe pas."
   ],
   "orale": "Au vient du latin aurum.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-042",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle molécule porte l’information génétique ?",
   "bonne": "L’ADN",
   "faux": [
    "Le glucose",
    "L’hémoglobine",
    "L’insuline"
   ],
   "explFaux": [
    "C’est un sucre.",
    "Elle transporte l’oxygène.",
    "C’est une hormone."
   ],
   "orale": "L’ADN est présent dans nos cellules.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-043",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le gaz le plus abondant de l’atmosphère ?",
   "bonne": "L’azote",
   "faux": [
    "L’oxygène",
    "Le dioxyde de carbone",
    "L’argon"
   ],
   "explFaux": [
    "Il représente environ 21 %.",
    "Il est en très faible quantité.",
    "Il représente moins de 1 %."
   ],
   "orale": "L’azote représente environ 78 % de l’air.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-044",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la vitesse approximative de la lumière dans le vide ?",
   "bonne": "300 000 km/s",
   "faux": [
    "340 m/s",
    "30 000 km/s",
    "3 millions de km/s"
   ],
   "explFaux": [
    "C’est la vitesse du son dans l’air.",
    "C’est dix fois trop peu.",
    "C’est dix fois trop."
   ],
   "orale": "La lumière parcourt près de 300 000 kilomètres par seconde.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-045",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelles cellules du sang transportent l’oxygène ?",
   "bonne": "Les globules rouges",
   "faux": [
    "Les globules blancs",
    "Les plaquettes",
    "Les neurones"
   ],
   "explFaux": [
    "Ils défendent l’organisme.",
    "Elles aident à coaguler.",
    "Ils sont dans le système nerveux."
   ],
   "orale": "Les globules rouges contiennent l’hémoglobine.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-046",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a proposé la théorie de la relativité ?",
   "bonne": "Albert Einstein",
   "faux": [
    "Isaac Newton",
    "Niels Bohr",
    "Max Planck"
   ],
   "explFaux": [
    "Il vécut bien avant.",
    "Il est connu pour l’atome.",
    "Il est lié aux quanta."
   ],
   "orale": "Einstein publia la relativité restreinte en 1905.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-047",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel organite est souvent appelé la centrale énergétique de la cellule ?",
   "bonne": "La mitochondrie",
   "faux": [
    "Le noyau",
    "Le ribosome",
    "La membrane"
   ],
   "explFaux": [
    "Il contient l’ADN principal.",
    "Il fabrique les protéines.",
    "Elle entoure la cellule."
   ],
   "orale": "La mitochondrie produit de l’énergie.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-048",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pH correspond à une solution neutre à 25 °C ?",
   "bonne": "7",
   "faux": [
    "0",
    "14",
    "1"
   ],
   "explFaux": [
    "C’est très acide.",
    "C’est très basique.",
    "C’est très acide."
   ],
   "orale": "Sous 7 c’est acide, au-dessus c’est basique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-049",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle notre galaxie ?",
   "bonne": "La Voie lactée",
   "faux": [
    "Andromède",
    "Orion",
    "La Grande Ourse"
   ],
   "explFaux": [
    "C’est une galaxie voisine.",
    "C’est une constellation.",
    "C’est un groupe d’étoiles."
   ],
   "orale": "Le Système solaire est dans la Voie lactée.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-050",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle unité mesure la force ?",
   "bonne": "Le newton",
   "faux": [
    "Le watt",
    "Le volt",
    "Le joule"
   ],
   "explFaux": [
    "Il mesure la puissance.",
    "Il mesure la tension.",
    "Il mesure l’énergie."
   ],
   "orale": "La force se mesure en newtons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-051",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel naturaliste est associé à la sélection naturelle ?",
   "bonne": "Charles Darwin",
   "faux": [
    "Gregor Mendel",
    "Carl von Linné",
    "Louis Pasteur"
   ],
   "explFaux": [
    "Il est connu pour les lois de l’hérédité.",
    "Il est connu pour la classification.",
    "Il est connu pour les microbes."
   ],
   "orale": "Darwin publia « L’Origine des espèces » en 1859.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-052",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est l’élément chimique le plus léger ?",
   "bonne": "L’hydrogène",
   "faux": [
    "L’hélium",
    "L’oxygène",
    "Le carbone"
   ],
   "explFaux": [
    "Il est deuxième.",
    "Il est plus lourd.",
    "Il est plus lourd."
   ],
   "orale": "L’hydrogène a le numéro atomique 1.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-053",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel organe produit l’insuline ?",
   "bonne": "Le pancréas",
   "faux": [
    "Le foie",
    "La thyroïde",
    "La rate"
   ],
   "explFaux": [
    "Il a d’autres fonctions majeures.",
    "Elle produit d’autres hormones.",
    "Elle ne produit pas l’insuline."
   ],
   "orale": "L’insuline aide à réguler le sucre du sang.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-054",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le passage direct d’un solide à un gaz ?",
   "bonne": "La sublimation",
   "faux": [
    "La fusion",
    "La liquéfaction",
    "La condensation"
   ],
   "explFaux": [
    "Elle mène au liquide.",
    "Elle mène au liquide.",
    "Elle part de la vapeur."
   ],
   "orale": "La glace carbonique se sublime.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-055",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle planète est célèbre pour ses grands anneaux ?",
   "bonne": "Saturne",
   "faux": [
    "Mars",
    "Vénus",
    "Mercure"
   ],
   "explFaux": [
    "Elle n’a pas d’anneaux.",
    "Elle n’a pas d’anneaux.",
    "Elle n’a pas d’anneaux."
   ],
   "orale": "Les anneaux de Saturne sont faits de glace et de roches.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-056",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel instrument sert à observer les microbes ?",
   "bonne": "Le microscope",
   "faux": [
    "Le télescope",
    "Le stéthoscope",
    "Le périscope"
   ],
   "explFaux": [
    "Il observe le ciel.",
    "Il sert à écouter le corps.",
    "Il permet de voir par-dessus un obstacle."
   ],
   "orale": "Le microscope grossit les très petits objets.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-057",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la principale source d’énergie de la Terre en surface ?",
   "bonne": "Le Soleil",
   "faux": [
    "La Lune",
    "Les volcans",
    "Le vent"
   ],
   "explFaux": [
    "Elle ne fait que réfléchir la lumière.",
    "Leur apport est bien plus faible.",
    "Il vient lui-même du Soleil."
   ],
   "orale": "Le Soleil fait vivre presque tous les écosystèmes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-058",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de chromosomes compte en général une cellule humaine non reproductrice ?",
   "bonne": "46",
   "faux": [
    "23",
    "48",
    "64"
   ],
   "explFaux": [
    "C’est le nombre dans un gamète.",
    "C’est le cas du chimpanzé.",
    "C’est le cas du cheval."
   ],
   "orale": "Nos cellules ont en général 23 paires.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-059",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel est le numéro atomique du carbone ?",
   "bonne": "6",
   "faux": [
    "12",
    "8",
    "14"
   ],
   "explFaux": [
    "C’est sa masse atomique la plus courante.",
    "C’est l’oxygène.",
    "C’est le silicium."
   ],
   "orale": "Le carbone possède six protons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-060",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle couche de l’atmosphère contient la majeure partie de l’ozone ?",
   "bonne": "La stratosphère",
   "faux": [
    "La troposphère",
    "La mésosphère",
    "La thermosphère"
   ],
   "explFaux": [
    "C’est la couche où se forme la météo.",
    "Elle est plus haute.",
    "Elle est bien plus haute."
   ],
   "orale": "L’ozone filtre une partie des ultraviolets.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-061",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que signifie le sigle GIEC, lié au climat ?",
   "bonne": "Un groupe d’experts intergouvernemental sur le climat",
   "faux": [
    "Une agence spatiale européenne",
    "Un traité sur l’énergie nucléaire",
    "Une organisation mondiale de la santé"
   ],
   "explFaux": [
    "C’est l’ESA.",
    "Ce n’est pas son rôle.",
    "C’est l’OMS."
   ],
   "orale": "Le GIEC évalue les connaissances sur le climat.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-062",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel gaz à effet de serre est fortement émis par les ruminants ?",
   "bonne": "Le méthane",
   "faux": [
    "L’ozone",
    "L’hélium",
    "L’azote pur"
   ],
   "explFaux": [
    "Ils n’en émettent pas particulièrement.",
    "Ce n’est pas un gaz à effet de serre.",
    "Il n’a pas cet effet."
   ],
   "orale": "La digestion des ruminants produit du méthane.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-063",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle technique permet de modifier précisément l’ADN avec des « ciseaux moléculaires » ?",
   "bonne": "CRISPR-Cas9",
   "faux": [
    "L’IRM",
    "La PCR",
    "La chromatographie"
   ],
   "explFaux": [
    "C’est une technique d’imagerie.",
    "Elle sert à copier l’ADN.",
    "Elle sert à séparer des substances."
   ],
   "orale": "CRISPR a valu un Nobel de chimie en 2020.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-064",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a découvert la pénicilline en 1928 ?",
   "bonne": "Alexander Fleming",
   "faux": [
    "Louis Pasteur",
    "Robert Koch",
    "Jonas Salk"
   ],
   "explFaux": [
    "Il est mort avant.",
    "Il a identifié la bactérie de la tuberculose.",
    "Il a créé un vaccin contre la polio."
   ],
   "orale": "Fleming observa l’effet d’une moisissure.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-065",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle particule porte une charge négative ?",
   "bonne": "L’électron",
   "faux": [
    "Le proton",
    "Le neutron",
    "Le photon"
   ],
   "explFaux": [
    "Il est positif.",
    "Il est neutre.",
    "Il n’a pas de charge."
   ],
   "orale": "Les électrons entourent le noyau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-066",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle femme a reçu deux prix Nobel, en physique puis en chimie ?",
   "bonne": "Marie Curie",
   "faux": [
    "Rosalind Franklin",
    "Irène Joliot-Curie",
    "Lise Meitner"
   ],
   "explFaux": [
    "Elle n’a pas reçu de Nobel.",
    "Elle en a reçu un en chimie.",
    "Elle n’en a pas reçu."
   ],
   "orale": "Marie Curie fut récompensée en 1903 et 1911.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-067",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on l’ensemble des êtres vivants d’un milieu et ce milieu ?",
   "bonne": "Un écosystème",
   "faux": [
    "Une espèce",
    "Un génome",
    "Une biopsie"
   ],
   "explFaux": [
    "C’est un groupe d’individus proches.",
    "C’est l’ensemble des gènes.",
    "C’est un prélèvement médical."
   ],
   "orale": "Un étang est un exemple d’écosystème.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-068",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel télescope spatial infrarouge a été lancé fin 2021 ?",
   "bonne": "James Webb",
   "faux": [
    "Hubble",
    "Kepler",
    "Herschel"
   ],
   "explFaux": [
    "Il fut lancé en 1990.",
    "Il fut lancé en 2009.",
    "Il fut lancé en 2009."
   ],
   "orale": "James Webb observe des galaxies très lointaines.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-069",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle unité mesure la résistance électrique ?",
   "bonne": "L’ohm",
   "faux": [
    "L’ampère",
    "Le volt",
    "Le farad"
   ],
   "explFaux": [
    "Il mesure l’intensité.",
    "Il mesure la tension.",
    "Il mesure la capacité."
   ],
   "orale": "La résistance se mesure en ohms.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-070",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel processus cellulaire donne deux cellules filles identiques ?",
   "bonne": "La mitose",
   "faux": [
    "La méiose",
    "La fécondation",
    "La phagocytose"
   ],
   "explFaux": [
    "Elle produit des cellules reproductrices.",
    "Elle réunit deux cellules.",
    "Elle consiste à ingérer une particule."
   ],
   "orale": "La mitose permet la croissance et la réparation.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-071",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle glace, en fondant, fait monter le niveau des mers ?",
   "bonne": "Des glaciers et calottes",
   "faux": [
    "De la banquise flottante",
    "Des nuages",
    "Du permafrost seul"
   ],
   "explFaux": [
    "Sa fonte change très peu le niveau.",
    "Ce ne sont pas des glaces terrestres.",
    "Son effet direct sur la mer est faible."
   ],
   "orale": "Les glaces posées sur terre ajoutent de l’eau à la mer.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-072",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel est le symbole chimique du potassium ?",
   "bonne": "K",
   "faux": [
    "P",
    "Po",
    "Pt"
   ],
   "explFaux": [
    "C’est le phosphore.",
    "C’est le polonium.",
    "C’est le platine."
   ],
   "orale": "K vient du latin kalium.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-073",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle partie du cerveau joue un rôle majeur dans l’équilibre ?",
   "bonne": "Le cervelet",
   "faux": [
    "L’hippocampe",
    "Le lobe occipital",
    "L’hypophyse"
   ],
   "explFaux": [
    "Il joue un rôle dans la mémoire.",
    "Il traite la vision.",
    "C’est une glande."
   ],
   "orale": "Le cervelet coordonne les mouvements.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-074",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle énergie utilise la chaleur du sous-sol ?",
   "bonne": "La géothermie",
   "faux": [
    "L’éolien",
    "L’hydroélectricité",
    "Le photovoltaïque"
   ],
   "explFaux": [
    "Il utilise le vent.",
    "Elle utilise l’eau en mouvement.",
    "Il utilise la lumière."
   ],
   "orale": "La géothermie puise la chaleur de la Terre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-075",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle maladie a été déclarée éradiquée par l’OMS en 1980 ?",
   "bonne": "La variole",
   "faux": [
    "La rougeole",
    "La polio",
    "La tuberculose"
   ],
   "explFaux": [
    "Elle circule encore.",
    "Elle n’est pas totalement éradiquée.",
    "Elle reste très répandue."
   ],
   "orale": "La vaccination a éliminé la variole.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-076",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel accord de 2015 vise à limiter le réchauffement climatique ?",
   "bonne": "L’accord de Paris",
   "faux": [
    "Le protocole de Kyoto",
    "Le protocole de Montréal",
    "La convention de Ramsar"
   ],
   "explFaux": [
    "Il date de 1997.",
    "Il vise les substances détruisant l’ozone.",
    "Elle protège les zones humides."
   ],
   "orale": "L’objectif est de rester bien sous 2 degrés.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-077",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Comment appelle-t-on la limite autour d’un trou noir d’où rien ne ressort ?",
   "bonne": "L’horizon des événements",
   "faux": [
    "La couronne solaire",
    "La ceinture de Kuiper",
    "La magnétopause"
   ],
   "explFaux": [
    "C’est l’atmosphère externe du Soleil.",
    "Elle est au-delà de Neptune.",
    "Elle limite une magnétosphère."
   ],
   "orale": "Passé cet horizon, la lumière ne s’échappe plus.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-078",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel type de molécule sont les enzymes, pour la plupart ?",
   "bonne": "Des protéines",
   "faux": [
    "Des lipides",
    "Des sels minéraux",
    "Des sucres lents"
   ],
   "explFaux": [
    "Ce sont des graisses.",
    "Ils ne sont pas des enzymes.",
    "Ils servent surtout de réserve."
   ],
   "orale": "Les enzymes accélèrent les réactions.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-079",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle technologie du Web a été imaginée au CERN par Tim Berners-Lee ?",
   "bonne": "Le World Wide Web",
   "faux": [
    "Le courrier électronique",
    "Le Wi-Fi",
    "Le Bluetooth"
   ],
   "explFaux": [
    "Il existait avant.",
    "Il n’a pas été inventé par lui.",
    "Il vient d’une entreprise de télécoms."
   ],
   "orale": "Le Web a été proposé en 1989.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-080",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la température du zéro absolu, environ ?",
   "bonne": "-273 °C",
   "faux": [
    "-100 °C",
    "-40 °C",
    "-1 000 °C"
   ],
   "explFaux": [
    "Il peut faire bien plus froid.",
    "C’est là où Celsius et Fahrenheit coïncident.",
    "Cette température n’existe pas."
   ],
   "orale": "Le zéro absolu vaut -273,15 °C.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-081",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle vitamine la peau fabrique-t-elle grâce au soleil ?",
   "bonne": "La vitamine D",
   "faux": [
    "La vitamine C",
    "La vitamine A",
    "La vitamine B12"
   ],
   "explFaux": [
    "On la trouve dans les fruits.",
    "Elle vient de l’alimentation.",
    "Elle vient des produits animaux."
   ],
   "orale": "La vitamine D aide à fixer le calcium.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-082",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est l’os le plus long du corps humain ?",
   "bonne": "Le fémur",
   "faux": [
    "L’humérus",
    "Le tibia",
    "Le péroné"
   ],
   "explFaux": [
    "C’est l’os du bras.",
    "Il est plus court.",
    "Il est plus court."
   ],
   "orale": "Le fémur est l’os de la cuisse.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-083",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel groupe sanguin est appelé donneur universel pour les globules rouges ?",
   "bonne": "O négatif",
   "faux": [
    "AB positif",
    "A positif",
    "B négatif"
   ],
   "explFaux": [
    "C’est le receveur universel.",
    "Il ne convient pas à tous.",
    "Il ne convient pas à tous."
   ],
   "orale": "O négatif est utilisé en urgence.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-084",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle planète est la plus proche du Soleil ?",
   "bonne": "Mercure",
   "faux": [
    "Vénus",
    "La Terre",
    "Mars"
   ],
   "explFaux": [
    "Elle est deuxième.",
    "Elle est troisième.",
    "Elle est quatrième."
   ],
   "orale": "Mercure fait le tour du Soleil en 88 jours.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-085",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel arbre est connu pour ses feuilles en forme d’éventail et son ancienneté ?",
   "bonne": "Le ginkgo",
   "faux": [
    "Le platane",
    "Le bouleau",
    "Le saule"
   ],
   "explFaux": [
    "Ses feuilles sont lobées.",
    "Ses feuilles sont petites et dentées.",
    "Ses feuilles sont allongées."
   ],
   "orale": "Le ginkgo est parfois appelé arbre aux quarante écus.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-086",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle abréviation désigne l’indice de masse corporelle ?",
   "bonne": "IMC",
   "faux": [
    "ECG",
    "IRM",
    "NFS"
   ],
   "explFaux": [
    "C’est l’électrocardiogramme.",
    "C’est une imagerie.",
    "C’est une analyse de sang."
   ],
   "orale": "L’IMC rapporte le poids à la taille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-087",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Que mesure un sismographe ?",
   "bonne": "Les secousses du sol",
   "faux": [
    "La pression de l’air",
    "L’humidité",
    "La vitesse du vent"
   ],
   "explFaux": [
    "C’est le rôle du baromètre.",
    "C’est le rôle de l’hygromètre.",
    "C’est le rôle de l’anémomètre."
   ],
   "orale": "Le sismographe enregistre les séismes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-088",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel champignon mortel est souvent responsable d’intoxications graves ?",
   "bonne": "L’amanite phalloïde",
   "faux": [
    "La girolle",
    "Le cèpe de Bordeaux",
    "La trompette de la mort"
   ],
   "explFaux": [
    "Elle est comestible.",
    "Il est comestible.",
    "Malgré son nom, elle est comestible."
   ],
   "orale": "En cas de doute, on montre sa cueillette à un pharmacien.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-089",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel insecte asiatique menace les ruches en France depuis les années 2000 ?",
   "bonne": "Le frelon à pattes jaunes",
   "faux": [
    "La coccinelle",
    "Le bourdon",
    "La libellule"
   ],
   "explFaux": [
    "Elle mange surtout des pucerons.",
    "C’est un pollinisateur.",
    "Elle ne menace pas les ruches."
   ],
   "orale": "Il est arrivé vers 2004.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-090",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la principale cause des marées ?",
   "bonne": "L’attraction de la Lune",
   "faux": [
    "Le vent",
    "La rotation des poissons",
    "Les séismes"
   ],
   "explFaux": [
    "Il crée surtout les vagues.",
    "Cela n’existe pas.",
    "Ils peuvent créer des tsunamis."
   ],
   "orale": "Le Soleil joue aussi un rôle, plus faible.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-091",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel physicien a réalisé le célèbre pendule montrant la rotation de la Terre ?",
   "bonne": "Léon Foucault",
   "faux": [
    "André-Marie Ampère",
    "Blaise Pascal",
    "Henri Becquerel"
   ],
   "explFaux": [
    "Il est connu pour l’électromagnétisme.",
    "Il est connu pour la pression.",
    "Il a découvert la radioactivité."
   ],
   "orale": "L’expérience eut lieu à Paris en 1851.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-092",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle substance donne leur couleur verte aux plantes ?",
   "bonne": "La chlorophylle",
   "faux": [
    "La mélanine",
    "L’hémoglobine",
    "Le carotène"
   ],
   "explFaux": [
    "Elle colore notre peau.",
    "Elle colore le sang en rouge.",
    "Il donne des teintes orangées."
   ],
   "orale": "La chlorophylle capte la lumière.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-093",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sigle désigne ce qu’on appelle le « mauvais cholestérol » ?",
   "bonne": "LDL",
   "faux": [
    "HDL",
    "ADN",
    "ATP"
   ],
   "explFaux": [
    "C’est le « bon » cholestérol.",
    "C’est le support génétique.",
    "C’est une molécule d’énergie."
   ],
   "orale": "Un excès de LDL favorise les maladies des artères.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-094",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la roche principale de beaucoup de falaises d’Étretat ?",
   "bonne": "La craie",
   "faux": [
    "Le granite",
    "Le basalte",
    "L’ardoise"
   ],
   "explFaux": [
    "C’est la roche de nombreuses côtes bretonnes.",
    "C’est une roche volcanique.",
    "C’est une roche feuilletée."
   ],
   "orale": "La craie est riche en fossiles microscopiques.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-095",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel phénomène produit les aurores polaires ?",
   "bonne": "Des particules venues du Soleil",
   "faux": [
    "La réflexion de la Lune sur la neige",
    "Des éruptions de volcans",
    "La pollution des villes"
   ],
   "explFaux": [
    "Ce n’est pas l’explication.",
    "Elles ne créent pas les aurores.",
    "Les aurores sont naturelles."
   ],
   "orale": "Ces particules excitent les gaz de l’atmosphère.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-096",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand mammifère terrestre ?",
   "bonne": "L’éléphant de savane d’Afrique",
   "faux": [
    "Le rhinocéros blanc",
    "L’hippopotame",
    "La girafe"
   ],
   "explFaux": [
    "Il est plus petit.",
    "Il est plus petit.",
    "Elle est plus haute mais moins lourde."
   ],
   "orale": "Un mâle peut dépasser six tonnes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-097",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle maladie est liée à un manque grave de vitamine C ?",
   "bonne": "Le scorbut",
   "faux": [
    "Le rachitisme",
    "Le béribéri",
    "Le goitre"
   ],
   "explFaux": [
    "Il est lié à la vitamine D.",
    "Il est lié à la vitamine B1.",
    "Il est souvent lié à l’iode."
   ],
   "orale": "Les marins en souffraient lors des longs voyages.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-098",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle unité sert à mesurer l’intensité sonore ?",
   "bonne": "Le décibel",
   "faux": [
    "Le hertz",
    "Le lux",
    "Le pascal"
   ],
   "explFaux": [
    "Il mesure la fréquence.",
    "Il mesure l’éclairement.",
    "Il mesure la pression."
   ],
   "orale": "Des sons forts et longs abîment l’oreille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-099",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel animal possède trois cœurs ?",
   "bonne": "La pieuvre",
   "faux": [
    "La méduse",
    "Le requin",
    "La tortue"
   ],
   "explFaux": [
    "Elle n’a pas de cœur.",
    "Il en a un.",
    "Elle en a un."
   ],
   "orale": "La pieuvre a aussi le sang bleu.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-100",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel processus naturel transforme des déchets verts en terreau ?",
   "bonne": "Le compostage",
   "faux": [
    "La distillation",
    "La vitrification",
    "L’électrolyse"
   ],
   "explFaux": [
    "Elle sépare des liquides.",
    "Elle transforme en verre.",
    "Elle utilise le courant."
   ],
   "orale": "Des micro-organismes et des vers font le travail.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-101",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel arbre donne les châtaignes ?",
   "bonne": "Le châtaignier",
   "faux": [
    "Le marronnier d’Inde",
    "Le noisetier",
    "Le hêtre"
   ],
   "explFaux": [
    "Ses marrons ne se mangent pas.",
    "Il donne des noisettes.",
    "Il donne des faines."
   ],
   "orale": "Les marrons grillés sont en réalité des châtaignes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-102",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel oiseau est connu pour pondre dans le nid des autres ?",
   "bonne": "Le coucou",
   "faux": [
    "La mésange",
    "La cigogne",
    "Le merle"
   ],
   "explFaux": [
    "Elle construit ou occupe une cavité.",
    "Elle construit un grand nid.",
    "Il élève ses propres petits."
   ],
   "orale": "Le coucou laisse d’autres oiseaux élever son petit.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-103",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle plante médicinale boit-on souvent en tisane pour se détendre ?",
   "bonne": "Le tilleul",
   "faux": [
    "L’ortie",
    "La ciguë",
    "Le muguet"
   ],
   "explFaux": [
    "On la connaît surtout en soupe et reminéralisante.",
    "Elle est très toxique.",
    "Il est toxique."
   ],
   "orale": "Le tilleul est une tisane du soir classique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-104",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle fleur offre-t-on traditionnellement le 1er mai ?",
   "bonne": "Le muguet",
   "faux": [
    "La rose des sables",
    "Le chrysanthème",
    "La jonquille"
   ],
   "explFaux": [
    "C’est une pierre.",
    "Il est lié à la Toussaint.",
    "Elle fleurit plus tôt."
   ],
   "orale": "Attention, le muguet est toxique si on l’avale.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-105",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel instrument mesure la pression atmosphérique ?",
   "bonne": "Le baromètre",
   "faux": [
    "Le thermomètre",
    "Le pluviomètre",
    "La girouette"
   ],
   "explFaux": [
    "Il mesure la température.",
    "Il mesure la pluie.",
    "Elle indique le vent."
   ],
   "orale": "Une baisse de pression annonce souvent le mauvais temps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-106",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chirurgien sud-africain réalisa la première greffe de cœur humain en 1967 ?",
   "bonne": "Christiaan Barnard",
   "faux": [
    "Christian Cabrol",
    "René Küss",
    "Jean Dausset"
   ],
   "explFaux": [
    "Il fit une première greffe en France en 1968.",
    "Il est un pionnier de la greffe de rein.",
    "Il travailla sur la compatibilité des tissus."
   ],
   "orale": "La nouvelle fit le tour du monde.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-107",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle brebis fut le premier mammifère cloné à partir d’une cellule adulte ?",
   "bonne": "Dolly",
   "faux": [
    "Belle",
    "Laïka",
    "Félicette"
   ],
   "explFaux": [
    "Ce n’est pas son nom.",
    "C’était une chienne de l’espace.",
    "C’était une chatte de l’espace."
   ],
   "orale": "Dolly est née en 1996 en Écosse.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-108",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment s’appelait la chienne envoyée dans l’espace en 1957 ?",
   "bonne": "Laïka",
   "faux": [
    "Lassie",
    "Félicette",
    "Belka"
   ],
   "explFaux": [
    "C’est une héroïne de films.",
    "C’est une chatte française, en 1963.",
    "Elle vola en 1960."
   ],
   "orale": "Laïka voyagea à bord de Spoutnik 2.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-109",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel commandant français a popularisé l’exploration sous-marine avec la Calypso ?",
   "bonne": "Jacques-Yves Cousteau",
   "faux": [
    "Paul-Émile Victor",
    "Haroun Tazieff",
    "Éric Tabarly"
   ],
   "explFaux": [
    "Il est connu pour les expéditions polaires.",
    "Il est connu pour les volcans.",
    "Il est connu pour la voile."
   ],
   "orale": "Ses films ont fait découvrir les océans.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-110",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel volcanologue était célèbre à la télévision française ?",
   "bonne": "Haroun Tazieff",
   "faux": [
    "Alain Bombard",
    "Théodore Monod",
    "Hubert Reeves"
   ],
   "explFaux": [
    "Il est connu pour sa traversée en canot.",
    "Il est connu pour le désert.",
    "Il est connu pour l’astrophysique."
   ],
   "orale": "Tazieff a filmé de nombreux volcans.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-111",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel légume fait pleurer quand on le coupe ?",
   "bonne": "L’oignon",
   "faux": [
    "La carotte",
    "La courgette",
    "Le poireau"
   ],
   "explFaux": [
    "Elle ne fait pas pleurer.",
    "Elle ne fait pas pleurer.",
    "Il est bien plus doux."
   ],
   "orale": "Il libère un gaz irritant.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-112",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle maladie est liée à un taux de sucre trop élevé dans le sang ?",
   "bonne": "Le diabète",
   "faux": [
    "L’arthrose",
    "La cataracte",
    "L’anémie"
   ],
   "explFaux": [
    "Elle touche les articulations.",
    "Elle touche l’œil.",
    "C’est un manque de globules rouges ou d’hémoglobine."
   ],
   "orale": "Le diagnostic se fait par une prise de sang.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-113",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle partie de l’œil devient opaque avec la cataracte ?",
   "bonne": "Le cristallin",
   "faux": [
    "La rétine",
    "L’iris",
    "La paupière"
   ],
   "explFaux": [
    "Elle reçoit l’image.",
    "C’est la partie colorée.",
    "Elle protège l’œil."
   ],
   "orale": "Une opération courante le remplace.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-114",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel petit mammifère se met en boule et porte des piquants ?",
   "bonne": "Le hérisson",
   "faux": [
    "La taupe",
    "La belette",
    "Le loir"
   ],
   "explFaux": [
    "Elle creuse des galeries.",
    "Elle est fine et sans piquants.",
    "Il a une queue touffue."
   ],
   "orale": "Le hérisson aide le jardinier.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-115",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dicton météo associe la pluie du 8 juin à quarante jours de pluie ?",
   "bonne": "La Saint-Médard",
   "faux": [
    "La Sainte-Catherine",
    "La Saint-Valentin",
    "La Saint-Nicolas"
   ],
   "explFaux": [
    "On dit qu’à cette date tout bois prend racine.",
    "Elle fête les amoureux.",
    "Elle est en décembre."
   ],
   "orale": "Saint-Barnabé viendrait parfois couper la série.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-116",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle comète, revenue en 1986, repasse environ tous les 76 ans ?",
   "bonne": "La comète de Halley",
   "faux": [
    "Hale-Bopp",
    "Shoemaker-Levy 9",
    "Tchouri"
   ],
   "explFaux": [
    "Elle fut visible en 1997.",
    "Elle percuta Jupiter en 1994.",
    "Elle revient bien plus souvent."
   ],
   "orale": "Son prochain passage est attendu vers 2061.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-117",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel métal obtient-on en mélangeant cuivre et étain ?",
   "bonne": "Le bronze",
   "faux": [
    "Le laiton",
    "L’acier",
    "L’étain pur"
   ],
   "explFaux": [
    "C’est du cuivre et du zinc.",
    "C’est du fer et du carbone.",
    "Ce n’est pas un mélange."
   ],
   "orale": "Le bronze est utilisé depuis l’Antiquité.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-118",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nom porte la peau qu’un serpent abandonne ?",
   "bonne": "La mue",
   "faux": [
    "La coquille",
    "La carapace",
    "La toison"
   ],
   "explFaux": [
    "Elle concerne les mollusques et les œufs.",
    "Elle concerne les tortues.",
    "C’est la laine du mouton."
   ],
   "orale": "Le serpent mue pour grandir.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-119",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel savant français a étudié la fermentation et donné son nom à un procédé de chauffage des aliments ?",
   "bonne": "Louis Pasteur",
   "faux": [
    "Nicolas Appert",
    "Antoine Lavoisier",
    "Claude Bernard"
   ],
   "explFaux": [
    "Il a inventé la mise en conserve.",
    "Il est un père de la chimie.",
    "Il est un père de la physiologie."
   ],
   "orale": "La pasteurisation élimine de nombreux microbes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-120",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que fait la sève dans un arbre ?",
   "bonne": "Elle transporte eau et nourriture",
   "faux": [
    "Elle produit le vent",
    "Elle fabrique le sol",
    "Elle sert d’écorce"
   ],
   "explFaux": [
    "Les arbres ne créent pas le vent.",
    "Ce n’est pas son rôle.",
    "L’écorce est une autre partie."
   ],
   "orale": "La sève circule des racines aux feuilles et retour.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-001",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quelle partie du corps joue-t-on surtout au football ?",
   "bonne": "Les pieds",
   "faux": [
    "Les mains",
    "Les coudes",
    "Le dos"
   ],
   "explFaux": [
    "Seul le gardien les utilise, dans sa surface.",
    "C’est interdit avec le bras.",
    "On ne joue pas surtout avec le dos."
   ],
   "orale": "Au football, on frappe le ballon avec les pieds.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-002",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de joueurs d’une équipe de football sont sur le terrain au début ?",
   "bonne": "Onze",
   "faux": [
    "Cinq",
    "Sept",
    "Quinze"
   ],
   "explFaux": [
    "C’est le basket.",
    "C’est le handball.",
    "C’est le rugby à quinze."
   ],
   "orale": "Une équipe aligne onze joueurs, gardien compris.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-003",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel sport fait-on des longueurs dans une piscine ?",
   "bonne": "La natation",
   "faux": [
    "Le ski",
    "Le judo",
    "Le golf"
   ],
   "explFaux": [
    "Il se pratique sur la neige.",
    "Il se pratique sur un tapis.",
    "Il se pratique sur un parcours."
   ],
   "orale": "La natation se pratique dans l’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-004",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi frappe-t-on la balle au tennis ?",
   "bonne": "Une raquette",
   "faux": [
    "Une crosse",
    "Une batte",
    "Un club"
   ],
   "explFaux": [
    "On l’utilise au hockey.",
    "On l’utilise au baseball.",
    "On l’utilise au golf."
   ],
   "orale": "Au tennis, on utilise une raquette.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-005",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que met-on dans le panier au basket ?",
   "bonne": "Le ballon",
   "faux": [
    "Un volant",
    "Un palet",
    "Une quille"
   ],
   "explFaux": [
    "Il sert au badminton.",
    "Il sert au hockey sur glace.",
    "Elle se renverse au bowling."
   ],
   "orale": "On marque en lançant le ballon dans le panier.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-006",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi glisse-t-on pour faire du ski ?",
   "bonne": "La neige",
   "faux": [
    "L’herbe",
    "Le sable de la piscine",
    "La route"
   ],
   "explFaux": [
    "Le ski classique se fait sur la neige.",
    "Il n’y en a pas pour skier.",
    "On n’y skie pas avec des skis de neige."
   ],
   "orale": "En hiver, on skie sur les pistes enneigées.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-007",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quelle couleur est la ceinture des débutants au judo ?",
   "bonne": "Blanche",
   "faux": [
    "Noire",
    "Marron",
    "Bleue"
   ],
   "explFaux": [
    "Elle est pour les judokas expérimentés.",
    "Elle vient avant la noire.",
    "Elle vient après plusieurs grades."
   ],
   "orale": "On commence avec la ceinture blanche.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-008",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport pratique-t-on avec un vélo ?",
   "bonne": "Le cyclisme",
   "faux": [
    "L’équitation",
    "L’escrime",
    "La voile"
   ],
   "explFaux": [
    "Elle se pratique à cheval.",
    "Elle se pratique avec une lame.",
    "Elle se pratique en bateau."
   ],
   "orale": "Faire du vélo en compétition, c’est le cyclisme.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-009",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal monte-t-on en équitation ?",
   "bonne": "Le cheval",
   "faux": [
    "Le chameau",
    "La vache",
    "Le chien"
   ],
   "explFaux": [
    "Ce n’est pas l’équitation classique.",
    "On ne la monte pas en sport.",
    "On ne le monte pas."
   ],
   "orale": "L’équitation se pratique à cheval ou à poney.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-010",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte-t-on sur la tête à vélo pour se protéger ?",
   "bonne": "Un casque",
   "faux": [
    "Une casquette",
    "Un bonnet",
    "Une couronne"
   ],
   "explFaux": [
    "Elle protège surtout du soleil.",
    "Il tient chaud.",
    "Elle ne protège pas."
   ],
   "orale": "Le casque protège la tête en cas de chute.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-011",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui arrête le ballon avec les mains au football ?",
   "bonne": "Le gardien de but",
   "faux": [
    "L’arbitre",
    "L’entraîneur",
    "L’attaquant"
   ],
   "explFaux": [
    "Il fait respecter les règles.",
    "Il reste au bord du terrain.",
    "Il cherche à marquer."
   ],
   "orale": "Le gardien peut utiliser ses mains dans sa surface.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-012",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que siffle l’arbitre ?",
   "bonne": "Les fautes et les arrêts de jeu",
   "faux": [
    "Le repas",
    "La météo",
    "La fin des vacances"
   ],
   "explFaux": [
    "Ce n’est pas son rôle.",
    "Il ne la commande pas.",
    "Aucun rapport avec le match."
   ],
   "orale": "Le sifflet sert à diriger le match.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-013",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que gagne le premier aux Jeux olympiques ?",
   "bonne": "Une médaille d’or",
   "faux": [
    "Une médaille de bronze",
    "Une médaille d’argent",
    "Une ceinture noire"
   ],
   "explFaux": [
    "Elle récompense le troisième.",
    "Elle récompense le deuxième.",
    "C’est un grade au judo."
   ],
   "orale": "L’or récompense le vainqueur.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-014",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la petite balle à plumes du badminton ?",
   "bonne": "Le volant",
   "faux": [
    "Le palet",
    "La boule",
    "La bille"
   ],
   "explFaux": [
    "Il sert au hockey.",
    "Elle sert à la pétanque.",
    "Elle sert aux billes."
   ],
   "orale": "Au badminton, on frappe un volant.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-015",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel sport porte-t-on des patins sur la glace ?",
   "bonne": "Le patinage",
   "faux": [
    "La planche à voile",
    "La course à pied",
    "Le tir à l’arc"
   ],
   "explFaux": [
    "Elle se pratique sur l’eau.",
    "On y porte des chaussures.",
    "On y reste au sol."
   ],
   "orale": "Les patins permettent de glisser sur la glace.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-016",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Combien d’anneaux y a-t-il sur le drapeau olympique ?",
   "bonne": "Cinq",
   "faux": [
    "Trois",
    "Quatre",
    "Sept"
   ],
   "explFaux": [
    "Il en manque deux.",
    "Il en manque un.",
    "C’est trop."
   ],
   "orale": "Les cinq anneaux représentent les continents réunis.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-017",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que lance-t-on à la pétanque près du cochonnet ?",
   "bonne": "Des boules",
   "faux": [
    "Des balles de tennis",
    "Des cailloux",
    "Des volants"
   ],
   "explFaux": [
    "Ce n’est pas le matériel.",
    "On utilise des boules.",
    "Ils servent au badminton."
   ],
   "orale": "Il faut placer ses boules près du cochonnet.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-018",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Avec quelle forme de ballon joue-t-on au rugby ?",
   "bonne": "Ovale",
   "faux": [
    "Ronde",
    "Carrée",
    "Triangulaire"
   ],
   "explFaux": [
    "C’est le football ou le basket.",
    "Un ballon ne roule pas ainsi.",
    "Il n’existe pas en sport classique."
   ],
   "orale": "Le ballon de rugby est ovale.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-019",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport consiste à courir le plus vite sur une piste ?",
   "bonne": "Le sprint",
   "faux": [
    "La randonnée",
    "Le yoga",
    "Les échecs"
   ],
   "explFaux": [
    "On y marche.",
    "On y fait des postures.",
    "On y joue assis."
   ],
   "orale": "Le sprint est une course courte et très rapide.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-020",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans quel sport utilise-t-on un arc et des flèches ?",
   "bonne": "Le tir à l’arc",
   "faux": [
    "L’escrime",
    "La boxe",
    "Le curling"
   ],
   "explFaux": [
    "On y utilise une lame.",
    "On y porte des gants.",
    "On y glisse des pierres."
   ],
   "orale": "L’archer vise la cible.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-021",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Tous les combien d’années ont lieu les Jeux olympiques d’été ?",
   "bonne": "Quatre ans",
   "faux": [
    "Deux ans",
    "Un an",
    "Cinq ans"
   ],
   "explFaux": [
    "Été et hiver alternent tous les deux ans.",
    "C’est trop fréquent.",
    "Ce fut exceptionnel après le report de 2020."
   ],
   "orale": "Les Jeux d’été reviennent tous les quatre ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-022",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de joueurs par équipe sont sur le terrain au basket ?",
   "bonne": "Cinq",
   "faux": [
    "Six",
    "Sept",
    "Onze"
   ],
   "explFaux": [
    "C’est le volley.",
    "C’est le handball.",
    "C’est le football."
   ],
   "orale": "Cinq joueurs par équipe.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-023",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle course cycliste se termine traditionnellement à Paris en juillet ?",
   "bonne": "Le Tour de France",
   "faux": [
    "Le Giro",
    "La Vuelta",
    "Paris-Roubaix"
   ],
   "explFaux": [
    "C’est le tour d’Italie.",
    "C’est le tour d’Espagne.",
    "Elle se termine à Roubaix."
   ],
   "orale": "En 2024, il s’est exceptionnellement terminé à Nice.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-024",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "De quelle couleur est le maillot du leader du Tour de France ?",
   "bonne": "Jaune",
   "faux": [
    "Vert",
    "Blanc",
    "À pois rouges"
   ],
   "explFaux": [
    "Il récompense le classement par points.",
    "Il désigne le meilleur jeune.",
    "Il désigne le meilleur grimpeur."
   ],
   "orale": "Le maillot jaune désigne le premier au classement général.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-025",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Sur quelle surface joue-t-on à Roland-Garros ?",
   "bonne": "La terre battue",
   "faux": [
    "Le gazon",
    "Le ciment",
    "La moquette"
   ],
   "explFaux": [
    "C’est Wimbledon.",
    "Les grands tournois sur dur sont ailleurs.",
    "Elle n’est pas utilisée à Roland-Garros."
   ],
   "orale": "La terre battue donne sa couleur ocre aux courts.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-026",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs par équipe sur le terrain au handball ?",
   "bonne": "Sept",
   "faux": [
    "Cinq",
    "Six",
    "Neuf"
   ],
   "explFaux": [
    "C’est le basket.",
    "C’est le volley.",
    "C’est le baseball."
   ],
   "orale": "Six joueurs de champ et un gardien.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-027",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de points vaut un essai au rugby à XV ?",
   "bonne": "Cinq",
   "faux": [
    "Trois",
    "Deux",
    "Sept"
   ],
   "explFaux": [
    "C’est la pénalité.",
    "C’est la transformation.",
    "C’est l’essai transformé au total."
   ],
   "orale": "Un essai vaut cinq points.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-028",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la distance d’un marathon ?",
   "bonne": "42,195 km",
   "faux": [
    "10 km",
    "21,1 km",
    "100 km"
   ],
   "explFaux": [
    "C’est une course sur route plus courte.",
    "C’est le semi-marathon.",
    "C’est l’ultra-fond."
   ],
   "orale": "Le marathon fait un peu plus de 42 kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-029",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a remporté la Coupe du monde de football 2018 ?",
   "bonne": "La France",
   "faux": [
    "La Croatie",
    "Le Brésil",
    "L’Allemagne"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Il a été éliminé avant.",
    "Elle est sortie au premier tour."
   ],
   "orale": "La France a battu la Croatie 4 à 2.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-030",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le terrain de combat au judo ?",
   "bonne": "Le tatami",
   "faux": [
    "Le ring",
    "La piste",
    "Le green"
   ],
   "explFaux": [
    "Il sert à la boxe.",
    "Elle sert à l’athlétisme et à l’escrime.",
    "Il sert au golf."
   ],
   "orale": "Le judo se pratique sur un tatami.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-031",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville a accueilli les Jeux olympiques d’été de 2024 ?",
   "bonne": "Paris",
   "faux": [
    "Tokyo",
    "Los Angeles",
    "Londres"
   ],
   "explFaux": [
    "C’était l’édition 2020, tenue en 2021.",
    "Elle est prévue pour 2028.",
    "C’était en 2012."
   ],
   "orale": "Paris les avait déjà accueillis en 1900 et 1924.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-032",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel sport fait-on un « smash » au-dessus d’un filet ?",
   "bonne": "Le volley-ball",
   "faux": [
    "Le water-polo",
    "Le golf",
    "Le judo"
   ],
   "explFaux": [
    "Il n’y a pas de filet entre les équipes.",
    "Il n’y a pas de filet.",
    "Il n’y a pas de filet."
   ],
   "orale": "Le smash est une frappe puissante vers le bas.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-033",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "En Grand Chelem, combien de sets un homme doit-il gagner pour l’emporter ?",
   "bonne": "Trois",
   "faux": [
    "Deux",
    "Quatre",
    "Cinq"
   ],
   "explFaux": [
    "C’est le cas chez les femmes.",
    "Il n’en faut pas quatre.",
    "C’est le nombre maximal de sets joués."
   ],
   "orale": "Les hommes jouent au meilleur des cinq sets.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-034",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel sport de combat se pratique avec un fleuret, une épée ou un sabre ?",
   "bonne": "L’escrime",
   "faux": [
    "Le karaté",
    "La lutte",
    "Le kendo seulement"
   ],
   "explFaux": [
    "Il se pratique à mains nues.",
    "Elle se pratique sans arme.",
    "Il utilise un sabre de bambou."
   ],
   "orale": "Ce sont les trois armes de l’escrime.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-035",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on un point marqué au football ?",
   "bonne": "Un but",
   "faux": [
    "Un panier",
    "Un essai",
    "Un ace"
   ],
   "explFaux": [
    "C’est au basket.",
    "C’est au rugby.",
    "C’est un service gagnant au tennis."
   ],
   "orale": "L’équipe qui marque le plus de buts gagne.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-036",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle un service gagnant que l’adversaire ne touche pas au tennis ?",
   "bonne": "Un ace",
   "faux": [
    "Un let",
    "Un break",
    "Un lob"
   ],
   "explFaux": [
    "C’est une balle à rejouer.",
    "C’est prendre le service adverse.",
    "C’est une balle haute."
   ],
   "orale": "L’ace donne directement le point.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-037",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de temps dure un match de football hors arrêts et prolongations ?",
   "bonne": "90 minutes",
   "faux": [
    "60 minutes",
    "80 minutes",
    "40 minutes"
   ],
   "explFaux": [
    "C’est la durée d’un match de handball.",
    "C’est la durée d’un match de rugby.",
    "C’est le basket international."
   ],
   "orale": "Deux mi-temps de 45 minutes.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-038",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle nage imite les mouvements d’une grenouille ?",
   "bonne": "La brasse",
   "faux": [
    "Le crawl",
    "Le dos crawlé",
    "Le papillon"
   ],
   "explFaux": [
    "Les bras tournent en alternance.",
    "On nage sur le dos.",
    "Les deux bras passent ensemble hors de l’eau."
   ],
   "orale": "La brasse a un mouvement de jambes caractéristique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-039",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Teddy Riner ?",
   "bonne": "Le judo",
   "faux": [
    "La boxe",
    "La lutte",
    "Le rugby"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Teddy Riner est multiple champion olympique et du monde.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-040",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel nageur français a gagné quatre titres olympiques individuels en 2024 ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Florent Manaudou",
    "Yannick Agnel",
    "Alain Bernard"
   ],
   "explFaux": [
    "C’est un sprinteur, sans ces quatre titres.",
    "Il a brillé en 2012.",
    "Il a brillé en 2008."
   ],
   "orale": "Léon Marchand fut une star des Jeux de Paris.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-041",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel pays a remporté le plus de Coupes du monde masculines de football ?",
   "bonne": "Le Brésil",
   "faux": [
    "L’Allemagne",
    "L’Italie",
    "L’Argentine"
   ],
   "explFaux": [
    "Elle en a quatre.",
    "Elle en a quatre.",
    "Elle en a trois."
   ],
   "orale": "Le Brésil en compte cinq.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-042",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel Jamaïcain détient le record du monde du 100 m en 9 s 58 ?",
   "bonne": "Usain Bolt",
   "faux": [
    "Yohan Blake",
    "Asafa Powell",
    "Tyson Gay"
   ],
   "explFaux": [
    "Son record personnel est plus lent.",
    "Il a détenu le record auparavant.",
    "Il est américain."
   ],
   "orale": "Ce record date de 2009.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-043",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville se joue le tournoi de Wimbledon ?",
   "bonne": "Londres",
   "faux": [
    "Melbourne",
    "New York",
    "Paris"
   ],
   "explFaux": [
    "Elle accueille l’Open d’Australie.",
    "Elle accueille l’US Open.",
    "Elle accueille Roland-Garros."
   ],
   "orale": "Wimbledon se joue sur gazon.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-044",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel joueur a remporté 14 fois Roland-Garros en simple ?",
   "bonne": "Rafael Nadal",
   "faux": [
    "Novak Djokovic",
    "Roger Federer",
    "Björn Borg"
   ],
   "explFaux": [
    "Il l’a gagné bien moins souvent.",
    "Il l’a gagné une fois.",
    "Il l’a gagné six fois."
   ],
   "orale": "Nadal est surnommé le roi de la terre battue.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-045",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui était le capitaine de l’équipe de France championne du monde en 1998 ?",
   "bonne": "Didier Deschamps",
   "faux": [
    "Zinédine Zidane",
    "Laurent Blanc",
    "Fabien Barthez"
   ],
   "explFaux": [
    "Il marqua deux buts en finale.",
    "Il était suspendu pour la finale.",
    "Il était gardien."
   ],
   "orale": "Deschamps fut aussi sélectionneur champion en 2018.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-046",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle compétition de rugby réunit six nations européennes chaque hiver ?",
   "bonne": "Le Tournoi des Six Nations",
   "faux": [
    "La Ligue des champions",
    "Le Rugby Championship",
    "La Coupe Davis"
   ],
   "explFaux": [
    "Elle concerne les clubs au football.",
    "Il réunit des nations du sud.",
    "C’est du tennis."
   ],
   "orale": "France, Angleterre, Écosse, Irlande, pays de Galles et Italie.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-047",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle distance sépare le point de penalty de la ligne de but au football ?",
   "bonne": "11 mètres",
   "faux": [
    "7 mètres",
    "9 mètres",
    "16,5 mètres"
   ],
   "explFaux": [
    "C’est le jet de 7 m au handball.",
    "C’est proche de la distance du mur.",
    "C’est la limite de la surface."
   ],
   "orale": "On parle aussi des « onze mètres ».",
   "detail": ""
  },
  {
   "id": "CLA-SPO-048",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel athlète suédois est célèbre pour ses records au saut à la perche ?",
   "bonne": "Armand Duplantis",
   "faux": [
    "Renaud Lavillenie",
    "Sergueï Bubka",
    "Sam Kendricks"
   ],
   "explFaux": [
    "Il est français.",
    "Il est ukrainien.",
    "Il est américain."
   ],
   "orale": "Duplantis, surnommé Mondo, a franchi plus de 6,20 m.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-049",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Tony Parker, ancien joueur des San Antonio Spurs ?",
   "bonne": "Le basket",
   "faux": [
    "Le handball",
    "Le volley",
    "Le baseball"
   ],
   "explFaux": [
    "Il n’y a pas de Spurs au handball NBA.",
    "Les Spurs jouent au basket.",
    "Les Spurs jouent au basket."
   ],
   "orale": "Parker a gagné quatre titres NBA.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-050",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel sport décerne-t-on le Ballon d’or ?",
   "bonne": "Le football",
   "faux": [
    "Le handball",
    "Le rugby",
    "Le basket"
   ],
   "explFaux": [
    "Il n’a pas ce trophée.",
    "Il n’a pas ce trophée.",
    "Le trophée célèbre porte un autre nom."
   ],
   "orale": "Il est créé par le magazine France Football.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-051",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien d’épreuves compte le décathlon ?",
   "bonne": "Dix",
   "faux": [
    "Sept",
    "Cinq",
    "Douze"
   ],
   "explFaux": [
    "C’est l’heptathlon.",
    "C’est le pentathlon.",
    "C’est trop."
   ],
   "orale": "Le préfixe « déca » signifie dix.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-052",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Au golf, un « birdie » correspond à combien de coups sous le par ?",
   "bonne": "Un coup",
   "faux": [
    "Deux coups",
    "Trois coups",
    "Zéro coup"
   ],
   "explFaux": [
    "C’est un eagle.",
    "C’est un albatros.",
    "C’est le par."
   ],
   "orale": "Le birdie est un coup sous le par.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-053",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a gagné le volley masculin aux Jeux de 2021 et de 2024 ?",
   "bonne": "La France",
   "faux": [
    "La Pologne",
    "Le Brésil",
    "L’Italie"
   ],
   "explFaux": [
    "Elle fut finaliste en 2024.",
    "Il n’a pas gagné ces deux éditions.",
    "Elle n’a pas gagné ces deux éditions."
   ],
   "orale": "Les Bleus ont conservé leur titre à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-054",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sport est associé à la Formule 1 ?",
   "bonne": "La course automobile",
   "faux": [
    "La moto",
    "La voile",
    "L’aviation"
   ],
   "explFaux": [
    "La catégorie reine s’appelle MotoGP.",
    "Elle se pratique en bateau.",
    "Ce n’est pas la F1."
   ],
   "orale": "La F1 est la catégorie reine des monoplaces.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-055",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville accueille une célèbre course automobile de 24 heures ?",
   "bonne": "Le Mans",
   "faux": [
    "Monaco",
    "Magny-Cours",
    "Pau"
   ],
   "explFaux": [
    "Son Grand Prix est bien plus court.",
    "Elle est connue pour la F1 passée.",
    "Elle est connue pour son Grand Prix en ville."
   ],
   "orale": "Les 24 Heures du Mans datent de 1923.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-056",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel coureur belge est surnommé « le Cannibale » ?",
   "bonne": "Eddy Merckx",
   "faux": [
    "Bernard Hinault",
    "Jacques Anquetil",
    "Remco Evenepoel"
   ],
   "explFaux": [
    "Il est français, surnommé le Blaireau.",
    "Il est français.",
    "Il n’a pas ce surnom historique."
   ],
   "orale": "Merckx a gagné cinq Tours de France.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-057",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs par équipe au volley-ball en salle ?",
   "bonne": "Six",
   "faux": [
    "Cinq",
    "Sept",
    "Deux"
   ],
   "explFaux": [
    "C’est le basket.",
    "C’est le handball.",
    "C’est le beach-volley."
   ],
   "orale": "Six joueurs qui tournent sur le terrain.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-058",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel sport réalise-t-on un « triple axel » ?",
   "bonne": "Le patinage artistique",
   "faux": [
    "La gymnastique",
    "Le plongeon",
    "Le snowboard"
   ],
   "explFaux": [
    "Ses figures portent d’autres noms.",
    "On y fait des vrilles et saltos.",
    "Ses figures ont d’autres noms."
   ],
   "orale": "L’axel est un saut avec départ vers l’avant.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-059",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel boxeur était surnommé « The Greatest » ?",
   "bonne": "Mohamed Ali",
   "faux": [
    "Mike Tyson",
    "George Foreman",
    "Marcel Cerdan"
   ],
   "explFaux": [
    "On le surnommait Iron Mike.",
    "On le surnommait Big George.",
    "On le surnommait le Bombardier marocain."
   ],
   "orale": "Ali fut champion du monde des poids lourds.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-060",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays le judo a-t-il été inventé ?",
   "bonne": "Le Japon",
   "faux": [
    "La Chine",
    "La Corée",
    "Le Brésil"
   ],
   "explFaux": [
    "Elle est le berceau du wushu.",
    "Elle est le berceau du taekwondo.",
    "Il a développé le jiu-jitsu brésilien."
   ],
   "orale": "Jigoro Kano l’a fondé en 1882.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-061",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse française a remporté Wimbledon en 2013 ?",
   "bonne": "Marion Bartoli",
   "faux": [
    "Amélie Mauresmo",
    "Mary Pierce",
    "Caroline Garcia"
   ],
   "explFaux": [
    "Elle l’a gagné en 2006.",
    "Elle a gagné Roland-Garros en 2000.",
    "Elle n’a pas gagné Wimbledon en simple."
   ],
   "orale": "Bartoli prit sa retraite peu après.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-062",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a remporté la Coupe du monde de football 2022 ?",
   "bonne": "L’Argentine",
   "faux": [
    "La France",
    "Le Maroc",
    "La Croatie"
   ],
   "explFaux": [
    "Elle a perdu aux tirs au but.",
    "Il a fini quatrième.",
    "Elle a fini troisième."
   ],
   "orale": "La finale s’est jouée au Qatar.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-063",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville se sont tenus les premiers Jeux olympiques modernes en 1896 ?",
   "bonne": "Athènes",
   "faux": [
    "Paris",
    "Londres",
    "Olympie"
   ],
   "explFaux": [
    "Ce fut en 1900.",
    "Ce fut en 1908.",
    "C’était le site antique."
   ],
   "orale": "Pierre de Coubertin fut l’un des artisans de leur renaissance.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-064",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a gagné la première Coupe du monde de football en 1930 ?",
   "bonne": "L’Uruguay",
   "faux": [
    "Le Brésil",
    "L’Argentine",
    "L’Italie"
   ],
   "explFaux": [
    "Il gagna pour la première fois en 1958.",
    "Elle perdit la finale.",
    "Elle gagna en 1934."
   ],
   "orale": "L’Uruguay organisait le tournoi.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-065",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Combien de Tours de France Bernard Hinault a-t-il gagnés ?",
   "bonne": "Cinq",
   "faux": [
    "Trois",
    "Sept",
    "Deux"
   ],
   "explFaux": [
    "Il en a gagné davantage.",
    "Ce chiffre évoque les titres retirés d’Armstrong.",
    "C’est trop peu."
   ],
   "orale": "Hinault partage ce record avec quelques autres.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-066",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle équipe de rugby est surnommée les All Blacks ?",
   "bonne": "La Nouvelle-Zélande",
   "faux": [
    "L’Afrique du Sud",
    "L’Australie",
    "Les Fidji"
   ],
   "explFaux": [
    "On parle des Springboks.",
    "On parle des Wallabies.",
    "On parle des Flying Fijians."
   ],
   "orale": "Les All Blacks sont connus pour leur haka.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-067",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a remporté la Coupe du monde de rugby 2023 ?",
   "bonne": "L’Afrique du Sud",
   "faux": [
    "La Nouvelle-Zélande",
    "La France",
    "L’Angleterre"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Elle fut éliminée en quart.",
    "Elle finit troisième."
   ],
   "orale": "La finale eut lieu au Stade de France.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-068",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle gymnaste américaine est l’une des plus titrées de l’histoire ?",
   "bonne": "Simone Biles",
   "faux": [
    "Nadia Comaneci",
    "Sunisa Lee",
    "Gabby Douglas"
   ],
   "explFaux": [
    "Elle est roumaine.",
    "Elle est titrée, mais beaucoup moins.",
    "Elle est titrée, mais beaucoup moins."
   ],
   "orale": "Des figures portent le nom de Biles.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-069",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel nageur américain a remporté 23 médailles d’or olympiques ?",
   "bonne": "Michael Phelps",
   "faux": [
    "Mark Spitz",
    "Ryan Lochte",
    "Caeleb Dressel"
   ],
   "explFaux": [
    "Il en a neuf.",
    "Il en a bien moins.",
    "Il en a moins."
   ],
   "orale": "Phelps a nagé à cinq Jeux.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-070",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel biathlète français a remporté sept gros globes de cristal consécutifs ?",
   "bonne": "Martin Fourcade",
   "faux": [
    "Quentin Fillon Maillet",
    "Raphaël Poirée",
    "Vincent Jay"
   ],
   "explFaux": [
    "Il en a remporté un.",
    "Il en a remporté quatre non sept d’affilée.",
    "Il n’en a pas remporté sept."
   ],
   "orale": "Fourcade a dominé le biathlon de 2012 à 2018.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-071",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle distance en natation, vélo et course compose un triathlon olympique ?",
   "bonne": "1,5 km, 40 km et 10 km",
   "faux": [
    "750 m, 20 km et 5 km",
    "3,8 km, 180 km et 42 km",
    "500 m, 10 km et 2 km"
   ],
   "explFaux": [
    "C’est le format sprint.",
    "C’est l’Ironman.",
    "C’est un format découverte."
   ],
   "orale": "C’est la distance dite olympique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-072",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel sport est entré aux Jeux de Paris 2024 ?",
   "bonne": "Le breaking",
   "faux": [
    "Le cricket",
    "La pétanque",
    "Le karaté"
   ],
   "explFaux": [
    "Il est annoncé pour 2028.",
    "Elle n’est pas olympique.",
    "Il était à Tokyo, pas à Paris."
   ],
   "orale": "Le breaking vient de la culture hip-hop.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-073",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel footballeur français a marqué un triplé en finale du Mondial 2022 ?",
   "bonne": "Kylian Mbappé",
   "faux": [
    "Antoine Griezmann",
    "Olivier Giroud",
    "Randal Kolo Muani"
   ],
   "explFaux": [
    "Il n’a pas marqué en finale.",
    "Il n’a pas marqué en finale.",
    "Il a obtenu un penalty sans triplé."
   ],
   "orale": "Mbappé rejoint Geoff Hurst avec ce triplé.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-074",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle course au large en solitaire et sans escale part des Sables-d’Olonne ?",
   "bonne": "Le Vendée Globe",
   "faux": [
    "La Route du Rhum",
    "La Transat Jacques Vabre",
    "La Solitaire du Figaro"
   ],
   "explFaux": [
    "Elle part de Saint-Malo.",
    "Elle part du Havre et se court en double.",
    "Elle comporte des étapes."
   ],
   "orale": "Le tour du monde part tous les quatre ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-075",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Pourquoi le gardien de but porte-t-il un maillot différent ?",
   "bonne": "Pour se distinguer des autres joueurs",
   "faux": [
    "Pour courir plus vite",
    "Parce qu’il est capitaine",
    "Pour avoir chaud"
   ],
   "explFaux": [
    "La couleur ne change pas la vitesse.",
    "Le capitaine porte un brassard.",
    "Ce n’est pas la raison."
   ],
   "orale": "L’arbitre doit repérer qui peut utiliser les mains.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-076",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel sport se joue avec un balai et des pierres sur la glace ?",
   "bonne": "Le curling",
   "faux": [
    "Le hockey",
    "Le bobsleigh",
    "La luge"
   ],
   "explFaux": [
    "Il se joue avec des crosses.",
    "C’est une course en engin.",
    "C’est une descente."
   ],
   "orale": "Les balayeurs modifient la trajectoire de la pierre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-077",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel est le plus prestigieux tournoi de clubs de football en Europe ?",
   "bonne": "La Ligue des champions",
   "faux": [
    "La Ligue Europa",
    "La Coupe de France",
    "L’Euro"
   ],
   "explFaux": [
    "C’est la deuxième compétition.",
    "Elle est nationale.",
    "Il oppose des sélections."
   ],
   "orale": "Le Real Madrid en détient le record.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-078",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel cycliste slovène a réussi le doublé Giro et Tour en 2024 ?",
   "bonne": "Tadej Pogacar",
   "faux": [
    "Primoz Roglic",
    "Jonas Vingegaard",
    "Remco Evenepoel"
   ],
   "explFaux": [
    "Il n’a pas fait ce doublé.",
    "Il est danois.",
    "Il est belge."
   ],
   "orale": "Personne ne l’avait fait depuis Pantani en 1998.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-079",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel art martial coréen est connu pour ses coups de pied ?",
   "bonne": "Le taekwondo",
   "faux": [
    "L’aïkido",
    "Le kung-fu",
    "La capoeira"
   ],
   "explFaux": [
    "Il est japonais.",
    "Il est chinois.",
    "Elle est brésilienne."
   ],
   "orale": "Le taekwondo est olympique depuis 2000.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-080",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui a inventé le basket-ball en 1891 ?",
   "bonne": "James Naismith",
   "faux": [
    "William Morgan",
    "Pierre de Coubertin",
    "Jules Rimet"
   ],
   "explFaux": [
    "Il a inventé le volley.",
    "Il a relancé les Jeux.",
    "Il est lié à la Coupe du monde."
   ],
   "orale": "Naismith était professeur d’éducation physique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-081",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français a remporté Roland-Garros en 1983 ?",
   "bonne": "Yannick Noah",
   "faux": [
    "Henri Leconte",
    "Guy Forget",
    "Cédric Pioline"
   ],
   "explFaux": [
    "Il fut finaliste en 1988.",
    "Il n’a pas gagné ce tournoi.",
    "Il n’a pas gagné ce tournoi."
   ],
   "orale": "C’est un grand souvenir du tennis français.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-082",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel club a gagné la Ligue des champions 1993, premier club français à le faire ?",
   "bonne": "L’Olympique de Marseille",
   "faux": [
    "Le PSG",
    "L’AS Saint-Étienne",
    "L’Olympique lyonnais"
   ],
   "explFaux": [
    "Son premier titre date de 2025.",
    "Elle perdit la finale de 1976.",
    "Il ne l’a pas gagnée chez les hommes."
   ],
   "orale": "Marseille battit l’AC Milan 1 à 0.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-083",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle athlète française fut triple championne olympique sur 200 et 400 m ?",
   "bonne": "Marie-José Pérec",
   "faux": [
    "Christine Arron",
    "Colette Besson",
    "Muriel Hurtis"
   ],
   "explFaux": [
    "Elle brillait sur 100 m.",
    "Elle gagna le 400 m en 1968.",
    "Elle brilla surtout en relais et 200 m."
   ],
   "orale": "Pérec est surnommée la Gazelle.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-084",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel skieur français a gagné trois titres olympiques à Grenoble en 1968 ?",
   "bonne": "Jean-Claude Killy",
   "faux": [
    "Franck Piccard",
    "Antoine Dénériaz",
    "Guy Périllat"
   ],
   "explFaux": [
    "Il fut champion en 1988.",
    "Il gagna en 2006.",
    "Il fut deuxième de la descente."
   ],
   "orale": "Killy a réussi le grand chelem alpin.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-085",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs aligne une équipe de rugby à XIII sur le terrain ?",
   "bonne": "Treize",
   "faux": [
    "Quinze",
    "Sept",
    "Onze"
   ],
   "explFaux": [
    "C’est le rugby à XV.",
    "C’est le rugby à sept.",
    "C’est le football."
   ],
   "orale": "Le chiffre est dans le nom.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-086",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Contre quel pays la France a-t-elle gagné la Coupe Davis en 1991 ?",
   "bonne": "Les États-Unis",
   "faux": [
    "L’Australie",
    "La Suède",
    "La Croatie"
   ],
   "explFaux": [
    "La finale de 1991 ne l’opposait pas à la France.",
    "La France la battit en 1996.",
    "La finale de 2018 fut perdue contre elle."
   ],
   "orale": "La victoire eut lieu à Lyon.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-087",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel cavalier français fut champion olympique en 1988 avec Jappeloup ?",
   "bonne": "Pierre Durand",
   "faux": [
    "Michel Robert",
    "Roger-Yves Bost",
    "Kevin Staut"
   ],
   "explFaux": [
    "Il a des médailles par équipes et individuelles, sans ce titre.",
    "Son or olympique date de 2016 par équipes.",
    "Son or date de 2016 par équipes."
   ],
   "orale": "Durand a gagné le saut d’obstacles à Séoul.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-088",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pilote français a été champion du monde de Formule 1 quatre fois ?",
   "bonne": "Alain Prost",
   "faux": [
    "Jean Alesi",
    "René Arnoux",
    "Jacques Laffite"
   ],
   "explFaux": [
    "Il n’a pas été champion.",
    "Il n’a pas été champion.",
    "Il n’a pas été champion."
   ],
   "orale": "Prost a gagné entre 1985 et 1993.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-089",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel judoka français fut champion olympique en 1996 et 2000 ?",
   "bonne": "David Douillet",
   "faux": [
    "Teddy Riner",
    "Djamel Bouras",
    "Thierry Rey"
   ],
   "explFaux": [
    "Ses titres viennent plus tard.",
    "Il a gagné en 1996 seulement.",
    "Il a gagné en 1980."
   ],
   "orale": "Douillet est devenu ministre des Sports.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-090",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle navigatrice gagna la Route du Rhum en 1990 ?",
   "bonne": "Florence Arthaud",
   "faux": [
    "Isabelle Autissier",
    "Ellen MacArthur",
    "Maud Fontenoy"
   ],
   "explFaux": [
    "Elle est connue pour les tours du monde.",
    "Elle gagna en monocoque en 2002.",
    "Elle est connue pour la rame."
   ],
   "orale": "Arthaud fut surnommée la petite fiancée de l’Atlantique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-091",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle pelote traditionnelle se joue contre un fronton au Pays basque ?",
   "bonne": "La pelote basque",
   "faux": [
    "Le polo",
    "La crosse canadienne",
    "Le croquet"
   ],
   "explFaux": [
    "Il se joue à cheval.",
    "Elle utilise une crosse à filet.",
    "Il se joue avec des arceaux."
   ],
   "orale": "On y joue à main nue ou avec une pala.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-092",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel tournoi de golf est célèbre pour sa veste verte ?",
   "bonne": "Le Masters d’Augusta",
   "faux": [
    "La Ryder Cup",
    "L’Open britannique",
    "L’US Open"
   ],
   "explFaux": [
    "C’est un match par équipes.",
    "Son trophée est un pichet.",
    "Il ne remet pas de veste verte."
   ],
   "orale": "Le Masters se joue chaque printemps.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-093",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle compétition oppose l’Europe et les États-Unis au golf ?",
   "bonne": "La Ryder Cup",
   "faux": [
    "La Coupe Davis",
    "La Coupe de l’America",
    "La Solheim Cup masculine"
   ],
   "explFaux": [
    "C’est du tennis.",
    "C’est de la voile.",
    "La Solheim Cup est féminine."
   ],
   "orale": "Elle a lieu tous les deux ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-094",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Jackson Richardson ?",
   "bonne": "Le handball",
   "faux": [
    "Le volley",
    "Le basket",
    "Le football"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Il fut un génie de l’équipe de France de hand.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-095",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Au handball, à quelle distance du but s’arrête la zone réservée au gardien ?",
   "bonne": "6 mètres",
   "faux": [
    "9 mètres",
    "7 mètres",
    "11 mètres"
   ],
   "explFaux": [
    "C’est la ligne de jet franc.",
    "C’est le point de jet de 7 m.",
    "C’est le penalty au football."
   ],
   "orale": "La zone des 6 mètres est réservée au gardien.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-096",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel coureur éthiopien gagna le marathon olympique pieds nus en 1960 ?",
   "bonne": "Abebe Bikila",
   "faux": [
    "Haile Gebrselassie",
    "Kenenisa Bekele",
    "Alain Mimoun"
   ],
   "explFaux": [
    "Il est né plus tard.",
    "Il est né plus tard.",
    "Il gagna en 1956 pour la France."
   ],
   "orale": "Bikila gagna à Rome.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-097",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français d’origine algérienne gagna le marathon olympique de 1956 ?",
   "bonne": "Alain Mimoun",
   "faux": [
    "Michel Jazy",
    "Guy Drut",
    "Jules Ladoumègue"
   ],
   "explFaux": [
    "Il courait le demi-fond.",
    "Il courait le 110 m haies.",
    "Il brillait dans les années 1930."
   ],
   "orale": "Mimoun triompha à Melbourne.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-098",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel spécialiste français des haies fut champion olympique du 110 m haies en 1976 ?",
   "bonne": "Guy Drut",
   "faux": [
    "Stéphane Diagana",
    "Ladji Doucouré",
    "Pascal Martinot-Lagarde"
   ],
   "explFaux": [
    "Il fut champion du monde sur 400 m haies.",
    "Il fut champion du monde en 2005.",
    "Il n’a pas gagné ce titre."
   ],
   "orale": "Drut gagna à Montréal.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-099",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien pèse environ la boule de pétanque de compétition ?",
   "bonne": "Entre 650 et 800 g",
   "faux": [
    "100 g",
    "2 kg",
    "5 kg"
   ],
   "explFaux": [
    "C’est bien trop léger.",
    "C’est bien trop lourd.",
    "Ce serait un poids d’athlétisme léger."
   ],
   "orale": "Chaque joueur choisit son poids dans cette plage.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-100",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sport se termine par « jeu, set et match » ?",
   "bonne": "Le tennis",
   "faux": [
    "Le squash seulement",
    "Le golf",
    "La boxe"
   ],
   "explFaux": [
    "L’expression est surtout associée au tennis.",
    "Il n’a pas de sets.",
    "Elle a des rounds."
   ],
   "orale": "L’arbitre l’annonce à la fin.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-101",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel boxeur français, champion du monde, mourut dans un accident d’avion en 1949 ?",
   "bonne": "Marcel Cerdan",
   "faux": [
    "Georges Carpentier",
    "Alphonse Halimi",
    "Jean-Claude Bouttier"
   ],
   "explFaux": [
    "Il mourut en 1975.",
    "Il mourut en 2006.",
    "Il est né après."
   ],
   "orale": "Cerdan fut aussi le compagnon d’Édith Piaf.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-102",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel footballeur français a marqué 13 buts à la Coupe du monde 1958 ?",
   "bonne": "Just Fontaine",
   "faux": [
    "Raymond Kopa",
    "Michel Platini",
    "Roger Piantoni"
   ],
   "explFaux": [
    "Il était le meneur de jeu.",
    "Il jouait dans les années 1970 et 1980.",
    "Il en marqua moins."
   ],
   "orale": "Ce record sur une seule édition tient toujours à ce jour.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-103",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a gagné cinq Tours de France entre 1957 et 1964 ?",
   "bonne": "Jacques Anquetil",
   "faux": [
    "Raymond Poulidor",
    "Louison Bobet",
    "Federico Bahamontes"
   ],
   "explFaux": [
    "Il n’a jamais gagné le Tour.",
    "Il en gagna trois, de 1953 à 1955.",
    "Il gagna en 1959."
   ],
   "orale": "Anquetil excellait contre la montre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-104",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel coureur était surnommé « l’éternel second » ?",
   "bonne": "Raymond Poulidor",
   "faux": [
    "Jacques Anquetil",
    "Bernard Hinault",
    "Laurent Fignon"
   ],
   "explFaux": [
    "Il gagnait souvent.",
    "Il gagnait souvent.",
    "Il gagna deux Tours."
   ],
   "orale": "Poupou reste très aimé des Français.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-105",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel tennisman français faisait partie des « Mousquetaires » ?",
   "bonne": "René Lacoste",
   "faux": [
    "Yannick Noah",
    "Pierre Barthès",
    "Patrick Proisy"
   ],
   "explFaux": [
    "Il est bien plus récent.",
    "Il joua dans les années 1960.",
    "Il joua dans les années 1970."
   ],
   "orale": "Les autres étaient Borotra, Cochet et Brugnon.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-106",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel grand stade parisien porte le nom d’un aviateur ?",
   "bonne": "Roland-Garros",
   "faux": [
    "Le Parc des Princes",
    "Charléty",
    "Jean-Bouin"
   ],
   "explFaux": [
    "Il ne porte pas un nom d’aviateur.",
    "Il porte le nom d’un étudiant sportif.",
    "Il porte le nom d’un coureur."
   ],
   "orale": "Roland Garros traversa la Méditerranée en avion.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-107",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle patineuse est restée célèbre en France pour ses figures dans les années 1990, avec un salto arrière ?",
   "bonne": "Surya Bonaly",
   "faux": [
    "Isabelle Duchesnay",
    "Marina Anissina",
    "Vanessa Gusmeroli"
   ],
   "explFaux": [
    "Elle patinait en danse sur glace.",
    "Elle patinait en danse sur glace.",
    "Elle n’est pas connue pour ce salto."
   ],
   "orale": "Bonaly le réalisa aux Jeux de 1998.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-108",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel est le grand quotidien sportif français ?",
   "bonne": "L’Équipe",
   "faux": [
    "Le Figaro",
    "Libération",
    "Les Échos"
   ],
   "explFaux": [
    "C’est un quotidien généraliste.",
    "C’est un quotidien généraliste.",
    "C’est un quotidien économique."
   ],
   "orale": "L’Équipe est lié à l’organisation historique du Tour.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-109",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel poste porte le numéro 9 au rugby à XV ?",
   "bonne": "Demi de mêlée",
   "faux": [
    "Demi d’ouverture",
    "Arrière",
    "Talonneur"
   ],
   "explFaux": [
    "Il porte le 10.",
    "Il porte le 15.",
    "Il porte le 2."
   ],
   "orale": "Le demi de mêlée fait le lien avec les avants.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-110",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel footballeur brésilien surnommé « le Roi » a gagné trois Coupes du monde ?",
   "bonne": "Pelé",
   "faux": [
    "Garrincha",
    "Ronaldo",
    "Zico"
   ],
   "explFaux": [
    "Il en a gagné deux.",
    "Il en a gagné deux.",
    "Il n’en a pas gagné."
   ],
   "orale": "Pelé gagna en 1958, 1962 et 1970.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-111",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle gymnaste roumaine obtint la note de 10 aux Jeux de Montréal ?",
   "bonne": "Nadia Comaneci",
   "faux": [
    "Olga Korbut",
    "Larisa Latynina",
    "Ecaterina Szabo"
   ],
   "explFaux": [
    "Elle est soviétique.",
    "Elle brilla avant.",
    "Elle brilla en 1984."
   ],
   "orale": "Elle avait 14 ans en 1976.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-112",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel alpiniste français atteignit le sommet de l’Annapurna en 1950 avec Louis Lachenal ?",
   "bonne": "Maurice Herzog",
   "faux": [
    "Lionel Terray",
    "Gaston Rébuffat",
    "Edmund Hillary"
   ],
   "explFaux": [
    "Il participa à l’expédition sans atteindre ce sommet.",
    "Il participa sans atteindre ce sommet.",
    "Il gravit l’Everest en 1953."
   ],
   "orale": "Ce fut le premier sommet de plus de 8 000 m gravi.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-113",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Paris-Roubaix, surnommé « l’enfer du Nord », est quel type de course ?",
   "bonne": "Une course cycliste",
   "faux": [
    "Un marathon",
    "Une course automobile",
    "Une course de chevaux"
   ],
   "explFaux": [
    "Ce n’est pas une course à pied.",
    "C’est à vélo.",
    "C’est à vélo."
   ],
   "orale": "Ses pavés sont redoutables.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-114",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel hippodrome parisien accueille le prix de l’Arc de Triomphe ?",
   "bonne": "Longchamp",
   "faux": [
    "Vincennes",
    "Chantilly",
    "Auteuil"
   ],
   "explFaux": [
    "On y court surtout au trot.",
    "Il est hors de Paris.",
    "On y court surtout en obstacles."
   ],
   "orale": "La course a lieu début octobre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-115",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle course de trot célèbre se court en janvier à Vincennes ?",
   "bonne": "Le Prix d’Amérique",
   "faux": [
    "Le Prix de Diane",
    "Le Grand Steeple",
    "L’Arc de Triomphe"
   ],
   "explFaux": [
    "C’est une course de galop à Chantilly.",
    "C’est de l’obstacle à Auteuil.",
    "C’est du galop à Longchamp."
   ],
   "orale": "C’est la grande fête du trot.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-116",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel commentateur de rugby lançait « Allez les petits ! » ?",
   "bonne": "Roger Couderc",
   "faux": [
    "Thierry Roland",
    "Léon Zitrone",
    "Robert Chapatte"
   ],
   "explFaux": [
    "Il commentait surtout le football.",
    "Il est connu pour l’hippisme et les cérémonies.",
    "Il est connu pour le cyclisme."
   ],
   "orale": "Couderc commentait avec passion.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-117",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle skieuse française, championne olympique, avait une sœur aînée aussi médaillée en 1964 ?",
   "bonne": "Marielle Goitschel",
   "faux": [
    "Perrine Pelen",
    "Carole Merle",
    "Danièle Debernard"
   ],
   "explFaux": [
    "Elle brilla vers 1980.",
    "Elle brilla vers 1990.",
    "Elle brilla en 1972 et 1976."
   ],
   "orale": "Les sœurs Goitschel firent or et argent à Innsbruck.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-118",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Combien de trous compte un parcours de golf classique ?",
   "bonne": "Dix-huit",
   "faux": [
    "Neuf",
    "Douze",
    "Vingt-quatre"
   ],
   "explFaux": [
    "C’est un petit parcours.",
    "Ce n’est pas le standard.",
    "C’est trop."
   ],
   "orale": "Un parcours complet compte 18 trous.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-119",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle équipe de football des années 1970 était surnommée « les Verts » ?",
   "bonne": "Saint-Étienne",
   "faux": [
    "Nantes",
    "Reims",
    "Sochaux"
   ],
   "explFaux": [
    "On les appelle les Canaris.",
    "Son âge d’or est antérieur.",
    "On les appelle les Lionceaux."
   ],
   "orale": "La finale de 1976 à Glasgow reste célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-120",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle discipline pratiquait Christine Caron, médaillée en 1964 ?",
   "bonne": "La natation",
   "faux": [
    "Le ski",
    "Le tennis",
    "L’athlétisme"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Kiki Caron fut vice-championne olympique du 100 m dos.",
   "detail": ""
  }
 ]
};
