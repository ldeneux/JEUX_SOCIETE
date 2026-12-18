'use client';
import { useMemo } from 'react';
import type { VueConsole } from '@/lib/jeux/contract';
import { obtenirCarte } from '@/lib/jeux/bataille/carte';
import { COULEURS } from '@/lib/jeux/bataille/parametres';
import type { DonneesConsoleBN, JoueurVue } from '@/lib/jeux/bataille/vues';
import { CarteBataille } from './CarteBataille';
import css from './bataille.module.css';
import { useHorloge } from './horloge';

const MODES: Record<string, string> = { classique: 'Équipe classique', individuel: 'Individuel', decouverte: 'Découverte · équipes secrètes' };
const mmss = (s: number) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0')}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

function Ligne({ j }: { j: JoueurVue }) {
  return (
    <div className={`${css.score}${j.vivant ? '' : ` ${css.mort}`}`}>
      <span className={css.pastille} style={{ background: COULEURS[j.couleur % COULEURS.length] }} />
      <span>{j.pseudo}<small>{j.vivant ? `${j.navires} navire${j.navires > 1 ? 's' : ''}` : 'éliminé'}</small></span>
      <b>{j.score}</b>
    </div>
  );
}

/**
 * Console (télé) de « Bataille navale » : le « méga radar ». N'affiche que de l'information publique :
 * navires démasqués (jamais les furtifs), tirs en vol, scores, journal. En mode découverte, aucune équipe avant la fin.
 */
export function PlateauBataille({ vue, secondes: _secondes }: { vue: VueConsole; secondes: number | null }) {
  const d = (vue.donnees as unknown as { bn: DonneesConsoleBN }).bn;
  const dt = useHorloge(`${d.t}:${d.navires.length}:${d.torpilles.length}`);
  const carte = obtenirCarte(d.carte);
  const equipes = useMemo(() => {
    if (!d.joueurs.some((j) => j.equipe !== null)) return null;
    const m = new Map<number, JoueurVue[]>();
    d.joueurs.forEach((j) => { if (j.equipe !== null) m.set(j.equipe, [...(m.get(j.equipe) ?? []), j]); });
    return [...m.entries()].map(([id, js]) => ({ id, js, total: js.reduce((s, j) => s + j.score, 0) })).sort((a, b) => b.total - a.total);
  }, [d.joueurs]);
  const classement = useMemo(() => [...d.joueurs].sort((a, b) => b.score - a.score), [d.joueurs]);
  const tJeu = d.t + Math.min(dt, d.pas * 2);

  return (
    <div className={css.console}>
      <header className={css.consoleHaut}>
        <div>
          <h1>⚓ BATAILLE NAVALE : À la conquête des archipels</h1>
          <p>{carte.nom} · {MODES[d.mode] ?? d.mode} · {d.joueurs.length} flottes · radar public : les navires à l’arrêt restent invisibles</p>
        </div>
        <div className={css.chronoBN}>{d.resultat ? 'Fin' : mmss(d.fin - tJeu)}</div>
      </header>

      <section className={css.consoleCarte}>
        <CarteBataille carteId={d.carte} navires={d.navires} torpilles={d.torpilles} joueurs={d.joueurs} dt={dt} />
        {d.resultat && (
          <div className={css.voile}>
            <div className={css.victoire}>
              <h2>🏆 {d.resultat.titre}</h2>
              <p>{d.resultat.histoire}</p>
            </div>
          </div>
        )}
      </section>

      <aside className={css.consoleCote}>
        <div className={css.panneauBN}>
          <div className="etiquette">Scores</div>
          {equipes ? (
            <div className={css.scores}>
              {equipes.map((e) => (
                <div key={e.id} className={css.scores}>
                  <div className="etiquette" style={{ margin: '.3rem 0 0' }}>Équipe {e.id + 1} · {e.total} pt</div>
                  {e.js.map((j) => <Ligne key={j.id} j={j} />)}
                </div>
              ))}
            </div>
          ) : (
            <div className={css.scores}>{classement.map((j) => <Ligne key={j.id} j={j} />)}</div>
          )}
        </div>
      </aside>

      <footer className={css.consoleBas}>
        <div className={`${css.panneauBN} ${css.fil}`}>
          {d.journal.slice(-5).map((l, i) => <div key={`${l.t}-${i}`}>{l.texte}</div>)}
        </div>
      </footer>
    </div>
  );
}
