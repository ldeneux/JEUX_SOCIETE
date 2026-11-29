import { catalogue } from '@/lib/jeux/registre';

export const dynamic = 'force-static';

/** Catalogue public des jeux (manifestes). */
export function GET() {
  return Response.json({
    jeux: [
      ...catalogue().map((m) => ({ ...m, statut: 'jouable' })),
    ],
  });
}
