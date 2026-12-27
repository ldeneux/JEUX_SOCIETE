import type { JoueurTrVue, ThemeVue } from '@/lib/jeux/trivial/vues';
import css from './couronne.module.css';

// Emplacements des gemmes (x, y) selon le nombre de thèmes : arrière de la couronne d'abord, puis l'avant
const HAUT = [[200, 62], [82, 104], [318, 104]] as const;
const BAS = [[82, 196], [200, 232], [318, 196]] as const;
const PLACES: Record<number, readonly (readonly [number, number])[]> = {
  1: [BAS[1]], 2: [BAS[0], BAS[2]], 3: [HAUT[0], BAS[0], BAS[2]], 4: [HAUT[1], HAUT[2], BAS[0], BAS[2]],
  5: [HAUT[0], HAUT[1], HAUT[2], BAS[0], BAS[2]], 6: [HAUT[1], HAUT[0], HAUT[2], BAS[0], BAS[1], BAS[2]],
};
const hexa = (r: number) => [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i - Math.PI / 2; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(' ');

function Gemme({ x, y, theme, gagnee, neuve }: { x: number; y: number; theme: ThemeVue; gagnee: boolean; neuve: boolean }) {
  const couleur = theme.couleur ?? '#d4af5a';
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={neuve ? css.neuve : undefined}>
        <polygon points={hexa(43)} fill="#e7bd5c" stroke="#7a5516" strokeWidth="3" />
        <polygon points={hexa(36)} fill={gagnee ? couleur : '#3b424f'} stroke={gagnee ? '#ffffff' : '#6b7280'} strokeOpacity=".55" strokeWidth="2" />
        {/* facettes */}
        <polygon points="0,-36 31,-18 17,-10 0,-20 -17,-10 -31,-18" fill="#fff" opacity={gagnee ? 0.45 : 0.1} />
        <polygon points="31,18 0,36 -31,18 -17,10 0,20 17,10" fill="#000" opacity=".3" />
        <polygon points={hexa(21)} fill={gagnee ? '#fff' : '#000'} opacity={gagnee ? 0.18 : 0.25} />
        <text textAnchor="middle" dominantBaseline="central" fontSize="25" opacity={gagnee ? 1 : 0.35}>{theme.emoji ?? '★'}</text>
        {gagnee && <path className={css.eclat} d="M24,-34 l3,8 8,3 -8,3 -3,8 -3,-8 -8,-3 8,-3z" fill="#fff" />}
      </g>
      <title>{theme.nom} : {gagnee ? 'gemme gagnée' : 'à gagner'}</title>
    </g>
  );
}

/** La couronne aux gemmes : une gemme par thème de l'édition, allumée quand le joueur a validé le thème. */
export function Couronne({ themes, joueur, neuve, largeur = 360 }: { themes: ThemeVue[]; joueur: JoueurTrVue; neuve?: string | null; largeur?: number | string }) {
  const liste = themes.slice(0, 6);
  const places = PLACES[liste.length] ?? PLACES[6];
  const gemme = (t: ThemeVue, i: number) => <Gemme key={t.id} x={places[i][0]} y={places[i][1]} theme={t} gagnee={joueur.gemmes.includes(t.id)} neuve={neuve === t.id} />;
  return (
    <svg className={css.couronne} viewBox="0 0 400 290" style={{ width: largeur }} role="img" aria-label={`Couronne de ${joueur.pseudo} : ${joueur.gemmes.length} gemme(s) sur ${liste.length}`}>
      {/* arrière de la couronne */}
      <path d="M45,165 C45,85 355,85 355,165 L355,128 L318,106 L268,116 L200,66 L132,116 L82,106 L45,128 Z" fill="#8a6420" stroke="#e7bd5c" strokeWidth="4" strokeLinejoin="round" />
      {liste.map((t, i) => (places[i][1] < 150 ? gemme(t, i) : null))}
      {/* bandeau avant */}
      <path d="M45,160 L82,188 L132,183 L165,206 L200,160 L235,206 L268,183 L318,188 L355,160 L355,205 C355,290 45,290 45,205 Z" fill="#c9962f" stroke="#f3d27e" strokeWidth="4" strokeLinejoin="round" />
      <path d="M50,208 C70,272 330,272 350,208 L350,226 C330,290 70,290 50,226 Z" fill="#9aa1ad" stroke="#6b4a12" strokeWidth="3" />
      <polygon points="200,176 214,196 200,218 186,196" fill="#c22b45" stroke="#f3d27e" strokeWidth="4" />
      {liste.map((t, i) => (places[i][1] >= 150 ? gemme(t, i) : null))}
    </svg>
  );
}

/** Couronne + liste des catégories de la partie, avec l'avancée dans chacune et l'annonce « Gemme obtenue ». */
export function PanneauCouronne({ themes, joueur, objectif, partsRequises, neuve, titre, compact }: {
  themes: ThemeVue[]; joueur: JoueurTrVue; objectif: number; partsRequises: number; neuve?: string | null; titre: string; compact?: boolean;
}) {
  return (
    <section className={css.panneau}>
      <h3>{titre} <small>💎 {joueur.gemmes.length}/{partsRequises}</small></h3>
      <Couronne themes={themes} joueur={joueur} neuve={neuve} largeur={compact ? 'min(100%, 230px)' : 'min(100%, 340px)'} />
      {neuve && <div className={css.annonce} role="status">✨ Gemme obtenue !</div>}
      <ul className={compact ? css.pastilles : css.liste}>
        {themes.map((t) => {
          const ok = joueur.gemmes.includes(t.id);
          return (
            <li key={t.id} style={{ background: t.couleur ?? '#d4af5a' }} className={ok ? css.gagne : undefined}>
              <span>{t.emoji} {t.nom}</span>
              <b>{ok ? '✓' : `${Math.min(joueur.parTheme[t.id] ?? 0, objectif)}/${objectif}`}</b>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
