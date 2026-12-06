'use client';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { Actions } from '@/components/Actions';
import { CarnetArchives, type DonneesCarnet } from '@/components/CarnetArchives';
import { CartePerso } from '@/components/CartePerso';
import { imgLieu, imgObjet, imgPerso, imgPnj } from '@/lib/jeux/archives/images';
import { CARTE_PAR_ID, PERSO_PAR_CODE, distances } from '@/lib/jeux/archives/donnees';
import { imgCarte } from '@/lib/jeux/archives/images';

interface NoeudJ { id: string; nom: string; type: 'lieu' | 'secondaire'; x: number; y: number; region: string; epoque: string; role: string; ferme: boolean; visite: boolean; pnj: string | null; quota: number; bloque: boolean; acces: boolean; fouille: 'rapide' | 'approfondie' | null; camp: boolean }
interface ObjetJ { id: string; nom: string; cat: 'relique' | 'echange'; resume: string; possede: boolean; cede: string | null; pris: boolean }
interface PionJ { id: string; pseudo: string; perso: string; noeud: string; elimine: boolean; moi: boolean }
interface PnjJ { code: string; nom: string; role: string; confiance: number; specialite: string | null; types: string[]; cout: number; troc: boolean; noeud: string | null; lieu: string | null; vu: boolean; ici: boolean }
export interface DonneesJoueur extends DonneesCarnet {
  positionId: string; pouvoirUtilise: boolean; manche: number; toursMax: number; etape: string; monTour: boolean;
  actif: { id: string; pseudo: string } | null; nbCartes: number; dests: Record<string, number>; destsMode: 'pas' | 'raccourci';
  /** Durée (jours) du trajet le plus court depuis ta position vers chaque site atteignable ; portée max d'un trajet ; sites bloqués pour toi. */
  trajets: Record<string, number>; portee: number; bloques: string[];
  /** Camp de base (site de départ), pistes brutes à recouper, Atlantide ouverte, et la collection d'objets. */
  camp: string | null; ressourcement: { seuil: number; gain: number; dispo: boolean }; pistes: number; atlantideOuverte: boolean; objets: ObjetJ[];
  noeuds: NoeudJ[]; pions: PionJ[]; pnj: PnjJ[];
  dialogue: { code: string; nom: string; role: string; parole: string; confiance: number; pVrai: number; ecartees: number; premier: boolean; specialite: string | null; lieu: string; cout: number; troc: boolean; trocNote: string; trocObjets: string[]; choix: { i: number; label: string; type: string; detail: string; icone: string }[]; manqueDeJours: boolean } | null;
  pnjDernier: { n?: number; code: string; nom: string; issue: 'ecoute' | 'succes' | 'echec' | 'depart'; lignes: string[]; confiance: number; incertain: boolean; choix?: string; cout?: number } | null;
  joursRestants: number; dernierJour: boolean; quotaMax: number; supremeDispo: boolean;
  budget: number; budgetMax: number; coutAccusation: number;
  atlantide: { cles: number; accordes: number; disponibles: number; total: number };
  partie: string;
  fouilleDernier: { n: number; lieu: string; lourde: boolean; issue: 'objet' | 'indice' | 'piste' | 'rien'; lignes: string[]; objet: { id: string; nom: string; cat: string } | null; carte: { id: string; cat: string; nom: string } | null } | null;
  refut: { n: number; reponses: { par: string; parPerso: string; carte: string }[] } | null;
  refutEnCours: boolean;
  horloges: { id: string; pseudo: string; perso: string; restants: number; elimine: boolean; actif: boolean; moi: boolean }[];
  narration: string; chronique: string[];
  hypotheses: { manche: number; auteur: string; cartes: { cat: string; id: string; nom: string }[]; refute: string | null }[];
}

type Onglet = 'camp' | 'enqueteur' | 'carte' | 'carnet' | 'indices' | 'collection';
const ETIQUETTE_CAT: Record<string, string> = { suspect: 'Suspect', artefact: 'Artefact', lieu: 'Lieu', mobile: 'Mobile' };

interface Props { code: string; vue: VueJoueur; version: number; pseudos: Record<string, string>; secondes: number | null; pseudo: string }

