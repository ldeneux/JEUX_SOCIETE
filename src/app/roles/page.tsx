'use client';
import { useEffect, useMemo, useState } from 'react';
import { Nav } from '@/components/Nav';
import { CarteRole } from '@/components/CarteRole';
import { CartePerso } from '@/components/CartePerso';
import { CATALOGUE } from '@/lib/jeux/loupgarou/roles';
import { CAMPS, ROLES_INFO } from '@/lib/jeux/loupgarou/roles-info';
import { PERSOS } from '@/lib/jeux/archives/donnees';
import { ADAPTATION_INFO, PEUPLES, REPERES, VICTOIRE, imgPeuple } from '@/lib/jeux/eldoria/peuples';

const FILTRES = [['tous', 'Tous'], ['village', 'Village'], ['loups', 'Loups'], ['solo', 'Solitaires']] as const;
const JEUX = [['loupgarou', '🐺 Loup-Garou de Ravensburg'], ['archives', '🕵️ CLUEDO : Les Archives du Temps'], ['eldoria', '🌍 ELDORIA : L’Éveil des Biomes']] as const;

/** Les rôles dépendent du jeu : cartes de rôle pour le Loup-Garou, enquêteurs (personnages) pour CLUEDO, peuples pour ELDORIA. */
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
