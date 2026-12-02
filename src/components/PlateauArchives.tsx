'use client';
import type { CSSProperties } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { imgPerso, imgCarte } from '@/lib/jeux/archives/images';

interface Noeud { id: string; nom: string; type: 'lieu' | 'secondaire'; x: number; y: number; ferme: boolean }
interface Pion { id: string; pseudo: string; perso: string; noeud: string; elimine: boolean }
interface CarteHyp { cat: 'suspect' | 'artefact' | 'lieu' | 'mobile'; carte: string; nom: string }
interface ActionC { type: 'hypothese' | 'ressourcement' | 'autre'; icone: string; texte: string; jours: [number, number] | null; hyp: { refutee: boolean; cartes: CarteHyp[] } | null }
interface Enqueteur { id: string; pseudo: string; perso: string; role: string; restants: number; critique: boolean; elimine: boolean; lieu: string; actif: boolean; actions: ActionC[] }
type Zoom = ActionC & { joueur: string; perso: string; role: string; lieu: string; restants: number; enVerification: boolean };
type CarteSol = { id: string; nom: string };

const COULEURS = ['#e0b14a', '#5fb07a', '#c0413a', '#6aa6e8', '#a77be0', '#e88a4a'];
const CAT: Record<CarteHyp['cat'], { titre: string; icone: string; classe: string }> = {
  suspect: { titre: 'Suspect', icone: '🕵️', classe: 's' },
  artefact: { titre: 'Artefact', icone: '🏺', classe: 'a' },
  lieu: { titre: 'Lieu', icone: '📍', classe: 'l' },
  mobile: { titre: 'Mobile', icone: '📜', classe: 'm' },
};

/**
 * Console de « Les Archives du Temps » (projetée sur grand écran) : tout tient sur UN écran, sans défilement.
 * À gauche et à droite, les fiches des enquêteurs (3 dernières actions) ; au centre, le planisphère et le zoom sur l'action en cours.
 * Public uniquement : la réfutation reste anonyme (ni qui, ni quelle carte).
 */
export type SuiteFin = 'memes' | 'nouveaux_persos' | 'nouveaux_joueurs' | 'quitter';

