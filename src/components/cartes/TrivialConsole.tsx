'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { LIBELLE_TRANCHE } from '@/lib/jeux/trivial/config';
import type { InfosTr } from '@/lib/jeux/trivial/vues';
import css from './cartes.module.css';
import { useDecompte } from './decompte';
import tr from './trivial.module.css';
import { Couronne, PanneauCouronne } from './CouronneGemmes';

/** Console du Quiz : la question en grand (lue à voix haute), les joueurs et leur avancée, la révélation avec l'explication. Jamais la bonne réponse avant la révélation. */
export function TrivialConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { trivial: InfosTr }).trivial;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.phase}-${u.tour}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const cour = u.joueurs.find((j) => j.courant);
  const rev = u.revelation;
  const th = u.theme;
  // Gemme tout juste obtenue : la bonne réponse vient d'atteindre l'objectif du thème
  const neuve = rev?.correct && th && cour && cour.parTheme[th.id] === u.objectif ? th.id : null;
  const avecCouronne = !!cour && u.phase !== 'age';

  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>TRIVIAL POURSUIT</h1>
          <span>Tour {u.tour} · {u.objectif} bonnes réponses par thème{u.nbThemes > 1 ? ` · ${u.partsRequises} thème${u.partsRequises > 1 ? 's' : ''} à valider` : ''}</span>
          {u.phase !== 'age' && !u.fin && <span className={`${css.timer}${reste < 10 && u.phase === 'question' ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s{cour ? ` · ${cour.pseudo}` : ''}</span>}
        </div>

        <div className={avecCouronne ? tr.plateau : tr.seul}>
        <div style={{ display: 'grid', gap: '1rem', alignContent: 'start', minWidth: 0 }}>
          <div className={tr.joueursQ}>
            {u.joueurs.map((j) => (
              <div key={j.id} className={`${tr.joueurQ}${j.courant ? ` ${tr.courant}` : ''}`}>
                <b>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.courant ? ' ◀' : ''}</b>
                <small>{j.tranche ? LIBELLE_TRANCHE[j.tranche].split(' · ')[0] : '…'} · {j.bonnes} ✓ · {j.valides}/{j.partsRequises} thème{j.partsRequises > 1 ? 's' : ''}{u.editionParJoueur && u.phase !== 'age' ? ` · ${j.editionNom}` : ''}</small>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/jeux/editions/${j.edition}.webp`} alt={j.editionNom} title={j.editionNom} width={64} height={64} style={{ objectFit: 'contain', flex: 'none' }} />
                  <Couronne themes={j.themes} joueur={j} largeur={96} />
                </div>
              </div>
            ))}
          </div>

          {u.phase === 'age' && (
            <div className={tr.carteQ}>
              <h2 className={tr.question}>{u.editionParJoueur ? 'Chacun fait ses choix sur son téléphone' : 'Chacun choisit sa tranche d’âge sur son téléphone'}</h2>
              <div className={tr.attendus}>{u.joueurs.filter((j) => !j.ia).map((j) => <span key={j.id} className={j.attendu ? '' : tr.pret}>{j.attendu ? '⏳' : '✓'} {j.pseudo}</span>)}</div>
            </div>
          )}

          {u.phase === 'theme' && (
            <div className={tr.carteQ}>
              <h2 className={tr.question}>{cour?.pseudo}, choisis ton thème</h2>
              <div className={tr.cartesTheme}>
                {u.propositions.map((t) => <div key={t.id} style={{ display: 'grid', placeItems: 'center', gap: '.4rem', padding: '.8rem', borderRadius: 14, background: '#14294f', border: '2px solid #2c4a7a' }}><span className={tr.puce} style={{ background: t.couleur ?? '#d4af5a' }}>{t.emoji ?? '?'}</span><b>{t.nom}</b></div>)}
              </div>
            </div>
          )}

          {u.question && (
            <div className={tr.carteQ}>
              <div className={tr.enTete}>
                {th && <span className={tr.theme} style={{ background: th.couleur ?? '#d4af5a' }}>{th.emoji} {th.nom}</span>}
                {u.question.niveau && <span className={tr.niveau} title="Niveau de la question">{u.question.niveau}</span>}
              </div>
              <h2 className={tr.question}>{u.question.texte}</h2>
              <div className={tr.choix}>
                {u.question.choix.map((c, i) => {
                  const etat = !rev ? '' : i === rev.bonne ? ` ${tr.bonne}` : i === rev.reponse ? ` ${tr.faute}` : '';
                  return (
                    <div key={i} className={`${tr.choixCase}${etat}`}>
                      <span className={tr.lettre}>{'ABCD'[i]}</span>
                      <span className={tr.texteChoix}>{c}{rev && i !== rev.bonne && rev.expl[i] && <span className={tr.ligneExpl}>{rev.expl[i]}</span>}</span>
                    </div>
                  );
                })}
              </div>
              {!rev && <div className={tr.plus}><span className={tr.onde} aria-hidden="true"><i /><i /><i /><i /><i /></span>{cour?.pseudo} répond sur son téléphone. Répondez à voix haute : un passager valide.</div>}
            </div>
          )}

          {rev && (
            <div className={`${tr.revele}${rev.correct ? ` ${tr.juste}` : ''}`} role="status">
              <h3>{rev.correct ? '✔ Bonne réponse' : rev.reponse === null ? '⏱ Temps écoulé' : '✖ Pas cette fois'} · {u.question!.choix[rev.bonne]}</h3>
              <p>{rev.orale}</p>
              {rev.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={rev.image} alt="" />
              )}
              {rev.detail && <div className={tr.plus}>{rev.detail}</div>}
            </div>
          )}
        </div>
        {avecCouronne && <PanneauCouronne themes={cour.themes} joueur={cour} objectif={u.objectif} partsRequises={cour.partsRequises} neuve={neuve} titre={`La couronne de ${cour.pseudo}`} />}
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => b.valides - a.valides || b.bonnes - a.bonnes).map((j) => <span key={j.id}>{j.pseudo} · {j.bonnes} ✓</span>)}</div>
        </div>
      </div>

      {u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.bonnes}/{s.posees} bonnes</td><td>{s.valides} thème{s.valides > 1 ? 's' : ''}</td></tr>)}</tbody></table>
            <button type="button" className={`${css.bouton} ${css.or}`} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
