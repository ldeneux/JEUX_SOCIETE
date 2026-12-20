'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { NOM_COULEUR } from '@/lib/jeux/tarot/cartes';
import type { InfosTarot } from '@/lib/jeux/tarot/vues';
import css from './cartes.module.css';
import { CarteTarot } from './CarteTarotSvg';
import { useDecompte } from './decompte';
import { GageCarte } from '@/components/couple/GageCarte';

/** Console du Tarot : la table avec le pli en cours devant chaque joueur, le chien quand il est montré, les contrats et les scores. Aucune main. */
export function TarotConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { tarot: InfosTarot }).tarot;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.donne}-${u.phase}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const n = u.joueurs.length;
  const nom = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '…';
  const courant = u.joueurs.find((j) => j.courant);
  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>TAROT</h1>
          <span>Donne {u.donne}/{u.nbDonnes}{u.contratNom ? ` · ${nom(u.preneurId!)} : ${u.contratNom}` : ''}{u.roiAppele ? ` · roi de ${NOM_COULEUR[u.roiAppele]} appelé${u.partenaireId ? ` (partenaire : ${nom(u.partenaireId)})` : ''}` : ''}</span>
          {u.phase !== 'entre' && !u.fin && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s · {courant?.pseudo}</span>}
        </div>

        <div className={css.ovale}>
          {u.joueurs.map((j, i) => {
            const a = Math.PI / 2 + (2 * Math.PI * i) / n;
            const carte = u.pli.cartes.find((x) => x.joueur === j.id);
            return (
              <div key={j.id}>
                <div className={`${css.siege}${j.courant ? ` ${css.courant}` : ''}`} style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 46 * Math.sin(a)}%` }}>
                  <b>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.preneur ? <span className={`${css.etiquette} ${css.rouge}`}>Preneur</span> : j.partenaire ? <span className={css.etiquette}>Partenaire</span> : null}</b>
                  <span className={css.cartes}>🃏 {j.cartes}</span>
                  <small>{j.victoires} pli{j.victoires > 1 ? 's' : ''} · {j.total} pt{u.phase === 'encheres' && j.enchere ? ` · ${j.enchere}` : ''}</small>
                </div>
                {carte && <div style={{ position: 'absolute', left: `${50 + 24 * Math.cos(a)}%`, top: `${50 + 22 * Math.sin(a)}%`, transform: 'translate(-50%, -50%)' }}><CarteTarot code={carte.carte} largeur={64} /></div>}
              </div>
            );
          })}
          <div className={css.centreTable} style={{ pointerEvents: 'none' }}>
            {u.chien && u.phase === 'ecart' && <div className={css.pliTarot}>{u.chien.map((c) => <CarteTarot key={c} code={c} largeur={54} />)}</div>}
            {!u.chien && u.phase === 'encheres' && <div className={css.pile}><CarteTarot dos largeur={50} /><span>Chien ({u.chienTaille})</span></div>}
          </div>
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}{u.poignees.map((p) => <div key={p.joueur}>Poignée {p.niveau} de {nom(p.joueur)}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => b.total - a.total).map((j) => <span key={j.id}>{j.pseudo} · {j.total}</span>)}</div>
        </div>
      </div>

      {u.phase === 'entre' && u.bilan && !u.fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.7)', pointerEvents: 'none' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>{u.bilan.reussi ? 'Contrat réussi' : 'Contrat chuté'}</h2>
            <p>{u.bilan.detail}</p>
            <table className={css.tableau}><tbody>{u.bilan.lignes.map((l) => <tr key={l.id}><td>{l.pseudo}</td><td>{l.scoreDonne > 0 ? '+' : ''}{l.scoreDonne}</td><td>{l.total} au total</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte}>🎭 Gage pour {nom(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="plein" /></>
              : <div className={css.texte}>🎭 Gage pour {nom(u.gage.pour)} : {u.gage.texte}</div>)}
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
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {nom(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="plein" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {nom(u.gage.pour)} : {u.gage.texte}</div>)}
            {u.gage && <div className={css.texte} style={{ opacity: .7, fontSize: '.85rem' }}>Le joueur concerné peut valider ou changer son gage depuis son téléphone.</div>}
            <button type="button" className={`${css.bouton} ${css.or}`} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
