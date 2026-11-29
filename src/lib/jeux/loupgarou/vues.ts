/**
 * VUES : la SEULE sortie du moteur vers les écrans.
 * vueJoueur(A) ne contient que ce que A a le droit de savoir ; vueConsole que du public.
 */
import type { VueConsole, VueJoueur } from '../contract';
import { parCode } from './roles';
import { descripteursLG, etapeCourante } from './deroule';
import { campEffectif, joueur, vivants, type EtatLG, type JoueurLG } from './etat';
import { CAMPS } from './roles-info';

function secretsDe(d: EtatLG, j: JoueurLG): VueJoueur['secrets'] {
  const s: VueJoueur['secrets'] = [...(j.secret.infos ?? [])];
  const noms = (l: JoueurLG[]) => l.map((x) => x.pseudo + (x.vivant ? '' : ' †')).join(', ');
  if (j.camp === 'loups') {
    s.unshift({ libelle: 'Meute', valeur: noms(d.joueurs.filter((x) => x.camp === 'loups' && x.id !== j.id)) || 'Tu es seul' });
  }
  if (j.statuts.includes('enchante')) {
    s.unshift({ libelle: 'Enchantés', valeur: noms(d.joueurs.filter((x) => x.statuts.includes('enchante'))) });
  }
  if (j.role === 'comedien') {
    const dejaUtilises: string[] = j.secret.pouvoirsUtilises ?? [];
    const restants = ((j.secret.pouvoirs ?? []) as string[]).filter((p) => !dejaUtilises.includes(p)).map((p) => parCode(p).nom);
    s.unshift({ libelle: 'Pouvoirs restants', valeur: restants.join(', ') || 'Aucun' });
  }
  if (j.role === 'dracula') {
    const marques = Object.entries((j.secret.marques ?? {}) as Record<string, number>)
      .filter(([id]) => joueur(d, id)?.vivant && !joueur(d, id)!.statuts.includes('corrompu'))
      .map(([id, n]) => `${joueur(d, id)!.pseudo} (${n})`);
    s.unshift({ libelle: 'Marques', valeur: marques.join(', ') || 'Aucune' });
    s.unshift({ libelle: 'Serviteurs', valeur: noms(d.joueurs.filter((x) => x.statuts.includes('corrompu'))) || 'Aucun' });
  }
  if (j.statuts.includes('corrompu')) {
    const c = d.joueurs.find((x) => x.role === 'dracula');
    s.unshift({ libelle: 'Le Comte', valeur: c ? `${c.pseudo}${c.vivant ? '' : ' †'}` : 'Dracula' });
  }
  return s;
}

const OBJECTIFS: Record<string, string> = {
  village: 'Démasquer et éliminer tous les loups-garous (et les autres menaces) avant qu’il ne reste plus assez de villageois.',
  loups: 'Dévorer les villageois jusqu’à ce que la meute soit en majorité. Reste discret le jour.',
  loup_blanc: 'Loup solitaire : élimine tout le monde, même les tiens, pour régner seul.',
  pyromane: 'Asperge tes cibles puis embrase-les : tu gagnes en dernier survivant.',
  flute: 'Enchante tous les joueurs encore en vie.',
  dracula: 'Étends l’influence de Dracula sur la majorité du village.',
};
const LIBELLE_CAMP: Record<string, string> = { village: 'Camp du Village', loups: 'Camp des Loups', pyromane: 'Solitaire', flute: 'Solitaire', dracula: 'Camp de Dracula' };
const objectifDe = (j: JoueurLG) => {
  if (j.statuts.includes('amoureux')) return 'Tu es amoureux : survis avec ton partenaire, quoi qu’il arrive. ' + (OBJECTIFS[campEffectif(j)] ?? '');
  return j.role === 'loup_blanc' ? OBJECTIFS.loup_blanc : OBJECTIFS[campEffectif(j)] ?? OBJECTIFS.village;
};

