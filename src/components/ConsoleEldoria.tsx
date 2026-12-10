'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  conditionActuelle, creerPartie, forceTerritoire, reduire, restaurer, statsJoueur,
  type ActionC, type Amenagement, type CarteJouee, type EtatC, type JoueurC,
} from '@/lib/jeux/eldoria/console';
import {
  BIOMES, HAUTEUR_CARTE, LARGEUR_CARTE, PEUPLES_CONSOLE, PHASES, RESSOURCES, SAISONS, TERRITOIRES, TERRITOIRE_DU_PAYS, TERRITOIRE_PAR_ID, TOURS_PAR_SAISON,
  libelleCondition, type Ressource,
} from '@/lib/jeux/eldoria/monde';
import { imgPeuple } from '@/lib/jeux/eldoria/peuples';

/** Données de la mappemonde (public/eldoria/mappemonde.json) : pays projetés + routes commerciales. */
export interface DonneesCarte { largeur: number; hauteur: number; pays: { code: string; nom: string; d: string }[]; routes: number[][] }

/** Cartes d'exemple dont l'image est fournie (public/eldoria/cartes/<code>.webp). */
const CARTES_AVEC_IMAGE = new Set(['H24', 'H68', 'M19', 'R5']);
const ICONE_TYPE: Record<string, string> = { Communauté: '🏘️', Aménagement: '🏗️', Stratégie: '♟️', Ressource: '📦', Dérèglement: '🌪️', Guide: '🧭', Spécialité: '✨', Traité: '🤝', Innovation: '💡', Événement: '🎲', Défi: '🎯', Sommet: '⛰️', Mission: '🎯' };

type CarteCatalogue = [string, string, string | null, string, string | null, number | null, number | null, number | null, number | null, string];

// ------------------------------------------------------------------------------------------------------------------------------
// Mappemonde : se colorise selon les possessions réelles
// ------------------------------------------------------------------------------------------------------------------------------

