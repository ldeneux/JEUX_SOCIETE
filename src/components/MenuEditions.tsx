'use client';
import { useState } from 'react';
import styles from './MenuEditions.module.css';

export interface ChoixEdition { valeur: string; libelle: string; image?: string; desactive?: boolean; categories?: { nom: string; couleur: string }[] }

/** Les 6 catégories en pastilles de couleur. */
const Categories = ({ liste }: { liste?: ChoixEdition['categories'] }) => (
  <span className={styles.categories}>{liste?.map((c) => <span key={c.nom} style={{ background: c.couleur }}>{c.nom}</span>)}</span>
);

/** Menu déroulant illustré : les éditions sans question sont grisées et non cliquables. */
export function MenuEditions({ choix, valeur, onChange }: { choix: ChoixEdition[]; valeur: string; onChange: (v: string) => void }) {
  const [ouvert, setOuvert] = useState(false);
  const actuel = choix.find((c) => c.valeur === valeur) ?? choix[0];
  return (
    <div className={styles.menu} onKeyDown={(e) => e.key === 'Escape' && setOuvert(false)}>
      <button type="button" className={styles.bouton} aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
        <img src={actuel?.image} alt="" />
        <span><small>Édition</small>{actuel?.libelle}</span>
        <span aria-hidden="true">{ouvert ? '▲' : '▼'}</span>
      </button>
      {!ouvert && <Categories liste={actuel?.categories} />}
      {ouvert && (
        <ul className={styles.liste}>
          {choix.map((c) => (
            <li key={c.valeur}>
              <button type="button" disabled={c.desactive} aria-pressed={c.valeur === valeur} onClick={() => { onChange(c.valeur); setOuvert(false); }}>
                <img src={c.image} alt="" />
                <span>{c.libelle}{c.desactive && <small>Bientôt disponible</small>}<Categories liste={c.categories} /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
