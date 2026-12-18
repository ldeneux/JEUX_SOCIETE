'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { RESSOURCES, TERRITOIRE_PAR_ID, type Ressource } from '@/lib/jeux/eldoria/monde';
import { imgPeuple } from '@/lib/jeux/eldoria/peuples';
import { SEUIL_HARMONIE_EQUILIBRE, SEUIL_HARMONIE_RENOUVELABLES, SEUIL_PROSPERITE } from '@/lib/jeux/biomes/regles';
import type { CarteVue, DonneesJoueurB, TerritoireVue } from '@/lib/jeux/biomes/vues';
import './hud.css';
import { ICONE_RES, NOM_RES, analyserCarte, conseils, estAmenagement, estForce, ficheTerritoire, peutPoser, sansCible } from './analyse';
import { Mappemonde } from './Mappemonde';
import { ICONE_TYPE, useDecompte } from './decompte';

interface Props { code: string; vue: VueJoueur; version: number; pseudos?: Record<string, string>; secondes?: number | null; pseudo?: string }
const PHASES = { recolte: 'Phase 1 : Récolte', marche: 'Phase 2 : Marché', expansion: 'Phase 3 : Expansion', fin: 'Phase 4 : Fin de tour' } as const;
const COULEUR_RES: Record<Ressource, string> = { eau: 'var(--cyan)', energie: 'var(--amber)', terres: 'var(--emerald)', minerais: '#c5b3f8' };

/**
 * Illustration de la carte : l'image officielle quand elle existe, sinon un cadre aux couleurs du type.
 * Clic sur la carte = version agrandie (l'image source fait 1024×1536 : on la voit à la taille réelle).
 */
export function ArtCarte({ c }: { c: CarteVue }) {
  // On retient le CODE de la carte dont l'image a échoué (et non un simple booléen) : en changeant de carte,
  // l'image de la nouvelle carte est réessayée au lieu de rester bloquée sur le cadre de secours.
  const [echec, setEchec] = useState<string | null>(null);
  const [zoom, setZoom] = useState(false);
  const sans = echec === c.code;
  useEffect(() => { setZoom(false); }, [c.code]);
  useEffect(() => {
    if (!zoom) return;
    const fermer = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoom(false); };
    window.addEventListener('keydown', fermer);
    return () => window.removeEventListener('keydown', fermer);
  }, [zoom]);
  const src = `/eldoria/cartes/${c.code}.webp`;
  if (!sans) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={c.code} src={src} alt={c.nom} decoding="async" title="Cliquer pour agrandir" onClick={() => setZoom(true)} onError={() => setEchec(c.code)} style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'zoom-in' }} />
        {zoom && createPortal(
          <div role="dialog" aria-label={`Carte ${c.nom} agrandie`} onClick={() => setZoom(false)} style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(4,8,14,0.92)', display: 'grid', placeItems: 'center', cursor: 'zoom-out', padding: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={c.nom} style={{ maxHeight: '94vh', maxWidth: '94vw', width: 'auto', height: 'auto', borderRadius: 18, boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }} />
          </div>,
          document.body,
        )}
      </>
    );
  }
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center', background: 'linear-gradient(160deg,#1c2a3e,#0b1220)', textAlign: 'center', padding: 12 }}>
      <div><div style={{ fontSize: '4rem' }}>{ICONE_TYPE[c.type] ?? '🃏'}</div><div style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>{c.type}</div><div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{c.peuple}</div></div>
    </div>
  );
}

/**
 * ÉCRAN JOUEUR d'« Éveil des Biomes » (maquette « HUD compact, table tactique 3D »).
 * Tout ce qui sert à jouer, planifier et réagir : Équilibre et objectifs, ressources, main, conseiller, carte, fiche du territoire,
 * actions, radar des rivaux (informations publiques seulement), marché de la Route de la Soie.
 */
