import { demarrerPartie } from '@/lib/jeux/moteur';
import { ErreurSuite, preparerNouveauJeu } from '@/lib/jeux/cartes/suite';
import { after } from 'next/server';
import { ErreurHttp } from '@/lib/serveur/supabase';
import { creerDepot } from '@/lib/serveur/depot';
import { apresTransition, creerDeps, repondre, salonParCode, sbService, utilisateur, type Params } from '@/lib/serveur/api';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/**
 * Autre jeu de cartes dans le MÊME salon, une fois la partie terminée (hôte uniquement) : mêmes joueurs (IA comprises), les téléphones restent connectés.
 * Body : { jeu, mode? } (mode = premier mode du jeu par défaut). Le nombre d'IA et le mode adulte sont conservés.
 * « Rejouer » (même jeu) utilise la route /rejouer ; « Quitter » est géré par la console (retour à /console).
 */
export async function POST(req: Request, { params }: Params) {
  return repondre(async () => {
    const sb = sbService();
    const user = await utilisateur(req, sb);
    const salon = await salonParCode(sb, (await params).code);
    if (salon.hote_id !== user.id) throw new ErreurHttp(403, 'Réservé à l’hôte');
    if (salon.statut !== 'terminee') throw new ErreurHttp(409, 'La partie n’est pas terminée');
    const corps = (await req.json().catch(() => ({}))) as { jeu?: unknown; mode?: unknown };

    const { count, error: eJoueurs } = await sb.from('plateforme_joueurs').select('id', { count: 'exact', head: true }).eq('salon_id', salon.id);
    if (eJoueurs) throw eJoueurs;
    let suite;
    try {
      suite = preparerNouveauJeu({ jeu: corps.jeu, mode: corps.mode, nbJoueurs: count ?? 0, optionsPrecedentes: salon.options });
    } catch (e) {
      if (e instanceof ErreurSuite) throw new ErreurHttp(e.statut, e.message);
      throw e;
    }

    const depot = creerDepot(sb);
    const ancien = await depot.charger(salon.id);
    if (!ancien) throw new ErreurHttp(404, 'Aucune partie à remplacer');
    const nouveauSalon = { ...salon, jeu_code: suite.jeu, mode: suite.mode, options: suite.options };

    await sb.from('plateforme_etats').delete().eq('salon_id', salon.id);
    try {
      const { error } = await sb.from('plateforme_salons').update({ jeu_code: suite.jeu, mode: suite.mode, options: suite.options }).eq('id', salon.id);
      if (error) throw error;
      await demarrerPartie(creerDeps(sb, nouveauSalon), salon.id, suite.jeu, suite.mode, suite.options, String(Date.now()));
    } catch (e) {
      // retour à l'état d'avant (la partie terminée reste affichable, avec son jeu d'origine)
      await sb.from('plateforme_etats').delete().eq('salon_id', salon.id);
      await depot.creer(salon.id, { jeuCode: ancien.jeuCode, mode: ancien.mode, config: ancien.config, etat: ancien.etat, echeance: ancien.echeance });
      await sb.from('plateforme_salons').update({ jeu_code: salon.jeu_code, mode: salon.mode, options: salon.options }).eq('id', salon.id);
      throw e;
    }
    await sb.from('plateforme_salons').update({ statut: 'en_cours' }).eq('id', salon.id);
    // Les IA jouent leurs premières actions APRÈS la réponse : la console n'attend plus leur rythme.
    after(async () => { try { await apresTransition(sb, { ...nouveauSalon, statut: 'en_cours' }); } catch (e) { console.error('ia', e); } });
    return { jeu: suite.jeu, mode: suite.mode };
  });
}
