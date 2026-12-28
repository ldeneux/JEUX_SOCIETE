'use client';
import { useState } from 'react';
import styles from './MenuEditions.module.css';

export interface Categorie { nom: string; couleur: string; total?: number; detail?: { libelle: string; n: number }[] }
export interface ChoixEdition { valeur: string; libelle: string; image?: string; desactive?: boolean; categories?: Categorie[] }

/** Galerie des éditions (6 par ligne) : les éditions sans question sont grisées et non cliquables. */
export function MenuEditions({ choix, valeur, onChange }: { choix: ChoixEdition[]; valeur: string; onChange: (v: string) => void }) {
  // Les éditions dont l'icône n'existe pas encore affichent un dé à la place
  const [sansImage, setSansImage] = useState<string[]>([]);
  const actuel = choix.find((c) => c.valeur === valeur) ?? choix[0];
  // Thème dont le détail est ouvert (« édition/thème » : changer d'édition le referme)
  const [ouvert, setOuvert] = useState('');
  const theme = actuel?.categories?.find((c) => `${actuel.valeur}/${c.nom}` === ouvert);
  return (
    <div className={styles.menu}>
      <div className={styles.titre}><small>Édition</small> {actuel?.libelle}</div>
      <div className={styles.galerie} role="group" aria-label="Choix de l’édition">
        {choix.map((c) => (
          <button key={c.valeur} type="button" className={styles.tuile} disabled={c.desactive} aria-pressed={c.valeur === actuel?.valeur}
            title={c.desactive ? `${c.libelle} : bientôt disponible` : c.libelle} onClick={() => onChange(c.valeur)}>
            {sansImage.includes(c.valeur)
              ? <span className={styles.vide} aria-hidden="true">🎲</span>
              // eslint-disable-next-line @next/next/no-img-element
              : <img src={c.image} alt="" ref={(i) => { if (i?.complete && !i.naturalWidth && !sansImage.includes(c.valeur)) setSansImage((s) => [...s, c.valeur]); }}
                  onError={() => setSansImage((s) => (s.includes(c.valeur) ? s : [...s, c.valeur]))} />}
            <span className={styles.nom}>{c.libelle}</span>
          </button>
        ))}
      </div>
      <div className={styles.categories}>
        {actuel?.categories?.map((c) => {
          const cle = `${actuel.valeur}/${c.nom}`;
          return (
            <button key={c.nom} type="button" style={{ background: c.couleur }} disabled={!c.detail} aria-expanded={ouvert === cle}
              onClick={() => setOuvert(ouvert === cle ? '' : cle)}>{c.nom}</button>
          );
        })}
      </div>
      {theme?.detail && (
        <div className={styles.detail} style={{ borderColor: theme.couleur }} role="status">
          <strong>{theme.nom} · {theme.total} questions</strong>
          <ul>{theme.detail.map((d) => <li key={d.libelle}><span>{d.libelle}</span><b>{d.n}</b></li>)}</ul>
        </div>
      )}
    </div>
  );
}