export function BiomesJoueur({ code, vue, version }: Props) {
  const bio = (vue.donnees as unknown as { bio: DonneesJoueurB }).bio;
  const reste = useDecompte(version, bio.temps.restant);
  const fin = vue.ecran === 'fin' && !!bio.fin;
  const [onglet, setOnglet] = useState<'carte' | 'carteCarte'>('carte');
  const [carteCode, setCarteCode] = useState<string | null>(null);
  const [terrId, setTerrId] = useState<string>(() => bio.menaces[0]?.territoire ?? bio.territoires.find((t) => t.moi)?.id ?? bio.territoires.find((t) => !t.proprio && TERRITOIRE_PAR_ID[t.id].biome === bio.moi.biomeNatal)?.id ?? bio.territoires[0].id);
  const [modale, setModale] = useState<null | 'console' | 'rivaux' | 'mission'>(null);
  const [toast, setToast] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const vu = useRef(0);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 3400); return () => clearTimeout(t); }, [toast]);
  useEffect(() => { if (carteCode && !bio.main.some((c) => c.code === carteCode)) setCarteCode(null); }, [bio.main, carteCode]);
  useEffect(() => { if (modale === 'console') vu.current = bio.journal[0]?.n ?? 0; }, [modale, bio.journal]);

  const carte = bio.main.find((c) => c.code === carteCode) ?? null;
  const terr: TerritoireVue | null = bio.territoires.find((t) => t.id === terrId) ?? null;
  const pose = peutPoser(carte, terr, bio);
  const analyse = carte ? analyserCarte(carte) : null;
  const fiche = terr ? ficheTerritoire(terr, bio) : null;
  const advices = useMemo(() => conseils(bio, terr, carte), [bio, terr, carte]);
  const chef = useMemo(() => [...bio.rivaux].sort((a, b) => b.territoires - a.territoires)[0], [bio.rivaux]);
  const nonLus = bio.journal.filter((l) => l.n > vu.current).length;
  const valides = useMemo(() => {
    if (!carte || sansCible(carte)) return undefined;
    if (estForce(carte)) return new Set(bio.territoires.map((t) => t.id));
    return new Set(bio.territoires.filter((t) => t.moi && (carte.type !== 'Espèce' || t.reserve > 0)).map((t) => t.id));
  }, [carte, bio.territoires]);

  async function envoyer(id: string, valeur: Record<string, unknown>, ok: string) {
    if (envoi) return;
    setEnvoi(true);
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); setToast(ok); if (id === 'jouer') setCarteCode(null); } catch (e) { setToast(`⚠️ ${(e as Error).message}`); }
    setEnvoi(false);
  }
  const jouer = () => { if (carte) void envoyer('jouer', sansCible(carte) ? { carte: carte.code } : { carte: carte.code, territoire: terrId }, `✓ ${carte.nom} jouée${sansCible(carte) ? '' : ` · ${TERRITOIRE_PAR_ID[terrId].nom}`}`); };

  const e = bio.equilibre;
  const st = bio.moi.stats;
  const mission = vue.secrets[0];
  const phase = bio.temps.phase;

  return (
    <div className="eldh">
      <div className="table-backdrop">
        <div className="poker-shell">
          <header className="shmup-hud">
            <div className="hud-profile">
              <div className="hud-avatar" title={`Peuple ${bio.moi.nom}`} style={{ overflow: 'hidden', borderColor: bio.moi.couleur }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgPeuple(bio.moi.peuple)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="hud-profile-info">
                <div className="hud-player-row"><span className="hud-player-name">{bio.moi.nom.toUpperCase()}</span><span className="hud-tag">JOUEUR</span></div>
                <span className="hud-phase-sub">{bio.temps.saisonIcone} {bio.temps.saison} · Tour {bio.temps.tour}/{bio.temps.toursMax} · {PHASES[phase]}</span>
              </div>
            </div>

            <div className="hud-vitals">
              <div className="life-bar-header">
                <span className="life-label">🌍 Équilibre Planétaire : <strong>{e} %</strong></span>
                <span style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>Seuil victoire ≥ {SEUIL_HARMONIE_EQUILIBRE} %</span>
              </div>
              <div className="life-track" title="Jauge d'Équilibre planétaire (objectif 75 %)">
                <div className="life-fill" style={{ width: `${e}%`, ...(e < 35 ? { background: 'linear-gradient(90deg,#b91c1c,#ef4444)' } : e < 60 ? { background: 'linear-gradient(90deg,#d97706,#fbbf24)' } : {}) }} />
                <div className="life-target-marker" title="Objectif 75 %" />
              </div>
              <div className="hud-objectives-strip">
                <span className="obj-chip">🚩 Territoires : <strong>{st.territoires}/{SEUIL_PROSPERITE}</strong></span>
                <span className="obj-chip">🌱 Aménagements : <strong>{st.renouvelables}/{SEUIL_HARMONIE_RENOUVELABLES}</strong></span>
                <span className="obj-chip">❤️ PV : <strong>{bio.moi.pv}/{bio.moi.pvMax}</strong></span>
                {bio.menaces.length > 0 && <span className="obj-chip" style={{ borderColor: 'var(--crimson)' }}>⚠️ Menaces : <strong>{bio.menaces.length}</strong></span>}
                <button type="button" className="btn btn-outline-gold" style={{ padding: '2px 8px', fontSize: '0.72rem' }} onClick={() => setModale('mission')}>📜 Mission</button>
              </div>
            </div>

            <div className="hud-resources" aria-label="Réserve de ressources">
              {RESSOURCES.map((r) => <span key={r.cle} className="res-pill" title={r.nom}>{r.icone} <span style={{ color: COULEUR_RES[r.cle] }}>{bio.moi.ressources[r.cle]}</span></span>)}
            </div>

            <div className="hud-actions">
              <div className="timer-chip" title="Temps restant pour la phase"><span>⏱</span><span>{Math.ceil(reste)} s</span></div>
              <button type="button" className="btn btn-outline-gold" onClick={() => setModale('console')}><span>📡 Console</span>{nonLus > 0 && <span className="notif-badge">{nonLus}</span>}</button>
              <button type="button" className="btn" onClick={() => setModale('rivaux')}><span>👥 Rivaux</span></button>
            </div>
          </header>

          <div className="main-grid">
            <aside className="left-rail">
              <section className="panel hand-panel">
                <div className="panel-title">
                  <span>🃏 Main ({bio.main.length}/{bio.maxMain}) · Pioche {bio.pioche}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span className={`hand-limit-pill${bio.main.length >= bio.maxMain ? ' full' : ''}`}>{bio.main.length >= bio.maxMain ? `Pleine (${bio.maxMain}/${bio.maxMain})` : `Max ${bio.maxMain}`}</span></div>
                </div>
                <div className="hand-stack">
                  {bio.main.length === 0 && <div style={{ padding: 8, color: 'var(--text-muted)', fontSize: '0.8rem' }}>Main vide : deux cartes sont piochées au début de chaque tour.</div>}
                  {bio.main.map((c) => (
                    <button key={c.code} type="button" className={`hand-card-btn${carteCode === c.code ? ' selected' : ''}`} style={c.jouable ? undefined : { opacity: 0.6 }}
                      onClick={() => { setCarteCode(c.code); setOnglet('carteCarte'); }}>
                      <div className="hc-top"><span className="hc-code">{c.code} · {c.type}</span><span>{carteCode === c.code ? '★ Active' : 'Inspecter'}</span></div>
                      <div className="hc-name">{ICONE_TYPE[c.type] ?? '🃏'} {c.nom}</div>
                      <div className="hc-footer"><span>Coût : {c.cout}</span><span>{c.pression !== null ? `⚔ ${c.pression} · 🛡 ${c.resilience}` : c.impact ? `🌍 ${c.impact > 0 ? '+' : ''}${c.impact}` : c.famille ?? ''}</span></div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="panel coach-panel">
                <div className="panel-title"><span>🧭 Conseils &amp; Réaction</span><span className="coach-tag">Tour {bio.temps.tour}</span></div>
                <ul className="coach-list">
                  {advices.map((a, i) => <li key={i} className={`coach-item ${a.cls}`}><div className="coach-item-head">{a.tete}</div><div>{a.texte}</div></li>)}
                </ul>
              </section>
            </aside>

            <main className="center-table">
              <div className="stage-switcher">
                <div className="switch-tabs" role="tablist" aria-label="Affichage principal de la table">
                  <button type="button" role="tab" aria-selected={onglet === 'carte'} className={`switch-tab${onglet === 'carte' ? ' active' : ''}`} onClick={() => setOnglet('carte')}><span>🗺️ Mappemonde 3D</span></button>
                  <button type="button" role="tab" aria-selected={onglet === 'carteCarte'} className={`switch-tab${onglet === 'carteCarte' ? ' active' : ''}`} onClick={() => setOnglet('carteCarte')}><span>🃏 Carte mise en avant</span></button>
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Vue : <strong style={{ color: 'var(--gold-bright)' }}>{onglet === 'carte' ? 'Mappemonde 3D' : 'Carte mise en avant'}</strong></span>
              </div>

              <section className={`stage-box${onglet === 'carte' ? ' active' : ''}`} aria-label="Mappemonde 3D d'Eldoria">
                <div className="map-legend-bar">
                  <div className="map-legend-items">
                    <span className="legend-item">🌀 <strong>Éolienne</strong> : énergie</span>
                    <span className="legend-item">💧 <strong>Eau</strong> · 🌱 <strong>Terres</strong> · 💎 <strong>Minerais</strong></span>
                  </div>
                  <span style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>Touchez un territoire pour le détail</span>
                </div>
                <div className="map-frame">
                  <Mappemonde territoires={bio.territoires} selection={terrId} onSelect={(id) => setTerrId(id)} valides={valides} interactive etiquettes="tenus" />
                </div>
                {fiche && (
                  <div className="territory-inspector">
                    <div className="ti-header">
                      <div className="ti-title-group">
                        <span className="ti-name">📍 {fiche.nom}</span>
                        <span className={`ti-owner-badge ${fiche.type === 'mine' ? 'mine' : fiche.type === 'enemy' ? 'enemy' : ''}`}>Appartient à : {fiche.proprietaire}</span>
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{fiche.biome} · {fiche.ressource}</span>
                      </div>
                      {carte && <button type="button" className="btn btn-outline-gold" style={{ padding: '4px 9px', fontSize: '0.74rem' }} onClick={() => setOnglet('carteCarte')}><span>🃏 Voir carte sélectionnée →</span></button>}
                    </div>
                    <div className="ti-grid">
                      <div className="ti-card">
                        <div className="ti-card-label">🏗️ Ce qu&apos;il y a sur ce territoire</div>
                        <div className="ti-structures-list">{fiche.structures.map((s, i) => <span key={i} className={`struct-pill${s.danger ? ' danger' : ''}`}>{s.danger ? '⚠️ ' : '• '}{s.nom}</span>)}</div>
                      </div>
                      <div className="ti-card">
                        <div className="ti-card-label">{fiche.actionTitre}</div>
                        <div style={{ color: 'var(--text-main)', lineHeight: 1.42 }}>{fiche.actionTexte}</div>
                      </div>
                    </div>
                    <div className={`ti-verdict ${fiche.niveau}`}>
                      <div><strong>Conclusion pour vous :</strong> {fiche.conclusion}</div>
                      <span className="interest-pill">{fiche.niveauLibelle}</span>
                    </div>
                  </div>
                )}
              </section>

              <section className={`stage-box${onglet === 'carteCarte' ? ' active' : ''}`} aria-label="Carte mise en avant et analyse stratégique">
                {carte && analyse ? (
                  <div className="featured-layout">
                    <div className="card-visual-column">
                      <div className="card-art-frame"><ArtCarte c={carte} /></div>
                      <button type="button" className="btn" style={{ width: '100%', maxWidth: 240 }} onClick={() => setOnglet('carte')}><span>🗺️ Revenir à la mappemonde</span></button>
                    </div>
                    <div className="card-details-column">
                      <div className="card-top-meta"><span className="card-code-tag">{carte.code} · {carte.peuple.toUpperCase()}</span><span className="card-type-tag">{carte.type.toUpperCase()}{carte.famille ? ` · ${carte.famille}` : ''}</span></div>
                      <h2 className="featured-title">{carte.nom}</h2>
                      <div className="featured-effect">{carte.texte}</div>
                      <div className="stats-strip">
                        <span className="stat-pill">Coût : <strong>{carte.cout} ressource{carte.cout > 1 ? 's' : ''}</strong></span>
                        {carte.pression !== null && <span className="stat-pill">⚔ Pression : <strong>{carte.pression}</strong></span>}
                        {carte.resilience !== null && <span className="stat-pill">🛡 Résilience : <strong>{carte.resilience}</strong></span>}
                        <span className="stat-pill">🌍 Équilibre : <strong>{carte.impact > 0 ? '+' : ''}{carte.impact} %</strong></span>
                      </div>
                      <div className="strategy-box"><div className="strategy-box-title">🎯 Intérêt stratégique — À quoi ça sert de la jouer</div><p>{analyse.strategie}</p></div>
                      <div className="sw-grid">
                        <div className="strengths-box"><h4>Forces de la carte</h4><ul className="sw-list">{analyse.forces.map((f, i) => <li key={i}>{f}</li>)}</ul></div>
                        <div className="weaknesses-box"><h4>Faiblesses &amp; Risques encourus</h4><ul className="sw-list">{analyse.faiblesses.map((f, i) => <li key={i}>{f}</li>)}</ul></div>
                      </div>
                      <div className="featured-actions">
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                          <button type="button" className="btn btn-emerald" disabled={envoi || !pose.ok} onClick={jouer}><span>✦ {sansCible(carte) ? 'Jouer cette carte' : `${pose.verbe} · ${terr ? TERRITOIRE_PAR_ID[terrId].nom : '…'}`}</span></button>
                        </div>
                        <span className="discard-note">{pose.raison}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: 18, color: 'var(--text-muted)' }}>Aucune carte sélectionnée. Touchez une carte de votre main pour la voir en grand, analyser ses forces et ses risques, puis la jouer.</div>
                )}
              </section>
            </main>

            <aside className="right-rail">
              <section className="panel">
                <div className="panel-title"><span>Expansion &amp; Actions</span><span style={{ color: 'var(--gold)' }}>{PHASES[phase]}</span></div>
                <div className="target-box">
                  {terr && fiche ? (
                    <>
                      <div className="target-name">🎯 Cible : {fiche.nom}</div>
                      <div className="target-meta">Propriétaire : <strong>{fiche.proprietaire}</strong> · <strong>{fiche.ressource}</strong></div>
                      {carte && <div className="target-meta">Carte : <strong>{carte.nom}</strong> · coût <strong>{carte.cout}</strong></div>}
                      <div className="target-meta" style={{ marginTop: 3, color: pose.ok ? '#6ce0ae' : '#ff9b9b' }}>{pose.raison}</div>
                    </>
                  ) : <div className="target-meta">Touchez un territoire sur la carte.</div>}
                </div>
                <div className="action-stack">
                  <button type="button" className="btn btn-gold action-btn" disabled={envoi || !carte || !estForce(carte) || !pose.ok} onClick={jouer}>
                    <span>🚩 {carte && estForce(carte) ? `${pose.verbe} (${terr ? TERRITOIRE_PAR_ID[terrId].nom : 'cible'})` : 'Étendre vers la cible (carte Communauté / Guide)'}</span>
                  </button>
                  <button type="button" className="btn action-btn" disabled={envoi || !carte || !estAmenagement(carte) || !pose.ok} onClick={jouer}>
                    <span>🌿 {carte && estAmenagement(carte) ? `${pose.verbe} · ${carte.nom}` : 'Aménager (carte Aménagement / Réserve / Espèce)'}</span>
                  </button>
                  <button type="button" className="btn action-btn" disabled={envoi || !carte || !sansCible(carte) || !pose.ok} onClick={jouer}>
                    <span>📦 {carte && sansCible(carte) ? `Jouer ${carte.nom}` : 'Ressource (carte Ressource)'}</span>
                  </button>
                  {(phase === 'marche' || phase === 'expansion') && (
                    <button type="button" className="btn btn-emerald end-phase-btn" disabled={envoi || bio.moi.pret} onClick={() => void envoyer('pret', {}, '✓ Vous avez fini : en attente des autres')}>
                      <span>{bio.moi.pret ? '✓ En attente des autres joueurs' : '⏭ J\'ai fini : passer à la suite'}</span>
                    </button>
                  )}
                </div>
              </section>

              {phase === 'marche' && (
                <section className="panel">
                  <div className="panel-title"><span>🐫 Marché de la Route de la Soie</span><span style={{ color: 'var(--gold)' }}>{bio.marche.revele ? 'Contre-offres révélées' : 'Contre-offres secrètes'}</span></div>
                  <div className="peoples-list">
                    {bio.marche.mienne ? (
                      <div className="people-row">
                        <div className="people-top"><span className="people-name">Ton offre : 1 {ICONE_RES[bio.marche.mienne.donne]} {NOM_RES[bio.marche.mienne.donne]}</span></div>
                        {!bio.marche.revele ? <div className="people-last-move">↳ {bio.marche.mienne.nbContres} contre-offre{bio.marche.mienne.nbContres > 1 ? 's' : ''} reçue{bio.marche.mienne.nbContres > 1 ? 's' : ''} (révélées à mi-phase)</div>
                          : bio.marche.mienne.contres.length ? bio.marche.mienne.contres.map((c) => (
                            <button key={c.avec} type="button" className="btn btn-gold" style={{ marginTop: 4 }} disabled={envoi} onClick={() => void envoyer('accepter', { offre: bio.marche.mienne!.id, avec: c.avec }, '✓ Échange conclu')}>
                              {c.nom} te donne 1 {ICONE_RES[c.donne]} — Accepter
                            </button>)) : <div className="people-last-move">↳ Aucune contre-offre.</div>}
                      </div>
                    ) : (
                      <div className="people-row">
                        <div className="people-top"><span className="people-name">Proposer 1 ressource</span></div>
                        <div className="bio-choix">{RESSOURCES.map((r) => <button key={r.cle} type="button" className="btn" disabled={envoi || bio.moi.ressources[r.cle] < 1} onClick={() => void envoyer('offrir', { donne: r.cle }, `✓ Offre : 1 ${r.nom}`)}>{r.icone}</button>)}</div>
                      </div>
                    )}
                    {bio.marche.autres.map((o) => (
                      <div key={o.id} className="people-row">
                        <div className="people-top"><span className="people-name" style={{ color: o.deCouleur }}>{o.deNom}</span><span className="people-stat">offre 1 {ICONE_RES[o.donne]}</span></div>
                        {o.monContre ? <div className="people-last-move">↳ Ta contre-offre secrète : 1 {ICONE_RES[o.monContre]}</div> : (
                          <div className="bio-choix">{RESSOURCES.filter((r) => r.cle !== o.donne).map((r) => <button key={r.cle} type="button" className="btn" disabled={envoi || bio.moi.ressources[r.cle] < 1} onClick={() => void envoyer('contrer', { offre: o.id, donne: r.cle }, `✓ Contre-offre secrète : 1 ${r.nom}`)}>{r.icone}</button>)}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section className="panel">
                <div className="panel-title"><span>Radar Adversaires</span><button type="button" className="btn" style={{ padding: '2px 7px', fontSize: '0.7rem' }} onClick={() => setModale('rivaux')}>Détails</button></div>
                <div className="peoples-list">
                  {bio.rivaux.map((r) => (
                    <div key={r.id} className={`people-row${chef?.id === r.id && r.territoires > 0 ? ' leader' : ''}`}>
                      <div className="people-top"><span className="people-name" style={{ color: r.couleur }}>{r.nom} {chef?.id === r.id && r.territoires > 0 ? '· En tête' : ''}</span><span className="people-stat">🚩 {r.territoires}/{SEUIL_PROSPERITE} · ❤️ {r.pv} · 🌱 {r.renouvelables}</span></div>
                      <div className="people-last-move">↳ {r.derniere ?? 'pas encore joué'}</div>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>

      <div className={`modal-backdrop${modale === 'console' ? ' open' : ''}`} role="dialog" aria-modal="true" onClick={() => setModale(null)}>
        <div className="modal-card" onClick={(ev) => ev.stopPropagation()}>
          <div className="modal-head"><h3 className="modal-title">📡 Console &amp; Journal du monde</h3><button type="button" className="modal-close" aria-label="Fermer" onClick={() => setModale(null)}>✕</button></div>
          <div className="feed-list">{bio.journal.map((l) => <div key={l.n} className="feed-item"><div className="feed-time">Tour {l.tour}</div><div>{l.icone} {l.texte}</div></div>)}</div>
        </div>
      </div>
      <div className={`modal-backdrop${modale === 'rivaux' ? ' open' : ''}`} role="dialog" aria-modal="true" onClick={() => setModale(null)}>
        <div className="modal-card" onClick={(ev) => ev.stopPropagation()}>
          <div className="modal-head"><h3 className="modal-title">👥 Évolution &amp; Actions récentes des adversaires</h3><button type="button" className="modal-close" aria-label="Fermer" onClick={() => setModale(null)}>✕</button></div>
          <div className="feed-list">
            {bio.rivaux.map((r) => <div key={r.id} className="feed-item"><div className="feed-time">{r.nom.toUpperCase()} · PV {r.pv}/{r.pvMax} · AMÉNAGEMENTS {r.renouvelables} renouvelables{r.extractifs ? ` · ${r.extractifs} extractifs` : ''}</div><div>Territoires : <strong>{r.territoires}/{SEUIL_PROSPERITE}</strong> · <strong>{r.derniere ?? 'pas encore joué'}</strong></div></div>)}
            {bio.recentes.map((c) => <div key={c.n} className="feed-item"><div className="feed-time">CARTE JOUÉE · {c.peuple.toUpperCase()} · TOUR {c.tour}</div><div><strong>{c.nom}</strong> ({c.type}) — {c.texte.length > 120 ? `${c.texte.slice(0, 118)}…` : c.texte}</div></div>)}
            {bio.evenement && <div className="feed-item"><div className="feed-time">DERNIER DÉRÈGLEMENT · TOUR {bio.evenement.tour}</div><div><strong>{bio.evenement.titre}</strong> · {bio.evenement.biome} · Équilibre {bio.evenement.impact > 0 ? '+' : ''}{bio.evenement.impact} %</div></div>}
          </div>
        </div>
      </div>
      <div className={`modal-backdrop${modale === 'mission' ? ' open' : ''}`} role="dialog" aria-modal="true" onClick={() => setModale(null)}>
        <div className="modal-card" onClick={(ev) => ev.stopPropagation()}>
          <div className="modal-head"><h3 className="modal-title">📜 Mission — Peuple {bio.moi.nom}</h3><button type="button" className="modal-close" aria-label="Fermer" onClick={() => setModale(null)}>✕</button></div>
          <div className="feed-list">
            <div className="feed-item"><div className="feed-time">{mission?.libelle.replace('Mission · ', 'MISSION · ').toUpperCase()}</div>{mission?.valeur} <em style={{ color: 'var(--text-muted)' }}>(mission narrative : elle ne change pas la victoire.)</em></div>
            <div className="feed-item"><div className="feed-time">OBJECTIF PRINCIPAL</div>Contrôler <strong>{SEUIL_PROSPERITE} territoires</strong> (Prospérité) <em>et</em> atteindre <strong>{SEUIL_HARMONIE_EQUILIBRE} % d&apos;Équilibre</strong> avec <strong>{SEUIL_HARMONIE_RENOUVELABLES} aménagements renouvelables</strong> (Harmonie).</div>
            <div className="feed-item"><div className="feed-time">RÈGLE DE MAIN</div>Votre main est plafonnée à <strong>{bio.maxMain} cartes</strong> ; deux cartes sont piochées au début de chaque tour.</div>
          </div>
        </div>
      </div>

      {fin && bio.fin && (
        <div className="modal-backdrop open" role="alertdialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-head"><h3 className="modal-title">{bio.fin.gagnant ? '🏆 Victoire !' : bio.fin.titre}</h3></div>
            <div className="feed-list"><div className="feed-item">{bio.fin.gagnant && <div className="feed-time">{bio.fin.titre}</div>}{bio.fin.texte}</div></div>
          </div>
        </div>
      )}
      <div className={`toast-banner${toast ? ' show' : ''}`} role="status">{toast}</div>
    </div>
  );
}
