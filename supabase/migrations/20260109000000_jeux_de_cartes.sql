-- Migration 009 : jeux de cartes. Ajoute UNO au catalogue (jouable, 2 à 8 joueurs). Skyjo et Scopa s'ajouteront de la même façon.
insert into jeux.plateforme_catalogue (code, nom, description, visuel_url, joueurs_min, joueurs_max, duree_minutes, statut)
values ('uno', 'UNO',
        'Le classique à défausser : couleur, chiffre ou symbole, jusqu’à ce qu’il ne vous reste plus qu’une carte… et que vous l’annonciez !',
        '/cartes/fond.webp', 2, 8, 20, 'jouable')
on conflict (code) do update set nom = excluded.nom, description = excluded.description, visuel_url = excluded.visuel_url,
  joueurs_min = excluded.joueurs_min, joueurs_max = excluded.joueurs_max, duree_minutes = excluded.duree_minutes, statut = excluded.statut;
