-- Migration 011 : TAROT (français, 3 à 5 joueurs) rejoint le catalogue des jeux de cartes.
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('tarot', 'TAROT',
        'Le Tarot français : enchères, chien, écart, appel du roi à cinq… un preneur contre la défense, à vous de faire vos bouts.',
        '/cartes/fond.webp', 3, 5, 45, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
