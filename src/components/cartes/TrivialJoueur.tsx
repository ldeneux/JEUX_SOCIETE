'use client';
import { useEffect, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { LIBELLE_TRANCHE, TRANCHES } from '@/lib/jeux/trivial/config';
import type { DonneesTrivialJoueur } from '@/lib/jeux/trivial/vues';
import css from './cartes.module.css';
import { useDecompte } from './decompte';
import tr from './trivial.module.css';
import { PanneauCouronne } from './CouronneGemmes';

/** Écran joueur du Quiz : tranche d'âge, choix du thème, quatre grosses réponses à son tour, puis la révélation. */
export function TrivialJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { trivial: DonneesTrivialJoueur }).trivial;
  const m = u.moi;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.phase}-${u.tour}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);
  useEffect(() => { setEnvoi(false); }, [version]);

  async function envoyer(id: string, valeur: unknown) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); } catch (e) { setErreur((e as Error).message); setEnvoi(false); }
  }

  const fin = vue.ecran === 'fin' && !!u.fin;
  const cour = u.joueurs.find((j) => j.courant);
  const moiJ = u.joueurs.find((j) => j.id === m.id)!;
  const rev = u.revelation;
  const th = u.theme;
  const neuve = rev?.correct && m.monTour && th && moiJ.parTheme[th.id] === u.objectif ? th.id : null;
  const message = fin ? (u.fin!.vainqueurs.includes(m.id) ? 'Tu as gagné !' : 'Partie terminée')
    : u.phase === 'age' ? (!m.attendu ? 'Merci ! On attend les autres…' : u.editionParJoueur ? (u.mode === 'adapte' ? 'Choisis ta tranche d’âge et ton édition.' : 'Choisis ton édition.') : 'Choisis ta tranche d’âge : tes questions seront à ta portée.')
    : u.phase === 'theme' ? (m.monTour ? 'À toi : choisis un thème.' : `${cour?.pseudo ?? '…'} choisit un thème`)
    : u.phase === 'question' ? (m.monTour ? 'À toi : choisis ta réponse.' : `Au tour de ${cour?.pseudo ?? '…'} : écoute la question.`)
    : rev ? (rev.correct ? 'Bonne réponse !' : rev.reponse === null ? 'Temps écoulé' : 'Pas cette fois') : '';

  // Ma couronne : une gemme par thème validé. Pendant la question, elle passe sous les réponses pour les garder à l'écran
  const couronne = <PanneauCouronne themes={moiJ.themes} joueur={moiJ} objectif={u.objectif} partsRequises={moiJ.partsRequises} neuve={neuve} titre="Ma couronne" compact />;
  const enQuestion = u.phase === 'question' && !fin;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>TRIVIAL</b> · tour {u.tour}</span>
          <span>{moiJ.bonnes} ✓ · {moiJ.valides}/{moiJ.partsRequises} thème{moiJ.partsRequises > 1 ? 's' : ''}</span>
          {!fin && u.phase !== 'age' && <span className={`${css.timer}${m.monTour && reste < 10 && u.phase === 'question' ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>

        {/* Badges : les tranches de questions que je veux recevoir (mode « adapté ») */}
        {u.mode === 'adapte' && m.tranche && !fin && (
          <div className={tr.badges}>
            {TRANCHES.map((t) => (
              <button key={t} type="button" aria-pressed={m.tranches.includes(t)} title={LIBELLE_TRANCHE[t]} disabled={envoi} onClick={() => void envoyer('tranches', t)}>
                {m.tranches.includes(t) ? '✓ ' : '+ '}{LIBELLE_TRANCHE[t].split(' · ')[0]}
              </button>
            ))}
          </div>
        )}
        {!enQuestion && couronne}

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        {u.phase === 'age' && !fin && u.mode === 'adapte' && (
          <div className={tr.ages}>
            {TRANCHES.map((t) => <button key={t} type="button" disabled={envoi || !m.attendu && !!m.tranche} style={m.tranche === t ? { borderColor: '#d4af5a' } : undefined} onClick={() => void envoyer('age', t)}>{LIBELLE_TRANCHE[t]}</button>)}
          </div>
        )}

        {u.phase === 'age' && !fin && u.editionParJoueur && (
          <label style={{ display: 'grid', gap: '.4rem' }}>
            <span>Mon édition</span>
            <select value={m.editionChoisie ? moiJ.edition : ''} disabled={envoi} onChange={(e) => void envoyer('edition', e.target.value)} style={{ minHeight: 48, fontSize: '1.1rem' }}>
              <option value="" disabled>Choisir…</option>
              {u.editions.map((e) => <option key={e.code} value={e.code}>{e.nom}</option>)}
            </select>
          </label>
        )}

        {u.phase === 'theme' && !fin && (
          <div className={tr.cartesTheme}>
            {u.propositions.map((t) => (
              <button key={t.id} type="button" disabled={!m.monTour || envoi} onClick={() => void envoyer('theme', t.id)}>
                <span className={tr.puce} style={{ background: t.couleur ?? '#d4af5a' }}>{t.emoji ?? '?'}</span>{t.nom}
              </button>
            ))}
          </div>
        )}

        {u.question && !fin && (
          <div className={tr.carteQ}>
            <div className={tr.enTete}>
                {th && <span className={tr.theme} style={{ background: th.couleur ?? '#d4af5a' }}>{th.emoji} {th.nom}</span>}
                {u.question.niveau && <span className={tr.niveau} title="Niveau de la question">{u.question.niveau}</span>}
              </div>
            <h2 className={tr.question} style={{ fontSize: '1.25rem' }}>{u.question.texte}</h2>
            <div className={`${tr.choix} ${tr.mobile}`}>
              {u.question.choix.map((c, i) => {
                const etat = !rev ? '' : i === rev.bonne ? ` ${tr.bonne}` : i === rev.reponse ? ` ${tr.faute}` : '';
                const cliquable = !rev && m.monTour;
                return cliquable ? (
                  <button key={i} type="button" className={`${tr.choixCase}${etat}`} disabled={envoi} onClick={() => void envoyer('repondre', 'ABCD'[i])}>
                    <span className={tr.lettre}>{'ABCD'[i]}</span><span className={tr.texteChoix}>{c}</span>
                  </button>
                ) : (
                  <div key={i} className={`${tr.choixCase}${etat}`}>
                    <span className={tr.lettre}>{'ABCD'[i]}</span>
                    <span className={tr.texteChoix}>{c}{rev && i !== rev.bonne && rev.expl[i] && <span className={tr.ligneExpl}>{rev.expl[i]}</span>}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {rev && !fin && (
          <div className={`${tr.revele}${rev.correct ? ` ${tr.juste}` : ''}`}>
            <h3>{u.question!.choix[rev.bonne]}</h3>
            <p>{rev.orale}</p>
            {rev.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={rev.image} alt="" />
            )}
            {rev.detail && <div className={tr.plus}>{rev.detail}</div>}
          </div>
        )}
        {rev && m.monTour && !fin && (
          <div className={css.actions}><button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('suite', true)}>Question suivante</button></div>
        )}

        {enQuestion && couronne}

        <div className={css.journal}>{u.journal.slice(0, 3).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>{u.fin.vainqueurs.includes(m.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.bonnes}/{s.posees}</td></tr>)}</tbody></table>
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
