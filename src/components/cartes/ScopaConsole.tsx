'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { nomCarte } from '@/lib/jeux/scopa/cartes';
import type { InfosScopa } from '@/lib/jeux/scopa/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { CarteScopa } from './CarteScopaSvg';
import { useDecompte } from './decompte';
import sc from './scopa.module.css';

/** Console de la Scopa : la table au centre, les joueurs et les piles de chaque camp. Jamais une main. */
export function ScopaConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { scopa: InfosScopa }).scopa;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.manche}-${u.phase}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const courant = u.joueurs.find((j) => j.courant);
  const pseudo = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const larg = u.table.length <= 6 ? 96 : u.table.length <= 10 ? 80 : 64;
  const d = u.dernier;
  const campLettre = (i: number) => (i === 0 ? 'A' : 'B');

  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>SCOPA</h1>
          <span>Manche {u.manche} · donne {u.donne}{u.mode === 'partie' ? ` · objectif ${u.objectif} points` : ' · manche unique'}{u.equipes ? ' · par équipes' : ''}</span>
          {u.phase === 'jeu' && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s · {courant?.pseudo}</span>}
        </div>

        <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <div className={sc.rangeeJoueurs}>
            {u.joueurs.map((j) => (
              <div key={j.id} className={`${sc.joueurSc}${j.courant ? ` ${sc.courant}` : ''}`}>
                <b>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.courant ? ' ◀' : ''}</b>
                {u.equipes && <div><span className={`${sc.camp}${j.unite === 1 ? ` ${sc.b}` : ''}`}>Équipe {campLettre(j.unite)}</span></div>}
                <div className={sc.mains}>{Array.from({ length: j.cartesEnMain }, (_, k) => <CarteScopa key={k} dos largeur={26} />)}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className={sc.pioche}><CarteScopa dos largeur={larg * 0.8} /><span>Pioche ({u.pioche})</span></div>
            <div className={sc.tableScopa} style={{ flex: '1 1 420px', maxWidth: 880 }}>
              {u.table.length ? u.table.map((id) => <CarteScopa key={id} id={id} largeur={larg} recente={d?.carte === id} />) : <span className={sc.vide}>La table est vide</span>}
            </div>
          </div>

          {d && (
            <div style={{ display: 'grid', justifyItems: 'center', gap: '.4rem' }}>
              {d.scopa && <div className={sc.scopaFlash}>SCOPA !</div>}
              <div className={sc.dernierCoup}>
                {pseudo(d.joueur)} {d.prise.length ? `prend ${d.prise.map(nomCarte).join(' + ')} avec ${nomCarte(d.carte)}` : `pose ${nomCarte(d.carte)}`}
              </div>
            </div>
          )}

          <div className={sc.tableauScores} style={{ maxWidth: 760, margin: '0 auto', width: '100%' }}>
            {u.unites.map((x) => (
              <div key={x.idx} className={sc.ligneScore}>
                <div>
                  <b>{u.equipes ? `Équipe ${campLettre(x.idx)} · ` : ''}{x.noms}</b>
                  <small>🂠 {x.cartes} cartes · 🪙 {x.denari} deniers{x.settebello ? ' · ✨ settebello' : ''} · 🧹 {x.scope} scopa{x.scope > 1 ? 's' : ''}</small>
                </div>
                <span className={sc.points}>{x.points}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.unites].sort((a, b) => b.points - a.points).map((x) => <span key={x.idx}>{x.noms} · {x.points}</span>)}</div>
        </div>
      </div>

      {u.phase === 'entre' && u.bilan && !u.fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)', pointerEvents: 'none' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{u.bilan.map((b) => <tr key={b.unite}><td>{b.noms}</td><td>{b.details.join(' · ') || '—'}</td><td>+{b.gagnes}</td><td>{b.total} au total</td></tr>)}</tbody></table>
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
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.unite}><td>{i + 1}. {s.noms}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            {u.bilan && <table className={css.tableau}><tbody>{u.bilan.map((b) => <tr key={b.unite}><td>{b.noms}</td><td>{b.details.join(' · ') || '—'}</td></tr>)}</tbody></table>}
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
