import { COLONNES_CARTE, type CarteCouple } from '@/lib/couple/types';
import { ErreurHttp, sbService } from '@/lib/serveur/supabase';

export const dynamic = 'force-dynamic';

/**
 * GET /api/couple/cartes
 *   ?code=PF02                   une seule carte (utilisé par l'affichage des gages)
 *   ?categorie=Plaisir féminin   filtre par catégorie
 *   &lieu=Lit (centre)           filtre par lieu suggéré
 *   &max=3                       intensité maximale (1–5)
 *   &exclure=anal,fellation      tags limites à écarter (liste séparée par des virgules)
 *   &hasard=1&n=1                tirage au sort de n cartes parmi les résultats (sinon : toutes, dans l'ordre du jeu)
 *   &metadonnees=1               ajoute aussi { lieux, accessoires, tags }
 */
export async function GET(req: Request) {
  try {
    const p = new URL(req.url).searchParams;
    const sb = sbService();
    let rq = sb.from('couple_cartes').select(COLONNES_CARTE).eq('actif', true).order('ordre');
    const code = p.get('code');
    if (code) rq = rq.eq('code', code.toUpperCase().slice(0, 8));
    const categorie = p.get('categorie');
    const lieu = p.get('lieu');
    const max = Number(p.get('max'));
    const exclure = (p.get('exclure') ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    if (categorie) rq = rq.eq('categorie', categorie);
    if (lieu) rq = rq.eq('lieu', lieu);
    if (max >= 1 && max <= 5) rq = rq.lte('intensite', max);
    if (exclure.length) rq = rq.not('tag_limite', 'in', `(${exclure.map((t) => `"${t.replace(/"/g, '')}"`).join(',')})`);
    const { data, error } = await rq;
    if (error) throw error;

    let cartes = (data ?? []) as CarteCouple[];
    if (p.get('hasard')) {
      const n = Math.min(Math.max(Number(p.get('n')) || 1, 1), 50);
      cartes = [...cartes].sort(() => Math.random() - 0.5).slice(0, n);
    }

    const corps: Record<string, unknown> = { total: cartes.length, cartes };
    if (p.get('metadonnees')) {
      const [l, a, t] = await Promise.all([
        sb.from('couple_lieux').select('nom').order('ordre'),
        sb.from('couple_accessoires').select('nom,compatibilite,consigne').order('ordre'),
        sb.from('couple_cartes').select('tag_limite').eq('actif', true),
      ]);
      corps.lieux = (l.data ?? []).map((x: { nom: string }) => x.nom);
      corps.accessoires = a.data ?? [];
      corps.tags = [...new Set((t.data ?? []).map((x: { tag_limite: string }) => x.tag_limite))].sort();
    }
    return Response.json(corps, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    const statut = e instanceof ErreurHttp ? e.statut : 500;
    return Response.json({ erreur: e instanceof Error ? e.message : 'Erreur' }, { status: statut });
  }
}
