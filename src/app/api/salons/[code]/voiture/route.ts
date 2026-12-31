import { obtenirModule } from '@/lib/jeux/registre';
import { ErreurHttp } from '@/lib/serveur/supabase';
import { creerDeps, repondre, salonParCode, sbService, utilisateur, type Params } from '@/lib/serveur/api';
import { JEUX_VOITURE } from '@/lib/voiture';

export const dynamic = 'force-dynamic';

async function salonHote(req: Request, params: Params['params']) {
  const sb = sbService();
  const user = await utilisateur(req, sb);
  const salon = await salonParCode(sb, (await params).code);
  if (salon.hote_id !== user.id) throw new ErreurHttp(403, 'Réservé à l’hôte');
  if (salon.mode !== 'solo' && !JEUX_VOITURE.includes(salon.jeu_code)) throw new ErreurHttp(400, 'Jeu indisponible en mode voiture');
  return { sb, salon };
}

/** Inscrit les passagers (joueurs sans téléphone). Body : { pseudos: string[] } */
export async function POST(req: Request, { params }: Params) {
  return repondre(async () => {
    const { sb, salon } = await salonHote(req, params);
    if (salon.statut !== 'attente') throw new ErreurHttp(409, 'La partie a déjà commencé');
    const pseudos: string[] = ((await req.json()).pseudos ?? []).map((p: unknown) => String(p).trim()).filter(Boolean);
    const { min, max } = obtenirModule(salon.jeu_code).manifeste.joueurs;
    if (pseudos.length < min || pseudos.length > max) throw new ErreurHttp(400, `Il faut de ${min} à ${max} joueurs.`);
    if (pseudos.some((p) => p.length < 2 || p.length > 16)) throw new ErreurHttp(400, 'Prénom : 2 à 16 caractères');
    const { error } = await sb.from('plateforme_joueurs').insert(pseudos.map((pseudo, place) => ({ salon_id: salon.id, user_id: null, pseudo, place })));
    if (error?.code === '23505') throw new ErreurHttp(409, 'Deux joueurs ont le même prénom');
    if (error) throw error;
  });
}

/** Les vues de tous les passagers, pour l'écran partagé. */
export async function GET(req: Request, { params }: Params) {
  return repondre(async () => {
    const { sb, salon } = await salonHote(req, params);
    const { data, error } = await sb.from('plateforme_joueurs').select('id,pseudo').eq('salon_id', salon.id).is('user_id', null).eq('est_ia', false).order('place');
    if (error) throw error;
    if (salon.statut === 'attente') return { joueurs: [] };
    const etat = await creerDeps(sb, salon).depot.charger(salon.id);
    if (!etat) return { joueurs: [] };
    const mod = obtenirModule(etat.jeuCode);
    // Qui doit jouer : seul le moteur le sait (ces jeux ne remplissent pas vue.actions).
    const attendus: string[] = mod.resultat(etat.etat) ? [] : mod.attente(etat.etat).attendus;
    const joueurs = (data ?? []).map((j: { id: string; pseudo: string }) => ({
      ...j, version: etat.version, vue: mod.vueJoueur(etat.etat, j.id), attendu: attendus.includes(j.id),
    }));
    return { joueurs };
  });
}
