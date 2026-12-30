'use client';
import { useEffect, useState } from 'react';
import type { Prop, Trait } from '@/lib/jeux/esquisse';
import { Toile } from './Esquisse';

const COULEURS = ['#000000', '#ffffff', '#808080', '#e53935', '#ff8c22', '#ffe030', '#22a850', '#17b8d8', '#2455e8', '#7c35d0', '#ef6cb0', '#80502c'];
const PINCEAUX = { Pinceau: { k: 3, alpha: '' }, Crayon: { k: 1, alpha: '' }, Marqueur: { k: 6, alpha: '80' } };
const NIVEAU: Record<number, string> = { 50: 'Facile', 100: 'Moyen', 150: 'Difficile' };

// Formes décrites dans un carré 0..1, étirées entre le point de départ et le point d'arrivée.
const poly = (n: number, r2 = 1, tour = n) => Array.from({ length: tour + 1 }, (_, i) => { const a = (i / tour) * 2 * Math.PI - Math.PI / 2; const r = i % 2 ? r2 / 2 : 0.5; return [0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)]; });
const rond = (n: number) => poly(n);
const fleche = [[0, 0.5], [1, 0.5], [0.65, 0.2], [1, 0.5], [0.65, 0.8]];
const coeur = Array.from({ length: 41 }, (_, i) => { const t = (i / 40) * 2 * Math.PI; return [0.5 + (16 * Math.sin(t) ** 3) / 34, 0.45 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 34]; });
const nuage = Array.from({ length: 61 }, (_, i) => { const a = (i / 60) * 2 * Math.PI; const r = 0.38 + 0.12 * Math.abs(Math.sin(a * 3)); return [0.5 + r * Math.cos(a), 0.5 + r * 0.8 * Math.sin(a)]; });
const carre = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]];
const arrondi = [[0.2, 0], [0.8, 0], [0.95, 0.05], [1, 0.2], [1, 0.8], [0.95, 0.95], [0.8, 1], [0.2, 1], [0.05, 0.95], [0, 0.8], [0, 0.2], [0.05, 0.05], [0.2, 0]];
const FORMES: [string, string, number[][]][] = [
  ['╱', 'Ligne', [[0, 0], [1, 1]]], ['∿', 'Vague', Array.from({ length: 31 }, (_, i) => [i / 30, 0.5 - Math.sin((i / 30) * 4 * Math.PI) / 2])], ['○', 'Cercle', rond(48)], ['▭', 'Rectangle', carre], ['▢', 'Rectangle arrondi', arrondi],
  ['△', 'Triangle', [[0.5, 0], [1, 1], [0, 1], [0.5, 0]]], ['◺', 'Triangle rectangle', [[0, 0], [1, 1], [0, 1], [0, 0]]], ['◇', 'Losange', poly(4)], ['⬠', 'Pentagone', poly(5)], ['⬡', 'Hexagone', poly(6)],
  ['➜', 'Flèche droite', fleche], ['⬅', 'Flèche gauche', fleche.map(([x, y]) => [1 - x, y])], ['↑', 'Flèche haut', fleche.map(([x, y]) => [y, 1 - x])], ['↓', 'Flèche bas', fleche.map(([x, y]) => [y, x])],
  ['✧', 'Étoile à 4 branches', poly(4, 0.35, 8)], ['☆', 'Étoile', poly(5, 0.42, 10)], ['✳', 'Astérisque', [0, 1, 2, 3].flatMap((i) => { const [c, s] = [Math.cos((i * Math.PI) / 4) / 2, Math.sin((i * Math.PI) / 4) / 2]; return [[0.5 + c, 0.5 + s], [0.5 - c, 0.5 - s], [0.5, 0.5]]; })],
  ['♡', 'Cœur', coeur], ['☁', 'Nuage', nuage], ['⬟', 'Pentagone plein', poly(5)],
];

interface Donnees { mode: string; atelier: { traits: Trait[] }; mot?: string; definition?: string; choix: { mot: string; theme: string; definition: string; base: number }[] | null; changes: number; props: Prop[]; annulable: boolean; retablissable: boolean }

