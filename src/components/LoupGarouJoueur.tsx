'use client';
import { useEffect, useMemo, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { Actions } from '@/components/Actions';
import { CarteRole, DosCarte } from '@/components/CarteRole';
import { CARTES_ILLUSTREES, ROLES_INFO } from '@/lib/jeux/loupgarou/roles-info';

interface Tuile { id: string; pseudo: string; place: number; vivant: boolean; maire: boolean; moi: boolean; role: string | null; nomRole: string | null; allie: boolean; gracie: boolean }
export interface DonneesLG {
  moi: { id: string; role: string; nom: string; camp: string; campCode: string; objectif: string; vivant: boolean; maire: boolean };
  phase: string; nuit: number; estNuit: boolean; vivants: number; total: number;
  table: Tuile[];
  votes: { jour: number; votant: string; cible: string }[];
}
type Statut = 'neutre' | 'allie' | 'suspect' | 'cible';
const STATUTS: { v: Statut; nom: string }[] = [{ v: 'neutre', nom: '❓ Neutre' }, { v: 'allie', nom: '🟢 Allié' }, { v: 'suspect', nom: '🟠 Suspect' }, { v: 'cible', nom: '🔴 Cible' }];

/** Miniature de carte : le dos tant que le rôle n'est pas connu, la carte du profil dès qu'il est identifié. */
export function MiniCarte({ role }: { role: string | null }) {
  if (!role) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="lg-mini dos" src="/ravensburg/mini/dos.webp" alt="Rôle inconnu" loading="lazy" width={240} height={360} />;
  }
  if (CARTES_ILLUSTREES.has(role)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="lg-mini" src={`/ravensburg/mini/${role}.webp`} alt={role} loading="lazy" width={240} height={360} />;
  }
  return <span className="lg-mini sans">{ROLES_INFO[role]?.emoji ?? '❔'}</span>;
}

interface Props { code: string; vue: VueJoueur; version: number; pseudos: Record<string, string>; secondes: number | null; pseudo: string }

