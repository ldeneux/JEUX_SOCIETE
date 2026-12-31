'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Nav } from '@/components/Nav';
import { appeler, session } from '@/lib/client/api';
import { sb } from '@/lib/client/supabase';
import { CompteurIA } from '@/components/CompteurIA';
import { MenuEditions, type Categorie } from '@/components/MenuEditions';
import { BoutonRegles } from '@/components/regles';
import { jeuxAvecRegles, type CodeJeu } from '@/components/regles/decks';
import { useAdulteSecret } from '@/lib/client/adulte';

interface Manifeste {
  code: string; nom: string; description: string; statut: string;
  joueurs: { min: number; max: number };
  modes: { code: string; nom: string; description: string }[];
  options: { code: string; type: 'booleen' | 'nombre' | 'choix'; libelle: string; defaut: any; min?: number; max?: number; preselections?: { valeur: number; libelle: string }[]; choix?: { valeur: string; libelle: string; image?: string; desactive?: boolean; categories?: Categorie[] }[]; reserveAdulte?: boolean }[];
  /** Sous-jeu d'une famille (ex. La Tour des As : UNO, Poker…). */
  famille?: { code: string; nom: string; description: string };
}

/** Entrée du menu : un jeu seul, ou une famille de jeux (sous-menu cyclique). */
interface Entree { cle: string; nom: string; description: string; jeux: Manifeste[] }
function grouper(jeux: Manifeste[]): Entree[] {
  const m = new Map<string, Entree>();
  for (const j of jeux) {
    const cle = j.famille?.code ?? j.code;
    const e = m.get(cle);
    if (e) e.jeux.push(j);
    else m.set(cle, { cle, nom: j.famille?.nom ?? j.nom, description: j.famille?.description ?? j.description, jeux: [j] });
  }
  return [...m.values()];
}

