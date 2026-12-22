'use client';
import { useEffect, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import type { Proposition } from '@/lib/jeux/poker/etat';
import type { DonneesPokerJoueur } from '@/lib/jeux/poker/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { PanneauCombinaisons, PanneauStats } from './AideJoueurPoker';
import { CartePoker } from './CartePoker';
import { useDecompte } from './decompte';
import pk from './poker.module.css';

const PHASES: Record<string, string> = { preflop: 'Avant-flop', flop: 'Flop', turn: 'Turn', river: 'River', abattage: 'Abattage', rachat: 'À sec', fin: 'Fin' };

function Gage({ code, texte }: { code?: string; texte: string }) {
  return code ? <GageCarte code={code} variante="mobile" /> : <div className={css.texte} style={{ fontSize: '1.05rem', lineHeight: 1.4 }}>{texte}</div>;
}

/** Écran joueur du poker : la table, mes deux cartes, mes jetons et les boutons d'action. */
export function PokerJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { poker: DonneesPokerJoueur }).poker;
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [relance, setRelance] = useState<number | null>(null);
  const [choix, setChoix] = useState(0);
  const [cible, setCible] = useState('');
  const [finFerme, setFinFerme] = useState(false);
  const [panneau, setPanneau] = useState<'stats' | 'combos' | null>(null);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);
  useEffect(() => { setRelance(null); }, [u.moi.monTour, u.numeroMain, u.phase]);

  async function envoyer(id: string, valeur: Record<string, unknown> = {}) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); setRelance(null); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }

  const m = u.moi;
  const aide = m.aide;
  /** Ouvre/ferme un panneau d'aide (téléphone) et le fait défiler à l'écran. */
  function basculer(p: 'stats' | 'combos') {
    const ouvre = panneau !== p;
    setPanneau(ouvre ? p : null);
    if (ouvre) setTimeout(() => document.getElementById(`aide-${p}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  const nom = (id: string | null) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const autres = u.joueurs.filter((j) => j.id !== m.id);
  const cibles = autres;
  const cibleEffective = cible || (cibles.length === 1 ? cibles[0].id : '');
  const fin = vue.ecran === 'fin' && !!u.fin;
  const gagnant = !!u.fin?.vainqueurs.includes(m.id);
  const message = fin ? (gagnant ? 'Tu as gagné !' : 'Partie terminée')
    : m.elimine ? 'Tu es éliminé — regarde la fin de la partie.'
    : m.rachat ? (u.variante === 'strip' ? 'À sec ! Vends un vêtement pour continuer.' : 'À sec ! Accomplis ton gage pour regagner des jetons.')
    : u.phase === 'abattage' ? 'Abattage…'
    : m.monTour ? (m.aSuivre > 0 ? `À toi : ${m.aSuivre} pour suivre.` : 'À toi de parler !')
    : m.couche ? 'Tu es couché.' : `Au tour de ${nom(u.courantId) || '…'}`;
  const pot = u.pot;
  const pas = Math.max(1, Math.round(u.blinds.pb));
  const vers = relance ?? m.minVers;

  return (
    <div className={css.racine}>
      <div className={pk.disposition}>
      {aide && <aside id="aide-combos" className={`${pk.aide} ${panneau === 'combos' ? pk.ouvert : ''}`}><PanneauCombinaisons aide={aide} /></aside>}
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>POKER</b> · main {u.numeroMain}{u.mainsMax ? `/${u.mainsMax}` : ''} · {u.blinds.pb}/{u.blinds.gb}</span>
          {u.phase !== 'abattage' && !fin && <span className={`${css.timer}${m.monTour && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>

        <div className={pk.zoneTable}>
          <span className={pk.phase}>{PHASES[u.phase]}</span>
          <div className={pk.tableau}>{Array.from({ length: 5 }, (_, i) => <CartePoker key={i} code={u.tableau[i]} largeur={54} />)}</div>
          <span className={pk.pot}>Pot : {pot} 🪙</span>
          {u.abattage && u.phase === 'abattage' && u.abattage.pots.map((p, i) => <div key={i} className={css.pastille}>{p.gagnants.map(nom).join(' & ')} · {p.montant}{p.main ? ` · ${p.main}` : ''}</div>)}
        </div>

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        <div className={pk.mesCartes} aria-label="Mes cartes">
          {m.main.length ? m.main.map((c) => <CartePoker key={c} code={c} largeur={92} grise={m.couche && !u.abattage} />) : <><CartePoker largeur={92} /><CartePoker largeur={92} /></>}
        </div>
        <div className={pk.moi}>
          <span>🪙 <strong>{m.jetons}</strong></span>
          {m.mise > 0 && <span>mise : <strong>{m.mise}</strong></span>}
          {u.variante === 'strip' && <span>👕 <strong>{m.vetements.length}</strong></span>}
        </div>

        {aide && (
          <div className={`${pk.boutonsAide} ${css.actions}`}>
            <button type="button" className={css.bouton} aria-pressed={panneau === 'stats'} onClick={() => basculer('stats')}>📊 Mes chances : {aide.victoire} %</button>
            <button type="button" className={css.bouton} aria-pressed={panneau === 'combos'} onClick={() => basculer('combos')}>📋 Combinaisons</button>
          </div>
        )}

        {m.monTour && (
          <>
            <div className={css.actions}>
              <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('coucher')}>Se coucher</button>
              <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('suivre')}>{m.aSuivre === 0 ? 'Parole' : m.aSuivre >= m.jetons ? `Suivre (tapis ${m.jetons})` : `Suivre ${m.aSuivre}`}</button>
              {m.peutRelancer && <button type="button" className={css.bouton} disabled={envoi} onClick={() => setRelance(relance === null ? m.minVers : null)}>{m.aSuivre === 0 ? 'Miser' : 'Relancer'}…</button>}
              <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('tapis')}>Tapis ({m.jetons})</button>
            </div>
            {relance !== null && m.peutRelancer && (
              <div className={pk.relance}>
                <div style={{ textAlign: 'center', fontWeight: 800 }}>{m.aSuivre === 0 ? 'Miser' : 'Relancer à'} {vers}</div>
                <input type="range" min={m.minVers} max={m.maxVers} step={pas} value={vers} onChange={(e) => setRelance(Number(e.target.value))} aria-label="Montant" />
                <div className={css.actions}>
                  <button type="button" className={css.bouton} onClick={() => setRelance(Math.min(m.maxVers, Math.max(m.minVers, u.miseMax + Math.round(pot / 2))))}>½ pot</button>
                  <button type="button" className={css.bouton} onClick={() => setRelance(Math.min(m.maxVers, Math.max(m.minVers, u.miseMax + pot)))}>Pot</button>
                  <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer(vers >= m.maxVers ? 'tapis' : 'relancer', { vers })}>Valider {vers}</button>
                </div>
              </div>
            )}
          </>
        )}

        {m.rachat && !fin && (
          <div className={pk.choixGrille}>
            {u.variante === 'strip' ? (
              <>
                {m.vetements.map((v) => <button key={v} type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('vendre', { vetement: v })}>👕 Vendre : {v} (+{m.jetonsVetement} 🪙)</button>)}
              </>
            ) : m.gage && (
              <>
                <Gage code={m.gage.code} texte={m.gage.texte} />
                <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓ (+{m.jetonsGage} 🪙)</button>
                <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>
              </>
            )}
            <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('abandonner')}>Abandonner (je sors de la partie)</button>
          </div>
        )}

        <div className={pk.rangee}>
          {autres.map((j) => (
            <div key={j.id} className={`${pk.mini}${j.courant ? ` ${pk.courant}` : ''}`} style={{ opacity: j.elimine ? .45 : 1 }}>
              <b>{j.donneur ? 'Ⓓ ' : ''}{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
              <div>🪙 {j.jetons}{j.mise > 0 ? ` · mise ${j.mise}` : ''}</div>
              <small>{j.elimine ? 'éliminé' : j.rachat ? 'à sec' : j.tapis ? 'tapis' : j.couche ? 'couché' : u.variante === 'strip' ? `👕 ${j.vetements}` : ' '}</small>
              {j.reveles && <div className={pk.cartesSiege}>{j.reveles.map((c) => <CartePoker key={c} code={c} largeur={26} />)}</div>}
            </div>
          ))}
        </div>

        <div className={css.journal}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>
      {aide && <aside id="aide-stats" className={`${pk.aide} ${panneau === 'stats' ? pk.ouvert : ''}`} style={{ order: 3 }}><PanneauStats aide={aide} /></aside>}
      </div>

      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={{ maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.classement.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.jetons} 🪙</td></tr>)}</tbody></table>

            {m.propositions && (
              <div className={pk.choixGrille}>
                <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Ta récompense : choisis un gage{cibles.length > 1 ? ' et pour qui' : ` pour ${cibles[0]?.pseudo}`}</div>
                {m.propositions.map((p: Proposition, i: number) => (
                  <button key={i} type="button" className={`${pk.proposition}${choix === i ? ` ${pk.choisie}` : ''}`} onClick={() => setChoix(i)} aria-pressed={choix === i}>
                    <Gage code={p.code} texte={p.texte} />
                  </button>
                ))}
                {cibles.length > 1 && (
                  <select value={cibleEffective} onChange={(e) => setCible(e.target.value)} aria-label="Pour qui ?">
                    <option value="">Pour qui ?</option>
                    {cibles.map((j) => <option key={j.id} value={j.id}>{j.pseudo}</option>)}
                  </select>
                )}
                <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi || !cibleEffective} onClick={() => void envoyer('recompense', { index: choix, cible: cibleEffective })}>Imposer ce gage</button>
                <button type="button" className={css.bouton} disabled={envoi} onClick={() => { setChoix(0); void envoyer('recompense_tirer'); }}>🔄 Autres propositions</button>
              </div>
            )}
            {!m.propositions && u.recompense && !u.recompense.choisie && <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 {nom(u.recompense.gagnant)} choisit un gage…</div>}

            {m.gage && m.gage.genre === 'recompense' && (
              <div className={pk.choixGrille}>
                <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage choisi par {nom(u.recompense?.gagnant ?? null)} pour toi</div>
                <Gage code={m.gage.code} texte={m.gage.texte} />
                <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>
              </div>
            )}
            {erreur && <div className={css.erreur} role="alert">{erreur}</div>}
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
