'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Carte2D, type Props } from './Carte2D';
import css from './bataille.module.css';

// La 3D (three.js + modèles) n'est chargée que côté navigateur et seulement quand la carte s'affiche.
const Carte3D = dynamic(() => import('./carte3d/Carte3D'), { ssr: false, loading: () => <div className={css.carte} /> });

const CLE = 'bataille.vue';

/**
 * Carte de la Bataille navale : 3D par défaut, carte 2D en secours (WebGL indisponible) ou au choix du joueur (bouton 2D/3D,
 * préférence mémorisée sur l'appareil). Remplace `Carte2D` dans la console et la page joueur ; mêmes propriétés.
 */
export function CarteBataille(p: Props) {
  const [vue, setVue] = useState<'3d' | '2d'>('3d');
  const [secours, setSecours] = useState(false);
  useEffect(() => {
    try { if (localStorage.getItem(CLE) === '2d') setVue('2d'); } catch { /* stockage indisponible */ }
  }, []);
  const en3d = vue === '3d' && !secours;
  const bascule = () => {
    const v = en3d ? '2d' : '3d';
    setVue(v);
    setSecours(false);
    try { localStorage.setItem(CLE, v); } catch { /* stockage indisponible */ }
  };
  return (
    <div className={css.carteBN}>
      {en3d ? <Carte3D {...p} onEchec={() => setSecours(true)} /> : <Carte2D {...p} />}
      {p.interactive && (
        <button type="button" className={css.basculeVue} onClick={bascule} aria-label={en3d ? 'Passer à la carte 2D' : 'Passer à la carte 3D'}>{en3d ? '2D' : '3D'}</button>
      )}
    </div>
  );
}
