'use client';
import { useEffect, useMemo, useState } from 'react';
import { Nav } from '@/components/Nav';
import { CarteRole } from '@/components/CarteRole';
import { CartePerso } from '@/components/CartePerso';
import { CATALOGUE } from '@/lib/jeux/loupgarou/roles';
import { CAMPS, ROLES_INFO } from '@/lib/jeux/loupgarou/roles-info';
import { PERSOS } from '@/lib/jeux/archives/donnees';
import { ADAPTATION_INFO, PEUPLES, REPERES, VICTOIRE, imgPeuple } from '@/lib/jeux/eldoria/peuples';
import { CLASSES, COULEURS, MAX_NAVIRES_PAR_JOUEUR, MAX_PAR_TYPE } from '@/lib/jeux/bataille/parametres';
import { FLOTTE_INFO, ORDRE_FLOTTE } from '@/lib/jeux/bataille/flotte-info';
import { LONGUEUR, Silhouette } from '@/components/bataille/silhouettes';

const FILTRES = [['tous', 'Tous'], ['village', 'Village'], ['loups', 'Loups'], ['solo', 'Solitaires']] as const;
const JEUX = [['loupgarou', '🐺 Loup-Garou de Ravensburg'], ['archives', '🕵️ CLUEDO : Les Archives du Temps'], ['eldoria', '🌍 ELDORIA : L’Éveil des Biomes'], ['bataille', '⚓ BATAILLE NAVALE : La flotte']] as const;

