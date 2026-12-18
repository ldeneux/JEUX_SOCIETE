'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { COULEURS, CLASSES, FLOTTE, PARAMS, type Classe } from '@/lib/jeux/bataille/parametres';
import type { DonneesJoueurBN, NavireVue } from '@/lib/jeux/bataille/vues';
import { CarteBataille } from './CarteBataille';
import css from './bataille.module.css';
import { posNavire, useHorloge } from './horloge';

interface Props { code: string; vue: VueJoueur; version: number; pseudos: Record<string, string>; secondes: number | null; pseudo: string }
type Mode = 'bouge' | 'tir' | 'ravitaille';

const mmss = (s: number) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0')}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
const classeEtat = (pv: number) => (pv > 50 ? '' : pv > 25 ? css.moyen : css.bas);

/**
 * Interface téléphone de « Bataille navale » : carte 2D vue de dessus, flotte, ordres (4 actions maximum par navire).
 * Le serveur n'envoie que ce que ce joueur a le droit de voir ; les mouvements sont animés ici entre deux diffusions.
 */
export function BatailleJoueur({ code, vue, version, pseudos }: Props) {
  const d = (vue.donnees as unknown as { bn: DonneesJoueurBN }).bn;
  const dt = useHorloge(version);
  const [selId, setSelId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>('bouge');
  const [cible, setCible] = useState<{ x: number; y: number } | null>(null);
  const [sousMenu, setSousMenu] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [focus, setFocus] = useState<{ x: number; y: number; zoom: number; cle: number } | null>(null);

  const miens = useMemo(() => d.navires.filter((n) => n.joueurId === d.moi.id), [d]);
  const flotte: Classe[] = d.flotte ?? FLOTTE;
  // Un emplacement par navire de départ : le k-ième navire d'une classe occupe le k-ième emplacement de cette classe (vide = coulé).
  const emplacements = useMemo(() => {
    const vus: Record<string, number> = {};
    return flotte.map((c) => { const k = vus[c] ?? 0; vus[c] = k + 1; return { c, n: miens.filter((n) => n.classe === c)[k] }; });
  }, [flotte, miens]);
  const sel = miens.find((n) => n.id === selId) ?? miens[0] ?? null;
  const fin = vue.ecran === 'fin';
  const elimine = vue.ecran === 'elimine';

  // Cadrage initial sur sa flotte, puis à la demande.
  const cadrer = useCallback(() => {
    if (!miens.length) return;
    setFocus({ x: miens.reduce((s, n) => s + n.x, 0) / miens.length, y: miens.reduce((s, n) => s + n.y, 0) / miens.length, zoom: 2.4, cle: Date.now() });
  }, [miens]);
  const cadre = useRef(false);
  useEffect(() => { if (!cadre.current && miens.length) { cadre.current = true; cadrer(); } }, [miens, cadrer]);

  // Vibration quand un de ses navires est touché.
  const pvAvant = useRef<number | null>(null);
  useEffect(() => {
    const total = miens.reduce((s, n) => s + (n.pvAbs ?? 0), 0);
    if (pvAvant.current !== null && total < pvAvant.current) navigator.vibrate?.([120, 60, 120]);
    pvAvant.current = total;
  }, [miens]);

  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 4000); return () => clearTimeout(t); }, [erreur]);
  useEffect(() => { setCible(null); setSousMenu(false); }, [selId, mode]);

  const joueurs = useMemo(() => new Map(d.joueurs.map((j) => [j.id, j])), [d.joueurs]);
  const nomDe = (id: string) => pseudos[id] ?? joueurs.get(id)?.pseudo ?? '…';
  const prete = (n: NavireVue) => (n.verrou ?? 0) - dt <= 0 && !n.act;
  const tJeu = d.t + Math.min(dt, d.pas * 2);
  const bouger = Math.max(0, d.moi.bougerAvant - dt);

  async function envoyer(id: string, valeur: Record<string, unknown>) {
    if (envoi) return;
    setEnvoi(true);
    setErreur('');
    try {
      await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } });
      setCible(null);
      setMode('bouge');
      setSousMenu(false);
    } catch (e) {
      setErreur((e as Error).message);
    }
    setEnvoi(false);
  }

  const portee = sel ? CLASSES[sel.classe].allure * PARAMS.verrouDeplacement : 0;
  const ravitaillables = useMemo(() => {
    if (!sel || sel.classe !== 'soutien') return [];
    return d.navires.filter((n) => n.id !== sel.id && (n.joueurId === d.moi.id || joueurs.get(n.joueurId)?.allie) && Math.hypot(n.x - sel.x, n.y - sel.y) <= PARAMS.ravitaillement.distance).map((n) => n.id);
  }, [d.navires, d.moi.id, joueurs, sel]);

  function toucher(x: number, y: number, navire: string | null) {
    if (fin || elimine) return;
    const n = navire ? d.navires.find((m) => m.id === navire) : undefined;
    if (mode === 'ravitaille') {
      if (n && sel && ravitaillables.includes(n.id)) void envoyer('ravitailler', { navire: sel.id, cible: n.id });
      return;
    }
    if (n && n.joueurId === d.moi.id && mode === 'bouge') { setSelId(n.id); return; }
    if (!sel || !prete(sel)) return;
    const q = posNavire(sel, dt);
    if (mode === 'bouge') {
      const L = Math.hypot(x - q.x, y - q.y);
      const k = L > portee ? portee / L : 1; // le point visé est ramené dans la portée : cap + allure
      setCible({ x: q.x + (x - q.x) * k, y: q.y + (y - q.y) * k });
    } else setCible({ x, y });
  }

  function confirmer() {
    if (!sel || !cible) return;
    void envoyer(mode === 'tir' ? 'tirer' : 'deplacer', { navire: sel.id, x: cible.x, y: cible.y });
  }

  // ------------------------------------------------------------- Rendu
  const distCible = sel && cible ? Math.hypot(cible.x - sel.x, cible.y - sel.y) : 0;
  const aide = fin ? '' : elimine ? 'Tu n’as plus de navire : tu regardes la fin de la bataille.'
    : !sel ? ''
    : sel.act === 'reparer' ? 'Réparation en cours : ton navire est visible de tous et ne bouge pas.'
    : sel.act === 'ravitailler' || sel.act === 'recoit' ? 'Ravitaillement en cours : ne bouge pas.'
    : !prete(sel) ? `Navire engagé encore ${Math.ceil((sel.verrou ?? 0) - dt)} s.`
    : mode === 'ravitaille' ? (ravitaillables.length ? 'Touche le navire allié à ravitailler.' : 'Aucun allié à moins de 4 cases.')
    : cible ? (mode === 'tir' ? 'Torpille : plus la cible est loin, moins elle est précise.' : `${distCible.toFixed(0)} cases en ${PARAMS.verrouDeplacement} s. Plus tu touches près, plus tu vas lentement.`)
    : mode === 'tir' ? `Touche la cible (portée ${PARAMS.torpille.portee} cases).`
    : `Touche la mer pour fixer le cap et l’allure (portée ${portee.toFixed(0)} cases).`;

  return (
    <div className={css.telephone}>
      <div className={css.bandeau}>
        <span>Score <b>{d.moi.score}</b></span>
        <span className={bouger <= 10 && !fin && !elimine ? css.urgent : ''}>{fin || elimine ? '' : `Bouger avant ${Math.ceil(bouger)} s`}</span>
        <span>{fin ? 'Terminé' : `⏱ ${mmss(d.fin - tJeu)}`}</span>
      </div>

      <div className={css.zoneCarte}>
        <CarteBataille
          carteId={d.carte} navires={d.navires} torpilles={d.torpilles} joueurs={d.joueurs} dt={dt}
          interactive={!fin} selection={fin || elimine ? null : sel?.id ?? null}
          zone={sel && !fin && !elimine && prete(sel) && mode !== 'ravitaille' ? { rayon: mode === 'tir' ? PARAMS.torpille.portee : portee, mode: mode === 'tir' ? 'tir' : 'bouge' } : null}
          cible={cible} surbrillance={mode === 'ravitaille' ? ravitaillables : undefined} focus={focus} onTap={toucher}
        />
      </div>

      {fin && d.resultat && (
        <div className={`panneau ${css.fin}`}>
          <h2>{d.resultat.gagnant ? '🏆 Victoire !' : d.resultat.titre}</h2>
          {d.resultat.gagnant && <p>{d.resultat.titre}</p>}
          <table className={css.table}><tbody>
            {d.resultat.scores.map((s, i) => (<tr key={i}><td>{i + 1}. {s.nom}</td><td>{s.points} pt</td><td>{s.navires} nav.</td></tr>))}
          </tbody></table>
        </div>
      )}

      {elimine && <div className={`panneau ${css.aide}`}>{aide}</div>}

      {!fin && (
        <>
          <div className={css.flotte}>
            {emplacements.map(({ c, n }, i) => {
              if (!n) return <div key={`${c}-${i}`} className={`${css.navire} ${css.coule}`}>{CLASSES[c].nom}<small>coulé</small></div>;
              const v = Math.max(0, (n.verrou ?? 0) - dt);
              return (
                <button key={n.id} type="button" className={`${css.navire} ${sel?.id === n.id ? css.choisi : ''}`} onClick={() => { setSelId(n.id); setMode('bouge'); }}>
                  <span style={{ color: COULEURS[d.moi.couleur % COULEURS.length] }}>●</span> {CLASSES[c].nom}
                  <span className={css.barre}><i className={classeEtat(n.pv)} style={{ width: `${n.pv}%` }} /></span>
                  <small>{n.torp} torp. · {n.act === 'reparer' ? 'répare' : n.act ? 'ravitaille' : v > 0 ? `${Math.ceil(v)} s` : 'prêt'}</small>
                </button>
              );
            })}
          </div>

          {sel && !elimine && (
            <>
              <div className={css.aide}>{aide}</div>
              {erreur && <div className="erreur">{erreur}</div>}
              {cible && (mode === 'bouge' || mode === 'tir') ? (
                <div className={css.confirm}>
                  <button className="btn btn-or" type="button" disabled={envoi} onClick={confirmer}>{mode === 'tir' ? 'Tirer' : 'Confirmer'}</button>
                  <button className="btn" type="button" onClick={() => setCible(null)}>Annuler</button>
                </div>
              ) : (
                <div className={css.actions}>
                  <button className={`btn${mode === 'bouge' ? ' btn-or' : ''}`} type="button" disabled={!prete(sel)} onClick={() => setMode('bouge')}>⛵ Déplacer</button>
                  <button className={`btn${mode === 'tir' ? ' btn-or' : ''}`} type="button" disabled={!prete(sel) || (sel.torp ?? 0) < 1} onClick={() => setMode('tir')}>🚀 Tirer ({sel.torp})</button>
                  {sel.act ? (
                    <button className="btn" type="button" disabled={envoi} onClick={() => void envoyer('arreter', { navire: sel.id })}>✋ Arrêter</button>
                  ) : (
                    <button className="btn" type="button" disabled={envoi || !prete(sel) || (sel.pv >= 100)} onClick={() => void envoyer('reparer', { navire: sel.id })}>🔧 Réparer</button>
                  )}
                  {sel.classe === 'soutien' && (
                    <button className={`btn${sousMenu || mode === 'ravitaille' ? ' btn-or' : ''}`} type="button" onClick={() => setSousMenu((s) => !s)}>📡 Soutien ▾</button>
                  )}
                  {sel.classe === 'soutien' && sousMenu && (
                    <>
                      <button className="btn" type="button" disabled={envoi || (sel.sonarRecharge ?? 0) - dt > 0} onClick={() => void envoyer('sonar', { navire: sel.id })}>
                        📡 Sonar{(sel.sonarRecharge ?? 0) - dt > 0 ? ` (${Math.ceil((sel.sonarRecharge ?? 0) - dt)} s)` : ''}
                      </button>
                      <button className="btn" type="button" disabled={!prete(sel)} onClick={() => { setMode('ravitaille'); setSousMenu(false); }}>📦 Ravitailler</button>
                    </>
                  )}
                </div>
              )}
              <button className="btn" type="button" style={{ minHeight: 40 }} onClick={cadrer}>Ma flotte</button>
            </>
          )}
        </>
      )}

      <div className={css.journal}>{d.journal.slice(-3).map((l, i) => <div key={i}>{l.texte}</div>)}</div>
      {d.mode !== 'individuel' && d.joueurs.some((j) => j.allie) && (
        <div className={css.aide}>Alliés : {d.joueurs.filter((j) => j.allie).map((j) => nomDe(j.id)).join(', ')}</div>
      )}
    </div>
  );
}
