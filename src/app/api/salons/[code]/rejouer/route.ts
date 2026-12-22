import { demarrerPartie } from '@/lib/jeux/moteur';
import { obtenirModule } from '@/lib/jeux/registre';
import { after } from 'next/server';
import { ErreurHttp } from '@/lib/serveur/supabase';
import { chargerFraicheur } from '@/lib/serveur/fraicheur';
import { creerDepot } from '@/lib/serveur/depot';
import { apresTransition, creerDeps, repondre, salonParCode, sbService, utilisateur, type Params } from '@/lib/serveur/api';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/**
 * Nouvelle enquête dans le MÊME salon, une fois la partie terminée (hôte uniquement) : mêmes joueurs (IA comprises),
 * avec les mêmes personnages (`persos: 'memes'`) ou de nouveaux (`persos: 'nouveaux'`). La solution, les cartes et les camps changent toujours.
 * Pour de nouveaux joueurs, la console crée un nouveau salon (rien à faire ici).
 */
export async function POST(req: Request, { params }: Params) {
  return repondre(async () => {
    const sb = sbService();
    const user = await utilisateur(req, sb);
    const salon = await salonParCode(sb, (await params).code);
    if (salon.hote_id !== user.id) throw new ErreurHttp(403, 'Réservé à l’hôte');
    if (salon.statut !== 'terminee') throw new ErreurHttp(409, 'La partie n’est pas terminée');
    const corps = (await req.json().catch(() => ({}))) as { persos?: string };
    const memes = corps.persos === 'memes';

    const deps = creerDeps(sb, salon);
    const depot = creerDepot(sb);
    const ancien = await depot.charger(salon.id);
    if (!ancien) throw new ErreurHttp(404, 'Aucune partie à rejouer');
    const mod = obtenirModule(salon.jeu_code);

    const options: Record<string, unknown> = { ...salon.options };
    if (salon.jeu_code === 'loupgarou') options.fraicheur = await chargerFraicheur(sb, salon.hote_id);
    if (memes && mod.persosDe) options.persos = mod.persosDe(ancien.etat);
    else delete options.persos;

    await sb.from('plateforme_etats').delete().eq('salon_id', salon.id);
    try {
      await demarrerPartie(deps, salon.id, salon.jeu_code, salon.mode, options, String(Date.now()));
    } catch (e) {
      // retour à l'état d'avant (la partie terminée reste affichable)
      await sb.from('plateforme_etats').delete().eq('salon_id', salon.id);
      await depot.creer(salon.id, { jeuCode: ancien.jeuCode, mode: ancien.mode, config: ancien.config, etat: ancien.etat, echeance: ancien.echeance });
      throw e;
    }
    await sb.from('plateforme_salons').update({ statut: 'en_cours' }).eq('id', salon.id);
    // Les IA jouent leurs premières actions APRÈS la réponse : la console n'attend plus leur rythme.
    after(async () => { try { await apresTransition(sb, { ...salon, statut: 'en_cours' }); } catch (e) { console.error('ia', e); } });
  });
}
