'use client';
import type { VueConsole } from '@/lib/jeux/contract';
import { BIOMES, PHASES, RESSOURCES, TOURS_PAR_SAISON } from '@/lib/jeux/eldoria/monde';
import { imgPeuple } from '@/lib/jeux/eldoria/peuples';
import { SEUIL_PROSPERITE } from '@/lib/jeux/biomes/regles';
import type { DonneesConsoleB, JoueurConsole } from '@/lib/jeux/biomes/vues';
import { CarteBiomes } from './CarteBiomes';
import { useDecompte } from './decompte';

const PHASES_ORDRE = ['recolte', 'marche', 'expansion', 'fin'] as const;
const SAISONS_COULEUR = ['#6ee7b7', '#fcd34d', '#fdba74', '#93c5fd'];
const SAISONS_SEGMENT = ['#34d399', '#fbbf24', '#fb923c', '#60a5fa'];

function Barre({ valeur, max, couleur, libelle }: { valeur: number; max: number; couleur: string; libelle: string }) {
  return <div className="el-barre-mini"><div style={{ width: `${Math.min(100, (valeur / max) * 100)}%`, background: couleur }} /><span>{libelle}</span></div>;
}

function Peuple({ j, equilibre }: { j: JoueurConsole; equilibre: number }) {
  const s = j.stats;
  return (
    <article className={`el-joueur${s.victoire ? ' gagnant' : ''}`} style={{ ['--c' as string]: j.couleur }}>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className="el-portrait"><img src={imgPeuple(j.peuple)} alt="" /></div>
        <div className="el-id"><b>{s.victoire ? '🏆 ' : ''}{j.nom}</b><small>{j.ia ? '🤖 ' : ''}{j.pseudo}{j.pret ? ' · ✓ prêt' : ''}</small></div>
      </header>
      <div className="el-ressources">
        {RESSOURCES.map((r) => <div key={r.cle} className="el-res" title={r.nom}><span>{r.icone} <b>{j.ressources[r.cle]}</b></span></div>)}
      </div>
      <div className="el-stats">
        <span title="Territoires">🗺 <b>{s.territoires}</b></span>
        <span title="Aménagements renouvelables">🌿 <b>{s.renouvelables}</b></span>
        <span title="Aménagements extractifs">⛏️ <b>{s.extractifs}</b></span>
        <span title="Cartes en main">🃏 <b>{j.cartes}</b></span>
      </div>
      <Barre valeur={s.territoires} max={SEUIL_PROSPERITE} couleur="#fbbf24" libelle={`👑 Prospérité ${Math.min(5, s.territoires)}/5 territoires${s.prosperite ? ' ✔' : ''}`} />
      <Barre valeur={s.renouvelables} max={2} couleur="#34d399" libelle={`🌿 Harmonie : ${s.renouvelables}/2 renouvelables · Éq. ${equilibre}/75 %${s.harmonie ? ' ✔' : ''}`} />
    </article>
  );
}

/**
 * CONSOLE CENTRALE d'« Éveil des Biomes » : même design que la console de table, mais sans aucun bouton de pilotage.
 * Un maître du jeu automatique enchaîne les phases, les saisons et les dérèglements ; les joueurs agissent depuis leur téléphone.
 */