/** Interface joueur de « Les Archives du Temps » : bandeau d'état, carte du monde, carnet visuel, répertoire des PNJ, actions. */
export function ArchivesJoueur({ code, vue, version, pseudos, secondes, pseudo }: Props) {
  const d = vue.donnees as unknown as DonneesJoueur;
  const fin = vue.ecran === 'fin';
  const aAgir = vue.actions.length > 0;
  const [onglet, setOnglet] = useState<Onglet>('camp');
  const [inspecte, setInspecte] = useState<string>(d.positionId);
  const [envoi, setEnvoi] = useState(false);
  // Fenêtres de résultat (réfutation, fouille, témoin) : UNE à la fois, et chacune une seule fois. Les clés déjà vues sont gardées en mémoire ET dans le navigateur,
  // propres à chaque enquête (`partie`) : ni une nouvelle vue, ni le tour des IA, ni une ouverture de dialogue ne peuvent les faire revenir.
  const cleVus = `arch-vus-${code}`;
  const vus = useRef<Set<string> | null>(null);
  if (vus.current === null) {
    let l: string[] = [];
    try { l = JSON.parse(localStorage.getItem(cleVus) ?? '[]') as string[]; } catch { /* stockage indisponible */ }
    vus.current = new Set(l);
  }
  const [, rafraichir] = useState(0);
  const marquerVu = (k: string) => {
    vus.current!.add(k);
    try { localStorage.setItem(cleVus, JSON.stringify([...vus.current!].slice(-80))); } catch { /* ignoré */ }
    rafraichir((x) => x + 1);
  };
  const [brouilleLocal, setBrouilleLocal] = useState<string | null>(null);
  const [erreur, setErreur] = useState('');

  // Bascule automatique sur « Mon tour » quand l'enquête t'attend.
  const avant = useRef(false);
  useEffect(() => {
    if (aAgir && !avant.current) setOnglet('camp');
    avant.current = aAgir;
  }, [aAgir]);
  useEffect(() => setInspecte(d.positionId), [d.positionId]);

  const noeud = useMemo(() => Object.fromEntries(d.noeuds.map((n) => [n.id, n])), [d.noeuds]);
  const ici = noeud[d.positionId];
  const restants = d.joursRestants ?? Math.max(0, d.toursMax - d.manche + 1);
  const ratio = restants / d.toursMax;
  const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
  // Paliers du Sablier des Archives, proportionnels : 60 / 40 / 20 / 10 jours pour 80 jours.
  const phase = restants < d.coutAccusation ? [`Moins de ${d.coutAccusation} jours : quitte ou double`, 'danger']
    : ratio > 0.75 ? ['Flux stable', 'ok']
    : ratio > 0.5 ? ['Anomalie mineure', 'ok']
    : ratio > 0.25 ? ['Instabilité temporelle', 'warn']
    : ratio > 0.125 ? ['Alerte', 'danger'] : ['Effondrement imminent', 'danger'];
  const urgent = secondes !== null && secondes <= 5;

  async function allerA(id: string) {
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id: 'dest', valeur: id } }); setOnglet('camp'); }
    catch (e) { setErreur((e as Error).message); }
    finally { setEnvoi(false); }
  }

  // Les cartes que le serveur sait hors solution sont déjà retirées ; on masque aussi celles que TU as barrées dans ton carnet.
  const actionsFiltrees = useMemo(() => {
    const ids = ['suspect', 'artefact', 'mobile', 'a_suspect', 'a_artefact', 'a_lieu', 'a_mobile'];
    let barrees = new Set<string>();
    try {
      const m = JSON.parse(localStorage.getItem(`arch-carnet-${code}-${(vue.donnees as { partie?: string } | undefined)?.partie ?? ''}`) ?? '{}') as Record<string, number>;
      barrees = new Set(Object.entries(m).filter(([, v]) => v === 1).map(([k]) => k.split(':')[1]));
    } catch { /* stockage indisponible */ }
    let masquees = 0;
    const cachees: Record<string, { valeur: string; libelle: string; image?: string; badge?: string }[]> = {};
    const actions = vue.actions.map((a) => {
      if (a.type !== 'choix' || !ids.includes(a.id)) return a;
      const gardees = a.options.filter((o) => o.valeur === '__annuler' || !barrees.has(o.valeur));
      if (gardees.filter((o) => o.valeur !== '__annuler').length === 0) return a; // jamais de liste vide
      masquees += a.options.length - gardees.length;
      cachees[a.id] = a.options.filter((o) => !gardees.includes(o));
      return { ...a, options: gardees };
    });
    return { actions, masquees, cachees };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vue.actions, code, onglet]);
  // « Brouiller la piste » : étape du serveur (une seule possibilité restante) ou, côté carnet, une seule carte non barrée.
  const a0 = vue.actions[0];
  const estBrouille = !!a0 && a0.type === 'choix' && a0.id.endsWith('_b');
  const brouilleCarnet = !!a0 && a0.type === 'choix' && ['suspect', 'artefact', 'mobile'].includes(a0.id) && (actionsFiltrees.cachees[a0.id]?.length ?? 0) > 0
    && !a0.options.some((o) => o.valeur === '__brouiller');
  const envoyerBrouille = async (id: string, valeur: string) => {
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); setBrouilleLocal(null); }
    catch (e) { setErreur((e as Error).message); }
    finally { setEnvoi(false); }
  };
  const voirSurCarte = (id: string | null) => { if (id) { setInspecte(id); setOnglet('carte'); } };
  const perso = PERSO_PAR_CODE[vue.carte?.code ?? ''];
  const main = d.carnet.flatMap((sec) => sec.cartes.filter((k) => k.statut === 'main').map((k) => ({ ...k, cat: sec.cat })));
  const tabs: { id: Onglet; icone: string; nom: string; alerte?: boolean }[] = [
    { id: 'camp', icone: fin ? '🏆' : '🏕️', nom: fin ? 'Verdict' : 'Camp de base', alerte: aAgir && onglet !== 'camp' },
    { id: 'enqueteur', icone: '🕵️', nom: 'Enquêteur' },
    { id: 'carte', icone: '🗺️', nom: 'Carte' },
    { id: 'carnet', icone: '📓', nom: 'Carnet' },
    { id: 'indices', icone: '🔎', nom: 'Indices' },
    { id: 'collection', icone: '🏺', nom: 'Collection' },
  ];

  return (
    <div className="ap">
      {/* ---------- HUD ---------- */}
      <header className="ap-hud">
        <div className="ap-hud-ligne">
          <div className="ap-titre">
            <span className="ap-embleme" aria-hidden>⏳</span>
            <div><strong>Les Archives du Temps</strong><small>{pseudo || 'Enquêteur'} · {perso?.nom}</small></div>
          </div>
          <span className={`ap-chrono${urgent ? ' urgent' : ''}`}>{secondes !== null && !fin ? `${secondes}s` : ''}</span>
        </div>
        <div className="ap-sablier">
          <div className="ap-sablier-tete">
            <span className={`ap-phase ${phase[1]}`}>{phase[0]}</span>
            <span className="ap-manche">⏳ <b>{restants}</b> / {d.toursMax} jours restants</span>
            <span className="ap-manche" title="Jours que tu peux encore dépenser pendant ce tour (trajet + actions)">🎲 Ce tour : <b>{d.budget}</b> / {d.budgetMax} j</span>
          </div>
          <div className="ap-barre"><div style={{ width: `${pct}%` }} /></div>
        </div>
        {d.narration && !fin && <div className="ap-ticker" key={d.narration}><span>📣</span>{d.narration}</div>}
      </header>

      {/* ---------- Une seule ligne d'onglets ---------- */}
      <nav className="ap-onglets" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={onglet === t.id} className={onglet === t.id ? 'actif' : ''} onClick={() => setOnglet(t.id)}>
            <span>{t.icone}</span>{t.nom}{t.alerte && <i className="ap-alerte" />}
          </button>
        ))}
      </nav>

      {/* ---------- Camp de base : position, actions, cartes en main ---------- */}
      {onglet === 'camp' && (
        <section className="ap-panneau ap-action">
          {ici && (
            <button type="button" className="ap-camp" onClick={() => voirSurCarte(d.positionId)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgLieu(ici.id)} alt="" />
              <span>
                <small>📍 Tu es ici · {ici.type === 'lieu' ? 'Lieu principal' : 'Site secondaire'}</small>
                <b>{ici.nom}</b>
                <em>{ici.region}</em>
              </span>
              <i>Carte →</i>
            </button>
          )}
          {!fin && d.camp && (
            <div className="ap-camp-etat">
              <span>⛺ Camp : <b>{noeud[d.camp]?.nom}</b></span>
              <span>🏺 <b>{d.objets.filter((o) => o.cat === 'relique' && o.possede).length}</b>/3 reliques découvertes{d.atlantideOuverte ? ' · Atlantide ouverte' : ''}</span>
              {d.pistes > 0 && <span className="a-faire">🔎 <b>{d.pistes}</b> piste{d.pistes > 1 ? 's' : ''} à recouper au camp</span>}
              {d.ressourcement.dispo && <span className="bonus">⛺ Sablier critique : ressource-toi au camp (+{d.ressourcement.gain} j)</span>}
            </div>
          )}
          {!fin && d.horloges && (
            <div className="ap-horloges">
              {d.horloges.map((h) => (
                <span key={h.id} className={`${h.actif ? 'actif ' : ''}${h.elimine ? 'out ' : ''}${h.moi ? 'moi' : ''}`} title={h.pseudo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgPerso(h.perso)} alt="" /><i>{h.moi ? 'Moi' : h.pseudo}</i><b>{h.elimine ? '✖' : `${h.restants} j`}</b>
                </span>
              ))}
            </div>
          )}
          {!fin && (
            <div className="ap-chronique">
              <h2 className="ap-h2">Dernières nouvelles</h2>
              <ol>
                {d.chronique.slice(-5).map((l, i, tab) => <li key={`${i}-${l}`} className={i === tab.length - 1 ? 'recent' : ''}>{l}</li>)}
              </ol>
              {d.hypotheses.length > 0 && (
                <details>
                  <summary>Hypothèses récentes ({d.hypotheses.length})</summary>
                  <ul className="ap-hyp">
                    {d.hypotheses.map((h, i) => (
                      <li key={i}>
                        <div className="ap-hyp-tete"><b>M{h.manche} · {h.auteur}</b><span className={h.refute ? 'ref' : 'non'}>{h.refute ? `réfutée par ${h.refute}` : 'non réfutée !'}</span></div>
                        <div className="ap-hyp-cartes">
                          {h.cartes.map((k) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <figure key={k.id}><img src={imgCarte(k.cat, k.id)} alt="" loading="lazy" /><figcaption>{k.nom}</figcaption></figure>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          )}
          <div className="ap-etat">
            <span className="ap-etiquette">{fin ? 'Conseil des Archives' : aAgir ? 'Ton tour' : 'En attente'}</span>
            <h1>{vue.titre}</h1>
            {vue.message && <div className="message">{vue.message}</div>}
          </div>
          {aAgir && !d.dialogue && (actionsFiltrees.actions[0]?.id === 'dest'
            ? <ChoixDeplacement d={d} envoi={envoi} erreur={erreur} onRester={() => allerA(d.positionId)} onCarte={() => setOnglet('carte')} />
            : estBrouille ? null : <Actions code={code} actions={actionsFiltrees.actions} version={version} pseudos={pseudos} />)}
          {aAgir && !d.dialogue && brouilleCarnet && (
            <button type="button" className="btn btn-bloc ap-brouiller" onClick={() => setBrouilleLocal(actionsFiltrees.actions[0].id)}>
              🌫️ Brouiller la piste<small>choisir plutôt une carte déjà éliminée dans mon carnet</small>
            </button>
          )}
          {actionsFiltrees.masquees > 0 && <p className="ap-doux">🙈 {actionsFiltrees.masquees} carte{actionsFiltrees.masquees > 1 ? 's' : ''} masquée{actionsFiltrees.masquees > 1 ? 's' : ''} : éliminées dans ton carnet.</p>}
          {!aAgir && !fin && d.actif && <p className="ap-doux">Observe la carte et complète ton carnet pendant que {d.actif.pseudo} joue.</p>}

          <div className="ap-cartes">
            <h2 className="ap-h2">Mes cartes <small>({main.length})</small></h2>
            <p className="ap-doux">Ces cartes sont dans ta main : elles ne sont donc pas dans la solution.</p>
            <ul className="ap-main">
              {main.map((k) => (
                <li key={k.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgCarte(k.cat, k.id)} alt="" loading="lazy" />
                  <span>{k.nom}</span>
                  <small>{ETIQUETTE_CAT[k.cat]}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Enquêteur ---------- */}
      {onglet === 'enqueteur' && vue.carte && (
        <section className="ap-panneau ap-enq">
          <CartePerso code={vue.carte.code} grande />
          <div className="ap-enq-texte">
            <span className="ap-etiquette">{perso?.role}</span>
            <h2 className="ap-h2">{perso?.nom}</h2>
            <p><b>{perso?.pouvoir}</b> — {perso?.resume}</p>
            {perso?.actif && <span className={`ap-tag ${d.pouvoirUtilise ? 'gris' : 'or'}`}>{d.pouvoirUtilise ? 'Pouvoir déjà utilisé' : 'Pouvoir disponible'}</span>}
            <ul className="ap-stats">
              <li><b>{d.noeuds.filter((n) => n.type === 'lieu' && n.visite).length}</b> / 12 lieux visités</li>
              <li><b>{d.pnj.filter((p) => p.vu).length}</b> / {d.pnj.length} PNJ consultés</li>
              <li><b>{d.nbCartes}</b> cartes en main</li>
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Carte ---------- */}
      {onglet === 'carte' && (
        <section className="ap-panneau">
          <CarteMonde d={d} noeud={noeud} inspecte={inspecte} onInspecter={setInspecte} />
          <Inspecteur d={d} n={noeud[inspecte]} pnj={d.pnj} envoi={envoi} erreur={erreur} onAller={allerA} />
        </section>
      )}

      {/* ---------- Carnet ---------- */}
      {onglet === 'carnet' && (
        <section className="ap-panneau"><CarnetArchives donnees={d} code={`${code}-${d.partie}`} /></section>
      )}

      {/* ---------- Indices : ce que j'ai appris + répertoire des PNJ ---------- */}
      {onglet === 'indices' && (
        <section className="ap-panneau">
          <h2 className="ap-h2">Mes indices <small>({vue.secrets.length})</small></h2>
          {vue.secrets.length > 0 ? (
            <div className="secrets">{[...vue.secrets].reverse().map((s, i) => <div key={i}><b>{s.libelle}</b>{s.valeur}</div>)}</div>
          ) : <p className="ap-doux">Aucun indice pour l’instant : interroge un PNJ ou formule une hypothèse.</p>}

          <h2 className="ap-h2" style={{ marginTop: '1.2rem' }}>Les {d.pnj.length} PNJ</h2>
          <p className="ap-doux">Chaque témoin ne parle qu’une fois par enquêteur. Sur un lieu principal, interroger le PNJ remplace ton hypothèse ; sur un site secondaire, c’est tout l’intérêt de la visite.</p>
          <ul className="ap-pnj">
            {d.pnj.map((p) => (
              <li key={p.code} className={`${p.vu ? 'vu' : ''}${p.ici ? ' ici' : ''}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgPnj(p.code)} alt="" loading="lazy" />
                <div>
                  <b>{p.nom}</b>
                  <small>{p.lieu ?? '—'} · {p.types.join(' · ')} · {p.cout} j{p.troc ? ' · troc' : ''}</small>
                  <p>{p.role}</p>
                </div>
                <div className="ap-pnj-cote">
                  <span className={`ap-tag ${p.vu ? 'gris' : p.ici ? 'or' : 'vert'}`}>{p.vu ? 'Consulté' : p.ici ? 'Ici' : 'À voir'}</span>
                  <button type="button" className="ap-lien" onClick={() => voirSurCarte(p.noeud)}>Carte →</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- Collection : reliques de l'Atlantide et objets d'échange ---------- */}
      {onglet === 'collection' && (
        <section className="ap-panneau"><CollectionObjets d={d} /></section>
      )}

      {/* ---------- Dialogue avec un PNJ ---------- */}
      {d.dialogue && vue.actions[0]?.type === 'choix' && (
        <DialoguePnj dlg={d.dialogue} options={vue.actions[0].options} objets={d.objets} envoi={envoi} erreur={erreur}
          onChoix={async (valeur) => {
            setEnvoi(true); setErreur('');
            try { await appeler(`/api/salons/${code}/action`, { corps: { id: 'pnj', valeur } }); setOnglet('camp'); }
            catch (e) { setErreur((e as Error).message); }
            finally { setEnvoi(false); }
          }} />
      )}
      {/* ---------- Brouiller la piste : choix d'une carte déjà innocentée ---------- */}
      {estBrouille && a0.type === 'choix' && !d.dialogue && (
        <div className="ap-modale" role="dialog" aria-modal="true" aria-label="Brouiller la piste">
          <div className="ap-modale-carte petite ap-brouille">
            <div className="ap-resultat-tete"><div className="ap-fouille-ico">🌫️</div><div><b>Brouiller la piste</b><small>Tes adversaires verront une carte que tu sais innocente.</small></div></div>
            <Actions code={code} actions={vue.actions} version={version} pseudos={pseudos} />
          </div>
        </div>
      )}
      {brouilleLocal && !estBrouille && actionsFiltrees.cachees[brouilleLocal] && (
        <div className="ap-modale" role="dialog" aria-modal="true" aria-label="Brouiller la piste" onClick={() => setBrouilleLocal(null)}>
          <div className="ap-modale-carte petite ap-brouille" onClick={(e) => e.stopPropagation()}>
            <div className="ap-resultat-tete"><div className="ap-fouille-ico">🌫️</div><div><b>Brouiller la piste</b><small>Choisis une carte déjà éliminée dans ton carnet.</small></div></div>
            <div className="actions">
              {actionsFiltrees.cachees[brouilleLocal].map((o) => (
                <button key={o.valeur} type="button" disabled={envoi} className={`cible${o.image ? ' avec-vignette' : ''}`} onClick={() => envoyerBrouille(brouilleLocal, o.valeur)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {o.image && <img className="vignette" src={o.image} alt="" />}
                  <span className="texte-option">{o.libelle}</span>
                  {o.badge && <span className="badge-option">{o.badge}</span>}
                </button>
              ))}
              <button type="button" className="btn" onClick={() => setBrouilleLocal(null)}>↩️ Retour</button>
            </div>
            {erreur && <div className="erreur">{erreur}</div>}
          </div>
        </div>
      )}

      {/* ---------- Fenêtres de résultat : une seule à la fois, jamais deux fois ---------- */}
      {(() => {
        if (d.dialogue || estBrouille || brouilleLocal) return null;
        const file: { cle: string; rendu: ReactNode }[] = [];
        if (d.refut && !d.refutEnCours) { const cle = `r:${d.partie}:${d.refut.n}`; file.push({ cle, rendu: <ReveleRefutation key={cle} r={d.refut} onFermer={() => marquerVu(cle)} /> }); }
        if (d.fouilleDernier) { const cle = `f:${d.partie}:${d.fouilleDernier.n}`; file.push({ cle, rendu: <ResultatFouille key={cle} r={d.fouilleDernier} onFermer={() => marquerVu(cle)} /> }); }
        if (d.pnjDernier && d.pnjDernier.issue !== 'depart') { const cle = `p:${d.partie}:${d.pnjDernier.n ?? 0}:${d.pnjDernier.code}`; file.push({ cle, rendu: <ResultatPnj key={cle} r={d.pnjDernier} onFermer={() => marquerVu(cle)} /> }); }
        return file.find((f) => !vus.current!.has(f.cle))?.rendu ?? null;
      })()}
    </div>
  );
}

const Etoiles = ({ n }: { n: number }) => (
  <span className="ap-etoiles" role="img" aria-label={`Confiance ${n} sur 5`}>
    {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= n ? 'plein' : ''}>★</i>)}
  </span>
);

/** Fenêtre d'entretien : le témoin se présente (fiabilité, coût en jours), puis l'enquêteur choisit l'une de ses questions — avec, si le témoin accepte le troc, un objet d'échange contre une réponse 100 % sûre. */
function DialoguePnj({ dlg, objets, envoi, erreur, onChoix }: { dlg: NonNullable<DonneesJoueur['dialogue']>; options: { valeur: string; libelle: string }[]; objets: ObjetJ[]; envoi: boolean; erreur: string; onChoix: (v: string) => void }) {
  const [troc, setTroc] = useState<string | null>(null);
  const trocables = objets.filter((o) => dlg.trocObjets.includes(o.id));
  return (
    <div className="ap-modale" role="dialog" aria-modal="true" aria-label={`Entretien avec ${dlg.nom}`}>
      <div className="ap-modale-carte">
        <div className="ap-pnj-portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgPnj(dlg.code)} alt={dlg.nom} />
          <div className="ap-pnj-nom"><small>{dlg.lieu}</small><b>{dlg.nom}</b></div>
        </div>
        <div className="ap-confiance"><span>Fiabilité</span><Etoiles n={dlg.confiance} /><b>{dlg.confiance}/5</b></div>
        <p className="ap-doux" style={{ textAlign: 'center', margin: '.2rem 0' }}>{dlg.pVrai} % de chances que son indice soit vrai · l’entretien coûte <b>{dlg.cout} jour{dlg.cout > 1 ? 's' : ''}</b></p>
        <blockquote className="ap-parole">« {dlg.parole} »<footer>{dlg.role}</footer></blockquote>
        {dlg.choix.length === 0 && (
          <p className="ap-doux">{dlg.manqueDeJours ? `Il ne te reste pas assez de jours (${dlg.cout} nécessaires) pour l’interroger.` : 'Il n’a plus rien d’utile à t’apprendre.'}</p>
        )}
        {dlg.troc && trocables.length > 0 && dlg.choix.length > 0 && (
          <div className="ap-troc-choix">
            <small>🎁 Ce témoin accepte le troc : cède un objet (perdu) pour une réponse sûre à 100 %.</small>
            <div className="ap-troc-objets">
              <button type="button" className={troc === null ? 'on' : ''} onClick={() => setTroc(null)}>Sans troc</button>
              {trocables.map((o) => (
                <button key={o.id} type="button" className={troc === o.id ? 'on' : ''} onClick={() => setTroc(o.id)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgObjet(o.id)} alt="" /> {o.nom}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="ap-approches">
          {dlg.choix.map((ch) => (
            <button key={ch.i} type="button" disabled={envoi} onClick={() => onChoix(troc ? `choix:${ch.i}:${troc}` : `choix:${ch.i}`)} className={troc ? 'troc' : ''}>
              <span className="ico">{ch.icone}</span>
              <span><b>{ch.label}</b><small>{ch.type} · {ch.detail}{troc ? ' · réponse sûre à 100 %' : ''}</small></span>
            </button>
          ))}
          <button type="button" disabled={envoi} onClick={() => onChoix('partir')}>
            <span className="ico">↩️</span>
            <span><b>{dlg.premier ? 'Quitter le lieu sans l’interroger' : 'Le remercier et poursuivre'}</b><small>Il ne sera pas « consommé » : tu pourras revenir.</small></span>
          </button>
        </div>
        {erreur && <div className="erreur">{erreur}</div>}
      </div>
    </div>
  );
}
const REACTION: Record<string, string> = {
  ecoute: 'Le témoin répond à ta question : à toi de recouper.',
  succes: 'Le témoin accepte l’échange et livre une information sûre.',
  echec: 'Le témoin refuse d’en dire plus.',
  depart: 'Tu salues le témoin et poursuis ton chemin.',
};

/** Retour immédiat d'une fouille (comme la fenêtre de réfutation) : objet trouvé, indice, piste brute, ou rien. Privé : seul le joueur qui fouille le voit. */
function ResultatFouille({ r, onFermer }: { r: NonNullable<DonneesJoueur['fouilleDernier']>; onFermer: () => void }) {
  const titre = r.lourde ? 'Fouille lourde' : 'Fouille légère';
  return (
    <div className="ap-modale" role="dialog" aria-modal="true" aria-label={`Résultat de la ${titre.toLowerCase()}`} onClick={onFermer}>
      <div className="ap-modale-carte petite ap-fouille" onClick={(e) => e.stopPropagation()}>
        <div className="ap-resultat-tete">
          <div className="ap-fouille-ico">{r.lourde ? '🔦' : '🔎'}</div>
          <div><b>{titre}</b><small>{r.lieu}</small></div>
        </div>
        {r.issue === 'objet' && r.objet && (
          <>
            <figure className="ap-fouille-objet">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgObjet(r.objet.id)} alt={r.objet.nom} />
              <figcaption><span>{r.objet.cat === 'relique' ? 'Relique découverte' : 'Objet découvert'}</span><b>{r.objet.nom}</b></figcaption>
            </figure>
            {r.lignes.length > 0 && <p className="ap-doux">{r.lignes.join(' ')}</p>}
          </>
        )}
        {r.issue === 'indice' && (
          <>
            {r.carte && (
              <figure className="ap-fouille-objet">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgCarte(r.carte.cat, r.carte.id)} alt={r.carte.nom} />
                <figcaption><span>Indice : carte écartée</span><b>{r.carte.nom}</b></figcaption>
              </figure>
            )}
            <div className="secrets">{r.lignes.map((l, i) => <div key={i}>{l}</div>)}</div>
            {r.carte && <p className="ap-doux">✅ Indice fiable : cette carte est hors de la solution, tu peux la barrer.</p>}
          </>
        )}
        {r.issue === 'piste' && (
          <>
            <div className="secrets">{r.lignes.map((l, i) => <div key={i}>{l}</div>)}</div>
            <p className="ap-doux">📜 Une piste brute n’est pas encore un indice : retourne à ton camp de base pour la recouper.</p>
          </>
        )}
        {r.issue === 'rien' && (
          <div className="ap-fouille-rien"><span>🕳️</span><b>Les fouilles n’ont rien donné.</b><small>Ni objet, ni indice dans ce lieu.</small></div>
        )}
        <button type="button" className="btn btn-or btn-bloc" onClick={onFermer}>Compris</button>
      </div>
    </div>
  );
}

function ResultatPnj({ r, onFermer }: { r: NonNullable<DonneesJoueur['pnjDernier']>; onFermer: () => void }) {
  return (
    <div className="ap-modale" role="dialog" aria-modal="true" aria-label="Ce que le témoin t’a appris" onClick={onFermer}>
      <div className="ap-modale-carte petite" onClick={(e) => e.stopPropagation()}>
        <div className="ap-resultat-tete">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgPnj(r.code)} alt="" /><div><b>{r.nom}</b><span className="ap-confiance mini"><Etoiles n={r.confiance} /></span><small>{r.choix ? `« ${r.choix} » · ${r.cout ?? 1} j · ` : ''}{r.issue === 'succes' && !r.incertain ? 'Le témoin accepte l’échange et livre une information sûre.' : REACTION[r.issue]}</small></div>
        </div>
        {r.lignes.length > 0 && <div className="secrets">{r.lignes.map((l, i) => <div key={i}>{l}</div>)}</div>}
        {!r.incertain && r.issue === 'succes' && r.lignes.length > 0 && <p className="ap-doux">✅ Informations fiables à 100 % : tu peux rayer ces cartes sans hésiter.</p>}
        {r.incertain && r.lignes.length > 0 && <p className="ap-doux">⚠️ Témoignage non vérifié : confiance <Etoiles n={r.confiance} />. Il peut être faux ou trompeur : recoupe-le avec tes autres indices avant de rayer une carte.</p>}
        {r.issue === 'echec' && <p className="ap-doux">Tu repars les mains vides. Ce PNJ ne te dira plus rien.</p>}
        <button type="button" className="btn btn-or btn-bloc" onClick={onFermer}>Compris</button>
      </div>
    </div>
  );
}

const JOURS_LIB: Record<number, string> = { 1: '1 jour', 2: '2 jours', 3: '3 jours', 4: '4 jours', 5: '5 jours', 6: '6 jours' };

/** Carte du monde pannable : repères, pions des enquêteurs, trajets colorés par nombre de jours (filtrables), grille de tous les trajets. */
function CarteMonde({ d, noeud, inspecte, onInspecter }: { d: DonneesJoueur; noeud: Record<string, NoeudJ>; inspecte: string; onInspecter: (id: string) => void }) {
  const defil = useRef<HTMLDivElement>(null);
  // Tout est affiché par défaut (1 à 5 jours selon la portée) : on mémorise seulement les durées que le joueur a masquées.
  const [masques, setMasques] = useState<number[]>([]);
  const [grille, setGrille] = useState(false);
  useEffect(() => {
    const el = defil.current; const n = noeud[d.positionId];
    if (el && n) el.scrollTo({ left: Math.max(0, (n.x / 100) * el.scrollWidth - el.clientWidth / 2), behavior: 'smooth' });
  }, [d.positionId, noeud]);
  const parNoeud = new Map<string, PionJ[]>();
  for (const p of d.pions) parNoeud.set(p.noeud, [...(parNoeud.get(p.noeud) ?? []), p]);

  const raccourci = d.destsMode === 'raccourci';
  const dureesPossibles = [1, 2, 3, 4, 5, 6].filter((j) => j <= d.portee);
  const jours = dureesPossibles.filter((j) => !masques.includes(j));
  const bascule = (j: number) => setMasques((c) => (c.includes(j) ? c.filter((x) => x !== j) : [...c, j]));
  /** Jours du trajet vers ce site, s'il est affiché (à portée, atteignable et filtre actif). */
  const joursAffiches = (id: string): number | null => {
    if (id === d.positionId) return null;
    const j = d.trajets[id];
    return j !== undefined && j <= d.portee && jours.includes(j) ? j : null;
  };
  const liste = d.noeuds
    .map((n) => ({ n, j: joursAffiches(n.id) }))
    .filter((x): x is { n: NoeudJ; j: number } => x.j !== null && !x.n.ferme)
    .sort((a, b) => a.j - b.j || a.n.nom.localeCompare(b.n.nom, 'fr'));

  return (
    <>
      <div className="ap-legende">
        <span><i className="pt actuel" />Ta position</span><span><i className="pt principal" />Principal (12)</span>
        <span><i className="pt secondaire" />Secondaire (5)</span>
        <span>⛺ Ton camp</span><span>🔎 Fouille légère</span><span>🔦 Fouillé à fond</span>
      </div>

      {raccourci ? (
        <p className="ap-doux">🧭 Raccourci temporel : tu peux te rendre sur n’importe quel site (1 jour), sauf les sites fermés et Atlantide tant qu’elle est bloquée.</p>
      ) : (
        <div className="ap-filtres" role="group" aria-label="Filtrer les trajets par durée">
          <span className="ap-doux">Trajets depuis {noeud[d.positionId]?.nom} :</span>
          {dureesPossibles.map((j) => (
            <button key={j} type="button" aria-pressed={jours.includes(j)} className={`ap-filtre j${j}${jours.includes(j) ? ' actif' : ''}`} onClick={() => bascule(j)}>{JOURS_LIB[j]}</button>
          ))}
        </div>
      )}

      <div className="ap-carte-defil" ref={defil}>
        <div className="ap-carte">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/archives/fond.webp" alt="Carte des Archives du Temps" draggable={false} />
          <div className="ap-carte-voile" />
          {d.noeuds.map((n) => {
            const j = raccourci ? (n.id in d.dests && n.id !== d.positionId ? 0 : null) : joursAffiches(n.id);
            const cls = `ap-rep ${n.type}${n.id === d.positionId ? ' actuel' : ''}${n.id === inspecte ? ' inspecte' : ''}${j !== null ? ` dest j${j}` : ''}${n.ferme ? ' ferme' : ''}${n.visite ? ' visite' : ''}${n.camp ? ' camp' : ''}`;
            return (
              <button key={n.id} type="button" className={cls} style={{ left: `${n.x}%`, top: `${n.y}%` }} onClick={() => onInspecter(n.id)} aria-label={n.nom}>
                {j !== null && j > 0 && <span className="ap-rep-jours">{j}</span>}
                {(n.camp || n.fouille) && <span className="ap-rep-badge">{n.camp ? '⛺' : ''}{n.fouille === 'approfondie' ? '🔦' : n.fouille === 'rapide' ? '🔎' : ''}</span>}
                {(n.id === inspecte || n.id === d.positionId) && <span className="ap-rep-nom">{n.ferme ? '⛔ ' : ''}{n.nom}</span>}
              </button>
            );
          })}
          {[...parNoeud.entries()].map(([id, pions]) => (
            <div key={id} className="ap-pions" style={{ left: `${noeud[id].x}%`, top: `${noeud[id].y}%` }}>
              {pions.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.id} className={`ap-pion${p.moi ? ' moi' : ''}${p.elimine ? ' elimine' : ''}`} src={imgPerso(p.perso)} alt={p.pseudo} title={p.pseudo} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {!raccourci && (
        <ul className="ap-trajets">
          {liste.length === 0 && <li className="ap-doux">Aucun site à ces durées : coche une autre durée ci-dessus.</li>}
          {liste.map(({ n, j }) => (
            <li key={n.id}>
              <button type="button" className={`ap-trajet j${j}${n.id === inspecte ? ' inspecte' : ''}`} onClick={() => onInspecter(n.id)}>
                <span>{n.nom}<small>{n.type === 'lieu' ? 'enquête' : 'témoin'}</small></span>
                <b className={`ap-badge j${j}`}>{j} j</b>
              </button>
            </li>
          ))}
        </ul>
      )}

      <button type="button" className={`ap-lien ap-btn-grille${grille ? ' actif' : ''}`} aria-expanded={grille} onClick={() => setGrille((v) => !v)}>
        {grille ? '▾ Masquer la grille' : '▸ Tous les trajets les plus courts'}
      </button>
      {grille && <GrilleTrajets d={d} onInspecter={onInspecter} />}
    </>
  );
}

/** Grille de tous les trajets les plus courts (en jours) entre les monuments, sites fermés et Atlantide bloquée exclus. */
function GrilleTrajets({ d, onInspecter }: { d: DonneesJoueur; onInspecter: (id: string) => void }) {
  const lignes = useMemo(() => d.noeuds.map((o) => ({ o, dist: distances(o.id, d.bloques) })), [d.noeuds, d.bloques]);
  return (
    <div className="ap-grille-bloc">
      <p className="ap-doux">Clique une ligne pour inspecter le site. 1 à 4 jours : tout le monde · 5 jours : Explorateur · 6 jours et plus : trop loin.</p>
      <div className="ap-grille-defil">
        <table className="ap-grille">
          <thead>
            <tr><th>Départ ↓ · Arrivée →</th>{d.noeuds.map((c) => <th key={c.id}>{c.nom}</th>)}</tr>
          </thead>
          <tbody>
            {lignes.map(({ o, dist }) => (
              <tr key={o.id} className={o.id === d.positionId ? 'ici' : ''} onClick={() => onInspecter(o.id)}>
                <th>{o.id === d.positionId ? '▶ ' : ''}{o.nom}</th>
                {d.noeuds.map((c) => {
                  if (c.id === o.id) return <td key={c.id} className="soi">—</td>;
                  const j = dist.get(c.id);
                  if (j === undefined || d.bloques.includes(c.id)) return <td key={c.id} className="bloque" title="Bloqué">🔒</td>;
                  return <td key={c.id} className={j <= 5 ? `j${j}` : 'loin'} title={`${o.nom} → ${c.nom} : ${j} jour${j > 1 ? 's' : ''}`}>{j} j</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Inspecteur({ d, n, pnj, envoi, erreur, onAller }: { d: DonneesJoueur; n?: NoeudJ; pnj: PnjJ[]; envoi: boolean; erreur: string; onAller: (id: string) => void }) {
  if (!n) return null;
  const local = pnj.find((p) => p.code === n.pnj);
  const dist = d.dests[n.id];
  const surPlace = n.id === d.positionId;
  const peut = d.monTour && dist !== undefined && !surPlace && !n.ferme;
  const trajet = d.trajets[n.id];
  const horsPortee = !surPlace && trajet !== undefined && trajet > d.portee && dist === undefined;
  const cout = dist !== undefined && d.destsMode === 'raccourci' ? '1 jour' : trajet === undefined ? '—' : surPlace ? 'Sur place' : `${trajet} jour${trajet > 1 ? 's' : ''}${horsPortee ? ' · trop loin' : ''}`;
  return (
    <div className="ap-insp">
      <div className="ap-insp-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgLieu(n.id)} alt="" />
      </div>
      <div className="ap-insp-corps">
        <div className="ap-insp-tete">
          <div>
            <span className={`ap-tag ${n.type === 'lieu' ? 'vert' : 'bleu'}`}>{n.type === 'lieu' ? 'Lieu principal' : 'Site secondaire'}</span>
            <span className="ap-doux"> {n.region}</span>
            <h3>{n.nom}</h3>
          </div>
          <div className="ap-cout"><small>Voyage</small><b>{cout}</b></div>
        </div>
        <div className="ap-role"><small>Rôle stratégique · {n.epoque}</small><p>{n.role}{n.type === 'secondaire' ? ' Aucune hypothèse possible ici : on y consulte seulement le témoin.' : ' Tu peux y formuler une hypothèse.'}</p></div>
        {n.ferme && <div className="erreur">⛔ Faille temporelle : site inaccessible pendant cette manche.</div>}
        {n.type === 'lieu' && (
          <div className="ap-quota">
            <span>Hypothèses ici</span><b className={n.bloque ? 'plein' : ''}>{n.quota} / {d.quotaMax}</b>
            {n.bloque && <small>Lieu bloqué : visite 2 autres lieux pour le rouvrir.</small>}
          </div>
        )}
        <div className="ap-quota"><span>Fouille</span><b>{n.fouille === 'approfondie' ? '🔦 Fouillé à fond' : n.fouille === 'rapide' ? '🔎 Fouille légère faite' : 'Non fouillé'}</b></div>
        {n.camp && <p className="ap-doux">⛺ Ton camp de base : on y analyse les pistes (1 jour), et, sous {d.ressourcement.seuil} jours restants, on s’y ressource (+{d.ressourcement.gain} jours contre ton tour).</p>}
        {!n.acces && <div className="erreur">🔒 Atlantide est verrouillée : découvre au moins une relique (clé) avec une fouille lourde.</div>}
        {n.id === 'atlantide' && n.acces && <p className="ap-doux">🔱 Chaque clé donne 1 indice à 100 % au choix (4 avec les 3 clés). Disponibles : <b>{d.atlantide.disponibles}</b> sur {d.atlantide.total}.</p>}
        <div className="ap-contact">
          {local ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgPnj(local.code)} alt="" />
              <div><small>Contact sur place</small><b>{local.nom}</b></div>
              <span className={`ap-tag ${local.vu ? 'gris' : 'vert'}`}>{local.vu ? 'Consulté' : 'À consulter'}</span>
            </>
          ) : <div><small>Contact sur place</small><b>Personne</b></div>}
        </div>
        <button type="button" className="ap-aller" disabled={!peut || envoi} onClick={() => onAller(n.id)}>
          {surPlace ? 'Vous êtes déjà sur ce lieu' : peut ? `Se rendre à ${n.nom}` : d.monTour && dist === undefined ? 'Hors de portée ce tour-ci' : 'Disponible à ton tour de déplacement'}
        </button>
        {erreur && <div className="erreur">{erreur}</div>}
      </div>
    </div>
  );
}

/** Réfutation reçue : la carte montrée en grand, par qui, avec fermeture automatique après 12 secondes. */
function ReveleRefutation({ r, onFermer }: { r: NonNullable<DonneesJoueur['refut']>; onFermer: () => void }) {
  const [reste, setReste] = useState(12);
  useEffect(() => {
    const t = setInterval(() => setReste((x) => x - 1), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (reste <= 0) onFermer(); }, [reste, onFermer]);
  const reponses = r.reponses;
  const CAT: Record<string, string> = { suspect: 'Suspect', artefact: 'Artefact', lieu: 'Lieu', mobile: 'Mobile' };
  return (
    <div className="ap-modale" role="dialog" aria-modal="true" aria-label="Réfutation" onClick={onFermer}>
      <div className="ap-modale-carte ap-refut" onClick={(e) => e.stopPropagation()}>
        {reponses.length > 0 ? (
          <>
            <div className="ap-refut-qui">
              {reponses.length === 1 && (/* eslint-disable-next-line @next/next/no-img-element */ <img src={imgPerso(reponses[0].parPerso)} alt="" />)}
              <div>
                <small>Ton hypothèse est réfutée</small>
                <b>{reponses.length === 1 ? `${reponses[0].par} te montre cette carte` : `${reponses.length} joueurs te montrent une carte`}</b>
              </div>
            </div>
            <div className="ap-refut-cartes">
              {reponses.map((x) => {
                const carte = CARTE_PAR_ID[x.carte];
                if (!carte) return null;
                return (
                  <figure className="ap-refut-carte" key={`${x.par}-${x.carte}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imgCarte(carte.cat, carte.id)} alt={carte.nom} />
                    <figcaption><span>{reponses.length > 1 ? `${x.par} · ` : ''}{CAT[carte.cat]}</span><b>{carte.nom}</b></figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="ap-doux">{reponses.length > 1 ? 'Ces cartes sont donc' : 'Cette carte est donc'} <b>hors de la solution</b>. Pense à {reponses.length > 1 ? 'les barrer' : 'la barrer'} dans ton carnet.</p>
          </>
        ) : (
          <>
            <div className="ap-refut-qui vide"><span>🎯</span><div><small>Aucune carte montrée</small><b>Personne ne peut réfuter ton hypothèse !</b></div></div>
            <p className="ap-doux">Aucun autre joueur ne détient ces cartes : elles sont peut-être toutes les quatre dans la solution… ou dans ta propre main. Vérifie ton carnet.</p>
          </>
        )}
        <div className="ap-refut-barre"><div style={{ animationDuration: '5s' }} /></div>
        <button type="button" className="btn btn-or btn-bloc" onClick={onFermer}>Compris ({Math.max(0, reste)} s)</button>
      </div>
    </div>
  );
}

/** Écran « Où vas-tu ? » : pas de liste de sites. On reste sur place, ou on se déplace en choisissant sur la carte. */
export function ChoixDeplacement({ d, envoi, erreur, onRester, onCarte }: { d: DonneesJoueur; envoi: boolean; erreur: string; onRester: () => void; onCarte: () => void }) {
  const raccourci = d.destsMode === 'raccourci';
  const peutRester = d.dests[d.positionId] !== undefined;
  const auCamp = d.camp === d.positionId;
  const ici = d.noeuds.find((n) => n.id === d.positionId);
  return (
    <div className="ap-deplacer">
      <h2 className="ap-h2">{raccourci ? 'Raccourci temporel' : 'Où vas-tu ?'}</h2>
      {peutRester && (
        <button type="button" className="ap-choix" disabled={envoi} onClick={onRester}>
          <b>📍 Rester à {ici?.nom}</b>
          <small>{auCamp ? 'Gratuit : analyse (1 j), ressourcement, fouille, témoin' : `Gratuit : fouille légère (1 j), fouille lourde (2 j), témoin, hypothèse (${3} j)`}</small>
        </button>
      )}
      <button type="button" className="ap-choix primaire" disabled={envoi} onClick={onCarte}>
        <b>🗺️ Me déplacer : choisir sur la carte</b>
        <small>{raccourci ? 'Tous les sites, pour 1 jour' : `Trajets de 0 à ${d.portee} jours · le reste de tes ${d.budgetMax} jours sert à agir`}</small>
      </button>
      {erreur && <div className="erreur">{erreur}</div>}
    </div>
  );
}

/** Collection : les 3 reliques qui ouvrent l'Atlantide et les 5 objets d'échange (monnaie de troc, usage unique). */
export function CollectionObjets({ d }: { d: DonneesJoueur }) {
  const reliques = d.objets.filter((o) => o.cat === 'relique');
  const echanges = d.objets.filter((o) => o.cat === 'echange');
  const nb = reliques.filter((o) => o.possede).length;
  return (
    <div className="ap-collection">
      <h2 className="ap-h2">Accès à l’Atlantide <small>({nb}/3 découvertes)</small></h2>
      <div className="ap-progres"><div style={{ width: `${(nb / 3) * 100}%` }} /></div>
      <p className="ap-doux">
        {nb === 0 ? 'Les 3 reliques sont des clés cachées sur la carte : une fouille lourde les révèle. Dès la première, l’Atlantide s’ouvre. Elles restent sur place : chaque enquêteur peut les trouver à son tour.'
          : `🔱 L’Atlantide est ouverte. Chaque clé donne 1 indice à 100 % au choix, et avec les 3 clés tu en as 4 (1 en bonus) : ${d.atlantide.total} au total, dont ${d.atlantide.accordes} déjà obtenu${d.atlantide.accordes > 1 ? 's' : ''}. Les indices ne se cumulent jamais : rapporte une nouvelle clé pour en débloquer d’autres.`}
      </p>
      <ul className="ap-galerie">
        {reliques.map((o) => <CarteObjet key={o.id} o={o} />)}
      </ul>

      <h2 className="ap-h2" style={{ marginTop: '1.2rem' }}>Monnaie d’échange <small>({echanges.filter((o) => o.possede).length} en poche)</small></h2>
      <p className="ap-doux">Remets-en un à un témoin : il est perdu, mais le témoin livre des informations sûres à 100 %. Un témoin ne reprend pas un objet qu’il a déjà reçu.</p>
      <ul className="ap-galerie">
        {echanges.map((o) => <CarteObjet key={o.id} o={o} />)}
      </ul>
    </div>
  );
}

function CarteObjet({ o }: { o: ObjetJ }) {
  const etat = o.possede ? 'possede' : o.cede ? 'cede' : o.pris ? 'pris' : 'inconnu';
  return (
    <li className={`ap-objet ${etat}`}>
      <div className="ap-objet-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgObjet(o.id)} alt="" loading="lazy" />
        {(etat === 'possede' || etat === 'cede') && <i>✓</i>}
        {etat === 'pris' && <i className="non">✗</i>}
      </div>
      <b>{o.nom}</b>
      <small>{etat === 'possede' ? (o.cat === 'relique' ? 'Découverte · reste sur place' : 'En poche · usage unique') : etat === 'cede' ? `Troqué à ${o.cede}` : etat === 'pris' ? 'Déjà pris par un autre enquêteur' : 'Pas encore trouvé'}</small>
    </li>
  );
}
