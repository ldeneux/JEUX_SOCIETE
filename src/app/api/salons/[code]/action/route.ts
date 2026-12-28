import { after } from 'next/server';
import { soumettreAction, soumettreActionJoueur } from '@/lib/jeux/moteur';
import { ErreurHttp } from '@/lib/serveur/supabase';
import { apresTransition, creerDeps, repondre, salonParCode, sbService, utilisateur, type Params } from '@/lib/serveur/api';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/** Action d'un joueur depuis son téléphone. Body : { id, valeur } */
export async function POST(req: Request, { params }: Params) {
  return repondre(async () => {
    const sb = sbService();
    // Vérification du jeton et lecture du salon en parallèle.
    const [user, salon] = await Promise.all([utilisateur(req, sb), params.then((p) => salonParCode(sb, p.code))]);
    const { id, valeur, joueur } = await req.json();
    if (typeof id !== 'string') throw new ErreurHttp(400, 'Action invalide');
    const deps = creerDeps(sb, salon, { joueursEnCache: true });

    // Mode voiture : l'hôte joue pour un joueur sans téléphone (ni compte, ni IA).
    if (joueur !== undefined) {
      if (salon.hote_id !== user.id) throw new ErreurHttp(403, 'Réservé à l’hôte');
      const { data } = await sb.from('plateforme_joueurs').select('id').eq('salon_id', salon.id).eq('id', String(joueur)).is('user_id', null).eq('est_ia', false).maybeSingle();
      if (!data) throw new ErreurHttp(403, 'Joueur non pilotable');
    }

    // Un conflit de version (deux actions simultanées) est rejoué automatiquement.
    for (let essai = 0; ; essai++) {
      try {
        const res = joueur !== undefined
          ? await soumettreActionJoueur(deps, salon.id, String(joueur), { id, valeur })
          : await soumettreAction(deps, salon.id, user.id, { id, valeur });
        // Les IA jouent APRÈS la réponse (rythme compris) : le téléphone est libéré tout de suite,
        // chaque coup d'IA arrive ensuite en temps réel.
        after(async () => { try { await apresTransition(sb, salon, deps); } catch (e) { console.error('ia', e); } });
        return { version: res.version };
      } catch (e: any) {
        if (e?.code === 'conflit' && essai < 2) continue;
        throw e;
      }
    }
  });
}
