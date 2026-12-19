'use client';
import { useEffect, useMemo, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { COULEURS_UNO, NOM_COULEUR_UNO, couleurCarte, valeurCarte, type CouleurUno } from '@/lib/jeux/cartes/paquets';
import type { DonneesUnoJoueur } from '@/lib/jeux/uno/vues';
import css from './cartes.module.css';
import { CarteUno, CouleurRonde, FOND_COULEUR } from './CarteUnoSvg';
import { useDecompte } from './decompte';
import { GageCarte } from '@/components/couple/GageCarte';

const ORDRE = ['r', 'j', 'v', 'b', 'n'];
const trier = (a: string, b: string) => ORDRE.indexOf(a[0]) - ORDRE.indexOf(b[0]) || valeurCarte(a).localeCompare(valeurCarte(b), 'fr', { numeric: true });

/** Écran joueur du UNO : la table, les autres joueurs (nombre de cartes) et SA main. */
export function UnoJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { uno: DonneesUnoJoueur }).uno;
  const reste = useDecompte(version, u.restant);
  const [joker, setJoker] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const main = useMemo(() => [...u.moi.main].sort((a, b) => trier(a.code, b.code)), [u.moi.main]);
  const fin = vue.ecran === 'fin' && !!u.fin;

  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);

  async function envoyer(id: string, valeur: Record<string, unknown> = {}) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); setJoker(null); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }
  const jouerCarte = (carte: string, couleur?: CouleurUno) => envoyer('jouer', { carte, ...(couleur ? { couleur } : {}), ...(u.moi.unoDit ? { uno: true } : {}) });
  const toucher = (c: { code: string; jouable: boolean }) => {
    if (!u.moi.monTour) return setErreur(u.entreManches ? 'Manche terminée.' : 'Ce n’est pas ton tour.');
    if (!c.jouable) return setErreur(u.table.aPiocher > 0 ? 'Réponds par un +2 / +4, ou pioche.' : 'Cette carte ne va pas sur la défausse.');
    if (couleurCarte(c.code) === 'n') return setJoker(c.code);
    void jouerCarte(c.code);
  };

  const courant = u.joueurs.find((j) => j.courant);
  const autres = u.joueurs.filter((j) => j.id !== u.moi.id);
  const message = u.entreManches ? 'Manche terminée : la suivante démarre…'
    : u.moi.monTour ? (u.moi.aPioche ? 'Tu as pioché : joue cette carte ou passe.' : u.table.aPiocher > 0 ? `+${u.table.aPiocher} : réponds par un + ou pioche.` : 'À toi de jouer !')
    : `Au tour de ${courant?.pseudo ?? '…'}`;
  const gagePourMoi = u.gage && u.gage.pour === u.moi.id;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>UNO</b> · manche {u.manche}{u.mode === 'points' ? ` · objectif ${u.objectif}` : ''}</span>
          <span>Mes points : <strong>{u.moi.score}</strong></span>
          {!u.entreManches && !fin && <span className={`${css.timer}${u.moi.monTour && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>

        <div className={css.adversaires}>
          {autres.map((j) => (
            <div key={j.id} className={`${css.adv}${j.courant ? ` ${css.courant}` : ''}`}>
              {j.unoDit && j.cartes === 1 && <span className={css.uno}>UNO</span>}
              <b>{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
              <span className={css.cartes}>🃏 {j.cartes}</span>
              {u.contreUno && j.attrapable && <button type="button" onClick={() => void envoyer('contre', { cible: j.id })}>Attraper !</button>}
            </div>
          ))}
        </div>

        <div className={css.table}>
          <div className={`${css.pile}${u.moi.monTour && !u.moi.aPioche ? ` ${css.pret}` : ''}`}>
            <button type="button" aria-label="Piocher une carte" disabled={!u.moi.monTour || !!u.moi.aPioche || envoi} onClick={() => void envoyer('piocher')}><CarteUno dos largeur={70} /></button>
            <span>Pioche ({u.table.pioche})</span>
          </div>
          <div className={css.centre}>
            <CarteUno code={u.table.haut} largeur={96} />
            <span className={css.pastille}><CouleurRonde couleur={u.table.couleur} taille={16} /> {NOM_COULEUR_UNO[u.table.couleur]} · sens {u.table.sens === 1 ? '↻' : '↺'}</span>
            {u.table.aPiocher > 0 && <span className={`${css.pastille} ${css.attente}`}>+{u.table.aPiocher} à piocher</span>}
          </div>
        </div>

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        <div className={css.main} aria-label="Ma main">
          {main.map((c, i) => <CarteUno key={`${c.code}-${i}`} code={c.code} largeur={72} jouable={u.moi.monTour ? c.jouable : undefined} onClick={() => toucher(c)} />)}
        </div>

        <div className={css.actions}>
          {u.contreUno && u.moi.main.length <= 2 && !u.moi.unoDit && <button type="button" className={`${css.bouton} ${css.uno}`} disabled={envoi} onClick={() => void envoyer('uno')}>UNO !</button>}
          {u.moi.monTour && u.moi.aPioche && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('passer')}>Passer</button>}
          {u.moi.monTour && !u.moi.aPioche && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('piocher')}>{u.table.aPiocher > 0 ? `Piocher ${u.table.aPiocher}` : 'Piocher'}</button>}
        </div>

        <div className={css.journal}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {joker && (
        <div className={css.voile} role="dialog" aria-modal="true">
          <div className={css.fenetre}>
            <h2>Quelle couleur ?</h2>
            <div className={css.couleurs}>
              {COULEURS_UNO.map((c) => <button key={c} type="button" style={{ background: FOND_COULEUR[c] }} onClick={() => void jouerCarte(joker, c)}>{NOM_COULEUR_UNO[c]}</button>)}
            </div>
            <button type="button" className={css.bouton} onClick={() => setJoker(null)}>Annuler</button>
          </div>
        </div>
      )}

      {u.gage && !fin && (
        <div className={css.voile} role="dialog" aria-modal="true" style={gagePourMoi ? undefined : { alignItems: 'end', background: 'transparent', pointerEvents: 'none' }}>
          <div className={`${css.fenetre} ${css.gage}`} style={{ pointerEvents: 'auto', ...(u.gage.code ? { maxHeight: '92vh', overflowY: 'auto' } : {}) }}>
            <h2>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}</h2>
            {u.gage.code ? <GageCarte code={u.gage.code} variante="mobile" /> : <>
              {u.gage.image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={u.gage.image} alt="" />}
              <div className={css.texte}>{u.gage.texte}</div>
            </>}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
          </div>
        </div>
      )}

      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={u.gage?.code ? { maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>{u.fin.vainqueurs.includes(u.moi.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.score} pt</td><td>{s.manchesGagnees} manche{s.manchesGagnees > 1 ? 's' : ''}</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {u.joueurs.find((j) => j.id === u.gage!.pour)?.pseudo} : {u.gage.texte}</div>)}
            {gagePourMoi && u.gage && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && u.gage && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
