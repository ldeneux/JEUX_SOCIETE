'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { Actions } from '@/components/Actions';
import { CarnetArchives, type DonneesCarnet } from '@/components/CarnetArchives';
import { CartePerso } from '@/components/CartePerso';
import { imgCarte, imgLieu, imgPerso, imgPnj } from '@/lib/jeux/archives/images';
import { PERSO_PAR_CODE } from '@/lib/jeux/archives/donnees';

interface NoeudJ { id: string; nom: string; type: 'lieu' | 'secondaire'; x: number; y: number; region: string; epoque: string; role: string; ferme: boolean; visite: boolean; pnj: string | null; quota: number; bloque: boolean; acces: boolean }
interface PionJ { id: string; pseudo: string; perso: string; noeud: string; elimine: boolean; moi: boolean }
interface PnjJ { code: string; nom: string; role: string; confiance: number; specialite: string | null; noeud: string | null; lieu: string | null; vu: boolean; ici: boolean }
export interface DonneesJoueur extends DonneesCarnet {
  positionId: string; pouvoirUtilise: boolean; manche: number; toursMax: number; etape: string; monTour: boolean;
  actif: { id: string; pseudo: string } | null; nbCartes: number; dests: Record<string, number>; destsMode: 'pas' | 'raccourci';
  noeuds: NoeudJ[]; pions: PionJ[]; pnj: PnjJ[];
  dialogue: { code: string; nom: string; role: string; parole: string; confiance: number; pVrai: number; premier: boolean; specialite: string | null; lieu: string } | null;
  pnjDernier: { code: string; nom: string; issue: 'ecoute' | 'succes' | 'echec' | 'depart'; lignes: string[]; confiance: number; incertain: boolean } | null;
  joursRestants: number; dernierJour: boolean; quotaMax: number; supremeDispo: boolean;
  narration: string; chronique: string[];
  hypotheses: { manche: number; auteur: string; cartes: { cat: string; id: string; nom: string }[]; refute: string | null }[];
}

type Onglet = 'camp' | 'enqueteur' | 'carte' | 'carnet' | 'indices';
const ETIQUETTE_CAT: Record<string, string> = { suspect: 'Suspect', artefact: 'Artefact', lieu: 'Lieu', mobile: 'Mobile' };
const SPECIALITE: Record<string, string> = { suspect: 'suspects', artefact: 'artefacts', lieu: 'lieux', mobile: 'mobiles' };

interface Props { code: string; vue: VueJoueur; version: number; pseudos: Record<string, string>; secondes: number | null; pseudo: string }

