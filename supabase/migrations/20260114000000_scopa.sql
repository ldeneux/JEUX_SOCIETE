-- SCOPA rejoint le catalogue (jouable, 2 à 4 joueurs) : dernier jeu de cartes de « La Tour des As ». À exécuter une fois dans Supabase.
-- Sans cette ligne, la création d'un salon de Scopa échoue (clé étrangère sur jeux.plateforme_catalogue).
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('scopa', 'Scopa',
        'Le grand classique italien : prenez les cartes de la table, balayez-la pour faire une scopa et raflez le settebello.',
        '/cartes/fond.webp', 2, 4, 20, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
