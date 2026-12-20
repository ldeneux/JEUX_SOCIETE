'use client';
import { useEffect, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import type { DonneesSkyjoJoueur, JoueurSVue } from '@/lib/jeux/skyjo/vues';
import css from './cartes.module.css';
import { CarteSkyjo } from './CarteSkyjoSvg';
import { useDecompte } from './decompte';
import { GageCarte } from '@/components/couple/GageCarte';

/** Grille 4 colonnes × 3 lignes d'un joueur. `agir` rend les cartes touchables (jouer sur la sienne). */
export function GrilleSkyjo({ j, largeur, mini, agir, choisissable }: { j: JoueurSVue; largeur: number; mini?: boolean; agir?: (i: number) => void; choisissable?: (i: number) => boolean }) {
  return (
    <div className={`${css.grille}${mini ? ` ${css.mini}` : ''}${j.courant ? ` ${css.courant}` : ''}`}>
      {[0, 1, 2, 3].map((col) => (
        <div key={col} className={css.colonne}>
          {[0, 1, 2].map((l) => {
            const i = col * 3 + l;
            const c = j.grille[i];
            if (!c) return <CarteSkyjo key={i} vide largeur={largeur} />;
            const ok = choisissable?.(i) ?? false;
            return <CarteSkyjo key={i} valeur={c.v} revele={c.revele} largeur={largeur} choisissable={ok} onClick={ok && agir ? () => agir(i) : undefined} />;
          })}
        </div>
      ))}
    </div>
  );
}

/** Écran joueur du Skyjo : ma grille au centre, la pioche et la défausse, les grilles des autres en petit. */
export function SkyjoJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { skyjo: DonneesSkyjoJoueur }).skyjo;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const moi = u.joueurs.find((j) => j.id === u.moi.id)!;
  const autres = u.joueurs.filter((j) => j.id !== u.moi.id);
  const fin = vue.ecran === 'fin' && !!u.fin;
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);

  async function envoyer(id: string, valeur: Record<string, unknown> = {}) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }
  const cacheeI = (i: number) => !!moi.grille[i] && !moi.grille[i]!.revele;
  const garnie = (i: number) => !!moi.grille[i];
  const modeCase: 'reveler' | 'poser' | null = u.moi.depart ? 'reveler' : !u.moi.monTour ? null : u.aReveler ? 'reveler' : u.tenue ? 'poser' : null;
  const choisissable = (i: number) => (modeCase === 'reveler' ? cacheeI(i) : modeCase === 'poser' ? garnie(i) : false);
  const message = u.phase === 'entre' ? 'Manche terminée : la suivante démarre…'
    : u.moi.depart ? 'Retourne deux cartes de ta grille.'
    : u.phase === 'depart' ? 'En attente des autres joueurs…'
    : u.moi.monTour ? (u.aReveler ? 'Retourne une carte face cachée.' : u.tenue ? (u.tenue.source === 'pioche' ? `Tu as pioché un ${u.tenue.valeur} : pose-le sur ta grille ou défausse-le.` : `Pose le ${u.tenue.valeur} sur ta grille.`) : 'À toi : pioche ou prends la défausse.')
    : `Au tour de ${u.joueurs.find((j) => j.courant)?.pseudo ?? '…'}`;
  const gagePourMoi = u.gage && u.gage.pour === u.moi.id;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>SKYJO</b> · manche {u.manche}{u.mode === 'partie' ? ` · objectif ${u.objectif}` : ''}</span>
          <span>Mon total : <strong>{moi.total}</strong> · visible : <strong>{moi.visible}</strong></span>
          {u.phase !== 'entre' && !fin && <span className={`${css.timer}${(u.moi.monTour || u.moi.depart) && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>
        {u.declencheur && u.phase === 'tour' && <div className={css.message} style={{ color: '#ff9d9d' }}>Dernier tour ! {u.joueurs.find((j) => j.id === u.declencheur)?.pseudo} a retourné toute sa grille.</div>}

        <div className={css.joueursSkyjo}>
          {autres.map((j) => (
            <div key={j.id} className={css.joueurSkyjo}>
              <b>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.courant ? ' ◀' : ''}</b>
              <GrilleSkyjo j={j} largeur={24} mini />
              <span>total {j.total} · visible {j.visible}</span>
            </div>
          ))}
        </div>

        <div className={css.jeuxPiles}>
          <div className={css.pile}>
            <button type="button" aria-label="Piocher" disabled={!u.moi.monTour || !!u.tenue || u.aReveler || u.phase !== 'tour' || envoi} onClick={() => void envoyer('piocher')}><CarteSkyjo largeur={66} choisissable={u.moi.monTour && !u.tenue && !u.aReveler} /></button>
            <span>Pioche ({u.pioche})</span>
          </div>
          <div className={css.pile}>
            <button type="button" aria-label="Prendre la défausse" disabled={!u.moi.monTour || !!u.tenue || u.aReveler || u.phase !== 'tour' || envoi} onClick={() => void envoyer('prendre')}>
              <CarteSkyjo valeur={u.dessus} revele largeur={66} choisissable={u.moi.monTour && !u.tenue && !u.aReveler} />
            </button>
            <span>Défausse</span>
          </div>
          {u.tenue && u.moi.monTour && (
            <div className={css.pile}>
              <div className={css.tenue}><CarteSkyjo valeur={u.tenue.valeur} revele largeur={66} /></div>
              <span>En main</span>
            </div>
          )}
        </div>

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        <GrilleSkyjo j={moi} largeur={Math.min(70, Math.floor((typeof window === 'undefined' ? 360 : Math.min(window.innerWidth, 560)) / 4) - 18)} agir={(i) => void envoyer(modeCase === 'reveler' ? 'reveler' : 'poser', { case: i })} choisissable={(i) => !envoi && choisissable(i)} />

        <div className={css.actions}>
          {u.moi.monTour && u.tenue?.source === 'pioche' && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('defausser')}>Défausser et retourner une carte</button>}
        </div>
        <div className={css.journal}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {u.phase === 'entre' && u.recap && !fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{u.recap.map((r) => <tr key={r.id}><td>{r.pseudo}</td><td>{r.scoreManche}{r.doubleDe ? ' (doublé)' : ''}</td><td>{r.total} au total</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
          </div>
        </div>
      )}

      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : { maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>{u.fin.vainqueurs.includes(u.moi.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
