'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { penalite } from '@/lib/jeux/sixquiprend/cartes';
import type { InfosSix } from '@/lib/jeux/sixquiprend/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { CarteBoeuf } from './CarteBoeufSvg';
import { useDecompte } from './decompte';
import sx from './sixquiprend.module.css';

/** Console de « 6 qui prend ! » : les 4 rangées au centre, qui a choisi, la révélation de chaque tour. Jamais une main. */
export function SixQuiPrendConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { sixquiprend: InfosSix }).sixquiprend;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.manche}-${u.tour}-${u.phase}-${u.journal[0]?.n}`, u.restant);
  const pseudo = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const choisis = u.joueurs.filter((j) => j.aChoisi).length;
  const derniere = new Set(u.dernierTour.map((p) => p.carte));
  const ramasseur = u.joueurs.find((j) => j.doitRamasser);

  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>6 QUI PREND !</h1>
          <span>Manche {u.manche} · tour {Math.min(u.tour, 10)}/10{u.mode === 'partie' ? ` · objectif ${u.objectif} 🐂` : ' · manche unique'}</span>
          {u.phase === 'choix' && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s · {choisis}/{u.joueurs.length} ont choisi</span>}
        </div>

        <div style={{ display: 'grid', gap: '.9rem', alignContent: 'start', maxWidth: 980, width: '100%', margin: '0 auto' }}>
          <div className={sx.rangees}>
            {u.rangees.map((r, i) => (
              <div key={i} className={`${sx.rangee}${ramasseur ? ` ${sx.cible}` : ''}`}>
                <span className={sx.num}>{i + 1}</span>
                {Array.from({ length: 5 }, (_, k) => (r[k] !== undefined ? <CarteBoeuf key={k} n={r[k]} largeur={48} recente={derniere.has(r[k])} /> : <span key={k} className={sx.vide} style={{ width: 48, height: 72 }} />))}
                <span className={`${sx.vide} ${sx.sixieme}`} style={{ width: 48, height: 72, display: 'grid', placeItems: 'center', fontSize: '.7rem', textAlign: 'center', color: '#ffb199' }}>6e<br />ramasse</span>
                <span className={sx.cout}>{penalite(r)} 🐂 · {r.length}/5</span>
              </div>
            ))}
          </div>

          {ramasseur && <div className={css.message} role="status">{ramasseur.pseudo} est plus petit que toutes les rangées : il doit en ramasser une.</div>}
          {u.phase === 'rangee' && u.revelees.length > 0 && (
            <div className={sx.tour} aria-label="Cartes révélées">
              {u.revelees.map((r) => <div key={r.joueur} className={sx.pose}><CarteBoeuf n={r.carte} largeur={44} /><span>{pseudo(r.joueur)}</span></div>)}
            </div>
          )}
          {u.phase === 'choix' && u.dernierTour.length > 0 && (
            <div>
              <div style={{ textAlign: 'center', fontSize: '.78rem', opacity: .75, marginBottom: '.3rem' }}>Cartes du tour précédent, par ordre croissant</div>
              <div className={sx.tour}>
                {u.dernierTour.map((p) => (
                  <div key={p.carte} className={`${sx.pose}${p.ramasse.length ? ` ${sx.ramasse}` : ''}`}>
                    <CarteBoeuf n={p.carte} largeur={40} />
                    <span>{pseudo(p.joueur)}</span>
                    <span>{p.ramasse.length ? `ramasse ${penalite(p.ramasse)} 🐂` : `rangée ${p.rangee + 1}`}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={sx.joueursSix}>
            {u.joueurs.map((j) => (
              <div key={j.id} className={`${sx.joueurSix}${u.phase === 'choix' && !j.aChoisi ? ` ${sx.attend}` : ''}`}>
                <b>{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
                <div className={sx.tetes}>{j.tetes} 🐂 cette manche</div>
                <div style={{ opacity: .85 }}>Total : {j.points + j.tetes}</div>
                {u.phase === 'choix' && <div className={`${sx.etat}${j.aChoisi ? '' : ` ${sx.pas}`}`}>{j.aChoisi ? '✓ a choisi' : 'réfléchit…'}</div>}
              </div>
            ))}
          </div>
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => a.points + a.tetes - (b.points + b.tetes)).map((j) => <span key={j.id}>{j.pseudo} · {j.points + j.tetes} 🐂</span>)}</div>
        </div>
      </div>

      {u.phase === 'entre' && u.bilan && !u.fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)', pointerEvents: 'none' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{[...u.bilan].sort((a, b) => a.total - b.total).map((b) => <tr key={b.joueur}><td>{b.pseudo}</td><td>+{b.manche} 🐂</td><td>{b.total} au total</td></tr>)}</tbody></table>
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
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.joueur}><td>{i + 1}. {s.pseudo}</td><td>{s.total} 🐂</td></tr>)}</tbody></table>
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