/** Le rôle de `x` est-il connu de `j` ? Renvoie le code du rôle à montrer, sinon null (la carte reste face cachée). */
function roleConnu(d: EtatLG, j: JoueurLG, x: JoueurLG): string | null {
  if (d.phase === 'fin') return x.roleInitial;
  if (x.id === j.id) return x.role;
  if (x.roleRevele) return x.role; // mort dont le rôle est révélé : information publique
  if (j.camp === 'loups' && x.camp === 'loups') return 'loup_garou'; // la meute se connaît (sans les rôles spéciaux)
  if (j.statuts.includes('corrompu') && x.role === 'dracula') return 'dracula';
  const connus = (j.secret.connus ?? {}) as Record<string, string>; // Voyante, Médium
  return connus[x.id] ?? null;
}

/** Tout ce que l'interface « table » d'un téléphone affiche. Uniquement ce que `j` a le droit de savoir. */
function donneesJoueurLG(d: EtatLG, j: JoueurLG) {
  const def = parCode(j.role);
  const allie = (x: JoueurLG) => x.id !== j.id && ((j.camp === 'loups' && x.camp === 'loups')
    || (j.statuts.includes('amoureux') && x.statuts.includes('amoureux'))
    || (j.statuts.includes('corrompu') && x.role === 'dracula') || (j.role === 'dracula' && x.statuts.includes('corrompu')));
  return {
    moi: { id: j.id, role: j.role, nom: def.nom, camp: LIBELLE_CAMP[campEffectif(j)] ?? CAMPS[def.camp], campCode: campEffectif(j), objectif: objectifDe(j), vivant: j.vivant, maire: j.maire },
    phase: d.phase === 'nuit' ? `Nuit ${d.nuit}` : d.phase === 'fin' ? 'Fin de partie' : `Jour ${Math.max(1, d.nuit)}`,
    nuit: d.nuit,
    estNuit: d.phase === 'nuit',
    vivants: vivants(d).length,
    total: d.joueurs.length,
    table: [...d.joueurs].sort((a, b) => a.place - b.place).map((x) => {
      const r = roleConnu(d, j, x);
      return { id: x.id, pseudo: x.pseudo, place: x.place, vivant: x.vivant, maire: x.maire, moi: x.id === j.id, role: r, nomRole: r ? parCode(r).nom : null, allie: allie(x), gracie: x.statuts.includes('gracie') };
    }),
    votes: (d.historiqueVotes ?? []).slice(-600),
  };
}

export function vueJoueurLG(d: EtatLG, id: string): VueJoueur {
  const j = joueur(d, id);
  if (!j) throw new Error('Joueur inconnu');
  return { ...vueJoueurBase(d, id), donnees: donneesJoueurLG(d, j) };
}

