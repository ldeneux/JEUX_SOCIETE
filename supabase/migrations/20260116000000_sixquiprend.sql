-- « 6 qui prend ! » rejoint le catalogue (jouable, 2 à 10 joueurs) : jeu de cartes de « La Tour des As ». À exécuter une fois dans Supabase.
-- Sans cette ligne, la création d'un salon échoue (clé étrangère sur jeux.plateforme_catalogue).
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('sixquiprend', '6 qui prend !',
        'Choisissez votre carte en secret, posez-la sur les rangées… et évitez de ramasser la sixième : chaque tête de bœuf compte.',
        '/cartes/fond.webp', 2, 10, 20, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
