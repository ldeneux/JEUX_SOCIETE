'use client';
import { useEffect, useMemo, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { COULEURS, NOM_COULEUR, SYMBOLE, comparerAffichage, estAtout, estBout, estRoi, type Couleur } from '@/lib/jeux/tarot/cartes';
import { NOM_CONTRAT } from '@/lib/jeux/tarot/etat';
import type { DonneesTarotJoueur } from '@/lib/jeux/tarot/vues';
import css from './cartes.module.css';
import { CarteTarot } from './CarteTarotSvg';
import { useDecompte } from './decompte';
import { GageCarte } from '@/components/couple/GageCarte';

/** Écran joueur du Tarot : la table, les autres joueurs, ma main, et le panneau de la phase en cours (enchères, appel, écart, jeu). */
export function TarotJoueur({ code, vue, version }: { code: string; vue: VueJoueur; version: number }) {
  const u = (vue.donnees as unknown as { tarot: DonneesTarotJoueur }).tarot;
  const [finFerme, setFinFerme] = useState(false);
  useEffect(() => { if (!u.fin) setFinFerme(false); }, [u.fin]);
  const reste = useDecompte(version, u.restant);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [choix, setChoix] = useState<string[]>([]);
  const fin = vue.ecran === 'fin' && !!u.fin;
  const nom = (id: string) => u.joueurs.find((j) => j.id === id)?.pseudo ?? '…';
  const main = useMemo(() => [...u.moi.main].sort((a, b) => comparerAffichage(a.code, b.code)), [u.moi.main]);
  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 3500); return () => clearTimeout(t); }, [erreur]);
  useEffect(() => { setChoix([]); }, [u.phase, u.donne]);

  async function envoyer(id: string, valeur: Record<string, unknown> = {}) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); setChoix([]); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }

  const ecart = u.moi.ecart;
  /** Une carte peut-elle être écartée ? (ni roi ni bout ; atout seulement si c'est le seul moyen) */
  const ecartable = (c: string) => {
    if (!ecart || estRoi(c) || estBout(c)) return false;
    return estAtout(c) ? ecart.atoutsPermis.includes(c) : true;
  };
  const toucher = (c: { code: string; jouable: boolean }) => {
    if (!u.moi.monTour) return;
    if (u.phase === 'ecart' && ecart) {
      if (!ecartable(c.code)) return setErreur('Cette carte ne peut pas être écartée.');
      setChoix((x) => (x.includes(c.code) ? x.filter((y) => y !== c.code) : x.length < ecart.nombre ? [...x, c.code] : x));
      return;
    }
    if (u.phase === 'jeu') { if (!c.jouable) return setErreur('Tu dois fournir la couleur, sinon couper (et monter à l’atout).'); void envoyer('jouer', { carte: c.code }); }
  };

  const joueurCourant = u.joueurs.find((j) => j.courant);
  const message = u.phase === 'entre' ? 'Donne terminée : la suivante démarre…'
    : u.moi.monTour ? ({ encheres: 'À toi d’annoncer.', appel: 'Appelle un roi : son porteur sera ton partenaire secret.', ecart: `Écarte ${ecart?.nombre ?? ''} cartes.`, jeu: 'À toi de jouer.' } as Record<string, string>)[u.phase] ?? ''
    : `En attente de ${joueurCourant?.pseudo ?? '…'}`;
  const gagePourMoi = u.gage && u.gage.pour === u.moi.id;

  return (
    <div className={css.racine}>
      <div className={css.contenu}>
        <div className={css.haut}>
          <span><b>TAROT</b> · donne {u.donne}/{u.nbDonnes}</span>
          <span>Mon total : <strong>{u.joueurs.find((j) => j.id === u.moi.id)?.total}</strong></span>
          {u.phase !== 'entre' && !fin && <span className={`${css.timer}${u.moi.monTour && reste < 10 ? ` ${css.urgent}` : ''}`}>⏱ {Math.ceil(reste)} s</span>}
        </div>
        {u.contratNom && <div className={css.bandeauContrat}>{nom(u.preneurId!)} : <strong>{u.contratNom}</strong>{u.roiAppele ? ` · roi de ${NOM_COULEUR[u.roiAppele]} appelé${u.partenaireId ? ` · partenaire : ${nom(u.partenaireId)}` : ''}` : ''}{u.moi.estPartenaire ? ' · (tu es son partenaire, en secret)' : ''}</div>}

        <div className={css.table} style={{ flexDirection: 'column', gap: '.6rem' }}>
          {u.phase === 'jeu' || u.phase === 'entre' ? (
            <>
              <div className={css.pliTarot}>
                {u.pli.cartes.length === 0 && <span className={css.message}>Pli {u.numeroPli}/{u.nbPlis} : {joueurCourant?.pseudo} mène</span>}
                {u.pli.cartes.map((x) => <div key={x.joueur} className={css.carteJoueuse}><CarteTarot code={x.carte} largeur={58} /><span>{nom(x.joueur)}</span></div>)}
              </div>
              {u.dernierPli && u.pli.cartes.length === 0 && <div className={css.journal}>Dernier pli : {u.dernierPli.cartes.map((x) => `${nom(x.joueur)} ${x.carte}`).join(' · ')} → {nom(u.dernierPli.gagnant)}</div>}
            </>
          ) : u.chien && u.phase !== 'encheres' ? (
            <div className={css.pliTarot}>{u.chien.map((c) => <CarteTarot key={c} code={c} largeur={54} />)}</div>
          ) : (
            <div className={css.journal}>{u.joueurs.map((j) => <div key={j.id}>{j.pseudo} : {j.enchere ?? '…'}</div>)}</div>
          )}
        </div>

        {u.phase === 'encheres' && u.moi.monTour && (
          <div className={css.panneauTarot}>
            <h3>Ton enchère</h3>
            <div className={css.boutonsContrat}>
              <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('annoncer', { contrat: 0 })}>Passer</button>
              {[1, 2, 3, 4].map((k) => <button key={k} type="button" className={`${css.bouton} ${css.or}`} disabled={envoi || k < u.moi.enchereMin} onClick={() => void envoyer('annoncer', { contrat: k })}>{NOM_CONTRAT[k]}</button>)}
            </div>
          </div>
        )}
        {u.phase === 'appel' && u.moi.monTour && (
          <div className={css.panneauTarot}>
            <h3>Appelle un roi</h3>
            <div className={css.boutonsContrat}>
              {COULEURS.map((s: Couleur) => <button key={s} type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('appeler', { roi: s })}>{SYMBOLE[s]} {NOM_COULEUR[s]}{u.moi.rois.includes(s) ? '' : ' (le tien)'}</button>)}
            </div>
          </div>
        )}
        {u.phase === 'ecart' && u.moi.monTour && ecart && (
          <div className={css.panneauTarot}>
            <h3>Écart : {choix.length}/{ecart.nombre}</h3>
            <div className={css.journal}>Le chien est dans ta main. Ni roi, ni bout{ecart.atoutsPermis.length ? ' ; atouts permis : seulement faute de couleurs' : ' ; pas d’atout'}.</div>
            <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi || choix.length !== ecart.nombre} onClick={() => void envoyer('ecarter', { cartes: choix })}>Valider l’écart</button>
          </div>
        )}
        {u.moi.peutPoignee && <div className={css.actions}><button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('poignee')}>Annoncer une poignée</button></div>}

        <div className={css.message} role="status">{message}</div>
        {erreur && <div className={css.erreur} role="alert">{erreur}</div>}

        <div className={css.mainTarot} aria-label="Ma main">
          {main.map((c) => {
            const choisie = choix.includes(c.code);
            const clair = u.phase === 'jeu' && u.moi.monTour ? c.jouable : u.phase === 'ecart' && u.moi.monTour ? ecartable(c.code) : undefined;
            const duChien = u.phase === 'ecart' && u.chien?.includes(c.code);
            return <div key={c.code} style={duChien ? { outline: '2px solid #ffd374', borderRadius: 6 } : undefined}><CarteTarot code={c.code} largeur={64} jouable={clair} choisie={choisie} onClick={() => toucher(c)} /></div>;
          })}
        </div>
        <div className={css.adversaires}>
          {u.joueurs.filter((j) => j.id !== u.moi.id).map((j) => (
            <div key={j.id} className={`${css.adv}${j.courant ? ` ${css.courant}` : ''}`}>
              <b>{j.ia ? '🤖 ' : ''}{j.pseudo}</b>
              <span className={css.cartes}>🃏 {j.cartes}</span>
              <small>{j.victoires} pli{j.victoires > 1 ? 's' : ''}{j.preneur ? <span className={`${css.etiquette} ${css.rouge}`}>Preneur</span> : j.partenaire ? <span className={css.etiquette}>Partenaire</span> : j.enchere && u.phase === 'encheres' ? <span className={css.etiquette}>{j.enchere}</span> : null}</small>
            </div>
          ))}
        </div>

        {u.poignees.length > 0 && <div className={css.journal}>{u.poignees.map((p) => <div key={p.joueur}>Poignée {p.niveau} de {nom(p.joueur)} : {p.atouts.map((a) => a.slice(1)).join(', ')}</div>)}</div>}
        <div className={css.journal}>{u.journal.slice(0, 3).map((l) => <div key={l.n}>{l.texte}</div>)}</div>
      </div>

      {u.phase === 'entre' && u.bilan && !fin && (
        <div className={css.voile} role="status" style={{ background: 'rgba(2,6,4,.7)' }}>
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : undefined}>
            <h2>{u.bilan.reussi ? 'Contrat réussi' : 'Contrat chuté'}</h2>
            <p>{u.bilan.detail}</p>
            <table className={css.tableau}><tbody>{u.bilan.lignes.map((l) => <tr key={l.id}><td>{l.pseudo}</td><td>{l.scoreDonne > 0 ? '+' : ''}{l.scoreDonne}</td><td>{l.total} au total</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte}>🎭 Gage pour {nom(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte}>🎭 Gage pour {nom(u.gage.pour)} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
          </div>
        </div>
      )}
      {fin && u.fin && !finFerme && (
        <div className={css.voile} role="alertdialog" aria-modal="true">
          <div className={css.fenetre} style={u.gage?.code ? { maxWidth: 'min(94vw, 980px)', maxHeight: '92vh', overflowY: 'auto' } : { maxHeight: '92vh', overflowY: 'auto' }}>
            <h2>{u.fin.vainqueurs.includes(u.moi.id) ? '🏆 Victoire !' : u.fin.titre}</h2>
            <p>{u.fin.resume}</p>
            <table className={css.tableau}><tbody>{u.fin.scores.map((s, i) => <tr key={s.id}><td>{i + 1}. {s.pseudo}</td><td>{s.total} pt</td></tr>)}</tbody></table>
            {u.gage && (u.gage.code
              ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {nom(u.gage.pour)}</div><GageCarte code={u.gage.code} variante="mobile" /></>
              : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {nom(u.gage.pour)} : {u.gage.texte}</div>)}
            {gagePourMoi && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => void envoyer('gage_fait')}>C’est fait ✓</button>}
            {gagePourMoi && <button type="button" className={css.bouton} disabled={envoi} onClick={() => void envoyer('gage_change')}>🔄 Changer de gage</button>}
            <button type="button" className={css.bouton} onClick={() => setFinFerme(true)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
