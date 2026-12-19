-- =====================================================================
-- Jeu de couple (18+) : catalogue des cartes, lieux et accessoires
-- Schéma `jeux` (déjà exposé). Lecture/écriture par le SERVEUR uniquement (service_role) :
-- RLS activée sans policy => aucun accès direct depuis le navigateur.
-- Ensuite : exécuter supabase/seed_couple.sql pour charger les 225 cartes.
-- =====================================================================

create table if not exists jeux.couple_cartes (
  code         text primary key,                       -- PF01, PM12, PD75…
  categorie    text not null check (categorie in ('Plaisir féminin','Plaisir masculin','Plaisir à deux')),
  titre        text not null,
  duree        text not null,                          -- « 5-10 min »
  joueurs      smallint not null default 2,
  consentement text not null default 'Obligatoire',
  lieu         text not null,
  accessoires  text not null default 'Aucun',
  tag_limite   text not null,                          -- sert à EXCLURE des pratiques (limites du couple)
  definition   text not null,                          -- « Qu'est-ce que c'est ? »
  installation text not null,
  defi         text not null,
  conseils     text not null,                          -- séparés par « ; »
  intensite    smallint not null default 2 check (intensite between 1 and 5),  -- étoiles de la carte
  image        text,                                   -- surcharge facultative ; sinon /cartes/cartes/<code>.webp
  ordre        integer not null default 0,
  actif        boolean not null default true,
  maj_le       timestamptz not null default now()
);
create index if not exists couple_cartes_categorie on jeux.couple_cartes (categorie, ordre);
create index if not exists couple_cartes_tag on jeux.couple_cartes (tag_limite);

create table if not exists jeux.couple_lieux (
  nom   text primary key,
  ordre integer not null default 0
);

create table if not exists jeux.couple_accessoires (
  nom           text primary key,
  compatibilite text,
  consigne      text,                                  -- sécurité / hygiène
  ordre         integer not null default 0
);

alter table jeux.couple_cartes      enable row level security;
alter table jeux.couple_lieux       enable row level security;
alter table jeux.couple_accessoires enable row level security;

grant all on jeux.couple_cartes, jeux.couple_lieux, jeux.couple_accessoires to service_role;