export function PlateauArchives({ vue, secondes, onFin, occupe, erreur }: { vue: VueConsole; secondes: number | null; onFin?: (c: SuiteFin) => void; occupe?: boolean; erreur?: string }) {
  const noeuds = vue.donnees.noeuds as Noeud[];
  const pions = vue.donnees.pions as Pion[];
  const actif = vue.donnees.actif as string | null;
  const enqueteurs = (vue.donnees.enqueteurs as Enqueteur[]) ?? [];
  const zoom = vue.donnees.zoom as Zoom | null;
  const solution = vue.donnees.solution as Record<string, CarteSol> | null;
  const gagnants = new Set(vue.donnees.vainqueurs as string[]);
  const fin = vue.ecran === 'fin';
  const couleur = (id: string) => COULEURS[Math.max(0, vue.joueurs.findIndex((j) => j.id === id)) % COULEURS.length];
  const parNoeud = new Map<string, Pion[]>();
  for (const p of pions) parNoeud.set(p.noeud, [...(parNoeud.get(p.noeud) ?? []), p]);
  // Ordre fixe des fiches (place à la table) : la moitié à gauche, le reste à droite.
  const moitie = Math.ceil(enqueteurs.length / 2);
  const gauche = enqueteurs.slice(0, moitie);
  const droite = enqueteurs.slice(moitie);

  const fiche = (e: Enqueteur) => (
    <article key={e.id} className={`ac-fiche${e.actif && !fin ? ' actif' : ''}${e.elimine ? ' elimine' : ''}`} style={{ '--c': couleur(e.id) } as CSSProperties}>
      <div className="ac-fiche-tete">
        <div className="ac-portrait">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgPerso(e.perso)} alt="" /></div>
        <div className="ac-id">
          <div className="ac-nom"><i />{e.pseudo}{gagnants.has(e.id) ? ' 🏆' : ''}{e.actif && !fin && !e.elimine && <span className="ac-actif">mène l’enquête</span>}</div>
          <small>{e.role} · {e.lieu}</small>
        </div>
        <span className={`ac-jours${e.critique ? ' critique' : ''}`}>{e.elimine ? 'écarté' : `⏳ ${e.restants} j`}</span>
      </div>
      <div className="ac-actions">
        {e.actions.length === 0 && <div className="ac-action vide">En route vers son premier site…</div>}
        {e.actions.map((a, i) => a.hyp ? (
          <div key={i} className="ac-action hyp">
            <div className="ac-action-ligne"><span>🔭 Hypothèse formulée</span><Badge refutee={a.hyp.refutee} /></div>
            <div className="ac-pills">
              {a.hyp.cartes.map((k) => <span key={k.cat} className={`ac-pill ${CAT[k.cat].classe}`}>{CAT[k.cat].icone} {k.nom}</span>)}
            </div>
          </div>
        ) : (
          <div key={i} className={`ac-action${a.type === 'ressourcement' ? ' ress' : ''}`}><span>{a.icone} {a.texte}</span></div>
        ))}
      </div>
    </article>
  );

  return (
    <div className="arch-console">
      <header className="ac-barre">
        <span className="ac-titre">CLUEDO · LES ARCHIVES DU TEMPS</span>
        <span className="ac-etat">{vue.titre}</span>
        <span className="ac-jour">⏳ Jour {vue.donnees.manche as number} / {vue.donnees.toursMax as number}</span>
        {secondes !== null && !fin && <span className="chrono">{secondes}</span>}
      </header>

      <div className="ac-corps">
        <aside className="ac-colonne" aria-label="Enquêteurs">{gauche.map(fiche)}</aside>

        <section className="ac-centre" aria-label="Planisphère et action en cours">
          <div className="ac-carte-zone">
            <div className="arch-carte">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/archives/fond.webp" alt="Carte des Archives du Temps" />
              {noeuds.map((n) => (
                <div key={n.id} className={`noeud ${n.type}${n.ferme ? ' ferme' : ''}`} style={{ left: `${n.x}%`, top: `${n.y}%` }} title={n.nom}>
                  <span className="noeud-nom">{n.ferme ? '⛔ ' : ''}{n.nom}</span>
                </div>
              ))}
              {[...parNoeud.entries()].map(([id, liste]) => {
                const n = noeuds.find((x) => x.id === id)!;
                return (
                  <div key={id} className="pions" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                    {liste.map((p) => (
                      <div key={p.id} className={`pion${actif === p.id && !fin ? ' actif' : ''}${p.elimine ? ' elimine' : ''}`} style={{ borderColor: couleur(p.id) }} title={p.pseudo}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={imgPerso(p.perso)} alt={p.pseudo} />
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="ac-zoom">
            {fin && solution ? (
              <>
                <div className="ac-zoom-tete"><span className="ac-etiquette">Affaire résolue ?</span><span className="ac-sous">{vue.donnees.histoire as string}</span>
                </div>
                <div className="ac-zoom-cartes">
                  {(['suspect', 'artefact', 'lieu', 'mobile'] as const).map((k) => (
                    <figure key={k} className={`ac-zoom-carte ${CAT[k].classe}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgCarte(k, solution[k].id)} alt="" />
                      <figcaption><span>{CAT[k].titre}</span><b>{solution[k].nom}</b></figcaption>
                    </figure>
                  ))}
                </div>
                {onFin && (
                  <div className="ac-fin-menu" role="group" aria-label="Et maintenant ?">
                    <button type="button" className="btn btn-or" disabled={occupe} onClick={() => onFin('memes')}>🔁 Nouvelle enquête<small>mêmes joueurs, mêmes personnages</small></button>
                    <button type="button" className="btn btn-or" disabled={occupe} onClick={() => onFin('nouveaux_persos')}>🎭 Nouvelle enquête<small>mêmes joueurs, nouveaux personnages</small></button>
                    <button type="button" className="btn" disabled={occupe} onClick={() => onFin('nouveaux_joueurs')}>👥 Nouvelle enquête<small>nouveaux joueurs</small></button>
                    <button type="button" className="btn" disabled={occupe} onClick={() => onFin('quitter')}>🚪 Quitter le jeu</button>
                  </div>
                )}
                {erreur && <div className="erreur">{erreur}</div>}
              </>
            ) : <ZoomAction zoom={zoom} narration={vue.narration ?? ''} />}
          </div>
        </section>

        <aside className="ac-colonne" aria-label="Enquêteurs (suite)">{droite.map(fiche)}</aside>
      </div>
    </div>
  );
}

function Badge({ refutee }: { refutee: boolean }) {
  return refutee ? <span className="ac-badge refutee">🛡 Réfutée</span> : <span className="ac-badge libre">Aucune réfutation</span>;
}

/** Zoom sur l'action en cours : hypothèse en vérification, ressourcement, ou toute autre action. */
function ZoomAction({ zoom, narration }: { zoom: Zoom | null; narration: string }) {
  if (!zoom) {
    return <div className="ac-zoom-tete"><span className="ac-etiquette">Zoom action en cours</span><span className="ac-sous">{narration || 'L’enquête commence : les enquêteurs rejoignent leur camp de base.'}</span></div>;
  }
  const qui = `${zoom.joueur} (${zoom.role})`;
  if (zoom.type === 'hypothese' && zoom.hyp) {
    return (
      <>
        <div className="ac-zoom-tete">
          <span className="ac-etiquette">Zoom action en cours</span>
          <span className="ac-sous">Hypothèse de {qui} — {zoom.enVerification ? 'vérification en cours…' : zoom.hyp.refutee ? 'réfutée' : 'personne n’a pu réfuter !'}</span>
          {zoom.enVerification ? <span className="ac-badge attente">⏳ Réfutation en cours</span> : <Badge refutee={zoom.hyp.refutee} />}
        </div>
        <div className="ac-zoom-cartes">
          {zoom.hyp.cartes.map((k) => (
            <figure key={k.cat} className={`ac-zoom-carte ${CAT[k.cat].classe}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgCarte(k.cat, k.carte)} alt="" />
              <figcaption><span>{CAT[k.cat].icone} {CAT[k.cat].titre}</span><b>{k.nom}</b></figcaption>
            </figure>
          ))}
        </div>
        <p className="ac-note">Réfutation anonyme : ni qui réfute, ni la carte présentée ne sont dévoilés.</p>
      </>
    );
  }
  if (zoom.type === 'ressourcement' && zoom.jours) {
    return (
      <>
        <div className="ac-zoom-tete"><span className="ac-etiquette">Zoom action en cours</span><span className="ac-sous">{qui} · Ressourcement au camp de base</span></div>
        <div className="ac-zoom-ligne">
          <div className="ac-zoom-icone ress">⛺</div>
          <div className="ac-zoom-texte"><b>{zoom.texte}</b><p>Possible sous 30 jours restants, en échange du tour (ni fouille, ni indice).</p></div>
          <div className="ac-zoom-jours"><span>⏳ {zoom.jours[0]} j</span><i>→</i><span className="apres">⏳ {zoom.jours[1]} j</span></div>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="ac-zoom-tete"><span className="ac-etiquette">Zoom action en cours</span><span className="ac-sous">{qui} · {zoom.lieu}</span></div>
      <div className="ac-zoom-ligne">
        <div className="ac-zoom-icone">{zoom.icone}</div>
        <div className="ac-zoom-texte"><b>{zoom.texte}</b></div>
        <div className="ac-zoom-jours"><span className={zoom.restants < 30 ? 'critique' : ''}>⏳ {zoom.restants} j restants</span></div>
      </div>
    </>
  );
}