function vueJoueurBase(d: EtatLG, id: string): VueJoueur {
  const j = joueur(d, id);
  if (!j) throw new Error('Joueur inconnu');
  const carte = { code: j.role, nom: parCode(j.role).nom };
  const secrets = secretsDe(d, j);
  const actions = descripteursLG(d, j);

  if (d.phase === 'fin') {
    const gagne = d.vainqueur!.vainqueurs.includes(id);
    const revele = d.joueurs.map((x) => `${x.pseudo} : ${parCode(x.roleInitial).nom}`).join('\n');
    return {
      ecran: 'fin', titre: d.vainqueur!.titre, message: gagne ? 'Victoire !' : 'Défaite…', carte,
      secrets: [{ libelle: 'Les rôles de la partie', valeur: revele }, ...secrets], actions: [],
    };
  }
  if (!j.vivant && actions.length === 0) {
    return { ecran: 'mort', titre: 'Tu es éliminé', message: 'Observe en silence : le village compte sur les vivants.', carte, secrets, actions: [] };
  }

  switch (d.phase) {
    case 'nuit': {
      if (actions.length) {
        let message: string | undefined;
        if (etapeCourante(d)?.code === 'loups') {
          const votes = Object.entries(d.nuitEnCours.votesLoups).map(([v, c]) => `${joueur(d, v)!.pseudo} → ${joueur(d, c)!.pseudo}`);
          const chat = d.chatLoups.map((m) => `${m.de} : ${m.texte}`);
          message = [...votes, ...chat].join('\n') || undefined;
        }
        return { ecran: 'action', titre: 'À toi de jouer', message, carte, secrets, actions };
      }
      // IDENTIQUE pour tous les rôles : un écran différent trahirait qui est réveillé.
      const fragments = j.role === 'petite_fille' && j.vivant ? d.chatLoups.map((m) => m.masque).join('\n') : undefined;
      return { ecran: 'dors', titre: 'Le village dort…', message: fragments, carte, secrets, actions: [] };
    }
    case 'annonce':
      return { ecran: 'annonce', titre: d.suite === 'jour' ? 'Le jour se lève' : 'Le village a parlé', message: d.annonces.join('\n'), carte, secrets, actions: [] };
    case 'decision':
      return actions.length
        ? { ecran: 'action', titre: 'Dernier souffle', carte, secrets, actions }
        : { ecran: 'attente', titre: 'Le village retient son souffle…', carte, secrets, actions: [] };
    default: {
      const titres = { election: 'Élection du maire', discussion: 'Débat du village', vote: 'Vote du village' } as const;
      return { ecran: actions.length ? 'action' : 'attente', titre: titres[d.phase as keyof typeof titres], carte, secrets, actions };
    }
  }
}

export function vueConsoleLG(d: EtatLG): VueConsole {
  const e = etapeCourante(d);
  const dec = d.decisions[0];
  const titres: Record<string, string> = {
    nuit: `Nuit ${d.nuit}`,
    annonce: d.suite === 'jour' ? 'Le jour se lève' : 'Le village a parlé',
    decision: 'Dernier souffle',
    election: 'Élection du maire',
    discussion: 'Débat du village',
    vote: 'Vote du village',
    fin: d.vainqueur?.titre ?? 'Fin',
  };
  let narration: string | undefined;
  if (d.phase === 'nuit') {
    narration = d.reveil.index === 0 ? `La nuit tombe sur Ravensburg. ${e!.nom}, réveille-toi.` : `${e!.nom}, réveille-toi.`;
  } else if (d.phase === 'annonce') narration = d.annonces.join(' ');
  else if (d.phase === 'decision' && dec) narration = `${joueur(d, dec.acteur)!.pseudo} doit faire un choix.`;
  else if (d.phase === 'fin') narration = d.vainqueur!.titre;

  return {
    ecran: d.phase,
    titre: titres[d.phase],
    narration,
    joueurs: d.joueurs.map((j) => ({
      id: j.id,
      pseudo: j.pseudo,
      place: j.place,
      vivant: j.vivant,
      badges: [j.maire ? 'maire' : '', j.roleRevele ? parCode(j.role).nom : '', j.statuts.includes('gracie') ? 'gracié' : '', d.phase === 'fin' && j.ia ? '🤖' : ''].filter(Boolean),
    })),
    donnees: {
      nuit: d.nuit,
      etape: d.phase === 'nuit' ? e!.nom : null,
      annonces: d.annonces,
      dernierVote: d.dernierVote,
      prets: d.phase === 'discussion' ? d.pretsVote : [],
      aVote: d.phase === 'vote' || d.phase === 'election' ? Object.keys(d.votes) : [],
      chronique: (d.chronique ?? []).slice(-40),
      nuitNum: d.nuit,
      revele: d.joueurs.filter((j) => j.roleRevele || !j.vivant && d.config.reveleRoleDesMorts).map((j) => ({ id: j.id, role: j.role, nom: parCode(j.role).nom })),
      roles: d.phase === 'fin' ? d.joueurs.map((j) => ({ id: j.id, role: j.roleInitial, nom: parCode(j.roleInitial).nom })) : [],
      vainqueurs: d.phase === 'fin' ? d.vainqueur!.vainqueurs : [],
    },
  };
}
