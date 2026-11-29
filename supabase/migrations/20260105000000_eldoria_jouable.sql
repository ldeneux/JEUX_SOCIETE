-- Migration 005 : « ELDORIA : LES ROYAUMES BRISÉS » devient jouable (2 à 5 joueurs).
update jeux.plateforme_catalogue
   set statut = 'jouable', joueurs_min = 2, joueurs_max = 5, duree_minutes = 60,
       description = 'Douze cristaux, cinq royaumes, des objectifs secrets et une ombre qui dévore le monde.'
 where code = 'eldoria';
