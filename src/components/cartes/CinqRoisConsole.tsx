'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { libelleValeur } from '@/lib/jeux/cinqrois/cartes';
import type { InfosCinqRois } from '@/lib/jeux/cinqrois/vues';
import css from './cartes.module.css';
import jeu from './cartejeu.module.css';
import { CarteCinqRois, DosCarte } from './CarteJeuSvg';
import { useDecompte } from './decompte';
import { GageBloc } from './GageBloc';

/** Récapitulatif de fin de manche : points de chacun et mains rangées (groupes, puis cartes restantes). */
export function RecapCinqRois({ u }: { u: InfosCinqRois }) {
  if (!u.recap) return null;
  return (
    <>
      <h2>Fin de la manche {u.manche}</h2>
      {u.recap.map((r) => (
        <div key={r.id} style={{ display: 'grid', gap: '.25rem', marginBottom: '.6rem' }}>
          <div><b>{r.pseudo}</b> : {r.sorti ? 'couché ! 0' : `+${r.scoreManche}`} · total {r.total} pt</div>
          <div className={jeu.main} style={{ justifyContent: 'flex-start' }}>
            {r.groupes.map((g, i) => <span key={i} className={jeu.groupe}>{g.map((c) => <CarteCinqRois key={c} c={c} sauvageDeLaManche={u.sauvage} largeur={34} />)}</span>)}
            {r.restantes.length > 0 && <span className={jeu.isolees}>{r.restantes.map((c) => <CarteCinqRois key={c} c={c} sauvageDeLaManche={u.sauvage} largeur={34} />)}</span>}
          </div>
        </div>
      ))}
    </>
  );
}

/** Console des 5 Rois : pioche et défausse au centre, les joueurs autour avec leur total, le récapitulatif entre les manches. */
export function CinqRoisConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { cinqrois: InfosCinqRois }).cinqrois;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.manche}-${u.phase}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const cour = u.joueurs.find((j) => j.courant);
  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>LES 5 ROIS</h1>
          <span>Manche {u.manche} sur {u.nbManches} · les {libelleValeur(u.sauvage)} sont des jokers</span>
          {u.phase !== 'entre' && !u.fin && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s{cour ? ` · ${cour.pseudo}` : ''}</span>}
        </div>
        <div style={{ display: 'grid', gap: '1.2rem', alignContent: 'start' }}>
          <div className={jeu.rangee}>
            {u.joueurs.map((j) => (
              <div key={j.id} className={`${jeu.siege}${j.courant ? ` ${jeu.courant}` : ''}`}>
                <b>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.sorti ? ' 👑' : ''}</b>
                <span className={jeu.badge}>{j.total} pt</span>
                <small>{j.nbCartes} cartes{j.scoreManche !== null ? ` · manche : ${j.scoreManche}` : ''}</small>
              </div>
            ))}
          </div>
          <div className={jeu.pile}>
            <div className={jeu.pileBloc}><DosCarte largeur={92} /><span>Pioche ({u.pioche})</span></div>
            <div className={jeu.pileBloc}>{u.dessus !== null && <CarteCinqRois c={u.dessus} sauvageDeLaManche={u.sauvage} largeur={92} />}<span>Défausse</span></div>
            {u.derniere && u.derniere.source === 'defausse' && u.derniere.carte !== null && <div className={jeu.pileBloc}><CarteCinqRois c={u.derniere.carte} sauvageDeLaManche={u.sauvage} largeur={60} /><span>Carte prise dans la défausse</span></div>}
          </div>
          {u.sortiId && u.phase !== 'entre' && <div className={css.message}>👑 {u.joueurs.find((j) => j.id === u.sortiId)?.pseudo} s’est couché : dernier tour pour les autres.</div>}
        </div>
        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => a.total - b.total).map((j) => <span key={j.id}>{j.pseudo} · {j.total} pt</span>)}</div>
        </div>
      </div>

      {u.phase === 'entre' && u.recap && !u.fin && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' }}>
            <RecapCinqRois u={u} />
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="plein" aide />
            <div className={css.texte} style={{ opacity: .7 }}>Manche suivante dans {Math.ceil(reste)} s…</div>
          </div>
        </div>
      )}
      {u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={jeu.tableauScores}><tbody>{[...u.fin.scores].sort((a, b) => a.total - b.total).map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="plein" aide />
            <button type="button" className={`${css.bouton} ${css.or}`} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
