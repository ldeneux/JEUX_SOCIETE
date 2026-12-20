'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import type { InfosSkyjo } from '@/lib/jeux/skyjo/vues';
import css from './cartes.module.css';
import { CarteSkyjo } from './CarteSkyjoSvg';
import { useDecompte } from './decompte';
import { GageCarte } from '@/components/couple/GageCarte';
import { GrilleSkyjo } from './SkyjoJoueur';

/** Console du Skyjo : toutes les grilles visibles par tous (cartes cachées comprises comme telles), la pioche, la défausse et la carte tenue. */
export function SkyjoConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { skyjo: InfosSkyjo }).skyjo;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.manche}-${u.phase}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const courant = u.joueurs.find((j) => j.courant);
  const larg = u.joueurs.length <= 3 ? 56 : u.joueurs.length <= 5 ? 46 : 36;
  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>SKYJO</h1>
          <span>Manche {u.manche}{u.mode === 'partie' ? ` · objectif ${u.objectif} points` : ' · manche unique'}</span>
          {u.phase === 'depart' && <span className={css.timer}>Chacun retourne deux cartes · ⏱ {Math.ceil(reste)} s</span>}
          {u.phase === 'tour' && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s · {courant?.pseudo}</span>}
        </div>

        <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <div className={css.jeuxPiles} style={{ justifySelf: 'center' }}>
            <div className={css.pile}><CarteSkyjo largeur={78} /><span>Pioche ({u.pioche})</span></div>
            <div className={css.pile}><CarteSkyjo valeur={u.dessus} revele largeur={78} /><span>Défausse</span></div>
            {u.tenue && <div className={css.pile}><div className={css.tenue}><CarteSkyjo valeur={u.tenue.valeur} revele largeur={78} /></div><span>{courant?.pseudo} tient</span></div>}
          </div>
          {u.declencheur && u.phase === 'tour' && <div className={css.message} style={{ color: '#ff9d9d', fontSize: '1.2rem' }}>Dernier tour ! {u.joueurs.find((j) => j.id === u.declencheur)?.pseudo} a retourné toute sa grille.</div>}
          <div className={css.consoleGrilles}>
            {u.joueurs.map((j) => (
              <div key={j.id} className={css.joueurSkyjo} style={{ fontSize: '1rem' }}>
                <b>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.courant ? ' ◀' : ''}</b>
                <GrilleSkyjo j={j} largeur={larg} />
                <span>total {j.total} · visible {j.visible} · {j.cachees} cachée{j.cachees > 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => a.total - b.total).map((j) => <span key={j.id}>{j.pseudo} · {j.total}</span>)}</div>
        </div>
      </div>

      {u.phase === 'entre' && u.recap && !u.fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)', pointerEvents: 'none' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{u.recap.map((r) => <tr key={r.id}><td>{r.pseudo}</td><td>{r.scoreManche}{r.doubleDe ? ' (doublé !)' : ''}</td><td>{r.total} au total</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}</div><GageCarte code={u.gage.code} variante="plein" /></>
              : <div className={css.texte}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo} : {u.gage.texte}</div>)}
          </div>
        </div>
      )}
      {u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : { maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}</div><GageCarte code={u.gage.code} variante="plein" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo} : {u.gage.texte}</div>)}
            {u.gage && <div className={css.texte} style={{ opacity: .7, fontSize: '.85rem' }}>Le joueur concerné peut valider ou changer son gage depuis son téléphone.</div>}
            <button type="button" className={`${css.bouton} ${css.or}`} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