/** Les rôles dépendent du jeu : cartes de rôle pour le Loup-Garou, enquêteurs (personnages) pour CLUEDO, peuples pour ELDORIA, navires pour la BATAILLE NAVALE. */
export default function PageRoles() {
  const [jeu, setJeu] = useState<string>('loupgarou');
  const [f, setF] = useState<string>('tous');
  const liste = useMemo(() => CATALOGUE.filter((r) => f === 'tous' || r.camp === f), [f]);
  // Lien direct depuis l'accueil : /roles#eldoria
  useEffect(() => {
    const h = window.location.hash.replace('#', '');
    if (JEUX.some(([k]) => k === h)) setJeu(h);
  }, []);
  return (
    <>
      <div className="fond leger" />
      <Nav />
      <main className="conteneur section">
        <div className="filtres">
          {JEUX.map(([k, nom]) => (
            <button key={k} className={`puce filtre${jeu === k ? ' actif' : ''}`} onClick={() => setJeu(k)}>{nom}</button>
          ))}
        </div>

        {jeu === 'loupgarou' ? (
          <>
            <div className="etiquette">Le grimoire</div>
            <h2>Les {CATALOGUE.length} rôles de Ravensburg</h2>
            <div className="filtres">
              {FILTRES.map(([k, nom]) => (
                <button key={k} className={`puce filtre${f === k ? ' actif' : ''}`} onClick={() => setF(k)}>{nom}</button>
              ))}
            </div>
            <div className="grille-roles">
              {liste.map((r) => (
                <div key={r.code} className="fiche-role">
                  <CarteRole code={r.code} />
                  <p><strong>{ROLES_INFO[r.code]?.emoji} {r.nom}</strong> · {CAMPS[r.camp]}</p>
                  <p>{ROLES_INFO[r.code]?.resume}</p>
                </div>
              ))}
            </div>
          </>
        ) : jeu === 'bataille' ? (
          <>
            <div className="etiquette">La flotte</div>
            <h2>Les {ORDRE_FLOTTE.length} navires de la Bataille navale</h2>
            <p style={{ color: 'var(--doux)', maxWidth: 720 }}>
              Chaque joueur commande sa flotte depuis son téléphone. En flotte standard : un cuirassé, une frégate, un éclaireur et un soutien.
              À la création du salon, on peut choisir un navire principal (cuirassé ou porte-avions) puis ajouter jusqu’à {MAX_PAR_TYPE} navires légers de chaque type,
              dans la limite de {MAX_NAVIRES_PAR_JOUEUR} navires par joueur. Les chiffres des navires optionnels sont provisoires.
            </p>
            <div className="grille-peuples">
              {ORDRE_FLOTTE.map((code) => {
                const c = CLASSES[code];
                const info = FLOTTE_INFO[code];
                return (
                  <article key={code} className="fiche-peuple panneau">
                    <div className="portrait">
                      {info.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={info.image} alt={`Rendu 3D : ${c.nom}`} loading="lazy" />
                      ) : (
                        <svg viewBox="-0.55 -0.22 1.1 0.44" role="img" aria-label={`Silhouette : ${c.nom}`}>
                          <Silhouette classe={code} couleur={COULEURS[0]} echelle={1 / LONGUEUR[code]} />
                        </svg>
                      )}
                    </div>
                    <h3>{c.nom}</h3>
                    <div className="sous-titre">{c.role}</div>
                    <div className="rang-peuple">
                      <span className="puce">❤️ {c.pv} PV</span>
                      <span className="puce">⛵ {String(c.allure).replace('.', ',')} cases/s</span>
                      <span className="puce">🚀 {c.torpilles} torpilles</span>
                      <span className="puce">💥 {c.degats} dégâts</span>
                      <span className="puce">🏅 {c.points} pt{c.points > 1 ? 's' : ''}</span>
                    </div>
                    <p className="imaginaire">{info.resume}</p>
                    <p className="mot-cle"><b>Spécial</b> — {info.special}</p>
                    <p className="style"><b>Modèle 3D</b> · {info.modele === 'glb' ? 'fourni (GLB)' : 'à venir (silhouette provisoire)'}</p>
                  </article>
                );
              })}
            </div>
          </>
        ) : jeu === 'eldoria' ? (
          <>
            <div className="etiquette">Les peuples du monde</div>
            <h2>Les {PEUPLES.length} peuples d’Eldoria</h2>
            <p style={{ color: 'var(--doux)', maxWidth: 720 }}>
              Chaque joueur guide un peuple réel, avec ses savoir-faire, son climat et ses forces : un jeu de cartes de stratégie et d’écologie, de 2 à 5 joueurs dès 10 ans.
              Prospérer sans détruire : celui qui domine trop vite épuise la planète, celui qui la protège trop se fait dépasser.
            </p>
            <div className="reperes-eldoria">
              {REPERES.map((r) => (
                <div key={r.titre} className="panneau"><b>{r.icone} {r.titre}</b><p>{r.texte}</p></div>
              ))}
            </div>
            <p style={{ color: 'var(--doux)', maxWidth: 720 }}>{VICTOIRE}</p>
            <div className="grille-peuples">
              {PEUPLES.map((p) => {
                const ad = ADAPTATION_INFO[p.adaptation];
                return (
                  <article key={p.code} className="fiche-peuple panneau">
                    <div className="portrait">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgPeuple(p.code)} alt={`Portrait : ${p.nom}`} loading="lazy" />
                    </div>
                    <h3>{p.nom}</h3>
                    <div className="sous-titre">{p.titre}</div>
                    <div className="rang-peuple">
                      <span className="puce">{p.region}</span>
                      <span className="puce">{p.type}</span>
                      <span className="puce" title={ad.detail}>{ad.icone} {ad.libelle}</span>
                    </div>
                    <p className="imaginaire">{p.imaginaire}</p>
                    <p className="mot-cle"><b>{p.motCle}</b> — {p.regleMotCle}</p>
                    <p><span className="plus">＋ Forces</span> {p.forces}</p>
                    <p><span className="moins">− Faiblesses</span> {p.faiblesses}</p>
                    <p className="style"><b>Style de jeu</b> · {p.style}</p>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="etiquette">Le dossier des Archives</div>
            <h2>Les {PERSOS.length} enquêteurs des Archives du Temps</h2>
            <p style={{ color: 'var(--doux)', maxWidth: 720 }}>Les {PERSOS.length} suspects sont tous jouables. Chaque enquêteur est aussi un suspect possible : un joueur peut donc, sans le savoir, incarner le coupable — et devra alors se dénoncer pour gagner la partie. Son pouvoir ne le désigne pas comme coupable.</p>
            <div className="grille-roles">
              {PERSOS.map((p) => (
                <div key={p.code} className="fiche-role">
                  <CartePerso code={p.code} />
                  <p><strong>{p.nom}</strong> · {p.role}</p>
                  <p><b>{p.pouvoir}</b> — {p.resume}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
