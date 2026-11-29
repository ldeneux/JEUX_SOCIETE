'use client';
import type { VueConsole } from '@/lib/jeux/contract';
import { TablePublique } from './TableEldoria';

/** Console d'Eldoria (facultative : chacun joue sur son écran). Plateau public + résultats. */
export function PlateauEldoria({ vue, secondes }: { vue: VueConsole; secondes: number | null }) {
  const fin = vue.donnees.fin as { scores: Record<string, number>; detail: string; objectifs: { pseudo: string; nom: string; points: number; prestige: number }[] } | null;
  return (
    <>
      <div className="entete-partie">
        <span className="puce">🗺️ {vue.titre}</span>
        {secondes !== null && !fin && <span className="chrono">{secondes}</span>}
      </div>
      {vue.narration && <div className="panneau" style={{ marginBottom: '.8rem' }}>{vue.narration}</div>}
      <TablePublique table={vue.donnees.table} />
      {fin && (
        <div className="panneau" style={{ marginTop: '1rem', textAlign: 'center' }}>
          <h2>{vue.titre}</h2><p>{fin.detail}</p>
          {fin.objectifs.map((o) => <div key={o.pseudo}>{o.pseudo} : {o.prestige} prestige — objectif « {o.nom} » ({o.points} pts)</div>)}
        </div>
      )}
    </>
  );
}
