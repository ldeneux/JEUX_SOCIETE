'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Nav } from '@/components/Nav';
import { appeler, session } from '@/lib/client/api';
import { JEUX_VOITURE } from '@/lib/voiture';

interface Jeu { code: string; nom: string; statut: string; joueurs: { min: number; max: number }; modes: { code: string }[]; options: { code: string; defaut: unknown }[] }

export default function Voiture() {
  const router = useRouter();
  const [jeux, setJeux] = useState<Jeu[]>([]);
  const [jeu, setJeu] = useState<Jeu | null>(null);
  const [noms, setNoms] = useState('');
  const [chacun, setChacun] = useState(false);
  const [erreur, setErreur] = useState('');
  const [occupe, setOccupe] = useState(false);

  useEffect(() => {
    fetch('/api/jeux').then((r) => r.json()).then((d) => setJeux((d.jeux as Jeu[]).filter((j) => j.statut === 'jouable')
      .sort((a, b) => Number(JEUX_VOITURE.includes(b.code)) - Number(JEUX_VOITURE.includes(a.code)))));
  }, []);

  async function lancer() {
    if (!jeu) return;
    const pseudos = noms.split(/[,\n]/).map((n) => n.trim()).filter(Boolean);
    setErreur(''); setOccupe(true);
    try {
      if (pseudos.length < jeu.joueurs.min || pseudos.length > jeu.joueurs.max) throw new Error(`Il faut de ${jeu.joueurs.min} à ${jeu.joueurs.max} joueurs.`);
      await session(true);
      const mode = jeu.modes.find((m) => m.code === 'equilibre')?.code ?? jeu.modes[0]?.code ?? '';
      const options = Object.fromEntries(jeu.options.map((o) => [o.code, o.defaut]));
      if (jeu.code === 'trivial') options.editionParJoueur = chacun;
      const { code } = await appeler<{ code: string }>('/api/salons', { corps: { jeu: jeu.code, mode, options } });
      await appeler(`/api/salons/${code}/voiture`, { corps: { pseudos } });
      await appeler(`/api/salons/${code}/demarrer`, { method: 'POST', corps: {} });
      router.push(`/voiture/${code}`);
    } catch (e) { setErreur((e as Error).message); setOccupe(false); }
  }

  return (
    <>
      <div className="fond leger" />
      <Nav />
      <main className="conteneur section" style={{ maxWidth: 720 }}>
        <h2>🚗 Mode voiture</h2>
        <p>Un seul écran au milieu. Le conducteur ne le touche ni ne le regarde.</p>
        <div className="choix-modes">
          {jeux.map((j) => {
            const ok = JEUX_VOITURE.includes(j.code);
            return (
              <button key={j.code} type="button" disabled={!ok} className={`mode${jeu?.code === j.code ? ' actif' : ''}`} style={ok ? undefined : { opacity: .35, filter: 'grayscale(1)', cursor: 'not-allowed' }} onClick={() => setJeu(j)}>
                <strong>{j.nom}</strong><small>{ok ? `${j.joueurs.min} à ${j.joueurs.max} joueurs` : 'Indisponible en voiture'}</small>
              </button>
            );
          })}
        </div>
        <label className="champ"><span>Prénoms des joueurs, séparés par des virgules</span><input value={noms} onChange={(e) => setNoms(e.target.value)} /></label>
        {jeu?.code === 'trivial' && <label className="interrupteur"><span>Chacun choisit son édition</span><input type="checkbox" checked={chacun} onChange={(e) => setChacun(e.target.checked)} style={{ width: 24, height: 24 }} /></label>}
        {erreur && <div className="erreur">{erreur}</div>}
        <button className="btn btn-or btn-bloc btn-grand" disabled={!jeu || occupe} onClick={lancer}>Lancer la partie</button>
      </main>
    </>
  );
}
