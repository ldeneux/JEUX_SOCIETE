import type { Sb } from './supabase';

export interface LigneJoueur { id: string; user_id: string | null; pseudo: string; place: number; est_ia: boolean }
export type Roster = (salonId: string) => Promise<LigneJoueur[]>;

/**
 * Liste des joueurs d'un salon, lue UNE SEULE FOIS par requête (mémorisée).
 * Elle sert au moteur (joueurs, joueur d'un utilisateur) et au diffuseur (utilisateur de chaque téléphone) :
 * avant, chaque action relisait cette liste 4 à 5 fois. À n'utiliser que là où la liste ne change pas pendant la requête.
 */
export function creerRoster(sb: Sb): Roster {
  const memo = new Map<string, Promise<LigneJoueur[]>>();
  return (salonId) => {
    let p = memo.get(salonId);
    if (!p) {
      p = (async () => {
        const { data, error } = await sb.from('plateforme_joueurs').select('id,user_id,pseudo,place,est_ia').eq('salon_id', salonId).order('place');
        if (error) throw error;
        return (data ?? []) as LigneJoueur[];
      })();
      p.catch(() => memo.delete(salonId)); // une erreur n'est pas mémorisée
      memo.set(salonId, p);
    }
    return p;
  };
}