/** Interface joueur du Loup-Garou : bandeau du rôle secret, zone d'action, matrice des votes, cartographie de la table, mode furtif nocturne. */
export function LoupGarouJoueur({ code, vue, version, pseudos, secondes, pseudo }: Props) {
  const d = vue.donnees as unknown as DonneesLG;
  const fin = vue.ecran === 'fin';
  const [carteOuverte, setCarteOuverte] = useState<string | null>(null);
  const [matrice, setMatrice] = useState(false);
  const [montrerMorts, setMontrerMorts] = useState(true);
  const [cibles, setCibles] = useState(false);
  const [statuts, setStatuts] = useState<Record<string, Statut>>({});
  const [furtifVu, setFurtifVu] = useState(0);
  const cle = `lg-statuts-${code}`;

  useEffect(() => { try { setStatuts(JSON.parse(localStorage.getItem(cle) ?? '{}')); } catch { /* stockage indisponible */ } }, [cle]);
  const marquer = (id: string, s: Statut) => setStatuts((m) => {
    const suiv = { ...m, [id]: s };
    try { localStorage.setItem(cle, JSON.stringify(suiv)); } catch { /* ignoré */ }
    return suiv;
  });

  // Mode furtif : au début de chaque nuit, un écran demande à tout le monde de « valider sa présence » (masque le bruit des clics).
  const furtif = d.estNuit && !fin && d.moi.vivant && furtifVu !== d.nuit;
  const urgent = secondes !== null && secondes <= 5;
  const info = ROLES_INFO[d.moi.role];
  const statutDe = (t: Tuile): Statut => statuts[t.id] ?? (t.allie ? 'allie' : 'neutre');
  const tuiles = useMemo(() => d.table.filter((t) => (montrerMorts || t.vivant) && (!cibles || statutDe(t) === 'cible')), [d.table, montrerMorts, cibles, statuts]); // eslint-disable-line react-hooks/exhaustive-deps
  const nom = (id: string) => d.table.find((t) => t.id === id)?.pseudo ?? '…';
  const emoji = ROLES_INFO[d.moi.role]?.emoji ?? '🎴';

  return (
    <div className="lg">
      {/* ---------- Bandeau du haut : rôle secret ---------- */}
      <header className="lg-haut">
        <button type="button" className="lg-role-carte" onClick={() => setCarteOuverte(d.moi.role)} aria-label="Voir ma carte en grand">
          <MiniCarte role={d.moi.role} />
          <small>Voir</small>
        </button>
        <div className="lg-role-texte">
          <span className="lg-etiquette">Votre rôle secret · {pseudo || 'Joueur'}</span>
          <h1>{emoji} {d.moi.nom} <span className={`lg-camp ${d.moi.campCode}`}>{d.moi.camp}</span></h1>
          <p>🎯 <b>Objectif :</b> {d.moi.objectif}</p>
        </div>
        <div className="lg-phase">
          <small>Phase actuelle</small>
          <b>{d.phase}</b>
          <span className={`lg-chrono${urgent ? ' urgent' : ''}`}>{secondes !== null && !fin ? `${secondes}s` : ' '}</span>
        </div>
      </header>

      <div className="lg-infos">
        <div><b>🌙 La nuit (secret)</b><p>{info?.resume ?? 'Dors, village : les loups rôdent.'}</p></div>
        <div><b>☀️ Le jour (public)</b><p>Débats, puis vote. Analyse les votes publics pour repérer les incohérences.</p></div>
      </div>

      <div className="lg-colonnes">
        {/* ---------- Colonne gauche : votes + action ---------- */}
        <div className="lg-gauche">
          <section className="lg-bloc milieu">
            <h2>📊 Analyse des votes</h2>
            <p>Consulte la grille croisée des votes de jour.</p>
            <button type="button" className="lg-btn" onClick={() => setMatrice(true)}>🔍 Ouvrir la matrice croisée</button>
          </section>

          <section className="lg-bloc lg-action">
            <h2>⚔️ Zone d’action</h2>
            <div className="lg-etat">
              {vue.ecran === 'dors' && <div className="lg-lune">🌙</div>}
              {vue.ecran === 'mort' && <div className="lg-lune">🪦</div>}
              {fin && <div className="lg-lune">{vue.message?.startsWith('Victoire') ? '🏆' : '🕯️'}</div>}
              <h3>{vue.titre}</h3>
              {vue.message && <div className="message">{vue.message}</div>}
            </div>
            {vue.actions.length > 0 && <Actions code={code} actions={vue.actions} version={version} pseudos={pseudos} />}
            {vue.secrets.length > 0 && (
              <details className="lg-secrets" open={fin}>
                <summary>Mes informations ({vue.secrets.length})</summary>
                <div className="secrets">{[...vue.secrets].reverse().map((s, i) => <div key={i}><b>{s.libelle}</b>{s.valeur}</div>)}</div>
              </details>
            )}
          </section>
        </div>

        {/* ---------- Colonne droite : cartographie de la table ---------- */}
        <section className="lg-bloc lg-table">
          <div className="lg-table-tete">
            <div>
              <h2>👁️ Cartographie de la table ({d.total} joueurs)</h2>
              <p><span className="vert">■ Vert = allié</span> · <span className="orange">■ Orange = suspect</span> · <span className="rouge">■ Rouge = cible</span></p>
            </div>
            <span className="lg-compteur">{d.vivants} / {d.total} vivants</span>
          </div>
          <p className="lg-aide">Les joueurs restent <b>face cachée</b> tant que leur rôle n’est pas connu. Dès qu’on le découvre, leur carte apparaît.</p>
          <div className="lg-filtres">
            <label><input type="checkbox" checked={montrerMorts} onChange={(e) => setMontrerMorts(e.target.checked)} /> Afficher les joueurs éliminés</label>
            <label><input type="checkbox" checked={cibles} onChange={(e) => setCibles(e.target.checked)} /> Mes cibles uniquement (rouge)</label>
          </div>
          <ul className="lg-grille">
            {tuiles.length === 0 && <li className="vide">Aucun joueur ne correspond aux filtres sélectionnés.</li>}
            {tuiles.map((t) => {
              const s = statutDe(t);
              return (
                <li key={t.id} className={`lg-tuile${t.vivant ? '' : ' mort'}${t.moi ? ' moi' : ''} s-${s}`}>
                  <button type="button" className="lg-tuile-carte" disabled={!t.role} onClick={() => t.role && setCarteOuverte(t.role)} aria-label={t.role ? `Voir la carte de ${t.pseudo}` : `${t.pseudo} : rôle inconnu`}>
                    <MiniCarte role={t.role} />
                    <span className="lg-num">{t.place + 1}</span>
                    {t.maire && <span className="lg-maire" title="Maire">👑</span>}
                    {!t.vivant && <span className="lg-mort">MORT</span>}
                  </button>
                  <b className="lg-nom">{t.moi ? `${t.pseudo} (moi)` : t.pseudo}</b>
                  <small className="lg-roletexte">{t.nomRole ?? 'Rôle inconnu'}{t.gracie ? ' · gracié' : ''}</small>
                  {!t.vivant ? null : t.moi ? <small className="lg-roletexte or">C’est toi</small> : (
                    <select value={s} onChange={(e) => marquer(t.id, e.target.value as Statut)} aria-label={`Statut de ${t.pseudo}`}>
                      {STATUTS.map((o) => <option key={o.v} value={o.v}>{o.nom}</option>)}
                    </select>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* ---------- Mode furtif nocturne ---------- */}
      {furtif && (
        <div className="lg-furtif" role="dialog" aria-modal="true" aria-label="Mode furtif">
          <div className="lg-lune">🌙</div>
          <h2>Phase de nuit · mode furtif actif</h2>
          <p>Tout le village dort. Pour que le bruit des clics ne trahisse pas ton rôle, <b>chaque joueur valide cet écran</b> : tout le monde touche son téléphone en même temps.</p>
          <button type="button" className="btn btn-or btn-bloc" onClick={() => setFurtifVu(d.nuit)}>🔒 Valider ma présence (furtif)</button>
        </div>
      )}

      {/* ---------- Matrice croisée des votes ---------- */}
      {matrice && <MatriceVotes d={d} nom={nom} onFermer={() => setMatrice(false)} />}

      {/* ---------- Carte en grand ---------- */}
      {carteOuverte && (
        <div className="carte-modale" onClick={() => setCarteOuverte(null)} role="dialog" aria-label="Carte">
          <CarteRole code={carteOuverte} grande />
          <h2 style={{ margin: 0, color: 'var(--or-clair)' }}>{ROLES_INFO[carteOuverte] ? `${ROLES_INFO[carteOuverte].emoji} ` : ''}{d.table.find((t) => t.role === carteOuverte)?.nomRole ?? d.moi.nom}</h2>
          <p>{ROLES_INFO[carteOuverte]?.resume}</p>
          <button className="btn btn-or">Fermer</button>
        </div>
      )}
    </div>
  );
}

function MatriceVotes({ d, nom, onFermer }: { d: DonneesLG; nom: (id: string) => string; onFermer: () => void }) {
  const jours = [...new Set(d.votes.map((v) => v.jour))].sort((a, b) => a - b);
  const [jour, setJour] = useState<number | 'tous'>('tous');
  const votes = d.votes.filter((v) => jour === 'tous' || v.jour === jour);
  const compte = new Map<string, number>();
  for (const v of votes) compte.set(`${v.votant}>${v.cible}`, (compte.get(`${v.votant}>${v.cible}`) ?? 0) + 1);
  const total = (cible: string) => votes.filter((v) => v.cible === cible).length;
  const ordre = d.table.map((t) => t.id);
  return (
    <div className="lg-modale" role="dialog" aria-modal="true" aria-label="Matrice croisée des votes" onClick={onFermer}>
      <div className="lg-modale-carte" onClick={(e) => e.stopPropagation()}>
        <div className="lg-modale-tete"><h3>📊 Matrice croisée des votes (public)</h3><button type="button" onClick={onFermer} aria-label="Fermer">✕</button></div>
        <p className="lg-aide">Lignes = votants · colonnes = cibles visées. {jours.length === 0 ? 'Aucun vote public pour l’instant.' : ''}</p>
        {jours.length > 0 && (
          <div className="lg-filtres">
            <label>Jour : <select value={String(jour)} onChange={(e) => setJour(e.target.value === 'tous' ? 'tous' : Number(e.target.value))}>
              <option value="tous">Cumul</option>{jours.map((j) => <option key={j} value={j}>Jour {j}</option>)}
            </select></label>
          </div>
        )}
        <div className="lg-matrice">
          <table>
            <thead><tr><th>Vote ↓ / cible →</th>{ordre.map((id) => <th key={id} title={nom(id)}>{nom(id).slice(0, 4)}</th>)}</tr></thead>
            <tbody>
              {ordre.map((v) => (
                <tr key={v}><th title={nom(v)}>{nom(v)}</th>
                  {ordre.map((c) => v === c ? <td key={c} className="diag">–</td> : <td key={c} className={compte.get(`${v}>${c}`) ? 'vote' : ''}>{compte.get(`${v}>${c}`) || ''}</td>)}
                </tr>
              ))}
            </tbody>
            <tfoot><tr><th>Total reçu</th>{ordre.map((c) => <td key={c} className={total(c) ? 'vote' : ''}>{total(c) || ''}</td>)}</tr></tfoot>
          </table>
        </div>
        <button type="button" className="btn btn-or btn-bloc" onClick={onFermer}>Fermer</button>
      </div>
    </div>
  );
}
