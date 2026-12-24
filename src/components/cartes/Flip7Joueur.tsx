'use client';
import { useEffect, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import type { DonneesF7Joueur } from '@/lib/jeux/flip7/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { CarteFlip7, DosFlip7 } from './CarteFlip7Svg';
import { useDecompte } from './decompte';
import fx from './flip7.module.css';

const EFFETS = { gel: 'Gel ❄ : la cible s’arrête et marque ses points.', trois: 'Flip Three : la cible pioche 3 cartes d’affilée.', chance: 'Seconde chance ♥ : à donner à un autre joueur.' } as const;

/** Écran joueur de « Flip 7 » : mes cartes, mon risque de brûler, Piocher / Je m'arrête, et le choix de la cible des cartes action. */
export function Flip7Joueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { flip7: DonneesF7Joueur }).flip7;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);

  const m = u.moi;
  const fin = vue.ecran === 'fin' && !!u.fin;
  const moiJ = u.joueurs.find((j) => j.id === m.id)!;
  const autres = u.joueurs.filter((j) => j.id !== m.id);
  const pseudo = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const gagePourMoi = u.gage && u.gage.pour === m.id;

  async function envoyer(id: string, valeur: Record<string, unknown> = {}) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }

  const message = fin ? (u.fin!.vainqueurs.includes(m.id) ? 'Tu as gagné !' : 'Partie terminée')
    : u.phase === 'entre' ? 'Manche terminée : la suivante démarre…'
    : m.doitCibler ? 'Choisis la cible de ta carte :'
    : u.phase === 'cible' && u.effet ? `${pseudo(u.effet.de)} choisit une cible…`
    : m.peutJouer ? 'À toi : pioche ou arrête-toi.'
    : moiJ.etat === 'brule' ? 'Tu as brûlé : attends la fin de la manche.'
    : moiJ.etat === 'reste' ? (moiJ.gele ? 'Tu as été gelé : tes points sont marqués.' : 'Tu t’es arrêté : tes points sont marqués.')
    : `Au tour de ${u.joueurs.find((j) => j.courant)?.pseudo ?? '…'}`;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>FLIP 7</b> · manche {u.manche}{u.mode === 'partie' ? ` · objectif ${u.objectif}` : ''}</span>
          <span>Total : <strong>{moiJ.total}</strong></span>
          {(u.phase === 'tour' || u.phase === 'cible') && !fin && <span className={`${css.timer}${(m.peutJouer || m.doitCibler) && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>

        <div className={fx.piles}>
          <div className={fx.pile}><DosFlip7 largeur={44} /><span>Pioche ({u.pioche})</span></div>
          <div className={fx.pile}><span style={{ fontSize: '1.4rem' }}>🗑️</span><span>Défausse ({u.defausse})</span></div>
          {u.effet && <div className={fx.effet}>{EFFETS[u.effet.type]}</div>}
        </div>

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        <div className={`${fx.mesCartes}${m.peutJouer ? ` ${fx.monTour}` : ''}`} aria-label="Mes cartes">
          <div className={fx.enteteJoueur}>
            <span>{moiJ.etat === 'brule' ? <span className={`${fx.badge} ${fx.brule}`}>brûlé 💥</span> : moiJ.etat === 'reste' ? <span className={`${fx.badge} ${fx.reste}`}>{moiJ.gele ? 'gelé ❄' : 'arrêté'}</span> : <span className={fx.sous}>{moiJ.nombres}/7 nombres différents</span>}{moiJ.chance && <span className={`${fx.badge} ${fx.chance}`}>2e chance ♥</span>}</span>
            <span className={fx.score}>{moiJ.etat === 'brule' ? '0' : moiJ.score}</span>
          </div>
          <div className={fx.ligne}>{moiJ.devant.length ? moiJ.devant.map((c, i) => <CarteFlip7 key={`${c}-${i}`} carte={c} largeur={58} />) : <span className={fx.sous}>Tu n’as pas encore de carte.</span>}</div>
          {moiJ.etat === 'actif' && !fin && (
            <div className={fx.risque}>
              <span>Risque de brûler à la prochaine carte : <b>{m.risque} %</b>{moiJ.chance ? ' (protégé par ta 2e chance)' : ''}</span>
              <div className={fx.jauge}><div style={{ width: `${m.risque}%` }} /></div>
            </div>
          )}
        </div>

        {m.peutJouer && (
          <div className={css.actions}>
            <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('rester')}>✋ Je m’arrête{moiJ.score ? ` (${moiJ.score})` : ''}</button>
            <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('piocher')}>🃏 Piocher</button>
          </div>
        )}
        {m.doitCibler && u.effet && (
          <div className={fx.cibles}>
            {u.effet.cibles.map((id) => <button key={id} type="button" className={`${css.bouton}${id !== m.id ? ` ${css.or}` : ''}`} disabled={envoi} onClick={() => void envoyer('cible', { joueur: id })}>{id === m.id ? 'Moi-même' : pseudo(id)}</button>)}
          </div>
        )}

        <div className={fx.joueursF7}>
          {autres.map((j) => (
            <div key={j.id} className={`${fx.joueurF7}${j.courant ? ` ${fx.courant}` : ''}${j.etat === 'brule' ? ` ${fx.brule}` : ''}${j.etat === 'reste' ? ` ${fx.reste}` : ''}`}>
              <div className={fx.enteteJoueur}><b style={{ fontSize: '.9rem' }}>{j.ia ? '🤖 ' : ''}{j.pseudo}</b><span className={fx.score} style={{ fontSize: '1.1rem' }}>{j.etat === 'brule' ? '💥' : j.score}</span></div>
              <div className={fx.ligne}>{j.devant.map((c, i) => <CarteFlip7 key={`${c}-${i}`} carte={c} largeur={30} />)}</div>
              <div className={fx.sous}>{j.etat === 'reste' ? (j.gele ? 'gelé ❄ · ' : 'arrêté · ') : ''}{j.chance ? '♥ · ' : ''}total {j.total}</div>
            </div>
          ))}
        </div>
        <div className={css.journal}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {u.phase === 'entre' && u.bilan && !fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)' }}>
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{[...u.bilan].sort((a, b) => b.total - a.total).map((b) => <tr key={b.joueur}><td>{b.pseudo}{b.flip7 ? ' ✨' : ''}</td><td>{b.brule ? 'brûlé 💥' : `+${b.manche}`}</td><td>{b.total}</td></tr>)}</tbody></table>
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
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.joueur}><td>{i + 1}. {s.pseudo}</td><td>{s.total} pt</td></tr>)}</tbody></table>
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