export function PlateauBiomes({ vue }: { vue: VueConsole; secondes?: number | null }) {
  const bio = (vue.donnees as unknown as { bio: DonneesConsoleB }).bio;
  const reste = useDecompte(`${bio.temps.tour}-${bio.temps.phase}-${bio.temps.restant}`, bio.temps.restant);
  const e = bio.equilibre;
  const idxPhase = PHASES_ORDRE.indexOf(bio.temps.phase);
  const couleur = SAISONS_COULEUR[bio.temps.saisonIdx] ?? '#fff';
  const segment = SAISONS_SEGMENT[bio.temps.saisonIdx] ?? '#fff';
  const etatPlanete = e >= 75 ? 'Planète saine' : e >= 40 ? 'Équilibre fragile' : e >= 15 ? 'Planète en danger' : 'Effondrement imminent';
  const libres = bio.territoires.filter((t) => !t.proprio).length;

  return (
    <div className="el-console">
      <header className="el-barre">
        <div className="el-titre"><b>ELDORIA</b><span>L’ÉVEIL DES BIOMES · Console centrale</span></div>
        <div className="el-tour">Tour <b>{bio.temps.tour}</b>/{bio.temps.toursMax} · cycle {bio.temps.annee}</div>
        <div className="el-saison" style={{ color: couleur }}>
          <span>{bio.temps.saisonIcone} {bio.temps.saison}</span>
          <div className="el-segments">{Array.from({ length: TOURS_PAR_SAISON }, (_, i) => <i key={i} style={{ background: i < bio.temps.tourSaison ? segment : 'rgba(255,255,255,.12)' }} />)}</div>
        </div>
        <nav className="el-phases" aria-label="Phases du tour">
          {PHASES.map((p, i) => <span key={p} className={`el-phase${idxPhase === i ? ' on' : ''}${i < idxPhase ? ' faite' : ''}`}>{p}</span>)}
          <span className="el-phase on" style={{ marginLeft: 'auto' }}>⏱ {Math.ceil(reste)} s</span>
        </nav>
        <div className="el-outils"><span className="el-phase">🤖 Maître du jeu automatique</span></div>
      </header>

      <div className={`el-equilibre ${e >= 75 ? 'sain' : e >= 40 ? 'moyen' : 'critique'}`}>
        <span>🌍 Équilibre de la planète</span>
        <div className="el-jauge" role="meter" aria-valuenow={e} aria-valuemin={0} aria-valuemax={100}>
          <div style={{ width: `${e}%` }} /><i style={{ left: '25%' }} /><i style={{ left: '50%' }} /><i className="harmonie" style={{ left: '75%' }} />
        </div>
        <b>{e} %</b><em>{etatPlanete}</em>
      </div>

      <div className="el-corps">
        <section className="el-carte" aria-label="Mappemonde">
          <CarteBiomes territoires={bio.territoires} etiquettes="utiles" plein />
          <div className="el-legende">
            {Object.values(BIOMES).map((b) => <span key={b.libelle}><i style={{ background: b.couleur }} />{b.icone} {b.libelle}</span>)}
            <span><i className="route" />Route de la Soie</span>
            <span>🚩 {libres} territoire{libres > 1 ? 's' : ''} libre{libres > 1 ? 's' : ''}</span>
          </div>
        </section>
        <aside className="el-droite">
          <section className="el-bloc">
            <header><h3>🐫 Route de la Soie</h3></header>
            <div style={{ fontSize: '.95em' }}>
              {bio.marche.ouvert ? `Marché ouvert · ${bio.marche.offres} offre${bio.marche.offres > 1 ? 's' : ''} · ${bio.marche.revele ? 'contre-offres révélées' : 'contre-offres secrètes'}` : 'Marché fermé : il s’ouvre à la phase 2.'}
            </div>
          </section>
          <section className="el-bloc el-chronique">
            <header><h3>📜 Chronique</h3></header>
            <ol>{bio.journal.slice(0, 12).map((l) => <li key={l.n}><span>{l.icone}</span>{l.texte}</li>)}</ol>
          </section>
        </aside>
      </div>

      <footer className="el-joueurs">
        {bio.joueurs.map((j) => <Peuple key={j.id} j={j} equilibre={e} />)}
      </footer>

      {bio.annonce && !bio.fin && (
        <div className="el-modale" role="status" style={{ pointerEvents: 'none' }}>
          <div className={`el-modale-carte${bio.annonce.icone === '🌪️' ? ' alerte' : ''}`}>
            <div className="el-grand-icone">{bio.annonce.icone}</div>
            <h2>{bio.annonce.titre}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{bio.annonce.texte}</p>
          </div>
        </div>
      )}
      {bio.fin && (
        <div className="el-modale" role="alertdialog" aria-modal="true">
          <div className="el-modale-carte">
            <div className="el-grand-icone">🏆</div>
            <h2>{bio.fin.titre}</h2>
            <p>{bio.fin.texte}</p>
          </div>
        </div>
      )}
    </div>
  );
}

