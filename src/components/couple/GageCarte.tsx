'use client';
import { useEffect, useState } from 'react';
import type { CarteCouple as Carte } from '@/lib/couple/types';
import { CarteCouple, CarteCoupleMobile } from './CarteCouple';

/** Gage = carte du jeu de couple : récupérée par son code, affichée en carte (console) ou en version lisible (téléphone). */
export function GageCarte({ code, variante }: { code: string; variante: 'plein' | 'mobile' }) {
  const [carte, setCarte] = useState<Carte | null>(null);
  const [erreur, setErreur] = useState(false);
  useEffect(() => {
    let vivant = true;
    setCarte(null); setErreur(false);
    fetch(`/api/couple/cartes?code=${encodeURIComponent(code)}`)
      .then((r) => r.json())
      .then((d) => { if (vivant) (d.cartes?.[0] ? setCarte(d.cartes[0]) : setErreur(true)); })
      .catch(() => { if (vivant) setErreur(true); });
    return () => { vivant = false; };
  }, [code]);
  if (erreur) return <div>Gage : carte {code}</div>;
  if (!carte) return <div aria-busy="true">Carte {code}…</div>;
  return variante === 'plein' ? <CarteCouple carte={carte} /> : <CarteCoupleMobile carte={carte} />;
}
