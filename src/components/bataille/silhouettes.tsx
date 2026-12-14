import type { Classe } from '@/lib/jeux/bataille/parametres';

/** Longueur (en cases) de chaque silhouette à l'échelle 1. */
export const LONGUEUR: Record<Classe, number> = { eclaireur: 3.2, fregate: 4.4, soutien: 4.6, cuirasse: 6 };

/**
 * Silhouettes vectorielles vues de dessus, orientées vers +x, centrées sur l'origine, de longueur 1.
 * Une forme par classe : lisibles aussi en noir et blanc (daltonisme), au-delà de la couleur du joueur.
 */
export function Silhouette({ classe, couleur, echelle = 1 }: { classe: Classe; couleur: string; echelle?: number }) {
  const L = LONGUEUR[classe] * echelle;
  const trait = { stroke: '#0b1a24', strokeWidth: 0.05 / L, strokeLinejoin: 'round' as const };
  const pont = '#1b2733';
  return (
    <g transform={`scale(${L})`}>
      {classe === 'eclaireur' && (
        <>
          <path d="M.5 0 L.12 .11 L-.5 .09 L-.5 -.09 L.12 -.11Z" fill={couleur} {...trait} />
          <rect x="-.12" y="-.04" width=".16" height=".08" fill={pont} />
        </>
      )}
      {classe === 'fregate' && (
        <>
          <path d="M.5 0 L.22 .13 L-.5 .12 L-.5 -.12 L.22 -.13Z" fill={couleur} {...trait} />
          <rect x="-.2" y="-.06" width=".22" height=".12" fill={pont} />
          <circle cx=".16" cy="0" r=".045" fill={pont} />
          <rect x=".16" y="-.01" width=".12" height=".02" fill={pont} />
        </>
      )}
      {classe === 'cuirasse' && (
        <>
          <path d="M.5 0 C.42 .08 .32 .17 .12 .17 L-.5 .17 L-.5 -.17 L.12 -.17 C.32 -.17 .42 -.08 .5 0Z" fill={couleur} {...trait} />
          <rect x="-.22" y="-.08" width=".26" height=".16" fill={pont} />
          {[0.28, 0.1, -0.34].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="0" r=".055" fill={pont} />
              <rect x={x + (x < 0 ? -0.15 : 0)} y="-.012" width=".15" height=".024" fill={pont} />
            </g>
          ))}
        </>
      )}
      {classe === 'soutien' && (
        <>
          <path d="M.5 0 L.3 .16 L-.5 .16 L-.5 -.16 L.3 -.16Z" fill={couleur} {...trait} />
          <rect x="-.4" y="-.09" width=".3" height=".18" fill={pont} />
          <circle cx=".12" cy="0" r=".07" fill="none" stroke={pont} strokeWidth=".022" />
          <path d="M.12 0 L.19 -.05" stroke={pont} strokeWidth=".022" />
        </>
      )}
    </g>
  );
}
