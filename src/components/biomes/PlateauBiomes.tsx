'use client';
import type { VueConsole } from '@/lib/jeux/contract';
import type { DonneesConsoleB } from '@/lib/jeux/biomes/vues';
import { SEUIL_HARMONIE_EQUILIBRE } from '@/lib/jeux/biomes/regles';
import './observateur.css';
import { Mappemonde } from './Mappemonde';
import { useDecompte } from './decompte';

const PHASES = ['1 · Récolte', '2 · Marché', '3 · Expansion', '4 · Fin de tour'] as const;
const ORDRE = ['recolte', 'marche', 'expansion', 'fin'] as const;
const ICONES_ALEA = ['🌪️', '⚠️', '💔', '💥'];
const ICONES_CARTE = ['🏘️', '🚩', '⚔️', '🌿', '⛏️', '📦', '🌳', '🦌'];

/**
 * CONSOLE OBSERVATEUR d'« Éveil des Biomes » (maquette « console observateur, mode 100 % automatique »).
 * Un écran à regarder : aucun bouton. Le maître du jeu enchaîne phases, saisons et dérèglements ; les joueurs agissent sur leur téléphone.
 */
export function PlateauBiomes({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const bio = (vue.donnees as unknown as { bio: DonneesConsoleB }).bio;
  const reste = useDecompte(`${bio.temps.tour}-${bio.temps.phase}-${bio.temps.restant}`, bio.temps.restant);
  const e = bio.equilibre;
  const idx = ORDRE.indexOf(bio.temps.phase);
  const dernier = bio.recentes[0]?.joueur;
  const ev = bio.evenement;

  return (
    <div className="eldc">
      <div className="console-backdrop">
        <div className="console-shell">
          <header className="console-topbar">
            <div className="brand-block">
              <div className="brand-badge" aria-hidden="true">🎲</div>
              <div>
                <div className="brand-title">ELDORIA · CONSOLE AUTO</div>
                <div className="brand-sub">{bio.temps.saisonIcone} {bio.temps.saison} · Tour {bio.temps.tour}/{bio.temps.toursMax} · Phase {PHASES[idx].replace(' · ', ' : ')}</div>
              </div>
            </div>
            <div className="world-gauge-block">
              <div className="wg-head">
                <span>🌍 <strong>Équilibre Planétaire</strong> : <strong style={{ color: e >= 75 ? '#7ef0bc' : e >= 40 ? '#ffd374' : '#ff9d9d' }}>{e} %</strong></span>
                <span style={{ color: 'var(--gold-bright)', fontSize: '0.72rem', fontWeight: 700 }}>Seuil victoire ≥ {SEUIL_HARMONIE_EQUILIBRE} %</span>
              </div>
              <div className="wg-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={e}>
                <div className="wg-fill" style={{ width: `${e}%` }} />
                <div className="wg-marker" title="Seuil victoire 75 %" />
              </div>
              <div className="phase-stepper">
                {PHASES.map((p, i) => <span key={p} className={`phase-pill${i === idx ? ' active' : ''}`}>{p}</span>)}
              </div>
            </div>
            <div className="auto-status-box">
              <span className="pulse-dot" aria-hidden="true" />
              <span>Flux aléatoire actif · <strong>{Math.ceil(reste)} s</strong></span>
            </div>
          </header>

          <div className="console-grid">
            <aside className="left-col">
              <section className="panel">
                <div className="panel-title"><span>🛡️ Joueurs · PV &amp; Territoires</span><span style={{ color: 'var(--text-dim)' }}>Objectifs secrets</span></div>
                <div className="players-list">
                  {bio.joueurs.map((j) => {
                    const pct = Math.max(0, Math.min(100, Math.round((j.pv / j.pvMax) * 100)));
                    return (
                      <div key={j.id} className={`player-card${dernier === j.pseudo ? ' active-turn' : ''}`}>
                        <div className="pc-top">
                          <span className="pc-player-name">{j.ia ? '🤖 ' : ''}{j.pseudo}{j.pret ? ' ✓' : ''}</span>
                          <span className={`pc-people-badge${j.ia ? '' : ' human'}`}>{j.nom}</span>
                        </div>
                        <div className="hp-row">
                          <div className="hp-label-line"><span>❤️ Points de vie</span><strong style={{ color: pct <= 35 ? '#ff9d9d' : '#7ef0bc' }}>{j.pv} / {j.pvMax} PV</strong></div>
                          <div className="hp-bar-track"><div className={`hp-bar-fill${pct <= 35 ? ' low' : pct <= 65 ? ' mid' : ''}`} style={{ width: `${pct}%` }} /></div>
                        </div>
                        <div className="terr-list">
                          {j.terres.length === 0 && <div className="terr-item"><div className="terr-item-head"><span style={{ color: 'var(--text-muted)' }}>Aucun territoire conquis</span></div></div>}
                          {j.terres.map((t) => (
                            <div key={t.id} className="terr-item">
                              <div className="terr-item-head"><span>📍 {t.nom}</span><span style={{ color: 'var(--text-muted)', fontSize: '0.69rem' }}>{t.amenagements.length} aménag.</span></div>
                              <div className="terr-amenagements">
                                {t.amenagements.length ? t.amenagements.map((a) => <span key={a} className="am-pill">🌱 {a}</span>) : <span className="am-pill none">Aucun aménagement</span>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </aside>

            <main className="panel center-stage">
              <div className="panel-title" style={{ marginBottom: 0 }}><span>🗺️ Mappemonde 3D · Richesse &amp; Occupation</span><span style={{ color: 'var(--gold-bright)' }}>Synchronisé tables joueurs</span></div>
              <div className="map-legend">
                <div className="legend-group">
                  <span>🌀 <strong>Éolienne 3D</strong> : Énergie</span>
                  <span>🌱 <strong>Pousse</strong> : Terres fertiles</span>
                  <span>💧 <strong>Eau 3D</strong> : Hydrique</span>
                  <span>💎 <strong>Cristal 3D</strong> : Minerais</span>
                </div>
                <span style={{ color: 'var(--text-muted)' }}>{bio.territoires.filter((t) => !t.proprio).length} territoires libres</span>
              </div>
              <div className="map-box"><Mappemonde territoires={bio.territoires} etiquettes="tenus" /></div>
              <div className="played-cards-section">
                <div className="panel-title" style={{ marginBottom: 2 }}><span>🃏 Cartes récemment jouées sur la table</span><span style={{ color: 'var(--emerald)' }}>{bio.recentes.length} carte{bio.recentes.length > 1 ? 's' : ''} active{bio.recentes.length > 1 ? 's' : ''}</span></div>
                <div className="played-cards-grid">
                  {bio.recentes.length === 0 && <article className="played-card-tile"><div className="pct-title">Aucune carte jouée</div><div className="pct-effect">Les cartes posées par les peuples apparaîtront ici.</div></article>}
                  {bio.recentes.map((c, i) => (
                    <article key={c.n} className={`played-card-tile${i === 0 ? ' fresh' : ''}`}>
                      <div className="pct-top"><span className="pct-code">{c.code} · {c.type}</span><span className="pct-people">{c.joueur}</span></div>
                      <div className="pct-title">{c.nom}</div>
                      <div className="pct-effect">{c.texte.length > 150 ? `${c.texte.slice(0, 148)}…` : c.texte}</div>
                      <div className="pct-foot"><span>Tour {c.tour} · {c.peuple}</span><span>{i === 0 ? '✦ Récente' : 'En jeu'}</span></div>
                    </article>
                  ))}
                </div>
              </div>
            </main>

            <aside className="right-col">
              <section className="panel">
                <div className="panel-title"><span>🌪️ Événement aléatoire actif</span><span style={{ color: 'var(--amber)' }}>Auto-généré</span></div>
                <div className="random-event-banner">
                  <div className="reb-label">Événement aléatoire</div>
                  {ev ? (
                    <>
                      <div className="reb-title">{ev.titre} · {ev.biome}</div>
                      <div className="reb-desc">{ev.texte} Équilibre {ev.impact > 0 ? '+' : ''}{ev.impact} %{ev.pv.length ? ` · −1 PV : ${ev.pv.join(', ')}` : ''}.</div>
                    </>
                  ) : (
                    <>
                      <div className="reb-title">Aucun dérèglement pour l’instant</div>
                      <div className="reb-desc">Le maître du jeu en tire un à la fin de chaque tour ; plus l’Équilibre est bas, plus ils sont fréquents.</div>
                    </>
                  )}
                </div>
              </section>
              <section className="panel">
                <div className="panel-title"><span>🐫 Route de la Soie</span><span style={{ color: 'var(--gold-bright)' }}>{bio.marche.ouvert ? 'Ouvert' : 'Fermé'}</span></div>
                <div className="bio-ligne">{bio.marche.ouvert ? `${bio.marche.offres} offre${bio.marche.offres > 1 ? 's' : ''} · contre-offres ${bio.marche.revele ? 'révélées' : 'secrètes'}` : 'Le marché s’ouvre à la phase 2.'}</div>
              </section>
              <section className="panel">
                <div className="panel-title"><span>📡 Chronique automatique</span><span style={{ color: 'var(--cyan)' }}>Lecture seule</span></div>
                <div className="log-stream">
                  {bio.journal.slice(0, 10).map((l) => (
                    <div key={l.n} className={`log-entry ${ICONES_ALEA.includes(l.icone) ? 'rnd' : ICONES_CARTE.includes(l.icone) ? 'card' : ''}`}>
                      <div className="log-meta">Tour {l.tour}</div>
                      <div>{l.icone} {l.texte}</div>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>

      {bio.annonce && !bio.fin && (
        <div className="bio-voile" role="status" style={{ pointerEvents: 'none' }}>
          <div className={`bio-carte-annonce${bio.annonce.icone === '🌪️' ? ' alerte' : ''}`}>
            <div className="icone">{bio.annonce.icone}</div>
            <h2>{bio.annonce.titre}</h2>
            <p>{bio.annonce.texte}</p>
          </div>
        </div>
      )}
      {bio.fin && (
        <div className="bio-voile" role="alertdialog" aria-modal="true">
          <div className="bio-carte-annonce">
            <div className="icone">🏆</div>
            <h2>{bio.fin.titre}</h2>
            <p>{bio.fin.texte}</p>
          </div>
        </div>
      )}
    </div>
  );
}
