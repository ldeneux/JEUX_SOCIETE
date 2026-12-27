'use client';
import { useEffect, useState } from 'react';
import { appeler } from '@/lib/client/api';
import { estJeuDeCartes } from '@/lib/jeux/cartes/registre';

/** Jeu du catalogue (extrait de /api/jeux). */
export interface JeuCatalogue { code: string; nom: string; description?: string; joueurs: { min: number; max: number }; modes: { code: string; nom: string; description?: string }[] }
export type EtapeFin = 'choix' | 'jeux' | 'modes';

const voile: React.CSSProperties = { position: 'fixed', inset: 0, zIndex: 100, display: 'grid', placeItems: 'center', padding: '1rem', background: 'rgba(5, 8, 14, .86)' };
const fenetre: React.CSSProperties = { width: 'min(94vw, 640px)', maxHeight: '92vh', overflowY: 'auto', display: 'grid', gap: '.8rem', padding: '1.4rem', borderRadius: 20, background: 'var(--fond-carte, #10161f)', border: '1px solid rgba(212, 175, 90, .6)', boxShadow: '0 20px 60px rgba(0, 0, 0, .7)' };

/** Fenêtre de fin de partie (présentation pure, testable) : trois choix, puis la liste des jeux et des modes pour « Nouveau jeu ». */
export function ModaleFinCartes(p: {
  etape: EtapeFin; jeuCourant: string; jeux: JeuCatalogue[]; nbJoueurs: number; jeuChoisi: JeuCatalogue | null; occupe: boolean; erreur: string;
  onRejouer: () => void; onNouveauJeu: () => void; onQuitter: () => void; onChoisirJeu: (j: JeuCatalogue) => void; onChoisirMode: (j: JeuCatalogue, mode: string) => void; onRetour: () => void;
}) {
  const courant = p.jeux.find((j) => j.code === p.jeuCourant);
  const autres = p.jeux.filter((j) => estJeuDeCartes(j.code) && j.code !== p.jeuCourant);
  return (
    <div style={voile} role="alertdialog" aria-modal="true" aria-labelledby="fin-partie-titre">
      <div style={fenetre}>
        {p.etape === 'choix' && (
          <>
            <h2 id="fin-partie-titre" style={{ margin: 0, textAlign: 'center' }}>🏁 Partie terminée</h2>
            <p style={{ margin: 0, textAlign: 'center', color: 'var(--doux, #aab4c0)' }}>Et maintenant ?</p>
            <button type="button" autoFocus className="btn btn-or btn-bloc btn-grand" disabled={p.occupe} onClick={p.onRejouer}>
              🔁 REJOUER<br /><small>Même jeu, mêmes joueurs{courant ? ` · ${courant.nom}` : ''}</small>
            </button>
            <button type="button" className="btn btn-bloc btn-grand" disabled={p.occupe} onClick={p.onNouveauJeu}>
              🃏 NOUVEAU JEU<br /><small>Un autre jeu de cartes, mêmes joueurs</small>
            </button>
            <button type="button" className="btn btn-bloc btn-grand" disabled={p.occupe} onClick={p.onQuitter}>
              🚪 QUITTER<br /><small>Retour à la console</small>
            </button>
          </>
        )}
        {p.etape === 'jeux' && (
          <>
            <h2 id="fin-partie-titre" style={{ margin: 0, textAlign: 'center' }}>🃏 Choisis le prochain jeu</h2>
            <p style={{ margin: 0, textAlign: 'center', color: 'var(--doux, #aab4c0)' }}>{p.nbJoueurs} joueur{p.nbJoueurs > 1 ? 's' : ''} à la table</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(10.5rem, 1fr))', gap: '.6rem' }}>
              {autres.map((j) => {
                const ok = p.nbJoueurs >= j.joueurs.min && p.nbJoueurs <= j.joueurs.max;
                return (
                  <button key={j.code} type="button" className="btn" disabled={p.occupe || !ok} onClick={() => p.onChoisirJeu(j)}
                    style={{ display: 'grid', justifyItems: 'center', gap: '.25rem', padding: '.6rem', minHeight: 120, opacity: ok ? 1 : 0.45 }}
                    aria-label={`${j.nom}${ok ? '' : ` (${j.joueurs.min} à ${j.joueurs.max} joueurs)`}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/jeux/${j.code}.webp`} alt="" width={56} height={56} style={{ objectFit: 'contain' }} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                    <strong>{j.nom}</strong>
                    <small>{ok ? `${j.joueurs.min} à ${j.joueurs.max} joueurs` : `pour ${j.joueurs.min} à ${j.joueurs.max} joueurs`}</small>
                  </button>
                );
              })}
            </div>
            <button type="button" className="btn btn-bloc" disabled={p.occupe} onClick={p.onRetour}>← Retour</button>
          </>
        )}
        {p.etape === 'modes' && p.jeuChoisi && (
          <>
            <h2 id="fin-partie-titre" style={{ margin: 0, textAlign: 'center' }}>{p.jeuChoisi.nom} : quel mode ?</h2>
            {p.jeuChoisi.modes.map((m, i) => (
              <button key={m.code} type="button" className={i === 0 ? 'btn btn-or btn-bloc' : 'btn btn-bloc'} disabled={p.occupe} onClick={() => p.onChoisirMode(p.jeuChoisi!, m.code)}>
                {m.nom}{m.description ? <><br /><small>{m.description}</small></> : null}
              </button>
            ))}
            <button type="button" className="btn btn-bloc" disabled={p.occupe} onClick={p.onRetour}>← Retour</button>
          </>
        )}
        {p.erreur && <div className="erreur" role="alert">{p.erreur}</div>}
        {p.occupe && <small style={{ textAlign: 'center', color: 'var(--doux, #aab4c0)' }}>Un instant…</small>}
      </div>
    </div>
  );
}

