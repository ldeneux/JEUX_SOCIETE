'use client';
import { useState } from 'react';
import { COMBINAISONS } from '@/lib/jeux/poker/combinaisons';
import type { AidePoker } from '@/lib/jeux/poker/aide';
import { CartePoker } from './CartePoker';
import pk from './poker.module.css';

const PHASES: Record<string, string> = { preflop: 'AVANT-FLOP', flop: 'FLOP', turn: 'TURN', river: 'RIVIÈRE' };

/** Une décimale (les issues totalisent 100 %) : 37,5 % ; moins de 0,1 % → « <0,1 % ». */
export function formatPct(p: number): string {
  if (p < 0.1) return '<0,1 %';
  return `${p.toFixed(1).replace('.', ',')} %`;
}

/** Liste des combinaisons : de la plus forte à la plus faible, avec exemple, état (obtenue / possible / impossible) et explication au toucher. */
export function PanneauCombinaisons({ aide }: { aide: AidePoker }) {
  const [tous, setTous] = useState(false);
  const [ouverts, setOuverts] = useState<number[]>([]);
  const liste = [...aide.combos].reverse();
  return (
    <section aria-label="Combinaisons">
      <h2 className={pk.titrePanneau}><span>Combinaisons</span></h2>
      <label className={pk.filtre}>
        <input type="checkbox" checked={tous} onChange={(e) => setTous(e.target.checked)} />
        <span>Afficher aussi les impossibles / inférieures</span>
      </label>
      <ul className={pk.listeCombos}>
        {liste.map((c) => {
          const info = COMBINAISONS[c.idx];
          const meilleureObtenue = c.idx === aide.meilleure;
          if (!tous && !(c.etat === 'possible' || meilleureObtenue)) return null;
          const etat = meilleureObtenue ? 'obtenue' : c.etat;
          const badge = c.etat === 'obtenue' ? (aide.phase === 'river' && meilleureObtenue ? 'Finale' : 'Obtenue') : c.etat === 'possible' ? formatPct(c.pct ?? 0) : 'Impossible';
          const ouvert = ouverts.includes(c.idx);
          return (
            <li key={c.idx} className={`${pk.combo} ${pk[etat]}`}>
              <button type="button" className={pk.comboBouton} aria-expanded={ouvert} onClick={() => setOuverts(ouvert ? ouverts.filter((x) => x !== c.idx) : [...ouverts, c.idx])}>
                <span className={pk.comboHaut}><span className={pk.comboNom}>{info.nom}</span><span className={pk.comboBadge}>{badge}</span></span>
                <span className={pk.miniCartes}>{info.exemple.map((k, i) => <CartePoker key={i} code={k.c} largeur={26} grise={k.dim} decor />)}</span>
              </button>
              {ouvert && <div className={pk.comboInfo}>{info.explication}</div>}
            </li>
          );
        })}
      </ul>
      <p className={pk.noteAide}>Seules les combinaisons <b>encore possibles</b> et votre <b>meilleure combinaison</b> s’affichent. Touchez une ligne pour l’explication.</p>
    </section>
  );
}

/** Statistiques de ma main : chances de victoire et probabilité d'atteindre chaque combinaison, recalculées à chaque carte. */
export function PanneauStats({ aide }: { aide: AidePoker }) {
  const barres: { label: string; pct: number; vert?: boolean }[] = [
    { label: `${COMBINAISONS[aide.meilleure].nom} (ou mieux)`, pct: 100, vert: true },
    ...aide.combos.filter((c) => c.etat === 'possible').map((c) => ({ label: COMBINAISONS[c.idx].nom, pct: c.pct ?? 0 })),
  ];
  if (aide.rienDePlus !== null) barres.push({ label: 'Rien de plus', pct: aide.rienDePlus });
  if (aide.phase === 'river') barres.push({ label: `Équité finale (${aide.adversaires} adversaire${aide.adversaires > 1 ? 's' : ''})`, pct: aide.victoire, vert: true });
  return (
    <section aria-label="Statistiques de ma main">
      <h2 className={pk.titrePanneau}><span>Statistiques main</span><span className={pk.phaseAide}>{PHASES[aide.phase]}</span></h2>
      <div className={pk.heros}>
        <div className={pk.herosLabel}>Chances de victoire (estimation)</div>
        <div className={pk.herosValeur}>{aide.victoire}%</div>
        <div className={pk.herosSous}>Main actuelle : {aide.mainActuelle}</div>
        <div className={pk.herosPetit}>contre {aide.adversaires} adversaire{aide.adversaires > 1 ? 's' : ''} au hasard{aide.egalite > 0 ? ` · égalité ${aide.egalite} %` : ''}</div>
      </div>
      <div className={pk.barres}>
        {barres.map((b) => (
          <div key={b.label} className={pk.barre}>
            <div className={pk.barreHaut}><span>{b.label}</span><span className={pk.barrePct}>{b.pct >= 100 ? '100 %' : formatPct(b.pct)}</span></div>
            <div className={pk.barrePiste}><div className={`${pk.barreRemplie}${b.vert ? ` ${pk.vert}` : ''}`} style={{ width: `${Math.max(1, Math.min(100, b.pct))}%` }} /></div>
          </div>
        ))}
      </div>
      <p className={pk.noteAide}>
        {aide.exact ? 'Probabilités exactes' : 'Probabilités estimées'} de terminer la main avec chaque combinaison à la rivière, recalculées à chaque nouvelle carte. Les chances de victoire supposent des adversaires aux cartes tirées au hasard.
      </p>
    </section>
  );
}
