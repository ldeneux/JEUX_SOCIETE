'use client';
import { useCallback, useEffect, useState } from 'react';
import { CarteCouple } from '@/components/couple/CarteCouple';
import { CATEGORIES, type CarteCouple as Carte } from '@/lib/couple/types';

interface Meta { lieux: string[]; tags: string[] }

export function JeuCouple() {
  const [majeur, setMajeur] = useState(false);
  const [meta, setMeta] = useState<Meta>({ lieux: [], tags: [] });
  const [categorie, setCategorie] = useState('');
  const [lieu, setLieu] = useState('');
  const [max, setMax] = useState(5);
  const [exclus, setExclus] = useState<string[]>([]);
  const [carte, setCarte] = useState<Carte | null>(null);
  const [liste, setListe] = useState<Carte[] | null>(null);
  const [message, setMessage] = useState('');
  const [charge, setCharge] = useState(false);

  useEffect(() => { try { setMajeur(sessionStorage.getItem('couple18') === '1'); } catch { /* navigation privée */ } }, []);
  useEffect(() => {
    if (!majeur) return;
    fetch('/api/couple/cartes?metadonnees=1&n=1&hasard=1').then((r) => r.json()).then((d) => setMeta({ lieux: d.lieux ?? [], tags: d.tags ?? [] })).catch(() => {});
  }, [majeur]);

  const requete = useCallback((extra: Record<string, string>) => {
    const p = new URLSearchParams(extra);
    if (categorie) p.set('categorie', categorie);
    if (lieu) p.set('lieu', lieu);
    if (max < 5) p.set('max', String(max));
    if (exclus.length) p.set('exclure', exclus.join(','));
    return `/api/couple/cartes?${p}`;
  }, [categorie, lieu, max, exclus]);

  async function tirer() {
    setCharge(true); setMessage(''); setListe(null);
    try {
      const d = await (await fetch(requete({ hasard: '1', n: '1' }))).json();
      if (d.erreur) throw new Error(d.erreur);
      if (!d.cartes.length) setMessage('Aucune carte avec ces filtres.');
      setCarte(d.cartes[0] ?? null);
    } catch (e) { setMessage(e instanceof Error ? e.message : 'Erreur'); } finally { setCharge(false); }
  }
  async function parcourir() {
    setCharge(true); setMessage(''); setCarte(null);
    try {
      const d = await (await fetch(requete({}))).json();
      if (d.erreur) throw new Error(d.erreur);
      setListe(d.cartes);
    } catch (e) { setMessage(e instanceof Error ? e.message : 'Erreur'); } finally { setCharge(false); }
  }
  const basculer = (t: string) => setExclus((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));

  if (!majeur) {
    return (
      <section className="hero" style={{ textAlign: 'center' }}>
        <div className="etiquette">Réservé aux adultes</div>
        <h1>Jeu de couple</h1>
        <p>Ce jeu contient des contenus intimes destinés à un couple majeur et consentant. Le consentement est obligatoire à chaque carte, et chacun peut arrêter à tout moment.</p>
        <button className="btn btn-or btn-grand" onClick={() => { try { sessionStorage.setItem('couple18', '1'); } catch { /* ignore */ } setMajeur(true); }}>
          J’ai 18 ans ou plus — entrer
        </button>
      </section>
    );
  }

  return (
    <>
      <div className="etiquette">Jeu de couple · 18+</div>
      <h2>Tirez une carte</h2>

      <div className="rang" style={{ gap: '.5rem', flexWrap: 'wrap', margin: '1rem 0' }}>
        <button className={`btn ${categorie === '' ? 'btn-or' : ''}`} onClick={() => setCategorie('')}>Toutes</button>
        {CATEGORIES.map((c) => <button key={c} className={`btn ${categorie === c ? 'btn-or' : ''}`} onClick={() => setCategorie(c)}>{c}</button>)}
      </div>
      <div className="rang" style={{ gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1rem' }}>
        <label>Lieu : <select value={lieu} onChange={(e) => setLieu(e.target.value)}><option value="">Tous</option>{meta.lieux.map((l) => <option key={l}>{l}</option>)}</select></label>
        <label>Intensité max : <input type="range" min={1} max={5} value={max} onChange={(e) => setMax(Number(e.target.value))} /> {'★'.repeat(max)}</label>
      </div>
      <details style={{ marginBottom: '1.2rem' }}>
        <summary>Nos limites ({exclus.length} exclue{exclus.length > 1 ? 's' : ''})</summary>
        <div className="rang" style={{ gap: '.4rem', flexWrap: 'wrap', marginTop: '.6rem' }}>
          {meta.tags.map((t) => (
            <button key={t} className={`puce ${exclus.includes(t) ? 'btn-or' : ''}`} onClick={() => basculer(t)} aria-pressed={exclus.includes(t)}>{exclus.includes(t) ? '✕ ' : ''}{t}</button>
          ))}
        </div>
      </details>

      <div style={{ display: 'flex', gap: '.6rem', marginBottom: '1.5rem' }}>
        <button className="btn btn-or btn-grand" onClick={tirer} disabled={charge}>🎴 Tirer une carte</button>
        <button className="btn btn-grand" onClick={parcourir} disabled={charge}>Parcourir</button>
      </div>

      {message && <p>{message}</p>}
      {carte && <div style={{ maxWidth: 1100, margin: '0 auto' }}><CarteCouple carte={carte} /></div>}
      {liste && (
        <>
          <p>{liste.length} carte{liste.length > 1 ? 's' : ''}</p>
          <div style={{ display: 'grid', gap: '1.2rem', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 520px), 1fr))' }}>
            {liste.map((c) => <CarteCouple key={c.code} carte={c} />)}
          </div>
        </>
      )}
    </>
  );
}
