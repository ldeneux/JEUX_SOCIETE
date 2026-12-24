'use client';
import { useEffect, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { penalite } from '@/lib/jeux/sixquiprend/cartes';
import type { DonneesSixJoueur } from '@/lib/jeux/sixquiprend/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { CarteBoeuf } from './CarteBoeufSvg';
import { useDecompte } from './decompte';
import sx from './sixquiprend.module.css';

/** Écran joueur de « 6 qui prend ! » : les rangées, ma main (je choisis une carte en secret), et la rangée à ramasser quand ma carte est trop petite. */
export function SixQuiPrendJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { sixquiprend: DonneesSixJoueur }).sixquiprend;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [carte, setCarte] = useState<number | null>(null);
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);
  useEffect(() => { setCarte(null); }, [u.tour, u.manche]);

  const m = u.moi;
  const fin = vue.ecran === 'fin' && !!u.fin;
  const pseudo = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const moiJ = u.joueurs.find((j) => j.id === m.id)!;
  const gagePourMoi = u.gage && u.gage.pour === m.id;
  const choisis = u.joueurs.filter((j) => j.aChoisi).length;
  const autres = u.joueurs.filter((j) => j.id !== m.id);
  const derniere = new Set(u.dernierTour.map((p) => p.carte));

  async function envoyer(id: string, valeur: Record<string, unknown> = {}) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }

  const message = fin ? (u.fin!.vainqueurs.includes(m.id) ? 'Tu as gagné !' : 'Partie terminée')
    : u.phase === 'entre' ? 'Manche terminée : la suivante démarre…'
    : m.doitRamasser ? 'Ta carte est plus petite que toutes les rangées : touche la rangée à ramasser.'
    : u.phase === 'rangee' ? `${u.joueurs.find((j) => j.doitRamasser)?.pseudo ?? '…'} choisit une rangée à ramasser.`
    : m.choix !== null ? `Tu as joué le ${m.choix}. En attente des autres (${choisis}/${u.joueurs.length}).`
    : carte === null ? 'Choisis une carte de ta main (en secret).' : `Joue le ${carte} ?`;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>6 QUI PREND</b> · manche {u.manche} · tour {Math.min(u.tour, 10)}/10</span>
          <span>Moi : <strong className={sx.tetes}>{moiJ.points + moiJ.tetes} 🐂</strong></span>
          {u.phase === 'choix' && !fin && <span className={`${css.timer}${m.peutChoisir && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>

        <div className={sx.rangees}>
          {u.rangees.map((r, i) => {
            const contenu = (
              <>
                <span className={sx.num}>{i + 1}</span>
                {r.map((n) => <CarteBoeuf key={n} n={n} largeur={34} recente={derniere.has(n)} />)}
                <span className={sx.cout}>{penalite(r)} 🐂</span>
              </>
            );
            return m.doitRamasser
              ? <button key={i} type="button" className={`${sx.rangee} ${sx.cible}`} disabled={envoi} onClick={() => void envoyer('rangee', { index: i })}>{contenu}</button>
              : <div key={i} className={sx.rangee}>{contenu}</div>;
          })}
        </div>

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        {u.phase === 'choix' && u.dernierTour.length > 0 && (
          <div className={sx.tour} aria-label="Tour précédent">
            {u.dernierTour.map((p) => (
              <div key={p.carte} className={`${sx.pose}${p.ramasse.length ? ` ${sx.ramasse}` : ''}`}>
                <CarteBoeuf n={p.carte} largeur={30} /><span>{pseudo(p.joueur)}</span><span>{p.ramasse.length ? `+${penalite(p.ramasse)} 🐂` : `rg ${p.rangee + 1}`}</span>
              </div>
            ))}
          </div>
        )}

        <div className={sx.mainSix} aria-label="Ma main">
          {m.main.map((n) => (
            <CarteBoeuf key={n} n={n} largeur={52} selectionnee={carte === n || m.choix === n} grise={m.choix !== null && m.choix !== n}
              onClick={m.peutChoisir ? () => setCarte(carte === n ? null : n) : undefined} desactive={envoi} />
          ))}
        </div>
        {m.peutChoisir && carte !== null && (
          <div className={css.actions}>
            <button type="button" className={css.bouton} disabled={envoi} onClick={() => setCarte(null)}>Annuler</button>
            <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('jouer', { carte })}>Jouer le {carte}</button>
          </div>
        )}

        <div className={sx.joueursSix}>
          {autres.map((j) => (
            <div key={j.id} className={`${sx.joueurSix}${u.phase === 'choix' && !j.aChoisi ? ` ${sx.attend}` : ''}`} style={{ minWidth: '6rem', padding: '.3rem .6rem' }}>
              <b style={{ fontSize: '.85rem' }}>{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
              <div className={sx.tetes}>{j.points + j.tetes} 🐂</div>
              {u.phase === 'choix' && <div className={`${sx.etat}${j.aChoisi ? '' : ` ${sx.pas}`}`}>{j.aChoisi ? '✓' : '…'}</div>}
            </div>
          ))}
        </div>
        <div className={css.journal}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {u.phase === 'entre' && u.bilan && !fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)' }}>
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{[...u.bilan].sort((a, b) => a.total - b.total).map((b) => <tr key={b.joueur}><td>{b.pseudo}</td><td>+{b.manche} 🐂</td><td>{b.total}</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte}>🎭 Gage pour {pseudo(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte}>🎭 Gage pour {pseudo(u.gage.pour)} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
          </div>
        </div>
      )}
      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>{u.fin.vainqueurs.includes(m.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.joueur}><td>{i + 1}. {s.pseudo}</td><td>{s.total} 🐂</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {pseudo(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {pseudo(u.gage.pour)} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
            {erreur && <div className={css.erreur} role="alert">{erreur}</div>}
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
