'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import type { InfosBlackjack, JoueurBVue } from '@/lib/jeux/blackjack/vues';
import css from './cartes.module.css';
import jeu from './cartejeu.module.css';
import { CarteFr, DosCarte } from './CarteJeuSvg';
import { useDecompte } from './decompte';
import { GageBloc } from './GageBloc';

const LIBELLE_STATUT: Record<string, string> = { attente: '', jeu: '', rester: 'Reste', double: 'Double', bust: 'Dépasse !', blackjack: 'Blackjack !' };

/** Une place à la table : cartes visibles de tous, total, mise, jetons et résultat de la main. */
export function SiegeBlackjack({ j, largeur = 52 }: { j: JoueurBVue; largeur?: number }) {
  const resultat = j.gain === null ? null : j.gain > 0 ? `+${j.gain}` : j.gain < 0 ? `${j.gain}` : '=';
  return (
    <div className={`${jeu.siege}${j.courant ? ` ${jeu.courant}` : ''}${j.elimine ? ` ${jeu.elimine}` : ''}`}>
      <b>{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
      <div className={jeu.rangee} style={{ minHeight: largeur * 1.4 }}>{j.cartes.map((c, i) => <CarteFr key={`${c}-${i}`} c={c} largeur={largeur} />)}</div>
      {j.cartes.length > 0 && <span className={jeu.badge}>{j.total}{j.souple ? ' (souple)' : ''}</span>}
      {LIBELLE_STATUT[j.statut] && <span className={`${jeu.badge}${j.statut === 'bust' ? ` ${jeu.perd}` : j.statut === 'blackjack' ? ` ${jeu.gagne}` : ''}`}>{LIBELLE_STATUT[j.statut]}</span>}
      <small>{j.elimine ? 'plus de jetons' : `${j.jetons} jetons${j.mise !== null ? ` · mise ${j.mise}` : ''}`}</small>
      {resultat && <span className={`${jeu.badge} ${j.gain! > 0 ? jeu.gagne : j.gain! < 0 ? jeu.perd : ''}`}>{resultat}</span>}
    </div>
  );
}

/** Console du Blackjack : le croupier en haut, les joueurs autour de la table. */
export function BlackjackConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { blackjack: InfosBlackjack }).blackjack;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.main}-${u.phase}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const cour = u.joueurs.find((j) => j.courant);
  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>BLACKJACK</h1>
          <span>Main {u.main} sur {u.nbMains} · mise minimale {u.miseMin}</span>
          {!u.fin && u.phase !== 'entre' && <span className={`${css.timer}${reste < 8 && u.phase === 'jeu' ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s{cour ? ` · ${cour.pseudo}` : ''}</span>}
        </div>
        <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <div className={jeu.croupier}>
            <b>Croupier{u.totalCroupier !== null && u.croupier.length ? ` · ${u.croupier.includes(null) ? `${u.totalCroupier} + ?` : u.totalCroupier}` : ''}</b>
            <div className={jeu.rangee} style={{ minHeight: 96 }}>{u.croupier.map((c, i) => (c === null ? <DosCarte key={i} largeur={68} /> : <CarteFr key={`${c}-${i}`} c={c} largeur={68} />))}</div>
            <small style={{ color: '#d8cf9a' }}>Le croupier reste sur tous les 17 · Blackjack payé 3 contre 2</small>
          </div>
          {u.phase === 'mise' && <div className={css.message}>Placez vos mises sur vos téléphones : {u.joueurs.filter((j) => !j.elimine && !j.aMise).map((j) => j.pseudo).join(', ') || 'tout le monde a misé'}</div>}
          <div className={jeu.rangee}>{u.joueurs.map((j) => <SiegeBlackjack key={j.id} j={j} />)}</div>
        </div>
        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => b.jetons - a.jetons).map((j) => <span key={j.id}>{j.pseudo} · {j.jetons}</span>)}</div>
        </div>
      </div>

      {u.phase === 'entre' && u.recap && !u.fin && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>Fin de la main {u.main}</h2>
            <p>Croupier : {u.recap.totalCroupier}{u.recap.totalCroupier > 21 ? ' (dépasse)' : ''}</p>
            <table className={jeu.tableauScores}><tbody>{u.recap.joueurs.map((r) => <tr key={r.id}><td>{r.pseudo}</td><td>{r.total}</td><td>{r.gain > 0 ? `+${r.gain}` : r.gain < 0 ? r.gain : 'égalité'}</td><td>{r.jetons} jetons</td></tr>)}</tbody></table>
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="plein" aide />
            <div className={css.texte} style={{ opacity: .7 }}>Main suivante dans {Math.ceil(reste)} s…</div>
          </div>
        </div>
      )}
      {u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={jeu.tableauScores}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.jetons} jetons</td></tr>)}</tbody></table>
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="plein" aide />
            <button type="button" className={`${css.bouton} ${css.or}`} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
