-- LES 5 ROIS (code « cinqrois ») et BLACKJACK (code « blackjack ») rejoignent le catalogue (jouables) : jeux de cartes de « La Tour des As ».
-- À exécuter une fois dans Supabase (après les migrations 6 qui prend ! et Flip 7). Sans ces lignes, la création d'un salon échoue (clé étrangère sur jeux.plateforme_catalogue).
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values
  ('cinqrois', 'Les 5 Rois',
   'Un rami à cinq couleurs en onze manches : rangez toute votre main en brelans et en suites, le plus petit total gagne.',
   '/cartes/fond.webp', 2, 7, 30, 'jouable'),
  ('blackjack', 'Blackjack',
   'Approchez 21 sans le dépasser et battez le croupier. Jetons virtuels, jamais d’argent réel.',
   '/cartes/fond.webp', 1, 7, 20, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
