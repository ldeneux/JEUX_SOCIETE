'use client';
import { useEffect, useState } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import type { InfosPoker } from '@/lib/jeux/poker/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { CartePoker } from './CartePoker';
import { useDecompte } from './decompte';
import pk from './poker.module.css';

const PHASES: Record<string, string> = { preflop: 'Avant-flop', flop: 'Flop', turn: 'Turn', river: 'River', abattage: 'Abattage', rachat: 'À sec', fin: 'Fin' };

/** Console du poker : la table vue de dessus. Les cartes privées ne s'affichent qu'à l'abattage. */
export function PokerConsole({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const u = (vue.donnees as unknown as { poker: InfosPoker }).poker;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(`${u.numeroMain}-${u.phase}-${u.courantId}-${u.journal[0]?.n}`, u.restant);
  const n = u.joueurs.length;
  const nom = (id: string | null) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const courant = u.joueurs.find((j) => j.courant);
  const gageJetons = u.gages.find((g) => g.genre === 'jetons');
  const gageFinal = u.gages.find((g) => g.genre === 'recompense');
  const aSec = u.joueurs.filter((j) => j.rachat);
  const mode = u.variante === 'strip' ? ' · strip poker' : u.variante === 'gage' ? ' · variante gage' : '';

  return (
    <div className={css.racine}>
      <div className={css.console}>
        <div className={css.consoleHaut}>
          <h1>POKER</h1>
          <span>Main {u.numeroMain}{u.mainsMax ? `/${u.mainsMax}` : ''} · blinds {u.blinds.pb}/{u.blinds.gb}{mode}</span>
          {u.phase !== 'abattage' && u.phase !== 'fin' && <span className={`${css.timer}${reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s{courant ? ` · ${courant.pseudo}` : ''}</span>}
        </div>

        <div className={css.ovale}>
          {u.joueurs.map((j, i) => {
            const a = Math.PI / 2 + (2 * Math.PI * i) / n;
            return (
              <div key={j.id} className={`${css.siege}${j.courant ? ` ${css.courant}` : ''}`} style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 45 * Math.sin(a)}%`, opacity: j.elimine ? .45 : 1 }}>
                <b>
                  {j.donneur && <span className={pk.badge} title="Donneur">D</span>}
                  {j.petiteBlind && <span className={`${pk.badge} ${pk.sb}`}>SB</span>}
                  {j.grosseBlind && <span className={`${pk.badge} ${pk.bb}`}>BB</span>}
                  {j.ia ? '🤖 ' : ''}{j.pseudo}
                </b>
                {(j.reveles || j.cartes > 0) && (
                  <div className={pk.cartesSiege}>
                    {j.reveles ? j.reveles.map((c) => <CartePoker key={c} code={c} largeur={34} />) : Array.from({ length: j.cartes }, (_, k) => <CartePoker key={k} dos largeur={34} />)}
                  </div>
                )}
                <span className={pk.jetons}>🪙 {j.jetons}</span>
                {j.mise > 0 && <div><span className={pk.mise}>mise {j.mise}</span></div>}
                {j.elimine ? <div className={`${pk.etat} ${pk.elimine}`}>éliminé</div>
                  : j.rachat ? <div className={`${pk.etat} ${pk.tapis}`}>à sec</div>
                  : j.tapis ? <div className={`${pk.etat} ${pk.tapis}`}>tapis</div>
                  : j.couche ? <div className={`${pk.etat} ${pk.couche}`}>couché</div> : null}
                {u.variante === 'strip' && !j.elimine && <small>👕 {j.vetements}</small>}
              </div>
            );
          })}
          <div className={pk.centrePoker}>
            <span className={pk.phase}>{PHASES[u.phase]}</span>
            <div className={pk.tableau}>{Array.from({ length: 5 }, (_, i) => <CartePoker key={i} code={u.tableau[i]} largeur={86} />)}</div>
            <span className={pk.pot}>Pot : {u.pot} 🪙</span>
            {u.abattage && u.phase === 'abattage' && (
              <div className={pk.gagnants}>
                {u.abattage.pots.map((p, i) => (
                  <div key={i}><b>{p.gagnants.map((id) => nom(id)).join(' & ')}</b> {p.gagnants.length > 1 ? 'se partagent' : 'remporte'} {p.montant}{p.main ? ` · ${p.main}` : ''}</div>
                ))}
              </div>
            )}
            {u.phase === 'rachat' && u.variante === 'strip' && (
              <div className={pk.gagnants}><b>{aSec.map((j) => j.pseudo).join(', ')}</b> — à sec : un vêtement à vendre (+{u.valeurs.vetement} 🪙)</div>
            )}
          </div>
        </div>

        <div className={css.consoleBas}>
          <div className={css.fil}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
          <div className={css.scores}>{[...u.joueurs].sort((a, b) => b.jetons - a.jetons).map((j) => <span key={j.id}>{j.pseudo} · {j.jetons} 🪙</span>)}</div>
        </div>
      </div>

      {gageJetons && !u.fin && (
        <div className={css.voile} style={{ pointerEvents: 'none', alignItems: 'end' }} role="status">
          <div className={`${css.fenetre} ${css.gage}`} style={gageJetons.code ? { maxWidth: 'min(94vw, 980px)' } : undefined}>
            <h2>🎭 Gage pour {nom(gageJetons.pour)} · +{u.valeurs.gage} 🪙 à la clé</h2>
            {gageJetons.code ? <GageCarte code={gageJetons.code} variante="plein" /> : <div className={css.texte}>{gageJetons.texte}</div>}
          </div>
        </div>
      )}

      {u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={`${css.fenetre} ${gageFinal?.code ? pk.fenetreLarge : ''}`}>
            <h2>🏆 {u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.classement.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.jetons} 🪙</td></tr>)}</tbody></table>
            {u.recompense && !u.recompense.choisie && <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 {nom(u.recompense.gagnant)} choisit son gage…</div>}
            {gageFinal && (
              <>
                <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage choisi par {nom(u.recompense?.gagnant ?? null)} pour {nom(gageFinal.pour)}</div>
                {gageFinal.code ? <GageCarte code={gageFinal.code} variante="plein" /> : <div className={css.texte}>{gageFinal.texte}</div>}
                <div className={css.texte} style={{ opacity: .7, fontSize: '.85rem' }}>Le joueur concerné valide depuis son téléphone.</div>
              </>
            )}
            <button type="button" className={`${css.bouton} ${css.or}`} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
