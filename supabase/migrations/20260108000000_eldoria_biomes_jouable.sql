-- Migration 008 : « ELDORIA : L'ÉVEIL DES BIOMES » devient le vrai jeu « eldoria » (téléphones + console centrale, 2 à 5 joueurs).
-- Remplace l'ancien scénario de guerre (Les Royaumes brisés) derrière le même code technique.
update jeux.plateforme_catalogue
   set nom = 'ELDORIA : L’ÉVEIL DES BIOMES', statut = 'jouable', joueurs_min = 2, joueurs_max = 5, duree_minutes = 40,
       description = 'La planète est vide, les peuples s’éveillent. Conquérez des territoires, aménagez sans épuiser la nature, échangez sur la Route de la Soie.'
 where code = 'eldoria';