function Mappemonde({ donnees, etat, onSelect }: { donnees: DonneesCarte | null; etat: EtatC; onSelect: (id: string) => void }) {
  const [survol, setSurvol] = useState<string | null>(null);
  const parTerritoire = useMemo(() => new Map(etat.territoires.map((t) => [t.id, t])), [etat.territoires]);
  const couleurDe = (id: string) => {
    const t = parTerritoire.get(id);
    if (t && t.proprietaire !== null) return { fond: etat.joueurs[t.proprietaire].couleur, opacite: 0.72 };
    return { fond: BIOMES[TERRITOIRE_PAR_ID[id].biome].couleur, opacite: 0.26 };
  };
  if (!donnees) return <div className="el-carte-attente">Chargement de la mappemonde…</div>;
  return (
    <svg className="el-svg" viewBox={`0 0 ${LARGEUR_CARTE} ${HAUTEUR_CARTE}`} role="img" aria-label="Mappemonde d’Eldoria : les 24 territoires colorés selon leur propriétaire">
      <defs>
        <radialGradient id="el-ocean" cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor="#12304d" /><stop offset="100%" stopColor="#050b14" /></radialGradient>
        <pattern id="el-grille" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#ffffff" strokeOpacity=".05" strokeWidth="1" /></pattern>
        <filter id="el-lueur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <rect width={LARGEUR_CARTE} height={HAUTEUR_CARTE} fill="url(#el-ocean)" />
      <rect width={LARGEUR_CARTE} height={HAUTEUR_CARTE} fill="url(#el-grille)" />
      {/* Terres hors territoires : fond neutre */}
      <g>
        {donnees.pays.filter((p) => !TERRITOIRE_DU_PAYS[p.code]).map((p) => <path key={p.code} d={p.d} className="el-pays-neutre" />)}
      </g>
      {/* Les 24 territoires, colorés selon le propriétaire (ou le biome s'ils sont neutres) */}
      <g>
        {donnees.pays.filter((p) => TERRITOIRE_DU_PAYS[p.code]).map((p) => {
          const id = TERRITOIRE_DU_PAYS[p.code];
          const c = couleurDe(id);
          const choisi = etat.selection === id;
          return (
            <path key={p.code} d={p.d} fill={c.fond} fillOpacity={survol === id ? Math.min(0.95, c.opacite + 0.2) : c.opacite}
              className={`el-pays${choisi ? ' choisi' : ''}`} onClick={() => onSelect(id)} onMouseEnter={() => setSurvol(id)} onMouseLeave={() => setSurvol(null)}>
              <title>{`${TERRITOIRE_PAR_ID[id].nom} — ${p.nom}`}</title>
            </path>
          );
        })}
      </g>
      {/* Routes commerciales (Route de la Soie) */}
      <g className="el-routes">{donnees.routes.map((r, i) => <line key={i} x1={r[0]} y1={r[1]} x2={r[2]} y2={r[3]} />)}</g>
      {/* Pions : nombre de communautés, aménagement, nom */}
      <g>
        {TERRITOIRES.map((def) => {
          const t = parTerritoire.get(def.id)!;
          const proprio = t.proprietaire !== null ? etat.joueurs[t.proprietaire] : null;
          const choisi = etat.selection === def.id;
          const [x, y] = def.ancre;
          return (
            <g key={def.id} transform={`translate(${x} ${y})`} className="el-pion" onClick={() => onSelect(def.id)}>
              {choisi && <circle r="22" className="el-halo" />}
              <circle r="12.5" fill={proprio ? proprio.couleur : '#0b1220'} stroke={choisi ? '#fff' : proprio ? '#0b1220' : '#94a3b8'} strokeWidth={choisi ? 3 : 1.6} />
              <text className="el-pion-nb" y="4.5" textAnchor="middle">{t.proprietaire !== null ? t.communautes : '·'}</text>
              {t.amenagement !== 'none' && <text className="el-pion-dev" x="13" y="-9">{t.amenagement === 'renewable' ? '🌿' : '⛏️'}</text>}
              <text className="el-pion-nom" y="27" textAnchor="middle">{def.nom.length > 16 ? `${def.nom.slice(0, 15)}…` : def.nom}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

// ------------------------------------------------------------------------------------------------------------------------------
// Inspecteur de territoire
// ------------------------------------------------------------------------------------------------------------------------------

function Inspecteur({ etat, agir, ouvrirCarte }: { etat: EtatC; agir: (a: ActionC) => void; ouvrirCarte: (c: CarteJouee) => void }) {
  const def = TERRITOIRE_PAR_ID[etat.selection];
  const t = etat.territoires.find((x) => x.id === etat.selection)!;
  const biome = BIOMES[def.biome];
  const proprio = t.proprietaire !== null ? etat.joueurs[t.proprietaire] : null;
  const force = forceTerritoire(etat, def.id);
  const cond = conditionActuelle(etat, def.id);
  return (
    <section className="el-bloc el-inspecteur" style={{ ['--accent' as string]: biome.accent }}>
      <header>
        <span className="el-biome">{biome.icone} {biome.libelle}</span>
        <h3>{def.nom}</h3>
        <small>{def.ressource} · produit {RESSOURCES.find((r) => r.cle === def.res)?.icone} {RESSOURCES.find((r) => r.cle === def.res)?.nom}</small>
      </header>
      <div className="el-saisons">
        {SAISONS.map((s, i) => (
          <div key={s.id} className={`el-saison-case${i === etat.saisonIdx ? ' actuelle' : ''}`} title={libelleCondition(def.saisons[i])}>
            <span>{s.icone}</span><b>{def.saisons[i]}</b>
          </div>
        ))}
      </div>
      <p className="el-condition">Maintenant : <b>{libelleCondition(cond)}</b></p>
      <div className="el-rang">
        <span className="el-etiq">Propriétaire</span>
        <div className="el-puces">
          <button type="button" className={`el-puce${t.proprietaire === null ? ' on' : ''}`} onClick={() => agir({ type: 'attribuer', id: def.id, joueur: null })}>⚪ Neutre</button>
          {etat.joueurs.map((j) => (
            <button key={j.id} type="button" className={`el-puce${t.proprietaire === j.id ? ' on' : ''}`} style={{ ['--c' as string]: j.couleur }} onClick={() => agir({ type: 'attribuer', id: def.id, joueur: j.id })}>
              <i />{j.nom}
            </button>
          ))}
        </div>
      </div>
      <div className="el-rang">
        <span className="el-etiq">Communautés</span>
        <div className="el-compteur">
          <button type="button" onClick={() => agir({ type: 'communautes', id: def.id, delta: -1 })} aria-label="Retirer une communauté">−</button>
          <b>{t.communautes}</b>
          <button type="button" onClick={() => agir({ type: 'communautes', id: def.id, delta: 1 })} aria-label="Ajouter une communauté">+</button>
        </div>
        <span className="el-etiq">Aménagement</span>
        <div className="el-puces">
          {([['none', '—'], ['renewable', '🌿 Renouvelable'], ['extractive', '⛏️ Extractif']] as [Amenagement, string][]).map(([k, l]) => (
            <button key={k} type="button" className={`el-puce${t.amenagement === k ? ' on' : ''}`} onClick={() => agir({ type: 'amenager', id: def.id, amenagement: k })}>{l}</button>
          ))}
        </div>
      </div>
      <button type="button" className="el-btn el-btn-or" onClick={() => agir({ type: 'recolter', id: def.id })}>🌾 Récolter ici</button>
      <div className={`el-forces${force.menace ? ' menace' : ''}`}>
        <div><span>🛡 Défense</span><b>{force.defense}</b></div>
        <div><span>⚔ Pression adverse</span><b>{force.attaque}</b></div>
        {force.menace && <p>⚠️ La pression adverse dépasse la défense : territoire menacé.</p>}
        {force.attaquants.map((a) => <small key={a.joueur}><i style={{ background: etat.joueurs[a.joueur].couleur }} />{etat.joueurs[a.joueur].nom} : {a.pression}</small>)}
      </div>
      {proprio === null && <p className="el-astuce">Territoire neutre : attribuez-le à un peuple pour le faire vivre.</p>}
      {force.cartes.length > 0 && (
        <div className="el-mini-cartes">
          {force.cartes.slice(0, 6).map((c) => (
            <button key={c.n} type="button" className="el-mini" style={{ ['--c' as string]: etat.joueurs[c.joueur].couleur }} onClick={() => ouvrirCarte(c)} title={c.texte}>
              {ICONE_TYPE[c.type] ?? '🃏'} {c.nom}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

// ------------------------------------------------------------------------------------------------------------------------------
// Cartes jouées
// ------------------------------------------------------------------------------------------------------------------------------

function TuileCarte({ c, joueur, grande, onClick }: { c: CarteJouee; joueur: JoueurC; grande?: boolean; onClick?: () => void }) {
  const [sansImage, setSansImage] = useState(false);
  const avecImage = CARTES_AVEC_IMAGE.has(c.code) && !sansImage;
  return (
    <button type="button" className={`el-tuile${grande ? ' grande' : ''}${avecImage ? ' image' : ''}`} style={{ ['--c' as string]: joueur.couleur }} onClick={onClick}>
      {avecImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/eldoria/cartes/${c.code}.webp`} alt={c.nom} onError={() => setSansImage(true)} />
      ) : (
        <>
          <span className="el-tuile-type">{ICONE_TYPE[c.type] ?? '🃏'} {c.type}</span>
          <b>{c.nom}</b>
          <small>{c.famille ?? ''}</small>
          <span className="el-tuile-stats">
            {c.cout !== null && <em title="Coût">💰 {c.cout}</em>}
            {c.pression !== null && <em title="Pression (attaque)">⚔ {c.pression}</em>}
            {c.resilience !== null && <em title="Résilience (défense)">🛡 {c.resilience}</em>}
            {c.impact ? <em title="Impact sur l’Équilibre">🌍 {c.impact > 0 ? '+' : ''}{c.impact}</em> : null}
          </span>
        </>
      )}
      <span className="el-tuile-joueur"><i />{joueur.nom}{c.territoire ? ` · ${TERRITOIRE_PAR_ID[c.territoire].nom}` : ''}</span>
    </button>
  );
}

function CartesJouees({ etat, ouvrir, jouer, ouvrirCarte }: { etat: EtatC; ouvrir: () => void; jouer: boolean; ouvrirCarte: (c: CarteJouee) => void }) {
  return (
    <section className="el-bloc el-cartes">
      <header><h3>🃏 Cartes jouées</h3><button type="button" className="el-btn" onClick={ouvrir} disabled={!jouer}>+ Jouer une carte</button></header>
      {etat.cartes.length === 0 ? <p className="el-astuce">Aucune carte pour l’instant. Enregistrez ici chaque carte posée sur la table.</p> : (
        <div className="el-tuiles">
          {etat.cartes.slice(0, 8).map((c) => <TuileCarte key={c.n} c={c} joueur={etat.joueurs[c.joueur]} onClick={() => ouvrirCarte(c)} />)}
        </div>
      )}
    </section>
  );
}

function SelecteurCarte({ etat, fermer, agir }: { etat: EtatC; fermer: () => void; agir: (a: ActionC) => void }) {
  const [joueur, setJoueur] = useState(etat.joueurActif);
  const [catalogue, setCatalogue] = useState<{ peuples: Record<string, CarteCatalogue[]>; communes: CarteCatalogue[] } | null>(null);
  const [type, setType] = useState('Tous');
  const [recherche, setRecherche] = useState('');
  const [territoire, setTerritoire] = useState<string>(etat.selection);
  const [impact, setImpact] = useState(true);
  useEffect(() => { fetch('/eldoria/cartes.json').then((r) => r.json()).then(setCatalogue).catch(() => setCatalogue({ peuples: {}, communes: [] })); }, []);
  const j = etat.joueurs[joueur];
  const toutes: CarteCatalogue[] = useMemo(() => (catalogue ? [...(catalogue.peuples[j.peuple] ?? []), ...catalogue.communes] : []), [catalogue, j.peuple]);
  const types = useMemo(() => ['Tous', ...new Set(toutes.map((c) => c[1]))], [toutes]);
  const liste = toutes.filter((c) => (type === 'Tous' || c[1] === type) && (!recherche || c[3].toLowerCase().includes(recherche.toLowerCase()) || c[0].toLowerCase() === recherche.toLowerCase())).slice(0, 60);
  return (
    <div className="el-modale" role="dialog" aria-modal="true" aria-label="Jouer une carte" onClick={fermer}>
      <div className="el-modale-carte large" onClick={(e) => e.stopPropagation()}>
        <h2>🃏 Jouer une carte</h2>
        <div className="el-rang">
          <span className="el-etiq">Joueur</span>
          <div className="el-puces">{etat.joueurs.map((x) => <button key={x.id} type="button" className={`el-puce${joueur === x.id ? ' on' : ''}`} style={{ ['--c' as string]: x.couleur }} onClick={() => setJoueur(x.id)}><i />{x.nom}</button>)}</div>
        </div>
        <div className="el-rang">
          <span className="el-etiq">Sur le territoire</span>
          <select value={territoire} onChange={(e) => setTerritoire(e.target.value)}>
            <option value="">— aucun (carte sans territoire) —</option>
            {TERRITOIRES.map((t) => <option key={t.id} value={t.id}>{t.nom}</option>)}
          </select>
          <label className="el-case"><input type="checkbox" checked={impact} onChange={(e) => setImpact(e.target.checked)} /> Appliquer l’impact sur l’Équilibre</label>
        </div>
        <div className="el-rang">
          <input className="el-recherche" placeholder="Rechercher une carte (nom ou code)…" value={recherche} onChange={(e) => setRecherche(e.target.value)} />
          <div className="el-puces">{types.map((t) => <button key={t} type="button" className={`el-puce${type === t ? ' on' : ''}`} onClick={() => setType(t)}>{t}</button>)}</div>
        </div>
        <div className="el-liste-cartes">
          {!catalogue && <p className="el-astuce">Chargement des cartes…</p>}
          {liste.map((c) => (
            <button key={c[0]} type="button" className="el-ligne-carte" onClick={() => {
              agir({ type: 'poserCarte', joueur, territoire: territoire || null, appliquerImpact: impact, carte: { code: c[0], type: c[1], famille: c[2], nom: c[3], cout: c[5], pression: c[6], resilience: c[7], impact: c[8], texte: c[9] ?? '' } });
              fermer();
            }}>
              <span className="code">{c[0]}</span>
              <span className="nom">{ICONE_TYPE[c[1]] ?? '🃏'} <b>{c[3]}</b><small>{c[1]}{c[2] && c[2] !== c[1] ? ` · ${c[2]}` : ''}</small></span>
              <span className="stats">{c[5] !== null ? `💰${c[5]} ` : ''}{c[6] !== null ? `⚔${c[6]} ` : ''}{c[7] !== null ? `🛡${c[7]} ` : ''}{c[8] ? `🌍${c[8] > 0 ? '+' : ''}${c[8]}` : ''}</span>
              <span className="texte">{c[9]}</span>
            </button>
          ))}
          {catalogue && liste.length === 0 && <p className="el-astuce">Aucune carte ne correspond.</p>}
        </div>
        <button type="button" className="el-btn" onClick={fermer}>Annuler</button>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------------------------------------
// Joueurs
// ------------------------------------------------------------------------------------------------------------------------------

function Barre({ valeur, max, couleur, libelle }: { valeur: number; max: number; couleur: string; libelle: string }) {
  const pct = Math.max(0, Math.min(100, (valeur / max) * 100));
  return <div className="el-barre-mini" title={libelle}><div style={{ width: `${pct}%`, background: couleur }} /><span>{libelle}</span></div>;
}

function CarteJoueur({ etat, j, agir, mission }: { etat: EtatC; j: JoueurC; agir: (a: ActionC) => void; mission: () => void }) {
  const s = statsJoueur(etat, j.id);
  const actif = etat.joueurActif === j.id;
  const gagnant = etat.fin && ((etat.fin.type === 'victoire' && etat.fin.gagnant === j.id) || (etat.fin.type === 'catastrophe' && etat.fin.gagnant === j.id));
  return (
    <article className={`el-joueur${actif ? ' actif' : ''}${gagnant ? ' gagnant' : ''}`} style={{ ['--c' as string]: j.couleur }}>
      <header>
        <div className="el-portrait">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgPeuple(j.peuple)} alt="" /></div>
        <div className="el-id"><b>{gagnant ? '🏆 ' : ''}{j.nom}</b><small>{BIOMES[j.biomeNatal].icone} {TERRITOIRE_PAR_ID[j.territoireNatal]?.nom ?? ''}</small></div>
        {actif && !etat.fin && <span className="el-actif">à jouer</span>}
        <button type="button" className="el-mission" onClick={mission} title={j.missionTitre}>🎯</button>
      </header>
      <div className="el-ressources">
        {RESSOURCES.map((r) => (
          <div key={r.cle} className="el-res" title={r.nom}>
            <button type="button" onClick={() => agir({ type: 'ressource', joueur: j.id, cle: r.cle as Ressource, delta: -1 })} aria-label={`Retirer ${r.nom}`}>−</button>
            <span>{r.icone} <b>{j.ressources[r.cle]}</b></span>
            <button type="button" onClick={() => agir({ type: 'ressource', joueur: j.id, cle: r.cle as Ressource, delta: 1 })} aria-label={`Ajouter ${r.nom}`}>+</button>
          </div>
        ))}
      </div>
      <div className="el-stats">
        <span title="Territoires">🗺 <b>{s.territoires}</b></span>
        <span title="Communautés">🏘 <b>{s.communautes}</b></span>
        <span title="Pression totale (attaque)">⚔ <b>{s.pression}</b></span>
        <span title="Résilience totale (défense)">🛡 <b>{s.resilience}</b></span>
        <span title="Cartes jouées">🃏 <b>{s.cartes}</b></span>
      </div>
      <Barre valeur={s.territoires} max={5} couleur="#fbbf24" libelle={`👑 Prospérité ${Math.min(5, s.territoires)}/5 territoires${s.prosperite ? ' ✔' : ''}`} />
      <Barre valeur={s.renouvelables} max={2} couleur="#34d399" libelle={`🌿 Harmonie : ${s.renouvelables}/2 renouvelables · Éq. ${etat.equilibre}/75 %${s.harmonie ? ' ✔' : ''}`} />
    </article>
  );
}

// ------------------------------------------------------------------------------------------------------------------------------
// Console
// ------------------------------------------------------------------------------------------------------------------------------

export function ConsoleEldoria({ code, carteInitiale = null }: { code: string; carteInitiale?: DonneesCarte | null }) {
  const cle = `eldoria-console-${code}`;
  const [etat, setEtat] = useState<EtatC>(() => creerPartie());
  const ref = useRef(etat);
  const [pret, setPret] = useState(false);
  const [carte, setCarte] = useState<DonneesCarte | null>(carteInitiale);
  const [alerte, setAlerte] = useState<{ icone: string; titre: string; texte: string } | null>(null);
  const [message, setMessage] = useState<{ icone: string; texte: string } | null>(null);
  const [modale, setModale] = useState<null | 'cartes' | 'troc' | 'config' | 'mission'>(null);
  const [missionDe, setMissionDe] = useState(0);
  const [carteOuverte, setCarteOuverte] = useState<CarteJouee | null>(null);
  const [config, setConfig] = useState<string[]>(['inuits', 'maoris', 'dogons', 'navajo']);

  // Chargement de la sauvegarde (navigateur) puis de la mappemonde.
  useEffect(() => {
    let brut: string | null = null;
    try { brut = localStorage.getItem(cle); } catch { /* stockage indisponible */ }
    const e = restaurer(brut);
    ref.current = e; setEtat(e); setPret(true);
  }, [cle]);
  useEffect(() => {
    if (carteInitiale) return;
    fetch('/eldoria/mappemonde.json').then((r) => r.json()).then(setCarte).catch(() => setCarte(null));
  }, [carteInitiale]);
  useEffect(() => {
    if (!pret) return;
    try { localStorage.setItem(cle, JSON.stringify(etat)); } catch { /* ignoré */ }
  }, [etat, pret, cle]);
  useEffect(() => { if (!message) return; const t = setTimeout(() => setMessage(null), 2600); return () => clearTimeout(t); }, [message]);

  const agir = useCallback((a: ActionC) => {
    const r = reduire(ref.current, a);
    ref.current = r.etat; setEtat(r.etat);
    if (r.alerte) setAlerte(r.alerte);
    if (r.message) setMessage(r.message);
  }, []);

  const saison = SAISONS[etat.saisonIdx];
  const joueur = etat.joueurs[etat.joueurActif];
  const etatPlanete = etat.equilibre >= 75 ? 'Planète saine' : etat.equilibre >= 40 ? 'Équilibre fragile' : etat.equilibre >= 15 ? 'Planète en danger' : 'Effondrement imminent';

  return (
    <div className="el-console">
      <header className="el-barre">
        <div className="el-titre"><b>ELDORIA</b><span>L’ÉVEIL DES BIOMES · Console centrale</span></div>
        <div className="el-tour">Tour <b>{etat.tour}</b> · cycle {etat.annee}</div>
        <div className="el-saison" style={{ color: saison.couleur }}>
          <span>{saison.icone} {saison.nom}</span>
          <div className="el-segments">{Array.from({ length: TOURS_PAR_SAISON }, (_, i) => <i key={i} style={{ background: i < etat.tourSaison ? saison.segment : 'rgba(255,255,255,.12)' }} />)}</div>
        </div>
        <div className="el-joueur-actif" style={{ ['--c' as string]: joueur.couleur }}><i />{joueur.nom}</div>
        <nav className="el-phases" aria-label="Phases du tour">
          {PHASES.map((p, i) => <button key={p} type="button" className={`el-phase${etat.phase === i ? ' on' : ''}${i < etat.phase ? ' faite' : ''}`} onClick={() => agir({ type: 'phase', index: i })}>{p}</button>)}
          <button type="button" className="el-btn el-btn-or" onClick={() => agir({ type: 'phaseSuivante' })} disabled={!!etat.fin}>⏭ Suivant</button>
        </nav>
        <div className="el-outils">
          <button type="button" className="el-btn" onClick={() => agir({ type: 'dereglement' })} disabled={!!etat.fin}>🌪 Dérèglement</button>
          <button type="button" className="el-btn" onClick={() => setModale('troc')}>🐫 Marché</button>
          <button type="button" className="el-btn" onClick={() => agir({ type: 'saisonSuivante' })}>🍂 Saison</button>
          <button type="button" className="el-btn" onClick={() => setModale('config')}>👥 Nouvelle partie</button>
        </div>
      </header>

      <div className={`el-equilibre ${etat.equilibre >= 75 ? 'sain' : etat.equilibre >= 40 ? 'moyen' : 'critique'}`}>
        <span>🌍 Équilibre de la planète</span>
        <div className="el-jauge" role="meter" aria-valuenow={etat.equilibre} aria-valuemin={0} aria-valuemax={100}>
          <div style={{ width: `${etat.equilibre}%` }} /><i style={{ left: '25%' }} /><i style={{ left: '50%' }} /><i className="harmonie" style={{ left: '75%' }} />
        </div>
        <b>{etat.equilibre} %</b><em>{etatPlanete}</em>
        <div className="el-ajust">
          <button type="button" onClick={() => agir({ type: 'equilibre', delta: -5, raison: 'Ajustement manuel' })}>−5</button>
          <button type="button" onClick={() => agir({ type: 'equilibre', delta: 5, raison: 'Ajustement manuel' })}>+5</button>
        </div>
      </div>

      <div className="el-corps">
        <section className="el-carte" aria-label="Mappemonde">
          <Mappemonde donnees={carte} etat={etat} onSelect={(id) => agir({ type: 'selectionner', id })} />
          <div className="el-legende">
            {Object.values(BIOMES).map((b) => <span key={b.libelle}><i style={{ background: b.couleur }} />{b.icone} {b.libelle}</span>)}
            <span><i className="route" />Route de la Soie</span>
          </div>
        </section>
        <aside className="el-droite">
          <Inspecteur etat={etat} agir={agir} ouvrirCarte={setCarteOuverte} />
          <CartesJouees etat={etat} ouvrir={() => setModale('cartes')} jouer={!etat.fin} ouvrirCarte={setCarteOuverte} />
          <section className="el-bloc el-chronique">
            <header><h3>📜 Chronique</h3></header>
            <ol>{etat.journal.slice(0, 14).map((l) => <li key={l.n}><span>{l.icone}</span>{l.texte}</li>)}</ol>
          </section>
        </aside>
      </div>

      <footer className="el-joueurs">
        {etat.joueurs.map((j) => <CarteJoueur key={j.id} etat={etat} j={j} agir={agir} mission={() => { setMissionDe(j.id); setModale('mission'); }} />)}
      </footer>

      {message && <div className="el-toast" role="status">{message.icone} {message.texte}</div>}

      {alerte && (
        <div className="el-modale" role="alertdialog" aria-modal="true" onClick={() => setAlerte(null)}>
          <div className="el-modale-carte alerte" onClick={(e) => e.stopPropagation()}>
            <div className="el-grand-icone">{alerte.icone}</div>
            <h2>{alerte.titre}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{alerte.texte}</p>
            <button type="button" className="el-btn el-btn-or" onClick={() => setAlerte(null)}>Compris</button>
          </div>
        </div>
      )}

      {modale === 'cartes' && <SelecteurCarte etat={etat} fermer={() => setModale(null)} agir={agir} />}

      {carteOuverte && (
        <div className="el-modale" role="dialog" aria-modal="true" onClick={() => setCarteOuverte(null)}>
          <div className="el-modale-carte carte-vue" onClick={(e) => e.stopPropagation()}>
            <TuileCarte c={carteOuverte} joueur={etat.joueurs[carteOuverte.joueur]} grande />
            <p>{carteOuverte.texte}</p>
            <div className="el-rang">
              <button type="button" className="el-btn" onClick={() => { agir({ type: 'retirerCarte', n: carteOuverte.n }); setCarteOuverte(null); }}>🗑 Retirer de la table</button>
              <button type="button" className="el-btn el-btn-or" onClick={() => setCarteOuverte(null)}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {modale === 'mission' && (
        <div className="el-modale" role="dialog" aria-modal="true" onClick={() => setModale(null)}>
          <div className="el-modale-carte" onClick={(e) => e.stopPropagation()}>
            <div className="el-grand-icone">🎯</div>
            <h2>{etat.joueurs[missionDe].missionTitre}</h2>
            <p><b>{etat.joueurs[missionDe].nom}</b> — mission secrète : {etat.joueurs[missionDe].missionDesc}</p>
            <button type="button" className="el-btn el-btn-or" onClick={() => setModale(null)}>Fermer</button>
          </div>
        </div>
      )}

      {modale === 'troc' && (
        <div className="el-modale" role="dialog" aria-modal="true" onClick={() => setModale(null)}>
          <div className="el-modale-carte large" onClick={(e) => e.stopPropagation()}>
            <h2>🐫 Marché de la Route de la Soie</h2>
            <p>{joueur.nom} propose 1 ressource ; les autres répondent en secret. On révèle, puis {joueur.nom} choisit.</p>
            <div className="el-rang"><span className="el-etiq">{joueur.nom} offre</span>
              <div className="el-puces">{RESSOURCES.map((r) => <button key={r.cle} type="button" className={`el-puce${etat.marche.offre === r.cle ? ' on' : ''}`} onClick={() => agir({ type: 'ouvrirMarche', offre: r.cle })}>{r.icone} {r.nom}</button>)}</div>
            </div>
            {etat.joueurs.filter((j) => j.id !== etat.joueurActif).map((j) => (
              <div key={j.id} className="el-rang el-contre" style={{ ['--c' as string]: j.couleur }}>
                <span className="el-etiq"><i />{j.nom}</span>
                <div className="el-puces">
                  {RESSOURCES.map((r) => <button key={r.cle} type="button" className={`el-puce${etat.marche.contreOffres[j.id] === r.cle ? ' on' : ''}`} onClick={() => agir({ type: 'contreOffre', joueur: j.id, ressource: r.cle })}>{r.icone}</button>)}
                  <button type="button" className={`el-puce${etat.marche.contreOffres[j.id] === 'none' ? ' on' : ''}`} onClick={() => agir({ type: 'contreOffre', joueur: j.id, ressource: 'none' })}>✖ Refuse</button>
                </div>
                <span className="el-reponse">{etat.marche.revele ? (etat.marche.contreOffres[j.id] && etat.marche.contreOffres[j.id] !== 'none' ? `propose ${RESSOURCES.find((r) => r.cle === etat.marche.contreOffres[j.id])?.icone}` : 'refuse') : etat.marche.contreOffres[j.id] ? '🔒 répondu' : '…'}</span>
                {etat.marche.revele && etat.marche.contreOffres[j.id] && etat.marche.contreOffres[j.id] !== 'none' && (
                  <button type="button" className="el-btn el-btn-or" onClick={() => { agir({ type: 'accepterTroc', partenaire: j.id }); setModale(null); }}>Accepter</button>
                )}
              </div>
            ))}
            <div className="el-rang"><button type="button" className="el-btn" onClick={() => agir({ type: 'reveler' })}>{etat.marche.revele ? '🙈 Recacher' : '👁 Révéler les offres'}</button><button type="button" className="el-btn" onClick={() => setModale(null)}>Fermer</button></div>
          </div>
        </div>
      )}

      {modale === 'config' && (
        <div className="el-modale" role="dialog" aria-modal="true" onClick={() => setModale(null)}>
          <div className="el-modale-carte" onClick={(e) => e.stopPropagation()}>
            <h2>👥 Nouvelle partie</h2>
            <p>Choisissez 2 à 5 peuples (chacun démarre en exil avec 2 territoires). La partie en cours sera remplacée.</p>
            <div className="el-peuples-choix">
              {PEUPLES_CONSOLE.map((p) => {
                const on = config.includes(p.code);
                return (
                  <button key={p.code} type="button" className={`el-puce${on ? ' on' : ''}`} style={{ ['--c' as string]: p.couleur }} onClick={() => setConfig((c) => (c.includes(p.code) ? c.filter((x) => x !== p.code) : c.length < 5 ? [...c, p.code] : c))}>
                    <i />{p.nom}
                  </button>
                );
              })}
            </div>
            <div className="el-rang">
              <button type="button" className="el-btn el-btn-or" disabled={config.length < 2} onClick={() => { agir({ type: 'nouvellePartie', peuples: config }); setModale(null); }}>Lancer ({config.length} peuples)</button>
              <button type="button" className="el-btn" onClick={() => setModale(null)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
