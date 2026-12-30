'use client';
import { useEffect, useRef, useState } from 'react';
import type { VueConsole, VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import type { Trait } from '@/lib/jeux/esquisse';

const COULEURS = ['#111111', '#ffffff', '#e11d48', '#f97316', '#facc15', '#22c55e', '#14b8a6', '#2563eb', '#7c3aed', '#ec4899', '#92400e', '#6b7280'];
type A = { artiste: string; traits: Trait[]; dernier: string; pret: boolean; indice: string; equipe: number };

function Toile({ traits, couleur, epaisseur, onTrait }: { traits: Trait[]; couleur?: string; epaisseur?: number; onTrait?: (t: Trait) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cours = useRef<Trait | null>(null);
  const dessiner = () => {
    const g = ref.current!.getContext('2d')!;
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 1000, 1000);
    g.lineCap = g.lineJoin = 'round';
    for (const t of cours.current ? [...traits, cours.current] : traits) {
      g.strokeStyle = t.c;
      g.lineWidth = t.e;
      g.beginPath();
      g.moveTo(t.p[0], t.p[1]);
      for (let i = 0; i < t.p.length; i += 2) g.lineTo(t.p[i], t.p[i + 1]);
      g.stroke();
    }
  };
  useEffect(dessiner);
  const point = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top].map((v) => Math.max(0, Math.min(1000, Math.round((v / r.width) * 1000))));
  };
  const finir = () => { if (cours.current) onTrait?.(cours.current); cours.current = null; };
  return (
    <canvas ref={ref} width={1000} height={1000} style={{ width: '100%', aspectRatio: '1', borderRadius: 12, touchAction: 'none', background: '#fff' }}
      onPointerDown={(e) => { if (!onTrait) return; e.currentTarget.setPointerCapture(e.pointerId); cours.current = { c: couleur!, e: epaisseur!, p: point(e) }; dessiner(); }}
      onPointerMove={(e) => { const t = cours.current; if (!t) return; t.p.push(...point(e)); dessiner(); if (t.p.length >= 238) { finir(); cours.current = { ...t, p: t.p.slice(-2) }; } }}
      onPointerUp={finir} onPointerCancel={finir} />
  );
}

export function EsquisseConsole({ vue, secondes }: { vue: VueConsole; secondes: number | null }) {
  const d = vue.donnees as { mode: string; ateliers: A[]; scores: Record<string, number>; scoresEq: number[]; equipes: Record<string, number>; indiceRestant: number };
  const nom = (id: string) => vue.joueurs.find((j) => j.id === id)?.pseudo;
  return (
    <section style={{ textAlign: 'center' }}>
      <h1>{vue.titre}</h1>
      <p style={{ fontSize: '2rem' }}>{vue.ecran === 'fin' ? '' : secondes !== null && `${secondes} s`}</p>
      {d.mode === 'equipe' && <h2><span style={{ color: '#60a5fa' }}>Bleus {d.scoresEq[0]}</span> contre <span style={{ color: '#4ade80' }}>Verts {d.scoresEq[1]}</span></h2>}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {d.ateliers.map((a, i) => (
          <div key={i} className="panneau" style={{ width: `min(${d.ateliers.length > 1 ? 44 : 60}vh, 100%)` }}>
            <p>{nom(a.artiste)} {a.pret ? 'dessine' : 'choisit son mot'}</p>
            <Toile traits={a.traits} />
            <p>{a.pret && secondes !== null && (d.mode === 'equipe' || secondes <= d.indiceRestant) ? `Indice : ${a.indice}` : a.dernier || ' '}</p>
          </div>
        ))}
      </div>
      <p>{[...vue.joueurs].sort((x, y) => d.scores[y.id] - d.scores[x.id]).map((j) => <span key={j.id} className="puce" style={{ margin: 4, color: d.mode === 'equipe' ? (d.equipes[j.id] ? '#4ade80' : '#60a5fa') : undefined }}>{j.pseudo} {d.scores[j.id]}</span>)}</p>
    </section>
  );
}

