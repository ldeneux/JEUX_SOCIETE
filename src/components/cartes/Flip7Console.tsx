'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import type { InfosF7 } from '@/lib/jeux/flip7/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { CarteFlip7, DosFlip7 } from './CarteFlip7Svg';
import { useDecompte } from './decompte';
import fx from './flip7.module.css';

const EFFETS = { gel: 'un Gel ❄', trois: 'un Flip Three', chance: 'une Seconde chance ♥ en double' } as const;

/** Console de « Flip 7 » : les cartes posées devant chaque joueur, les points de la manche et les totaux. Tout est public. */
export function Flip7Console({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { flip7: InfosF7 }).flip7;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.manche}-${u.phase}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const pseudo = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const courant = u.joueurs.find((j) => j.courant);

  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>FLIP 7</h1>
          <span>Manche {u.manche}{u.mode === 'partie' ? ` · objectif ${u.objectif} points` : ' · manche unique'}</span>
          {(u.phase === 'tour' || u.phase === 'cible') && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s · {u.effet ? pseudo(u.effet.de) : courant?.pseudo}</span>}
        </div>

        <div style={{ display: 'grid', gap: '.9rem', alignContent: 'start' }}>
          <div className={fx.piles}>
            <div className={fx.pile}><DosFlip7 largeur={56} /><span>Pioche ({u.pioche})</span></div>
            <div className={fx.pile}><span style={{ fontSize: '1.6rem' }}>🗑️</span><span>Défausse ({u.defausse})</span></div>
            {u.effet && <div className={fx.effet}>{pseudo(u.effet.de)} a {EFFETS[u.effet.type]} : il choisit la cible…</div>}
          </div>

          <div className={fx.joueursF7}>
            {u.joueurs.map((j) => (
              <div key={j.id} className={`${fx.joueurF7}${j.courant ? ` ${fx.courant}` : ''}${j.etat === 'brule' ? ` ${fx.brule}` : ''}${j.etat === 'reste' ? ` ${fx.reste}` : ''}`}>
                <div className={fx.enteteJoueur}>
                  <b>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.courant ? ' ◀' : ''}</b>
                  <span className={fx.score}>{j.etat === 'brule' ? '💥 0' : j.score}</span>
                </div>
                <div>
                  {j.etat === 'brule' && <span className={`${fx.badge} ${fx.brule}`}>brûlé</span>}
                  {j.etat === 'reste' && <span className={`${fx.badge} ${j.gele ? fx.gel : fx.reste}`}>{j.gele ? 'gelé ❄' : 's’est arrêté'}</span>}
                  {j.chance && <span className={`${fx.badge} ${fx.chance}`}>2e chance ♥</span>}
                  <span className={fx.sous}> {j.nombres}/7 nombres · total {j.total}</span>
                </div>
                <div className={`${fx.ligne} ${fx.chevauche}`}>{j.devant.length ? j.devant.map((c, i) => <CarteFlip7 key={`${c}-${i}`} carte={c} largeur={46} />) : <span className={fx.sous}>aucune carte</span>}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => b.total - a.total).map((j) => <span key={j.id}>{j.pseudo} · {j.total}</span>)}</div>
        </div>
      </div>

      {u.phase === 'entre' && u.bilan && !u.fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)', pointerEvents: 'none' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{[...u.bilan].sort((a, b) => b.total - a.total).map((b) => <tr key={b.joueur}><td>{b.pseudo}{b.flip7 ? ' ✨ FLIP 7' : ''}</td><td>{b.brule ? 'brûlé 💥' : `+${b.manche}`}</td><td>{b.total} au total</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte}>🎭 Gage pour {pseudo(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="plein" /></>
              : <div className={css.texte}>🎭 Gage pour {pseudo(u.gage.pour)} : {u.gage.texte}</div>)}
          </div>
        </div>
      )}
      {u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : { maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.joueur}><td>{i + 1}. {s.pseudo}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {pseudo(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="plein" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {pseudo(u.gage.pour)} : {u.gage.texte}</div>)}
            {u.gage && <div className={css.texte} style={{ opacity: .7, fontSize: '.85rem' }}>Le joueur concerné peut valider ou changer son gage depuis son téléphone.</div>}
            <button type="button" className={`${css.bouton} ${css.or}`} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
