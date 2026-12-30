-- ESQUISSE : aucune table dédiée, l'état de partie vit dans les tables génériques de la plateforme.
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('esquisse', 'Esquisse', 'Un trait, une idée : dessinez, faites deviner.', '/jeux/esquisse.webp', 2, 12, 15, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
