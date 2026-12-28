'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { VueConsole, VueJoueur } from '@/lib/jeux/contract';
import { appeler, choisirJoueur } from '@/lib/client/api';
import { useCompteARebours, useSalon, useVue } from '@/lib/client/hooks';
import { CartesConsole } from '@/components/cartes/CartesConsole';
import { CartesJoueur } from '@/components/cartes/CartesJoueur';

interface Passager { id: string; pseudo: string; version: number; vue: VueJoueur }

export default function PartieVoiture() {
  const code = String(useParams<{ code: string }>().code).toUpperCase();
  const router = useRouter();
  const { salon } = useSalon(code);
  const diff = useVue<VueConsole>(code, 'console');
  const secondes = useCompteARebours(diff.echeance);
  const [joueurs, setJoueurs] = useState<Passager[]>([]);
  const [choisi, setChoisi] = useState<string | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    let annule = false;
    appeler<{ joueurs: Passager[] }>(`/api/salons/${code}/voiture`)
      .then((r) => { if (!annule) { setJoueurs(r.joueurs); setErreur(''); } })
      .catch((e) => { if (!annule) setErreur((e as Error).message); });
    return () => { annule = true; };
  }, [code, diff.version]);

  // Minuteurs : comme la console, on relance le moteur à l'échéance.
  useEffect(() => {
    if (!diff.echeance) return;
    let timer: ReturnType<typeof setTimeout>;
    let essais = 0;
    const tirer = () => {
      appeler(`/api/salons/${code}/tick`, { method: 'POST', corps: {} }).catch(() => {}).finally(() => {
        if (++essais < 8) timer = setTimeout(tirer, 2500);
      });
    };
    timer = setTimeout(tirer, Math.max(0, Date.parse(diff.echeance) - Date.now()) + 500);
    return () => clearTimeout(timer);
  }, [code, diff.echeance, diff.version]);

  // Le joueur affiché : celui qu'on a touché s'il peut agir, sinon le premier qui doit jouer.
  const actif = joueurs.find((j) => j.id === choisi && j.vue.actions.length > 0)
    ?? joueurs.find((j) => j.vue.actions.length > 0)
    ?? joueurs.find((j) => j.id === choisi) ?? joueurs[0];
  choisirJoueur(actif?.id ?? null);
  useEffect(() => () => choisirJoueur(null), []);

  return (
    <main className="conteneur plateau">
      {erreur && <div className="erreur">{erreur}</div>}
      {diff.vue && salon && <CartesConsole jeu={salon.jeu_code} vue={diff.vue} secondes={secondes} />}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem', justifyContent: 'center', margin: '1rem 0' }}>
        {joueurs.map((j) => (
          <button key={j.id} className={`btn${j.id === actif?.id ? ' btn-or' : ''}`} style={{ minHeight: 56 }} onClick={() => setChoisi(j.id)}>
            {j.pseudo}{j.vue.actions.length > 0 ? ' ●' : ''}
          </button>
        ))}
      </div>
      {actif && salon && <CartesJoueur key={actif.id} jeu={salon.jeu_code} code={code} vue={actif.vue} version={actif.version} />}
      <button className="btn btn-bloc" style={{ marginTop: '1rem' }} onClick={() => router.push('/voiture')}>Changer de jeu</button>
    </main>
  );
}