export function EsquisseJoueur({ code, vue, secondes }: { code: string; vue: VueJoueur; secondes: number | null }) {
  const d = vue.donnees as { atelier: A; dessine: boolean; trouve: boolean; mot?: string; choix: { mot: string; theme: string; base: number }[] | null; indiceRestant: number; mode: string };
  const [couleur, setCouleur] = useState(COULEURS[0]);
  const [epaisseur, setEpaisseur] = useState(10);
  const [texte, setTexte] = useState('');
  const [attente, setAttente] = useState(0);
  const [erreur, setErreur] = useState('');
  const file = useRef<Promise<unknown>>(Promise.resolve());
  // « Passer » reste grisé 5 s après chaque mot.
  useEffect(() => { setAttente(5); const i = setInterval(() => setAttente((v) => Math.max(0, v - 1)), 1000); return () => clearInterval(i); }, [d.mot]);
  // Les envois partent l'un après l'autre pour garder l'ordre des traits.
  const envoyer = (id: string, valeur: unknown = null) => {
    file.current = file.current.then(() => appeler(`/api/salons/${code}/action`, { corps: { id, valeur } })).then(() => setErreur(''), (e) => setErreur(e.message));
  };
  if (vue.ecran !== 'jeu') return <div className="panneau" style={{ textAlign: 'center' }}><h2>{vue.titre}</h2></div>;
  if (d.choix) return (
    <div className="panneau">
      <h2>À toi de dessiner : choisis un mot</h2>
      {d.choix.map((c, i) => <button key={i} className="btn btn-grand" style={{ width: '100%', marginBottom: 8 }} onClick={() => envoyer('choisir', i)}>{c.mot} ({c.theme}, {c.base} pts)</button>)}
    </div>
  );
  return (
    <div style={{ width: '100%' }}>
      <h2 style={{ textAlign: 'center' }}>{d.dessine ? d.mot : d.trouve ? 'Trouvé !' : 'Devine le dessin'} {secondes !== null && `· ${secondes} s`}</h2>
      <Toile traits={d.atelier.traits} couleur={couleur} epaisseur={epaisseur} onTrait={d.dessine ? (t) => envoyer('trait', t) : undefined} />
      {erreur && <div className="erreur">{erreur}</div>}
      {d.dessine ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, margin: '8px 0' }}>
            {COULEURS.map((c) => <button key={c} aria-label={`Couleur ${c}`} onClick={() => setCouleur(c)} style={{ height: 36, borderRadius: 8, background: c, border: c === couleur ? '3px solid #fbbf24' : '1px solid #888' }} />)}
          </div>
          <input type="range" min={3} max={40} value={epaisseur} aria-label="Épaisseur du trait" onChange={(e) => setEpaisseur(+e.target.value)} style={{ width: '100%' }} />
          <button className="btn" onClick={() => envoyer('effacer')}>Tout effacer</button>{' '}
          <button className="btn" disabled={attente > 0 || (secondes ?? 99) <= 5} onClick={() => envoyer('passer')}>{attente > 0 ? `Passer (${attente})` : 'Passer'}</button>
        </>
      ) : !d.trouve && d.atelier.pret && (
        <>
          {secondes !== null && (d.mode === 'equipe' || secondes <= d.indiceRestant) && <p>Indice : {d.atelier.indice}</p>}
          <form onSubmit={(e) => { e.preventDefault(); if (texte.trim()) envoyer('proposer', texte.trim()); setTexte(''); }} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <input value={texte} maxLength={40} onChange={(e) => setTexte(e.target.value)} placeholder="Ta réponse" style={{ flex: 1 }} />
            <button className="btn btn-or">Proposer</button>
          </form>
        </>
      )}
    </div>
  );
}
