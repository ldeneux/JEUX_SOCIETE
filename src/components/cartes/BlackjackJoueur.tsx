'use client';
import { useEffect, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import type { DonneesBlackjackJoueur } from '@/lib/jeux/blackjack/vues';
import css from './cartes.module.css';
import jeu from './cartejeu.module.css';
import { CarteFr, DosCarte } from './CarteJeuSvg';
import { useDecompte } from './decompte';
import { GageBloc } from './GageBloc';

/** Écran joueur du Blackjack : ma mise, mes cartes et mon total, puis Tirer / Rester / Doubler à mon tour. */
export function BlackjackJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { blackjack: DonneesBlackjackJoueur }).blackjack;
  const m = u.moi;
  const moiJ = u.joueurs.find((j) => j.id === m.id)!;
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { setEnvoi(false); }, [version]);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);

  async function envoyer(id: string, valeur?: unknown) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); } catch (e) { setErreur((e as Error).message); setEnvoi(false); }
  }

  const fin = vue.ecran === 'fin' && !!u.fin;
  const cour = u.joueurs.find((j) => j.courant);
  const message = fin ? (u.fin!.vainqueurs.includes(m.id) ? 'Tu as gagné !' : 'Partie terminée')
    : m.elimine ? 'Tu n’as plus assez de jetons : regarde la fin de la partie.'
    : u.phase === 'mise' ? (m.peutMiser ? 'Place ta mise.' : 'Mise placée : on attend les autres.')
    : u.phase === 'jeu' ? (m.monTour ? 'À toi : tirer, rester ou doubler ?' : `Au tour de ${cour?.pseudo ?? '…'}`)
    : moiJ.gain === null ? '' : moiJ.gain > 0 ? `Gagné : +${moiJ.gain}` : moiJ.gain < 0 ? `Perdu : ${moiJ.gain}` : 'Égalité : mise rendue';
  const gagePourMoi = u.gage && u.gage.pour === m.id;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>BLACKJACK</b> · main {u.main}/{u.nbMains}</span>
          <span>{m.jetons} jetons{m.mise !== null ? ` · mise ${m.mise}` : ''}</span>
          {!fin && u.phase !== 'entre' && <span className={`${css.timer}${m.monTour && reste < 8 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>
        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        <div className={jeu.croupier}>
          <b>Croupier{u.totalCroupier !== null && u.croupier.length ? ` · ${u.croupier.includes(null) ? `${u.totalCroupier} + ?` : u.totalCroupier}` : ''}</b>
          <div className={jeu.rangee}>{u.croupier.map((c, i) => (c === null ? <DosCarte key={i} largeur={48} /> : <CarteFr key={`${c}-${i}`} c={c} largeur={48} />))}</div>
        </div>

        {moiJ.cartes.length > 0 && (
          <div className={jeu.croupier}>
            <b>Ma main · {moiJ.total}{moiJ.souple ? ' (souple)' : ''}{moiJ.statut === 'blackjack' ? ' · Blackjack !' : moiJ.statut === 'bust' ? ' · dépasse' : ''}</b>
            <div className={jeu.rangee}>{moiJ.cartes.map((c, i) => <CarteFr key={`${c}-${i}`} c={c} largeur={72} />)}</div>
          </div>
        )}

        {m.peutMiser && (
          <div className={jeu.mises}>
            {m.presets.map((p) => <button key={p} type="button" className={jeu.grosBouton} disabled={envoi} onClick={() => void envoyer('miser', p)}>{p}</button>)}
            {m.derniereMise <= m.jetons && !m.presets.includes(m.derniereMise) && <button type="button" className={jeu.grosBouton} disabled={envoi} onClick={() => void envoyer('miser', m.derniereMise)}>Même mise ({m.derniereMise})</button>}
            {m.jetons >= u.miseMin && <button type="button" className={`${jeu.grosBouton} ${jeu.or}`} disabled={envoi} onClick={() => void envoyer('miser', Math.floor(m.jetons / 5) * 5)}>Tout ({Math.floor(m.jetons / 5) * 5})</button>}
          </div>
        )}
        {m.monTour && (
          <div className={jeu.mises}>
            <button type="button" className={`${jeu.grosBouton} ${jeu.or}`} disabled={envoi} onClick={() => void envoyer('tirer', true)}>Tirer</button>
            <button type="button" className={jeu.grosBouton} disabled={envoi} onClick={() => void envoyer('rester', true)}>Rester</button>
            {m.peutDoubler && <button type="button" className={jeu.grosBouton} disabled={envoi} onClick={() => void envoyer('doubler', true)}>Doubler</button>}
          </div>
        )}

        <div className={jeu.rangee}>{u.joueurs.filter((j) => j.id !== m.id).map((j) => <span key={j.id} className={jeu.badge}>{j.pseudo} · {j.jetons}{j.cartes.length ? ` · ${j.total}` : ''}</span>)}</div>
        <div className={css.journal}>{u.journal.slice(0, 3).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {u.phase === 'entre' && u.recap && !fin && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>Fin de la main {u.main}</h2>
            <p>{message || `Croupier : ${u.recap.totalCroupier}`}</p>
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="mobile" moiId={m.id} envoi={envoi} envoyer={(id) => void envoyer(id)} />
            {!gagePourMoi && <div className={css.texte} style={{ opacity: .7 }}>Main suivante dans {Math.ceil(reste)} s…</div>}
          </div>
        </div>
      )}
      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>{u.fin.vainqueurs.includes(m.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={jeu.tableauScores}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.jetons}</td></tr>)}</tbody></table>
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="mobile" moiId={m.id} envoi={envoi} envoyer={(id) => void envoyer(id)} />
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
