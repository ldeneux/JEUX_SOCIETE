'use client';
import { CARTES } from '@/lib/jeux/eldoria/donnees';

const TH: Record<string, [string, string, string]> = {
  aurelia: ['#2b52b8', '#cfd8ea', '#10245c'], drakhar: ['#a3241a', '#e2b53c', '#240c0a'], sylvaris: ['#12805a', '#cdb467', '#06301f'],
  karadorn: ['#946033', '#a9b6c3', '#3a2410'], nocthyr: ['#43286b', '#a98bd6', '#0d0816'], neutre: ['#6b7a3a', '#d3d9a8', '#262d10'],
};
const RAR: Record<string, string> = { C: '#9b9486', R: '#d9dde6', L: '#f2a31f' };

/** Carte d'Eldoria, mise en page unique : la couleur vient de la faction, le reste des données. */
export function CarteEldoria({ id, petite = false }: { id: string; petite?: boolean }) {
  const c = CARTES[id];
  if (!c) return null;
  const th = TH[c.faction] ?? TH.neutre;
  const t = c.texte.length;
  const fs = t > 110 ? 4 : t > 80 ? 4.4 : t > 55 ? 4.8 : 5.4;
  const nf = c.nom.length > 22 ? 4.4 : c.nom.length > 16 ? 5 : 5.8;
  return (
    <div className={`eld-card${petite ? ' petite' : ''}`} style={{ ['--m' as string]: th[0], ['--hi' as string]: th[1], ['--d' as string]: th[2] }}>
      <div className="frame">
        <div className="bar head"><span className="nm" style={{ fontSize: `${nf}cqw` }}>{c.nom}</span><span className="g">{c.cout}</span></div>
        <div className="art">{c.id}</div>
        <div className="bar ty"><span>{c.type}{c.tags.includes('dragon') ? ' · Dragon' : ''}</span><i className="rar" style={{ ['--r' as string]: RAR[c.rar] }} /></div>
        <div className="box" style={{ fontSize: `${fs}cqw` }}><p>{c.texte}</p></div>
        {c.puiss !== null && <div className="pw">{c.puiss}</div>}
      </div>
    </div>
  );
}

interface Joueur {
  id: string; pseudo: string; factionNom: string; prestige: number; reserve: number; energie: number | null; main: number; deck: number; defausse: number;
  cristaux: string[]; pacte: string | null;
  provinces: { id: string; nom: string; defense: number; garnison: { carte: string; puissance: number }[] }[];
  unites: { uid: string; carte: string; puissance: number; epuise: boolean; relique: string | null }[];
  reliques: { carte: string; equipee: boolean }[]; pieges: { lieu: string; carte: string | null }[];
}

