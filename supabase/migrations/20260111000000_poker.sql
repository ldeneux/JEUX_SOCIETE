-- Poker Texas Hold'em : deuxième jeu de « La Tour des As » (UNO, Poker, puis Tarot, Scopa…). À exécuter une fois dans Supabase.
-- Sans cette ligne, la création d'un salon échoue (clé étrangère sur jeux.plateforme_catalogue).
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('poker', 'Poker Texas Hold’em',
        'Blinds, relances, tapis et abattage : le dernier avec des jetons remporte la partie.',
        '/cartes/fond.webp', 2, 8, 45, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;

-- UNO devient un sous-jeu de La Tour des As : nom affiché « UNO » (le regroupement se fait dans le manifeste du jeu).
update jeux.plateforme_catalogue set nom = 'UNO' where code = 'uno';
