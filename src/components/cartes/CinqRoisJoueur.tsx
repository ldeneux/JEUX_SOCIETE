'use client';
import { useEffect, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { libelleValeur } from '@/lib/jeux/cinqrois/cartes';
import type { DonneesCinqRoisJoueur } from '@/lib/jeux/cinqrois/vues';
import css from './cartes.module.css';
import jeu from './cartejeu.module.css';
import { CarteCinqRois, DosCarte } from './CarteJeuSvg';
import { useDecompte } from './decompte';
import { GageBloc } from './GageBloc';
import { RecapCinqRois } from './CinqRoisConsole';

/** Écran joueur des 5 Rois : ma main rangée en groupes, la pioche et la défausse, puis « défausser » ou « se coucher ». */
export function CinqRoisJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { cinqrois: DonneesCinqRoisJoueur }).cinqrois;
  const m = u.moi;
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [choix, setChoix] = useState<number | null>(null);
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { setEnvoi(false); setChoix(null); }, [version]);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);

  async function envoyer(id: string, valeur?: unknown) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); } catch (e) { setErreur((e as Error).message); setEnvoi(false); }
  }

  const fin = vue.ecran === 'fin' && !!u.fin;
  const cour = u.joueurs.find((j) => j.courant);
  const piocher = m.monTour && u.phase === 'piocher';
  const defausser = m.monTour && u.phase === 'defausser';
  const moiJ = u.joueurs.find((j) => j.id === m.id)!;
  const message = fin ? (u.fin!.vainqueurs.includes(m.id) ? 'Tu as gagné !' : 'Partie terminée')
    : u.phase === 'entre' ? 'Manche terminée'
    : piocher ? 'À toi : prends la pioche ou la carte de la défausse.'
    : defausser ? (u.sortiId ? 'Dernier tour : défausse une carte.' : m.peutSortir.length ? 'Tu peux te coucher ! Choisis la carte à défausser.' : 'Choisis une carte à défausser.')
    : `Au tour de ${cour?.pseudo ?? '…'}`;
  const gagePourMoi = u.gage && u.gage.pour === m.id;
  const carteMain = (c: number) => (
    <CarteCinqRois key={c} c={c} sauvageDeLaManche={u.sauvage} largeur={54} choisie={choix === c}
      interdite={defausser && m.interdite === c} desactivee={!defausser || m.interdite === c}
      onClick={defausser ? () => setChoix(choix === c ? null : c) : undefined} />
  );

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>5 ROIS</b> · manche {u.manche}/{u.nbManches}</span>
          <span>Jokers : les {libelleValeur(u.sauvage)}</span>
          {!fin && u.phase !== 'entre' && <span className={`${css.timer}${m.monTour && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>
        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        <div className={jeu.pile}>
          <div className={jeu.pileBloc}>
            {piocher ? <button type="button" className={jeu.carte} disabled={envoi} onClick={() => void envoyer('piocher', 'pioche')} aria-label="Piocher"><DosCarte largeur={64} /></button> : <DosCarte largeur={64} />}
            <span>Pioche ({u.pioche})</span>
          </div>
          <div className={jeu.pileBloc}>
            {u.dessus === null ? <span>vide</span> : piocher
              ? <CarteCinqRois c={u.dessus} sauvageDeLaManche={u.sauvage} largeur={64} onClick={() => void envoyer('piocher', 'defausse')} desactivee={envoi} />
              : <CarteCinqRois c={u.dessus} sauvageDeLaManche={u.sauvage} largeur={64} />}
            <span>Défausse</span>
          </div>
        </div>

        <div className={jeu.infoMain}>{defausser || piocher ? `Points si la manche s’arrêtait : ${m.penalite}` : ''}</div>
        <div className={jeu.main} aria-label="Ma main">
          {m.groupes.map((g, i) => <span key={`g${i}`} className={jeu.groupe}>{g.map(carteMain)}</span>)}
          {m.restantes.length > 0 && <span className={jeu.isolees}>{m.restantes.map(carteMain)}</span>}
        </div>

        {defausser && (
          <div className={css.actions}>
            <button type="button" className={css.bouton} disabled={envoi || choix === null} onClick={() => void envoyer('defausser', { carte: choix })}>Défausser</button>
            <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi || choix === null || !m.peutSortir.includes(choix)} onClick={() => void envoyer('sortir', { carte: choix })}>Me coucher 👑</button>
          </div>
        )}
        <div className={jeu.rangee}>{u.joueurs.filter((j) => j.id !== m.id).map((j) => <span key={j.id} className={jeu.badge}>{j.pseudo} · {j.total} pt · {j.nbCartes} 🂠{j.sorti ? ' · couché' : ''}</span>)}</div>
        <div className={css.journal}>{u.journal.slice(0, 3).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
        <div className={jeu.infoMain}>Mon total : {moiJ.total} pt</div>
      </div>

      {u.phase === 'entre' && u.recap && !fin && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <RecapCinqRois u={u} />
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="mobile" moiId={m.id} envoi={envoi} envoyer={(id) => void envoyer(id)} />
            {!gagePourMoi && <div className={css.texte} style={{ opacity: .7 }}>Manche suivante dans {Math.ceil(reste)} s…</div>}
          </div>
        </div>
      )}
      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>{u.fin.vainqueurs.includes(m.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={jeu.tableauScores}><tbody>{[...u.fin.scores].sort((a, b) => a.total - b.total).map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            <GageBloc gage={u.gage} joueurs={u.joueurs} variante="mobile" moiId={m.id} envoi={envoi} envoyer={(id) => void envoyer(id)} />
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