/** Plateau public : rivière de Lieux, Fléau, Nihilrax et le jeu de chaque joueur. */
export function TablePublique({ table }: { table: any }) {
  const joueurs = table.joueurs as Joueur[];
  return (
    <div className="eld-table">
      <div className="eld-bandeau">
        <span className="puce">Tour {table.tour}/{table.totalTours}</span>
        <span className="puce">Âge {table.age} · Acte {table.acte}</span>
        <span className="puce">Pioche de Lieux : {table.pocheLieux}</span>
        {table.assaut && <span className="puce" style={{ borderColor: 'var(--rouge)', color: '#ff9a92' }}>⚔ Assaut : {table.assaut.total} / {table.assaut.puissance}</span>}
      </div>
      {table.fleau && <div className="panneau eld-fleau"><b>☠ {table.fleau.nom}</b> — {table.fleau.texte}</div>}

      <div>
        <div className="etiquette">Rivière de Lieux</div>
        <div className="eld-riviere">
          {table.riviere.map((l: any) => (
            <div key={l.id} className={`eld-lieu${l.cristal ? ' cristal' : ''}${l.corrompu ? ' corrompu' : ''}`}>
              <b>{l.nom}</b>
              {l.type} · Difficulté {l.diff}{l.corrompu ? ' ☠' : ''}{l.protege ? ` · 🛡 ${l.protege}` : ''}
              {l.cristal && <div style={{ color: '#9fe6f5' }}>💎 {l.cristal.prestige} prestige — {l.cristal.pouvoir}</div>}
            </div>
          ))}
        </div>
      </div>

      {table.combat && (
        <div className="panneau">
          <b>⚔ {table.combat.attaquant}</b> → {table.combat.cible}
          {table.combat.horde ? ` (Horde ${table.combat.horde})` : ` : ${table.combat.engages.map((e: any) => `${CARTES[e.carte].nom} (${e.puissance})`).join(', ')}`}
        </div>
      )}
      {table.pile.length > 0 && <div className="panneau">Pile de Réactions : {table.pile.map((p: any) => `${CARTES[p.carte]?.nom ?? p.carte} (${p.joueur})`).join(' → ')}</div>}

      <div className="eld-joueurs">
        {joueurs.map((j) => (
          <div key={j.id} className={`panneau eld-joueur${table.actif === j.id ? ' actif' : ''}`}>
            <h4>{j.pseudo} · {j.factionNom} · ⭐ {j.prestige}</h4>
            <div className="ligne">
              <span className="puce">Main {j.main}</span><span className="puce">Deck {j.deck}</span><span className="puce">Défausse {j.defausse}</span>
              <span className="puce">Réserve {j.reserve}</span>{j.energie !== null && <span className="puce">⚡ {j.energie}</span>}
              {j.pacte && <span className="puce">🤝 {j.pacte}</span>}
            </div>
            {j.cristaux.length > 0 && <div className="ligne">💎 {j.cristaux.join(', ')}</div>}
            {j.provinces.length > 0 && <ul>{j.provinces.map((p) => <li key={p.id}>{p.nom} — Défense {p.defense}{p.garnison.length ? ` (${p.garnison.map((g) => CARTES[g.carte].nom).join(', ')})` : ''}</li>)}</ul>}
            {j.unites.length > 0 && <ul>{j.unites.map((u) => <li key={u.uid} className={u.epuise ? 'ep' : ''}>{CARTES[u.carte].nom} · {u.puissance}{u.relique ? ` + ${CARTES[u.relique].nom}` : ''}</li>)}</ul>}
            {j.reliques.filter((r) => !r.equipee).length > 0 && <div className="ligne">🗡 {j.reliques.filter((r) => !r.equipee).map((r) => CARTES[r.carte].nom).join(', ')}</div>}
            {j.pieges.length > 0 && <div className="ligne">🪤 {j.pieges.map((p) => `${p.carte ? CARTES[p.carte].nom : 'Piège caché'} @ ${p.lieu}`).join(' ; ')}</div>}
          </div>
        ))}
      </div>

      <div className="panneau journal">
        <div className="etiquette">Journal</div>
        <ol>{[...table.journal].reverse().map((l: string, i: number) => <li key={i} className={i === 0 ? 'recent' : ''}>{l}</li>)}</ol>
      </div>
    </div>
  );
}

/** Écran d'un joueur : sa main en cartes, son objectif secret, puis le plateau. */
export function TableEldoria({ donnees }: { donnees: any }) {
  const moi = donnees.moi;
  return (
    <div className="eld-table" style={{ textAlign: 'left' }}>
      <div>
        <div className="etiquette">Ma main · {moi.factionNom} — {moi.lord.seigneur}</div>
        <div className="eld-main">{moi.main.map((id: string, i: number) => <CarteEldoria key={`${id}${i}`} id={id} />)}{moi.main.length === 0 && <span style={{ color: 'var(--doux)' }}>Main vide</span>}</div>
        <div className="eld-bandeau"><span className="puce">⚡ {moi.energie}</span><span className="puce">Réserve {moi.reserve}</span><span className="puce" title={moi.lord.passif}>{moi.lord.passif}</span></div>
      </div>
      {moi.objectif && (
        <div className="panneau"><div className="etiquette">Objectif secret</div><b>{moi.objectif.nom}</b> — {moi.objectif.accompli}
          <div style={{ color: 'var(--doux)' }}>Progression : {moi.objectif.progression === 6 ? 'accompli ✔' : moi.objectif.progression === 3 ? 'à moitié' : 'pas encore'}</div></div>
      )}
      <TablePublique table={donnees.table} />
    </div>
  );
}
