'use client';
import { useEffect, useMemo, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { nomCarte, optionsCapture, priseValide, valeur } from '@/lib/jeux/scopa/cartes';
import type { DonneesScopaJoueur } from '@/lib/jeux/scopa/vues';
import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';
import { CarteScopa } from './CarteScopaSvg';
import { useDecompte } from './decompte';
import sc from './scopa.module.css';

/** Écran joueur de la Scopa : la table, mes trois cartes, et la prise à composer en touchant les cartes de la table. */
export function ScopaJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { scopa: DonneesScopaJoueur }).scopa;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [carte, setCarte] = useState<number | null>(null);
  const [prise, setPrise] = useState<number[]>([]);
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);

  const m = u.moi;
  const fin = vue.ecran === 'fin' && !!u.fin;
  const monCamp = u.unites[m.unite];
  const autres = u.joueurs.filter((j) => j.id !== m.id);
  const pseudo = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '';
  const gagePourMoi = u.gage && u.gage.pour === m.id;

  // Nouvelle situation (autre tour, autre table) : on repart d'une sélection vide.
  const cle = `${m.monTour}-${u.table.join(',')}-${m.main.join(',')}`;
  useEffect(() => { setCarte(null); setPrise([]); }, [cle]);

  const options = useMemo(() => (carte === null ? [] : optionsCapture(u.table, carte)), [carte, u.table]);
  const utilisables = useMemo(() => new Set(options.flat()), [options]);
  const valide = carte !== null && priseValide(u.table, carte, prise);
  const somme = prise.reduce((a, p) => a + valeur(p), 0);

  function choisirCarte(c: number) {
    if (!m.monTour || envoi) return;
    if (carte === c) { setCarte(null); setPrise([]); return; }
    setCarte(c);
    const o = optionsCapture(u.table, c);
    setPrise(o.length === 1 ? o[0] : []); // une seule prise possible : déjà préparée
  }
  function toucherTable(t: number) {
    if (carte === null || !options.length) return;
    if (prise.includes(t)) { setPrise(prise.filter((x) => x !== t)); return; }
    const essai = [...prise, t];
    // on n'accepte que les cartes qui peuvent encore mener à une prise autorisée
    if (options.some((o) => essai.every((x) => o.includes(x)))) setPrise(essai);
  }

  async function envoyer(id: string, valeurAction: Record<string, unknown> = {}) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur: valeurAction } }); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }

  const message = fin ? (u.fin!.vainqueurs.includes(m.id) ? 'Tu as gagné !' : 'Partie terminée')
    : u.phase === 'entre' ? 'Manche terminée : la suivante démarre…'
    : m.monTour ? (carte === null ? 'À toi : choisis une carte de ta main.'
      : options.length === 0 ? 'Rien à prendre : pose ta carte sur la table.'
      : options.every((o) => o.length === 1) ? 'Touche la carte de la table à prendre.' : `Touche les cartes de la table dont la somme fait ${valeur(carte)}.`)
    : `Au tour de ${u.joueurs.find((j) => j.courant)?.pseudo ?? '…'}`;
  const larg = u.table.length <= 6 ? 62 : u.table.length <= 10 ? 52 : 44;
  const d = u.dernier;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>SCOPA</b> · manche {u.manche} · donne {u.donne}</span>
          <span>{u.equipes ? 'Mon équipe' : 'Moi'} : <strong>{monCamp.points}</strong> pt</span>
          {u.phase === 'jeu' && !fin && <span className={`${css.timer}${m.monTour && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>

        <div className={sc.rangeeJoueurs}>
          {autres.map((j) => (
            <div key={j.id} className={`${sc.joueurSc}${j.courant ? ` ${sc.courant}` : ''}`} style={{ minWidth: '5.5rem', padding: '.3rem .6rem' }}>
              <b style={{ fontSize: '.85rem' }}>{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
              <div className={sc.mains}>{Array.from({ length: j.cartesEnMain }, (_, k) => <CarteScopa key={k} dos largeur={18} />)}</div>
            </div>
          ))}
        </div>

        <div className={sc.tableScopa}>
          {u.table.length ? u.table.map((t) => {
            const actif = carte !== null && options.length > 0;
            return (
              <CarteScopa key={t} id={t} largeur={larg} recente={d?.carte === t}
                onClick={actif && utilisables.has(t) ? () => toucherTable(t) : undefined}
                choisissable={actif && utilisables.has(t) && !prise.includes(t)}
                selectionnee={prise.includes(t)} grise={actif && !utilisables.has(t)} />
            );
          }) : <span className={sc.vide}>La table est vide</span>}
        </div>
        <div className={sc.pioche} style={{ justifySelf: 'center' }}>Pioche : {u.pioche} carte{u.pioche > 1 ? 's' : ''}</div>

        {d && <div className={sc.dernierCoup}>{d.scopa ? '🧹 SCOPA ! ' : ''}{pseudo(d.joueur)} {d.prise.length ? `prend ${d.prise.map(nomCarte).join(' + ')} avec ${nomCarte(d.carte)}` : `pose ${nomCarte(d.carte)}`}</div>}

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}
        {m.monTour && carte !== null && options.length > 0 && <div className={sc.sommeSel}>Somme choisie : {somme} / {valeur(carte)}</div>}

        <div className={sc.zoneMain} aria-label="Ma main">
          {m.main.map((c) => (
            <CarteScopa key={c} id={c} largeur={84} onClick={m.monTour && u.phase === 'jeu' ? () => choisirCarte(c) : undefined}
              choisissable={m.monTour && carte === null} selectionnee={carte === c} grise={carte !== null && carte !== c} desactive={envoi} />
          ))}
        </div>

        {m.monTour && carte !== null && (
          <div className={css.actions}>
            <button type="button" className={css.bouton} disabled={envoi} onClick={() => { setCarte(null); setPrise([]); }}>Annuler</button>
            {options.length === 0
              ? <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('jouer', { carte, prise: [] })}>Poser sur la table</button>
              : <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi || !valide} onClick={() => void envoyer('jouer', { carte, prise })}>Prendre{prise.length ? ` (${prise.length})` : ''}</button>}
          </div>
        )}

        <div className={sc.tableauScores}>
          {u.unites.map((x) => (
            <div key={x.idx} className={sc.ligneScore}>
              <div><b>{x.idx === m.unite ? (u.equipes ? 'Mon équipe' : 'Moi') : x.noms}</b><small>🂠 {x.cartes} · 🪙 {x.denari}{x.settebello ? ' · ✨ settebello' : ''} · 🧹 {x.scope}</small></div>
              <span className={sc.points}>{x.points}</span>
            </div>
          ))}
        </div>
        <div className={css.journal}>{u.journal.slice(0, 4).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {u.phase === 'entre' && u.bilan && !fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.6)' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : { maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>Fin de la manche {u.manche}</h2>
            <table className={css.tableau}><tbody>{u.bilan.map((b) => <tr key={b.unite}><td>{b.noms}</td><td>+{b.gagnes}</td><td>{b.total} au total</td></tr>)}</tbody></table>
            {u.bilan.map((b) => <div key={b.unite} className={css.texte} style={{ fontSize: '.85rem', opacity: .85 }}>{b.noms} : {b.details.join(' · ') || 'aucun point'}</div>)}
            {u.gage && (u.gage.code
              ? <><div className={css.texte}>🎭 Gage pour {pseudo(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte}>🎭 Gage pour {pseudo(u.gage.pour)} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
          </div>
        </div>
      )}

      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : { maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>{u.fin.vainqueurs.includes(m.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.unite}><td>{i + 1}. {s.noms}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {pseudo(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {pseudo(u.gage.pour)} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
            {erreur && <div className={css.erreur} role="alert">{erreur}</div>}
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
