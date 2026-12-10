-- Migration 007 : ajoute « BATAILLE NAVALE : À la conquête des archipels » au catalogue (jouable, 2 à 6 joueurs).
-- Code technique : bataille. Aucune table dédiée : l'état de partie vit dans les tables génériques de la plateforme.
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('bataille', 'BATAILLE NAVALE : À la conquête des archipels',
        'La guerre pour les routes maritimes commence. Chaque île compte, chaque tir décide : traquez, esquivez, coulez.',
        '/bataille/fond.webp', 2, 6, 15, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