export function Dessinateur({ d, secondes, envoyer, erreur }: { d: Donnees; secondes: number | null; envoyer: (id: string, valeur?: unknown) => void; erreur: string }) {
  const [couleur, setCouleur] = useState(COULEURS[0]);
  const [taille, setTaille] = useState(5);
  const [pinceau, setPinceau] = useState<keyof typeof PINCEAUX>('Pinceau');
  const [outil, setOutil] = useState('pinceau');
  const [sel, setSel] = useState<number | null>(null);
  const [attente, setAttente] = useState(0);
  useEffect(() => setSel(null), [d.changes]);
  useEffect(() => { setAttente(5); const i = setInterval(() => setAttente((v) => Math.max(0, v - 1)), 1000); return () => clearInterval(i); }, [d.mot]);

  const { k, alpha } = PINCEAUX[pinceau];
  const e = outil === 'gomme' ? Math.min(40, taille * 6) : Math.min(40, taille * k);
  const c = outil === 'gomme' ? '#ffffff' : couleur + (outil === 'pinceau' ? alpha : '');
  const pts = FORMES.find((f) => f[1] === outil)?.[2];
  const forme = pts && ((x0: number, y0: number, x1: number, y1: number): Trait => ({ c: couleur, e, p: pts.flatMap(([u, v]) => [x0 + u * (x1 - x0), y0 + v * (y1 - y0)]).map((n) => Math.max(0, Math.min(1000, Math.round(n)))), t: outil === 'Pentagone plein' ? 'plein' : undefined }));

  const bouton = (actif = false): React.CSSProperties => ({ minWidth: 34, height: 36, borderRadius: 8, border: actif ? '2px solid #2f6fd6' : '1px solid #d5dae5', background: actif ? '#dbe8ff' : '#fff', color: '#26314d', cursor: 'pointer', fontSize: '1.05rem' });
  const grand: React.CSSProperties = { borderRadius: 8, border: '1px solid #d5dae5', background: '#fff', color: '#26314d', padding: '.7rem 1rem', fontWeight: 600 };
  const bloc: React.CSSProperties = { flex: '1 1 150px', padding: 10, borderRight: '1px solid #e3e7f0' };
  const legende = (t: string) => <div style={{ textAlign: 'center', fontSize: '.8rem', color: '#6b7390', marginTop: 8 }}>{t}</div>;

  return (
    <div style={{ width: '100%', background: '#eef1f8', color: '#26314d', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ background: '#fff7ea', padding: 14 }}>
        {d.choix ? (
          <>
            <strong>Choisis un mot à dessiner</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0' }}>
              {d.choix.map((m, i) => (
                <button key={i} onClick={() => setSel(i)} aria-pressed={sel === i} style={{ ...grand, flex: '1 1 160px', border: sel === i ? '2px solid #6352d9' : grand.border, background: sel === i ? '#eeebff' : '#fff' }}>
                  <div style={{ fontSize: '.8rem', fontWeight: 400, color: '#6b7390' }}>{NIVEAU[m.base]} · {m.base} pts</div>
                  <div style={{ fontSize: '1.25rem' }}>{m.mot}</div>
                  {sel === i && <div style={{ fontSize: '.8rem', fontWeight: 400, marginTop: 4 }}>{m.theme} : {m.definition}</div>}
                </button>
              ))}
            </div>
            <button style={grand} disabled={d.changes >= 3} onClick={() => envoyer('changer')}>↻ Changer les mots ({d.changes}/3)</button>{' '}
            <button style={{ ...grand, background: '#6352d9', color: '#fff', opacity: sel === null ? 0.5 : 1 }} disabled={sel === null} onClick={() => envoyer('choisir', sel)}>Commencer à dessiner</button>
            <p style={{ margin: '10px 0 0' }}>Le mot reste secret. Le chrono démarre après ton choix.</p>
          </>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
            <div><strong style={{ fontSize: '1.25rem' }}>{d.mot}</strong> {secondes !== null && <span>({secondes} s)</span>}<div style={{ fontSize: '.85rem' }}>{d.definition}</div></div>
            {d.mode === 'solo' && <button style={{ ...grand, background: '#d9f2e3', color: '#176b43' }} onClick={() => envoyer('fini')}>✓ J’ai fini</button>}
            <button style={grand} disabled={attente > 0 || (secondes ?? 99) <= 5} onClick={() => envoyer('passer')}>{attente > 0 ? `Passer (${attente})` : 'Passer'}</button>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', background: '#fff' }}>
        <div style={bloc}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5 }}>
            {[['pinceau', '✎', 'Pinceau'], ['gomme', '⌫', 'Gomme'], ['remplir', '▨', 'Remplir']].map(([o, s, n]) => <button key={o} title={n} aria-label={n} style={bouton(outil === o)} onClick={() => setOutil(o)}>{s}</button>)}
            <button title="Annuler" aria-label="Annuler" style={bouton()} disabled={!d.annulable} onClick={() => envoyer('annuler')}>↶</button>
            <button title="Rétablir" aria-label="Rétablir" style={bouton()} disabled={!d.retablissable} onClick={() => envoyer('retablir')}>↷</button>
            <button title="Tout effacer" aria-label="Tout effacer" style={bouton()} disabled={!!d.choix} onClick={() => envoyer('effacer')}>✕</button>
          </div>
          {legende('Outils')}
        </div>
        <div style={bloc}>
          <select value={pinceau} onChange={(ev) => { setPinceau(ev.target.value as keyof typeof PINCEAUX); setOutil('pinceau'); }} aria-label="Type de pinceau" style={{ width: '100%', padding: 8, borderRadius: 8, background: '#fff', color: '#26314d' }}>
            {Object.keys(PINCEAUX).map((n) => <option key={n}>{n}</option>)}
          </select>
          <label style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 8 }}>Taille <input type="range" min={1} max={13} value={taille} onChange={(ev) => setTaille(+ev.target.value)} style={{ flex: 1, minWidth: 0 }} /> {taille}</label>
          {legende('Pinceaux')}
        </div>
        <div style={{ ...bloc, flexBasis: 260 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>{FORMES.map(([s, n]) => <button key={n} title={n} aria-label={n} style={{ ...bouton(outil === n), minWidth: 0, height: 32 }} onClick={() => setOutil(n)}>{s}</button>)}</div>
          {legende('Formes')}
        </div>
        <div style={bloc}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5 }}>{COULEURS.map((x) => <button key={x} aria-label={`Couleur ${x}`} onClick={() => setCouleur(x)} style={{ aspectRatio: '1', borderRadius: '50%', background: x, border: '1px solid #888', outline: x === couleur ? '2px solid #2f6fd6' : 'none', outlineOffset: 2 }} />)}</div>
          {legende('Couleurs')}
        </div>
      </div>
      <div style={{ padding: 12, maxWidth: 'min(100%, 70vh)', margin: '0 auto' }}>
        <Toile traits={d.atelier.traits} couleur={c} epaisseur={e} outil={outil} forme={forme} onTrait={d.choix ? undefined : (t) => envoyer('trait', t)} />
      </div>
      <p style={{ background: '#fff', margin: 0, padding: '10px 14px', color: '#6b7390' }}>{erreur || (d.choix ? 'Choisis ton mot pour activer le dessin.' : 'Dessine : les formes se tracent en faisant glisser le doigt.')}</p>
      {d.props?.length > 0 && (
        <div style={{ margin: 12, padding: 12, background: '#fff', borderRadius: 10 }}>
          <strong>Propositions à valider</strong>
          {d.props.map((x) => (
            <div key={x.n} style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
              <span style={{ flex: 1 }}><strong>{x.pseudo} :</strong> « {x.texte} »</span>
              <button style={{ ...grand, background: '#d9f2e3', color: '#176b43' }} onClick={() => envoyer('accepter', x.n)}>✓ Accepter</button>
              <button style={{ ...grand, background: '#ffe0e4', color: '#a3233b' }} onClick={() => envoyer('refuser', x.n)}>✕ Refuser</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
