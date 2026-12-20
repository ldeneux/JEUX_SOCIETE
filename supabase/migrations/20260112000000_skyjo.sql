-- Migration 010 : SKYJO rejoint le catalogue des jeux de cartes (jouable, 2 à 8 joueurs).
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('skyjo', 'SKYJO',
        'Retournez vos cartes, remplacez les grosses par des petites, alignez trois cartes identiques… et gardez le plus petit total.',
        '/cartes/fond.webp', 2, 8, 25, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
