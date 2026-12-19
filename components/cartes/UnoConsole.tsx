'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { NOM_COULEUR_UNO } from '@/lib/jeux/cartes/paquets';
import type { InfosUno } from '@/lib/jeux/uno/vues';
import css from './cartes.module.css';
import { CarteUno, CouleurRonde } from './CarteUnoSvg';
import { useDecompte } from './decompte';
import { GageCarte } from '@/components/couple/GageCarte';

/** Console du UNO : la table vue de dessus. Aucune main n'est jamais affichée. */
export function UnoConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { uno: InfosUno }).uno;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.manche}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const n = u.joueurs.length;
  const courant = u.joueurs.find((j) => j.courant);

  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>UNO</h1>
          <span>Manche {u.manche}{u.mode === 'points' ? ` · objectif ${u.objectif} points` : ' · manche unique'}{u.cumul ? ' · cumul des + activé' : ''}</span>
          {!u.entreManches && !u.fin && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s · {courant?.pseudo}</span>}
        </div>

        <div className={css.ovale}>
          {u.joueurs.map((j, i) => {
            const a = Math.PI / 2 + (2 * Math.PI * i) / n;
            return (
              <div key={j.id} className={`${css.siege}${j.courant ? ` ${css.courant}` : ''}`} style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 45 * Math.sin(a)}%` }}>
                {j.unoDit && j.cartes === 1 && <span className={css.uno}>UNO !</span>}
                <b>{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
                <span className={css.cartes}>🃏 {j.cartes}</span>
                <small>{j.score} pt</small>
              </div>
            );
          })}
          <div className={css.centreTable}>
            <div className={css.pile}><CarteUno dos largeur={90} /><span>Pioche ({u.table.pioche})</span></div>
            <div className={css.centre}>
              <div className={css.halo} style={{ boxShadow: `0 0 36px ${'#fff'}55` }}><CarteUno code={u.table.haut} largeur={130} /></div>
              <span className={css.pastille}><CouleurRonde couleur={u.table.couleur} taille={20} /> {NOM_COULEUR_UNO[u.table.couleur]} · sens {u.table.sens === 1 ? '↻' : '↺'}</span>
              {u.table.aPiocher > 0 && <span className={`${css.pastille} ${css.attente}`}>+{u.table.aPiocher} à piocher</span>}
            </div>
          </div>
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => b.score - a.score).map((j) => <span key={j.id}>{j.pseudo} · {j.score} pt</span>)}</div>
        </div>
      </div>

      {u.gage && !u.fin && (
        <div className={css.voile} style={{ pointerEvents: 'none', alignItems: 'end' }} role="status">
          <div className={`${css.fenetre} ${css.gage}`} style={u.gage.code ? { maxWidth: 'min(94vw, 980px)' } : undefined}>
            <h2>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}</h2>
            {u.gage.code ? <GageCarte code={u.gage.code} variante="plein" /> : <>
              {u.gage.image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={u.gage.image} alt="" />}
              <div className={css.texte}>{u.gage.texte}</div>
            </>}
          </div>
        </div>
      )}
      {u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.score} pt</td><td>{s.manchesGagnees} manche{s.manchesGagnees > 1 ? 's' : ''}</td></tr>)}</tbody></table>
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
