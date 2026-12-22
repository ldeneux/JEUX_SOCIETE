-- TRIVIAL POURSUIT (code « trivial ») rejoint le catalogue (jouable, 2 à 8 joueurs) : sous-jeu de « La Tour des As ». À exécuter une fois dans Supabase.
-- Sans cette ligne, la création d'un salon de Quiz échoue (clé étrangère sur jeux.plateforme_catalogue).
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('trivial', 'Trivial Poursuit',
        'Le quiz de la route : une question lue à voix haute, quatre choix, des thèmes pour tous les âges. Zéro malus, que du plaisir de savoir.',
        '/cartes/fond.webp', 2, 8, 25, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