/** Interface joueur de « Les Archives du Temps » : bandeau d'état, carte du monde, carnet visuel, répertoire des PNJ, actions. */
export function ArchivesJoueur({ code, vue, version, pseudos, secondes, pseudo }: Props) {
  const d = vue.donnees as unknown as DonneesJoueur;
  const fin = vue.ecran === 'fin';
  const aAgir = vue.actions.length > 0;
  const [onglet, setOnglet] = useState<Onglet>('camp');
  const [inspecte, setInspecte] = useState<string>(d.positionId);
  const [envoi, setEnvoi] = useState(false);
  const [resultatVu, setResultatVu] = useState('');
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
  const restants = d.joursRestants;
  const ratio = restants / d.toursMax;
  const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
  // Paliers du Sablier des Archives (GDD V3) : 30 / 20 / 10 / 5 jours pour 40 jours.
  const phase = d.dernierJour ? ['Accusation obligatoire', 'danger']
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

  const voirSurCarte = (id: string | null) => { if (id) { setInspecte(id); setOnglet('carte'); } };
  const perso = PERSO_PAR_CODE[vue.carte?.code ?? ''];
  const main = d.carnet.flatMap((sec) => sec.cartes.filter((k) => k.statut === 'main').map((k) => ({ ...k, cat: sec.cat })));
  const tabs: { id: Onglet; icone: string; nom: string; alerte?: boolean }[] = [
    { id: 'camp', icone: fin ? '🏆' : '🏕️', nom: fin ? 'Verdict' : 'Camp de base', alerte: aAgir && onglet !== 'camp' },
    { id: 'enqueteur', icone: '🕵️', nom: 'Enquêteur' },
    { id: 'carte', icone: '🗺️', nom: 'Carte' },
    { id: 'carnet', icone: '📓', nom: 'Carnet' },
    { id: 'indices', icone: '🔎', nom: 'Indices' },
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
            <span className="ap-manche">⏳ <b>{restants}</b> jour{restants > 1 ? 's' : ''} restant{restants > 1 ? 's' : ''}</span>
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
                <small>📍 Camp de base · {ici.type === 'lieu' ? 'Lieu principal' : 'Site secondaire'}</small>
                <b>{ici.nom}</b>
                <em>{ici.region}</em>
              </span>
              <i>Carte →</i>
            </button>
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
          {aAgir && !d.dialogue && <Actions code={code} actions={vue.actions} version={version} pseudos={pseudos} />}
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
              <li><b>{d.pnj.filter((p) => p.vu).length}</b> / 15 PNJ consultés</li>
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
        <section className="ap-panneau"><CarnetArchives donnees={d} code={code} /></section>
      )}

      {/* ---------- Indices : ce que j'ai appris + répertoire des PNJ ---------- */}
      {onglet === 'indices' && (
        <section className="ap-panneau">
          <h2 className="ap-h2">Mes indices <small>({vue.secrets.length})</small></h2>
          {vue.secrets.length > 0 ? (
            <div className="secrets">{[...vue.secrets].reverse().map((s, i) => <div key={i}><b>{s.libelle}</b>{s.valeur}</div>)}</div>
          ) : <p className="ap-doux">Aucun indice pour l’instant : interroge un PNJ ou formule une hypothèse.</p>}

          <h2 className="ap-h2" style={{ marginTop: '1.2rem' }}>Les 15 PNJ</h2>
          <p className="ap-doux">Chaque témoin ne parle qu’une fois par enquêteur. Sur un lieu principal, interroger le PNJ remplace ton hypothèse ; sur un site secondaire, c’est tout l’intérêt de la visite.</p>
          <ul className="ap-pnj">
            {d.pnj.map((p) => (
              <li key={p.code} className={`${p.vu ? 'vu' : ''}${p.ici ? ' ici' : ''}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgPnj(p.code)} alt="" loading="lazy" />
                <div>
                  <b>{p.nom}</b>
                  <small>{p.lieu ?? '—'}{p.specialite ? ` · ${SPECIALITE[p.specialite]}` : ''}</small>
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

      {/* ---------- Dialogue avec un PNJ ---------- */}
      {d.dialogue && vue.actions[0]?.type === 'choix' && (
        <DialoguePnj dlg={d.dialogue} options={vue.actions[0].options} envoi={envoi} erreur={erreur}
          onChoix={async (valeur) => {
            setEnvoi(true); setErreur('');
            try { await appeler(`/api/salons/${code}/action`, { corps: { id: 'pnj', valeur } }); setOnglet('camp'); }
            catch (e) { setErreur((e as Error).message); }
            finally { setEnvoi(false); }
          }} />
      )}
      {!d.dialogue && d.pnjDernier && resultatVu !== `${d.joursRestants}:${d.pnjDernier.code}:${d.pnjDernier.issue}` && (
        <ResultatPnj r={d.pnjDernier} onFermer={() => setResultatVu(`${d.joursRestants}:${d.pnjDernier!.code}:${d.pnjDernier!.issue}`)} />
      )}
    </div>
  );
}

const Etoiles = ({ n }: { n: number }) => (
  <span className="ap-etoiles" role="img" aria-label={`Confiance ${n} sur 5`}>
    {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= n ? 'plein' : ''}>★</i>)}
  </span>
);

const APPROCHES: Record<string, { icone: string; titre: string; detail: (c: number, p: number) => string }> = {
  ecouter: { icone: '🤝', titre: 'L’écouter', detail: (c, p) => `Un témoignage : ${p} % de chances qu’il dise vrai. À recouper !` },
  presser: { icone: '⚡', titre: 'Le presser de questions', detail: (c) => `Deux témoignages, mais ${100 - c * 20} % de risque qu’il se ferme pour de bon.` },
  partir: { icone: '↩️', titre: 'Le remercier et poursuivre', detail: () => 'Il ne sera pas « consommé » : tu pourras revenir.' },
};

/** Fenêtre d'entretien : le PNJ se présente, dit sa réplique, affiche son niveau de confiance, et l'enquêteur choisit son approche. */
function DialoguePnj({ dlg, options, envoi, erreur, onChoix }: { dlg: NonNullable<DonneesJoueur['dialogue']>; options: { valeur: string; libelle: string }[]; envoi: boolean; erreur: string; onChoix: (v: string) => void }) {
  return (
    <div className="ap-modale" role="dialog" aria-modal="true" aria-label={`Entretien avec ${dlg.nom}`}>
      <div className="ap-modale-carte">
        <div className="ap-pnj-portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgPnj(dlg.code)} alt={dlg.nom} />
          <div className="ap-pnj-nom"><small>{dlg.lieu}</small><b>{dlg.nom}</b></div>
        </div>
        <div className="ap-confiance"><span>Niveau de confiance</span><Etoiles n={dlg.confiance} /><b>{dlg.confiance}/5</b></div>
        <blockquote className="ap-parole">« {dlg.parole} »<footer>{dlg.role}</footer></blockquote>
        <div className="ap-approches">
          {options.map((o) => {
            const a = APPROCHES[o.valeur];
            return (
              <button key={o.valeur} type="button" disabled={envoi} onClick={() => onChoix(o.valeur)} className={o.valeur === 'presser' ? 'risque' : ''}>
                <span className="ico">{a?.icone ?? '•'}</span>
                <span><b>{o.valeur === 'partir' && dlg.premier ? 'Quitter le lieu sans l’interroger' : a?.titre ?? o.libelle}</b><small>{a?.detail(dlg.confiance, dlg.pVrai) ?? ''}</small></span>
              </button>
            );
          })}
        </div>
        {erreur && <div className="erreur">{erreur}</div>}
      </div>
    </div>
  );
}

const REACTION: Record<string, string> = {
  ecoute: 'Le témoin parle sans détour.',
  succes: 'Sous la pression, le témoin finit par lâcher le morceau.',
  echec: 'Trop de questions : le témoin se ferme comme une huître. Plus rien à en tirer.',
  depart: 'Tu salues le témoin et poursuis ton chemin.',
};

function ResultatPnj({ r, onFermer }: { r: NonNullable<DonneesJoueur['pnjDernier']>; onFermer: () => void }) {
  return (
    <div className="ap-modale" role="dialog" aria-modal="true" aria-label="Ce que le témoin t’a appris" onClick={onFermer}>
      <div className="ap-modale-carte petite" onClick={(e) => e.stopPropagation()}>
        <div className="ap-resultat-tete">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgPnj(r.code)} alt="" /><div><b>{r.nom}</b><small>{REACTION[r.issue]}</small></div>
        </div>
        {r.lignes.length > 0 && <div className="secrets">{r.lignes.map((l, i) => <div key={i}>{l}</div>)}</div>}
        {r.incertain && r.lignes.length > 0 && <p className="ap-doux">⚠️ Témoignage non vérifié : confiance <Etoiles n={r.confiance} />. Il peut être faux ou trompeur : recoupe-le avec tes autres indices avant de rayer une carte.</p>}
        {r.issue === 'echec' && <p className="ap-doux">Tu repars les mains vides. Ce PNJ ne te dira plus rien.</p>}
        <button type="button" className="btn btn-or btn-bloc" onClick={onFermer}>Compris</button>
      </div>
    </div>
  );
}

/** Carte du monde pannable : repères principaux / secondaires, pions des enquêteurs, destinations possibles en surbrillance. */
function CarteMonde({ d, noeud, inspecte, onInspecter }: { d: DonneesJoueur; noeud: Record<string, NoeudJ>; inspecte: string; onInspecter: (id: string) => void }) {
  const defil = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = defil.current; const n = noeud[d.positionId];
    if (el && n) el.scrollTo({ left: Math.max(0, (n.x / 100) * el.scrollWidth - el.clientWidth / 2), behavior: 'smooth' });
  }, [d.positionId, noeud]);
  const parNoeud = new Map<string, PionJ[]>();
  for (const p of d.pions) parNoeud.set(p.noeud, [...(parNoeud.get(p.noeud) ?? []), p]);

  return (
    <>
      <div className="ap-legende">
        <span><i className="pt actuel" />Ta position</span><span><i className="pt principal" />Principal (12)</span>
        <span><i className="pt secondaire" />Secondaire (5)</span><span><i className="pt dest" />Accessible</span>
      </div>
      <div className="ap-carte-defil" ref={defil}>
        <div className="ap-carte">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/archives/fond.webp" alt="Carte des Archives du Temps" draggable={false} />
          <div className="ap-carte-voile" />
          {d.noeuds.map((n) => {
            const accessible = n.id in d.dests && n.id !== d.positionId;
            const cls = `ap-rep ${n.type}${n.id === d.positionId ? ' actuel' : ''}${n.id === inspecte ? ' inspecte' : ''}${accessible ? ' dest' : ''}${n.ferme ? ' ferme' : ''}${n.visite ? ' visite' : ''}`;
            return (
              <button key={n.id} type="button" className={cls} style={{ left: `${n.x}%`, top: `${n.y}%` }} onClick={() => onInspecter(n.id)} aria-label={n.nom}>
                {(n.id === inspecte || n.id === d.positionId) && <span className="ap-rep-nom">{n.ferme ? '⛔ ' : ''}{n.nom}</span>}
              </button>
            );
          })}
          {[...parNoeud.entries()].map(([id, liste]) => (
            <div key={id} className="ap-pions" style={{ left: `${noeud[id].x}%`, top: `${noeud[id].y}%` }}>
              {liste.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.id} className={`ap-pion${p.moi ? ' moi' : ''}${p.elimine ? ' elimine' : ''}`} src={imgPerso(p.perso)} alt={p.pseudo} title={p.pseudo} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Inspecteur({ d, n, pnj, envoi, erreur, onAller }: { d: DonneesJoueur; n?: NoeudJ; pnj: PnjJ[]; envoi: boolean; erreur: string; onAller: (id: string) => void }) {
  if (!n) return null;
  const local = pnj.find((p) => p.code === n.pnj);
  const dist = d.dests[n.id];
  const surPlace = n.id === d.positionId;
  const peut = d.monTour && dist !== undefined && !surPlace && !n.ferme;
  const cout = dist === undefined ? '—' : surPlace ? 'Position' : d.destsMode === 'raccourci' ? 'Instantané' : `${dist} pas`;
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
          <div className="ap-cout"><small>Trajet</small><b>{cout}</b></div>
        </div>
        <div className="ap-role"><small>Rôle stratégique · {n.epoque}</small><p>{n.role}{n.type === 'secondaire' ? ' Aucune hypothèse possible ici : on y consulte seulement le témoin.' : ' Tu peux y formuler une hypothèse.'}</p></div>
        {n.ferme && <div className="erreur">⛔ Faille temporelle : site inaccessible pendant cette manche.</div>}
        {n.type === 'lieu' && (
          <div className="ap-quota">
            <span>Hypothèses ici</span><b className={n.bloque ? 'plein' : ''}>{n.quota} / {d.quotaMax}</b>
            {n.bloque && <small>Lieu bloqué : visite 2 autres lieux pour le rouvrir.</small>}
          </div>
        )}
        {!n.acces && <div className="erreur">🔒 Atlantide est fermée : interroge le Marin ou le Cartographe (PNJ), ou détiens le Fragment atlantéen.</div>}
        {n.id === 'atlantide' && n.acces && d.supremeDispo && <p className="ap-doux">🔱 Ici, une fois par partie : la Consultation suprême élimine une carte de ton choix, avec certitude.</p>}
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
