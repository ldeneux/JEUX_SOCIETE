'use client';
import { useEffect, useRef, useState } from 'react';
import type { VueConsole, VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import type { Trait } from '@/lib/jeux/esquisse';
import { Dessinateur } from './EsquisseDessinateur';

const COULEURS = ['#111111', '#ffffff', '#e11d48', '#f97316', '#facc15', '#22c55e', '#14b8a6', '#2563eb', '#7c3aed', '#ec4899', '#92400e', '#6b7280'];
type A = { artiste: string; traits: Trait[]; dernier: string; pret: boolean; indice: string; equipe: number };

export function Toile({ traits, couleur, epaisseur, onTrait, outil, forme }: { traits: Trait[]; couleur?: string; epaisseur?: number; onTrait?: (t: Trait) => void; outil?: string; forme?: (x0: number, y0: number, x1: number, y1: number) => Trait }) {
  const depart = useRef<number[]>([]);
  const ref = useRef<HTMLCanvasElement>(null);
  const cours = useRef<Trait | null>(null);
  const dessiner = () => {
    const g = ref.current!.getContext('2d')!;
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 1000, 1000);
    g.lineCap = g.lineJoin = 'round';
    for (const t of cours.current ? [...traits, cours.current] : traits) {
      if (t.t === 'remplir') { remplir(g, t.p[0], t.p[1], t.c); continue; }
      g.strokeStyle = g.fillStyle = t.c;
      g.lineWidth = t.e;
      g.beginPath();
      g.moveTo(t.p[0], t.p[1]);
      for (let i = 0; i < t.p.length; i += 2) g.lineTo(t.p[i], t.p[i + 1]);
      if (t.t === 'plein') g.fill();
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
      onPointerDown={(e) => { if (!onTrait) return; e.currentTarget.setPointerCapture(e.pointerId); if (outil === 'remplir') { onTrait({ c: couleur!, e: 1, p: point(e), t: 'remplir' }); return; } depart.current = point(e); cours.current = { c: couleur!, e: epaisseur!, p: [...depart.current] }; dessiner(); }}
      onPointerMove={(e) => { const t = cours.current; if (!t) return; if (forme) { const [x, y] = point(e); cours.current = forme(depart.current[0], depart.current[1], x, y); dessiner(); return; } t.p.push(...point(e)); dessiner(); if (t.p.length >= 238) { finir(); cours.current = { ...t, p: t.p.slice(-2) }; } }}
      onPointerUp={finir} onPointerCancel={finir} />
  );
}

/** Pot de peinture : colore la zone contiguë de même couleur. */
function remplir(g: CanvasRenderingContext2D, x: number, y: number, c: string) {
  const img = g.getImageData(0, 0, 1000, 1000);
  const px = new Uint32Array(img.data.buffer);
  const [r, v, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const neuf = ((255 << 24) | (b << 16) | (v << 8) | r) >>> 0;
  const depart = Math.min(999, y) * 1000 + Math.min(999, x);
  const cible = px[depart];
  if (cible === neuf) return;
  const pile = [depart];
  while (pile.length) {
    const i = pile.pop()!;
    if (px[i] !== cible) continue;
    px[i] = neuf;
    if (i % 1000 > 0) pile.push(i - 1);
    if (i % 1000 < 999) pile.push(i + 1);
    if (i >= 1000) pile.push(i - 1000);
    if (i < 999000) pile.push(i + 1000);
  }
  g.putImageData(img, 0, 0);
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
  const [texte, setTexte] = useState('');
  const [erreur, setErreur] = useState('');
  const file = useRef<Promise<unknown>>(Promise.resolve());
  // Les envois partent l'un après l'autre pour garder l'ordre des traits.
  const envoyer = (id: string, valeur: unknown = null) => {
    file.current = file.current.then(() => appeler(`/api/salons/${code}/action`, { corps: { id, valeur } })).then(() => setErreur(''), (e) => setErreur(e.message));
  };
  if (vue.ecran !== 'jeu') return <div className="panneau" style={{ textAlign: 'center' }}><h2>{vue.titre}</h2></div>;
  if (d.dessine) return <Dessinateur d={d as never} secondes={secondes} envoyer={envoyer} erreur={erreur} />;
  return (
    <div style={{ width: '100%' }}>
      <h2 style={{ textAlign: 'center' }}>{d.trouve ? 'Trouvé !' : 'Devine le dessin'} {secondes !== null && `· ${secondes} s`}</h2>
      <Toile traits={d.atelier.traits} />
      {erreur && <div className="erreur">{erreur}</div>}
      {!d.trouve && d.atelier.pret && (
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
