'use client';
import { useEffect, useRef } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { MiniCarte } from './LoupGarouJoueur';

interface Evt { titre: string; texte: string }

/**
 * Écran partagé du Loup-Garou : « Chronique de Ravensburg ».
 * À gauche, le fil narratif de la partie ; à droite, le tableau général de tous les joueurs (vivants et éliminés).
 * Public uniquement : les vivants restent face cachée, les morts montrent la carte de leur rôle quand il est révélé.
 */
export function PlateauConsole({ vue, secondes }: { vue: VueConsole; secondes: number | null }) {
  const joueurs = [...vue.joueurs].sort((a, b) => a.place - b.place);
  const faits = new Set<string>([...((vue.donnees.prets as string[]) ?? []), ...((vue.donnees.aVote as string[]) ?? [])]);
  const chronique = ((vue.donnees.chronique as Evt[]) ?? []).slice().reverse();
  const revele = new Map(((vue.donnees.revele as { id: string; role: string; nom: string }[]) ?? []).map((r) => [r.id, r]));
  const roles = (vue.donnees.roles as { id: string; role: string; nom: string }[]) ?? [];
  const gagnants = new Set((vue.donnees.vainqueurs as string[]) ?? []);
  const nuit = Number(vue.donnees.nuitNum ?? 1);
  const fin = vue.ecran === 'fin';
  const estNuit = vue.ecran === 'nuit';
  const vivants = joueurs.filter((j) => j.vivant).length;
  const morts = joueurs.length - vivants;

  const phaseLabel = estNuit ? `Nuit ${nuit}`
    : fin ? 'Fin de partie'
    : vue.ecran === 'vote' ? `Jour ${nuit} · Vote du village`
    : vue.ecran === 'discussion' ? `Jour ${nuit} · Débats`
    : vue.ecran === 'election' ? `Jour ${nuit} · Élection du maire`
    : `Jour ${nuit}`;
  const badge = estNuit ? { t: 'Brouillage actif', c: 'nuit' } : vue.ecran === 'vote' || vue.ecran === 'election' ? { t: 'Votes en cours', c: 'vote' } : fin ? { t: 'Partie terminée', c: 'jour' } : { t: 'Débats publics', c: 'jour' };

  // Le fil défile en haut à chaque nouvel événement.
  const fil = useRef<HTMLDivElement>(null);
  useEffect(() => { fil.current?.scrollTo({ top: 0, behavior: 'smooth' }); }, [chronique.length]);

  return (
    <div className="cs">
      <div className={`nuit-voile${estNuit ? ' actif' : ''}`} />

      <header className="cs-haut">
        <div>
          <span className="cs-etiquette">Affichage public · console du maître</span>
          <h1>🌕 Chronique de Ravensburg <span className="cs-pastille">{joueurs.length} joueurs en lice</span></h1>
          <p>Le fil de la partie et le suivi global de la table.</p>
        </div>
        <div className="cs-phase">
          <small>Phase en cours</small>
          <b>{phaseLabel}</b>
          {secondes !== null && !fin && <span className="cs-chrono">{secondes}s</span>}
        </div>
      </header>

      <div className="cs-colonnes">
        <section className="cs-bloc cs-chronique">
          <div className="cs-bloc-tete">
            <h2>📜 Chronique &amp; actions</h2>
            <span className={`cs-badge ${badge.c}`}>{badge.t}</span>
          </div>
          <div className="cs-fil" ref={fil}>
            {!fin && (
              <article className="cs-evt direct">
                <div className="cs-evt-titre"><span className="cs-point" /> En ce moment · {vue.titre}</div>
                {vue.narration && <p>{vue.narration}</p>}
                {(vue.donnees.annonces as string[] | undefined)?.length ? <p>{(vue.donnees.annonces as string[]).join(' ')}</p> : null}
              </article>
            )}
            {chronique.map((e, i) => (
              <article key={`${chronique.length - i}-${e.titre}`} className="cs-evt">
                <div className="cs-evt-titre">{e.titre}</div>
                <p>{e.texte}</p>
              </article>
            ))}
            {chronique.length === 0 && <p className="cs-vide">La chronique s’écrira au fil de la nuit…</p>}
          </div>
        </section>

        <section className="cs-bloc cs-tableau">
          <div className="cs-bloc-tete">
            <div>
              <h2>👁️ Tableau général (vivants &amp; éliminés)</h2>
              <p>Les vivants restent face cachée ; un éliminé dévoile son rôle.</p>
            </div>
            <div className="cs-compteurs">
              <span className="vivants">{vivants} vivant{vivants > 1 ? 's' : ''}</span>
              <span className="morts">{morts} mort{morts > 1 ? 's' : ''}</span>
            </div>
          </div>
          <ul className="cs-grille">
            {joueurs.map((j) => {
              const r = revele.get(j.id);
              const role = fin ? roles.find((x) => x.id === j.id)?.role ?? null : r?.role ?? null;
              const nomRole = fin ? roles.find((x) => x.id === j.id)?.nom : r?.nom;
              return (
                <li key={j.id} className={`cs-joueur${j.vivant ? '' : ' mort'}${gagnants.has(j.id) ? ' gagnant' : ''}`}>
                  <div className="cs-carte">
                    <MiniCarte role={role} />
                    {j.badges.includes('maire') && <span className="cs-maire" title="Maire">👑</span>}
                    {faits.has(j.id) && <span className="cs-coche" title="a voté / est prêt">✓</span>}
                    {!j.vivant && <span className="cs-croix">MORT</span>}
                  </div>
                  <b className="cs-nom">{j.pseudo}</b>
                  <small className={j.vivant ? 'vie' : 'mortel'}>
                    {fin ? `${gagnants.has(j.id) ? '🏆 ' : ''}${nomRole ?? ''}${j.badges.includes('🤖') ? ' 🤖' : ''}` : j.vivant ? 'En vie' : `Rôle : ${nomRole ?? 'inconnu'}`}
                  </small>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
