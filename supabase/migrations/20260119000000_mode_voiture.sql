-- Mode voiture : autorise des joueurs humains sans compte (écran partagé).
alter table jeux.plateforme_joueurs drop constraint if exists plateforme_joueurs_humain_ou_ia;