export default function Console() {
  const router = useRouter();
  const [connecte, setConnecte] = useState<boolean | null>(null);
  const [jeux, setJeux] = useState<Manifeste[]>([]);
  const [jeu, setJeu] = useState<Manifeste | null>(null);
  const [mode, setMode] = useState('equilibre');
  const [opts, setOpts] = useState<Record<string, any>>({});
  const [email, setEmail] = useState('');
  const [mdp, setMdp] = useState('');
  const [erreur, setErreur] = useState('');
  const [occupe, setOccupe] = useState(false);
  const [ia, setIa] = useState(0);
  // Option « Adulte » : invisible sauf après Ctrl+Maj+H ; masquée de nouveau au retour au menu.
  const adulteVisible = useAdulteSecret(jeu ? (jeu.famille?.code ?? jeu.code) : null, () => setOpts((o) => (o.adulte ? { ...o, adulte: false } : o)));

  useEffect(() => {
    session(false).then((s) => setConnecte(!!s));
    fetch('/api/jeux').then((r) => r.json()).then((d) => {
      const dispo = (d.jeux as Manifeste[]).filter((j) => j.statut === 'jouable');
      setJeux(dispo);
      // Arrivée depuis l'accueil : /console?jeu=uno ouvre directement ce jeu.
      const voulu = new URLSearchParams(window.location.search).get('jeu');
      const premier = dispo.find((j) => j.code === voulu) ?? dispo[0];
      if (premier) choisir(premier);
    });
  }, []);

  /** `garder` : on change de sous-jeu dans la même famille, les options adultes déjà choisies sont conservées. */
  function choisir(j: Manifeste, garder = false) {
    setJeu(j);
    setMode(j.modes.find((m) => m.code === 'equilibre')?.code ?? j.modes[0]?.code ?? '');
    setOpts((prec) => ({
      ...Object.fromEntries(j.options.map((o) => [o.code, o.defaut])),
      ...(garder ? Object.fromEntries(j.options.filter((o) => o.reserveAdulte && o.code in prec).map((o) => [o.code, prec[o.code]])) : {}),
    }));
  }

  /** Règle illustrée du jeu choisi : une règle commune à La Tour des As (ouverte au chapitre du jeu), sinon celle du jeu (Cluedo = « archives » côté moteur). */
  const codeRegles: CodeJeu | null = !jeu ? null : jeu.famille?.code === 'tourdesas' ? 'tourdesas' : (jeuxAvecRegles as string[]).includes(jeu.code === 'archives' ? 'cluedo' : jeu.code) ? ((jeu.code === 'archives' ? 'cluedo' : jeu.code) as CodeJeu) : null;
  const diapoRegles = jeu?.famille?.code === 'tourdesas' ? `${jeu.code}-couverture` : undefined;
  const entrees = grouper(jeux);
  const iEntree = entrees.findIndex((e) => e.jeux.some((j) => j.code === jeu?.code));
  const entree = entrees[iEntree];

  /** Bouton principal (roulant) : passe au jeu suivant, et revient au premier après le dernier. */
  function suivant() {
    choisir(entrees[(iEntree + 1) % entrees.length].jeux[0]);
  }
  /** Sous-menu cyclique d'une famille (La Tour des As) : UNO → Poker → … → UNO. */
  function suivantSousJeu() {
    if (!entree) return;
    const i = entree.jeux.findIndex((j) => j.code === jeu?.code);
    choisir(entree.jeux[(i + 1) % entree.jeux.length], true);
  }

  async function connexion(e: React.FormEvent) {
    e.preventDefault();
    setErreur(''); setOccupe(true);
    const { error } = await sb().auth.signInWithPassword({ email, password: mdp });
    setOccupe(false);
    if (error) return setErreur('Email ou mot de passe incorrect.');
    setConnecte(true);
  }

  async function sansCompte() {
    setErreur('');
    try { await session(true); setConnecte(true); } catch (e) { setErreur((e as Error).message); }
  }

  async function creer() {
    if (!jeu) return;
    setErreur(''); setOccupe(true);
    try {
      const solo = mode === 'solo';
      const r = await appeler<{ code: string }>('/api/salons', { corps: { jeu: jeu.code, mode, options: { ...opts, ia: solo ? 0 : ia } } });
      if (solo) {
        // Solo : comme en mode voiture, tout se joue sur cet écran, sans téléphone.
        await appeler(`/api/salons/${r.code}/voiture`, { corps: { pseudos: ['Solo'] } });
        await appeler(`/api/salons/${r.code}/demarrer`, { method: 'POST', corps: {} });
      }
      router.push(solo ? `/voiture/${r.code}` : `/console/${r.code}`);
    } catch (e) {
      setErreur((e as Error).message);
      setOccupe(false);
    }
  }

  return (
    <>
      <div className="fond vote" />
      <Nav />
      <main className="conteneur section" style={{ maxWidth: jeu?.options.some((o) => o.code === 'edition') ? 900 : 720 }}>
        <div className="etiquette">Console</div>
        <h2>Créer une partie</h2>
        <button type="button" className="btn btn-bloc" style={{ marginBottom: '1rem' }} onClick={() => router.push('/voiture')}>🚗 Mode VOITURE : un seul écran partagé</button>

        {connecte === null && <p>Chargement…</p>}

        {connecte === false && (
          <form className="panneau" onSubmit={connexion}>
            <p style={{ marginTop: 0, color: 'var(--doux)' }}>Connecte-toi pour piloter la console, ou joue sans compte.</p>
            <label className="champ"><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></label>
            <label className="champ"><span>Mot de passe</span><input type="password" value={mdp} onChange={(e) => setMdp(e.target.value)} autoComplete="current-password" required /></label>
            {erreur && <div className="erreur">{erreur}</div>}
            <button className="btn btn-or btn-bloc btn-grand" disabled={occupe}>Se connecter</button>
            <button type="button" className="btn btn-bloc" style={{ marginTop: '.6rem' }} onClick={sansCompte}>Continuer sans compte</button>
          </form>
        )}

        {connecte && jeu && (
          <div className="panneau">
            {entrees.length > 1 && (
              <div className="choix-modes">
                <button type="button" className="mode actif" onClick={suivant} style={{ display: 'flex', alignItems: 'center', gap: '.9rem' }} aria-label={`Jeu : ${entree?.nom}. Toucher pour passer au jeu suivant.`}>
                  <img src={`/jeux/${entree?.cle}.webp`} alt="" width={84} height={84} style={{ objectFit: 'contain', flex: 'none' }} />
                  <span>
                  <strong>{entree?.nom}</strong>
                  <small>{entree?.description}</small>
                  <small style={{ opacity: .7 }}>🔄 Jeu {iEntree + 1} sur {entrees.length} · toucher pour changer de jeu</small>
                  </span>
                </button>
              </div>
            )}
            {entree && entree.jeux.length > 1 && (
              <div className="choix-modes">
                <button type="button" className="mode actif" onClick={suivantSousJeu} style={{ display: 'flex', alignItems: 'center', gap: '.9rem' }} aria-label={`Jeu de cartes : ${jeu.nom}. Toucher pour passer au suivant.`}>
                  <img src={`/jeux/${jeu.code}.webp`} alt="" width={84} height={84} style={{ objectFit: 'contain', flex: 'none' }} />
                  <span>
                  <strong>{jeu.nom}</strong>
                  <small>{jeu.description}</small>
                  <small style={{ opacity: .7 }}>🔄 {entree.jeux.findIndex((j) => j.code === jeu.code) + 1} sur {entree.jeux.length} · toucher pour changer de jeu de cartes</small>
                  </span>
                </button>
              </div>
            )}
            <h3 style={{ fontSize: '1.1rem' }}>{jeu.nom} · {jeu.joueurs.min} à {jeu.joueurs.max} joueurs{codeRegles && <> <BoutonRegles jeu={codeRegles} diapoInitiale={diapoRegles} className="btn" /></>}</h3>
            {jeu.options.filter((o) => o.code === 'edition').map((o) => (
              <MenuEditions key={o.code} choix={o.choix ?? []} valeur={opts[o.code] ?? o.defaut} onChange={(v) => setOpts({ ...opts, [o.code]: v })} />
            ))}
            <div className="choix-modes">
              {jeu.modes.map((m) => (
                <button key={m.code} className={`mode${mode === m.code ? ' actif' : ''}`} onClick={() => setMode(m.code)}>
                  <strong>{m.nom}</strong><small>{m.description}</small>
                </button>
              ))}
            </div>
            <div className="ligne-ia">
              <div><strong>Joueurs IA</strong><small>{jeu.code === 'eldoria' ? 'Complètent les factions.' : 'Complètent la table.'} Les humains sont toujours prioritaires ; 0 pour jouer entre humains.</small></div>
              <CompteurIA valeur={ia} max={jeu.joueurs.max} onChange={setIa} />
            </div>
            {jeu.options.filter((o) => o.preselections).map((o) => (
              <div key={o.code} className="ligne-duree">
                <strong>{o.libelle}</strong>
                <div className="duree-choix" role="group" aria-label={o.libelle}>
                  {o.preselections!.map((p) => (
                    <button key={p.valeur} type="button" aria-pressed={(opts[o.code] ?? o.defaut) === p.valeur} className={(opts[o.code] ?? o.defaut) === p.valeur ? 'actif' : ''} onClick={() => setOpts({ ...opts, [o.code]: p.valeur })}>{p.libelle}</button>
                  ))}
                  <label className="duree-libre">
                    <span>Libre</span>
                    <input type="number" min={o.min} max={o.max} value={opts[o.code] ?? o.defaut} onChange={(e) => setOpts({ ...opts, [o.code]: Math.max(o.min ?? 0, Math.min(o.max ?? 999, Number(e.target.value) || (o.defaut as number))) })} />
                    <span>j</span>
                  </label>
                </div>
              </div>
            ))}
            <details>
              <summary style={{ cursor: 'pointer', color: 'var(--or-clair)', marginBottom: '.6rem' }}>Options de la partie</summary>
              {jeu.options.filter((o) => !o.preselections && o.code !== 'edition' && (!o.reserveAdulte || adulteVisible)).map((o) => (
                <div key={o.code} className="interrupteur">
                  <span>{o.libelle}</span>
                  {o.type === 'booleen' ? (
                    <input type="checkbox" checked={!!opts[o.code]} onChange={(e) => setOpts({ ...opts, [o.code]: e.target.checked })} style={{ width: 24, height: 24 }} />
                  ) : o.type === 'choix' ? (
                    <select value={opts[o.code] ?? o.defaut} onChange={(e) => setOpts({ ...opts, [o.code]: e.target.value })} style={{ maxWidth: 260 }}>
                      {(o.choix ?? []).map((c) => <option key={c.valeur} value={c.valeur}>{c.libelle}</option>)}
                    </select>
                  ) : (
                    <input type="number" style={{ width: 100 }} min={o.min} max={o.max} value={opts[o.code] ?? o.defaut} onChange={(e) => setOpts({ ...opts, [o.code]: Number(e.target.value) })} />
                  )}
                </div>
              ))}
            </details>
            {erreur && <div className="erreur">{erreur}</div>}
            <button className="btn btn-or btn-bloc btn-grand" style={{ marginTop: '1rem' }} disabled={occupe} onClick={creer}>{mode === 'solo' ? 'Jouer sur cet écran' : 'Ouvrir le salon'}</button>
          </div>
        )}
      </main>
    </>
  );
}
