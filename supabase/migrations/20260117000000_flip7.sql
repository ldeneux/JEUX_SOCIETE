-- « Flip 7 » rejoint le catalogue (jouable, 2 à 8 joueurs) : jeu de cartes de « La Tour des As ». À exécuter une fois dans Supabase.
-- Sans cette ligne, la création d'un salon échoue (clé étrangère sur jeux.plateforme_catalogue).
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('flip7', 'Flip 7',
        'Piochez… ou arrêtez-vous : un doublon et tout est perdu, sept nombres différents et c’est le jackpot !',
        '/cartes/fond.webp', 2, 8, 25, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