/**
 * Console, jeux de cartes : 10 secondes après la fin de la partie, la fenêtre propose REJOUER (même jeu, mêmes joueurs),
 * NOUVEAU JEU (autre jeu de cartes, mêmes joueurs) ou QUITTER (retour à la console générale). À monter uniquement quand l'écran est « fin ».
 */
export function FinPartieCartes({ code, jeuCode, jeux, nbJoueurs, delaiSecondes = 10, onChange, onQuitter }: {
  code: string; jeuCode: string; jeux: JeuCatalogue[]; nbJoueurs: number; delaiSecondes?: number; onChange: () => void; onQuitter: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [etape, setEtape] = useState<EtapeFin>('choix');
  const [jeuChoisi, setJeuChoisi] = useState<JeuCatalogue | null>(null);
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState('');
  useEffect(() => { const t = setTimeout(() => setVisible(true), delaiSecondes * 1000); return () => clearTimeout(t); }, [delaiSecondes]);
  if (!visible) return null;

  async function appel(url: string, corps: Record<string, unknown>) {
    setErreur(''); setOccupe(true);
    try { await appeler(url, { method: 'POST', corps }); onChange(); } catch (e) { setErreur((e as Error).message); }
    setOccupe(false);
  }
  const lancer = (j: JeuCatalogue, mode?: string) => void appel(`/api/salons/${code}/nouveau-jeu`, { jeu: j.code, ...(mode && { mode }) });

  return (
    <ModaleFinCartes
      etape={etape} jeuCourant={jeuCode} jeux={jeux} nbJoueurs={nbJoueurs} jeuChoisi={jeuChoisi} occupe={occupe} erreur={erreur}
      onRejouer={() => void appel(`/api/salons/${code}/rejouer`, {})}
      onNouveauJeu={() => { setErreur(''); setEtape('jeux'); }}
      onQuitter={onQuitter}
      onChoisirJeu={(j) => { if (j.modes.length > 1) { setJeuChoisi(j); setEtape('modes'); } else lancer(j); }}
      onChoisirMode={lancer}
      onRetour={() => { setErreur(''); setEtape(etape === 'modes' ? 'jeux' : 'choix'); }}
    />
  );
}
