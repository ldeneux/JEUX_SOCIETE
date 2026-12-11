'use client';
import { useEffect, useMemo, useState } from 'react';
import type { VueJoueur } from '@/lib/jeux/contract';
import { appeler } from '@/lib/client/api';
import { BIOMES, PEUPLES_CONSOLE, RESSOURCES, TERRITOIRE_PAR_ID, type Ressource } from '@/lib/jeux/eldoria/monde';
import { SEUIL_HARMONIE_EQUILIBRE, SEUIL_HARMONIE_RENOUVELABLES, SEUIL_PROSPERITE } from '@/lib/jeux/biomes/regles';
import type { CarteVue, DonneesJoueurB } from '@/lib/jeux/biomes/vues';
import { CarteBiomes } from './CarteBiomes';
import css from './biomes.module.css';
import { ICONE_TYPE, PHASE_LIBELLE, couleurEquilibre, useDecompte } from './decompte';

interface Props { code: string; vue: VueJoueur; version: number; pseudos?: Record<string, string>; secondes?: number | null; pseudo?: string }
const ICO = Object.fromEntries(RESSOURCES.map((r) => [r.cle, r.icone])) as Record<Ressource, string>;
const NOM = Object.fromEntries(RESSOURCES.map((r) => [r.cle, r.nom])) as Record<Ressource, string>;
const NOM_PEUPLE = Object.fromEntries(PEUPLES_CONSOLE.map((p) => [p.code, p.nom]));
void NOM_PEUPLE;

/** Territoires où une carte peut être posée (indication : le serveur valide). */
function cibles(c: CarteVue, bio: DonneesJoueurB): Set<string> | null {
  if (c.type === 'Ressource') return null;
  const t = bio.territoires;
  if (c.type === 'Communauté' || c.type === 'Guide') return new Set(t.map((x) => x.id));
  if (c.type === 'Espèce') return new Set(t.filter((x) => x.moi && x.reserve > 0).map((x) => x.id));
  return new Set(t.filter((x) => x.moi).map((x) => x.id));
}

/**
 * Écran du joueur : uniquement ce qui sert à jouer, planifier et réagir : ma main, mes ressources, mes objectifs, les menaces,
 * la carte, le marché. La vue d'ensemble de tous les peuples est réservée à la console.
 */
export function BiomesJoueur({ code, vue, version }: Props) {
  const bio = (vue.donnees as unknown as { bio: DonneesJoueurB }).bio;
  const reste = useDecompte(version, bio.temps.restant);
  const [carteCode, setCarteCode] = useState<string | null>(null);
  const [terr, setTerr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState('');
  const [mission, setMission] = useState(false);
  const fin = vue.ecran === 'fin';
  const phase = bio.temps.phase;

  useEffect(() => { if (!erreur) return; const t = setTimeout(() => setErreur(''), 4500); return () => clearTimeout(t); }, [erreur]);
  useEffect(() => { setTerr(null); }, [carteCode]);
  const carte = bio.main.find((c) => c.code === carteCode) ?? null;
  useEffect(() => { if (carteCode && !bio.main.some((c) => c.code === carteCode)) { setCarteCode(null); setTerr(null); } }, [bio.main, carteCode]);
  const valides = useMemo(() => (carte ? cibles(carte, bio) : null), [carte, bio]);

  async function envoyer(id: string, valeur: Record<string, unknown>) {
    if (envoi) return;
    setEnvoi(true); setErreur('');
    try { await appeler(`/api/salons/${code}/action`, { corps: { id, valeur } }); setCarteCode(null); setTerr(null); } catch (e) { setErreur((e as Error).message); }
    setEnvoi(false);
  }

  const choisirTerritoire = (id: string) => {
    if (carte && valides) { if (valides.has(id)) setTerr(id); else setErreur('Cette carte ne peut pas être posée ici.'); return; }
    setInfo(id === info ? null : id);
  };
  const t = terr ? bio.territoires.find((x) => x.id === terr) : null;
  const verbe = !carte || !t ? '' : carte.type === 'Communauté' || carte.type === 'Guide'
    ? (!t.proprio ? 'Fonder' : t.moi ? 'Renforcer' : 'Attaquer') : 'Poser';
  const fiche = info ? bio.territoires.find((x) => x.id === info) : null;
  const e = bio.equilibre;
  const st = bio.moi.stats;
  const duree = Math.max(1, bio.temps.duree);

  if (fin && bio.fin) {
    return (
      <div className={css.tel}>
        <div className={`${css.bloc} ${css.fin}`}>
          <h2>{bio.fin.gagnant ? '🏆 Victoire !' : bio.fin.titre}</h2>
          {bio.fin.gagnant && <p>{bio.fin.titre}</p>}
          <p>{bio.fin.texte}</p>
        </div>
        <CarteBiomes territoires={bio.territoires} />
      </div>
    );
  }

  return (
    <div className={css.tel}>
      <div className={`${css.bloc} ${css.entete}`} style={{ borderLeft: `6px solid ${bio.moi.couleur}` }}>
        <div className={css.titre}><b>{bio.moi.nom}</b><span className={css.chrono}>{Math.ceil(reste)} s</span></div>
        <div style={{ fontSize: '.85rem', color: 'var(--doux)' }}>
          {bio.temps.saisonIcone} {bio.temps.saison} · tour {bio.temps.tour}/{bio.temps.toursMax} · <b style={{ color: 'var(--texte)' }}>{PHASE_LIBELLE[phase]}</b>
        </div>
        <div className={css.piste}><i style={{ width: `${Math.max(0, Math.min(100, (1 - reste / duree) * 100))}%` }} /></div>
      </div>

      {bio.annonce && (
        <div className={`${css.bloc} ${css.annonce}${bio.annonce.icone === '🌪️' ? '' : ` ${css.calme}`}`} role="status">
          <b>{bio.annonce.icone} {bio.annonce.titre}</b>
          <span style={{ fontSize: '.85rem' }}>{bio.annonce.texte}</span>
        </div>
      )}

      {bio.menaces.length > 0 && (
        <div className={`${css.bloc} ${css.alerte}`}>
          <b>⚠️ Réagis ! Tes territoires sont menacés</b>
          {bio.menaces.map((m) => (
            <div key={m.territoire} style={{ fontSize: '.88rem' }}>
              {TERRITOIRE_PAR_ID[m.territoire].nom} : pression adverse <b>{m.attaque}</b> contre ta résilience <b>{m.defense}</b> — il manque {m.attaque - m.defense + 1} de résilience.
              <button className="btn" type="button" style={{ marginLeft: '.5rem', minHeight: 32 }} onClick={() => { setInfo(m.territoire); }}>Voir</button>
            </div>
          ))}
        </div>
      )}

      <div className={css.bloc}>
        <div className={css.ressources}>
          {RESSOURCES.map((r) => <div key={r.cle}>{r.icone} {r.nom.split(' ')[0]}<b>{bio.moi.ressources[r.cle]}</b></div>)}
        </div>
      </div>

      <div className={css.bloc}>
        <h3>Planète et objectifs</h3>
        <div style={{ fontSize: '.85rem' }}>Équilibre <b>{e} %</b> {e >= SEUIL_HARMONIE_EQUILIBRE ? <span className={css.ok}>✓</span> : `(objectif ≥ ${SEUIL_HARMONIE_EQUILIBRE} %)`}</div>
        <div className={css.jauge}><i style={{ width: `${e}%`, background: couleurEquilibre(e) }} /></div>
        <div className={css.objectifs}>
          <div>🚩 Prospérité : <b>{st.territoires}/{SEUIL_PROSPERITE}</b> territoires {st.prosperite && <span className={css.ok}>✓</span>}</div>
          <div>🌿 Harmonie : <b>{st.renouvelables}/{SEUIL_HARMONIE_RENOUVELABLES}</b> aménagements renouvelables {st.harmonie && <span className={css.ok}>✓</span>}</div>
          {st.extractifs > 0 && <div>⛏️ {st.extractifs} site{st.extractifs > 1 ? 's' : ''} extractif{st.extractifs > 1 ? 's' : ''} : ils coûtent 2 % d’Équilibre par tour.</div>}
        </div>
        <button type="button" className="btn" style={{ marginTop: '.4rem', minHeight: 34 }} onClick={() => setMission((m) => !m)}>{mission ? 'Masquer' : 'Voir'} ma mission : {bio.moi.nom}</button>
        {mission && <p style={{ margin: '.4rem 0 0', fontSize: '.88rem' }}><b>{vue.secrets[0]?.libelle.replace('Mission · ', '')}</b> — {vue.secrets[0]?.valeur} <span style={{ color: 'var(--doux)' }}>(mission narrative : elle ne change pas la victoire).</span></p>}
      </div>

      <CarteBiomes territoires={bio.territoires} selection={terr ?? info} onSelect={choisirTerritoire} valides={valides ?? undefined} interactive etiquettes="utiles" />

      {fiche && !carte && (
        <div className={`${css.bloc} ${css.fiche}`}>
          <div className={css.ligne} style={{ display: 'flex', justifyContent: 'space-between' }}><b>{TERRITOIRE_PAR_ID[fiche.id].nom}</b><span>{BIOMES[TERRITOIRE_PAR_ID[fiche.id].biome].icone} {BIOMES[TERRITOIRE_PAR_ID[fiche.id].biome].libelle}</span></div>
          <div>{fiche.proprio ? <>Tenu par <b>{NOM_PEUPLE[fiche.proprio]}</b>{fiche.moi ? ' (toi)' : ''}</> : <b>Libre : il suffit d’y poser une communauté.</b>}</div>
          <div>Production : {ICO[TERRITOIRE_PAR_ID[fiche.id].res]} {NOM[TERRITOIRE_PAR_ID[fiche.id].res]} · condition du moment : <b>{fiche.condition === 'T' ? 'tempéré' : fiche.condition}</b></div>
          {fiche.proprio && <div>Défense (résilience) <b>{fiche.defense}</b> · pression adverse <b>{fiche.attaque}</b>{fiche.menace ? ' ⚠️ menacé' : ''}</div>}
          {fiche.amenagement !== 'none' && <div>{fiche.amenagement === 'renewable' ? '🌿 Aménagement renouvelable' : '⛏️ Aménagement extractif'}{fiche.reserve > 0 ? ' · 🌳 réserve' : ''}</div>}
        </div>
      )}

      {!fin && phase === 'marche' && (
        <div className={`${css.bloc} ${css.marche}`}>
          <h3>🐫 Marché de la Route de la Soie</h3>
          {bio.marche.mienne ? (
            <div className={css.offre}>
              <span>Ton offre : <b>1 {ICO[bio.marche.mienne.donne]} {NOM[bio.marche.mienne.donne]}</b></span>
              {!bio.marche.revele ? <span style={{ color: 'var(--doux)' }}>{bio.marche.mienne.nbContres} contre-offre{bio.marche.mienne.nbContres > 1 ? 's' : ''} reçue{bio.marche.mienne.nbContres > 1 ? 's' : ''} — révélées à mi-phase.</span>
                : bio.marche.mienne.contres.length ? bio.marche.mienne.contres.map((c) => (
                  <button key={c.avec} type="button" className="btn" disabled={envoi} onClick={() => void envoyer('accepter', { offre: bio.marche.mienne!.id, avec: c.avec })}>
                    <span className={css.pastille} style={{ background: c.couleur }} />{c.nom} te donne 1 {ICO[c.donne]} — Accepter
                  </button>)) : <span style={{ color: 'var(--doux)' }}>Aucune contre-offre.</span>}
            </div>
          ) : (
            <div className={css.offre}>
              <span>Propose 1 ressource à l’échange :</span>
              <div className={css.choix}>{RESSOURCES.map((r) => <button key={r.cle} type="button" disabled={envoi || bio.moi.ressources[r.cle] < 1} onClick={() => void envoyer('offrir', { donne: r.cle })}>{r.icone} {r.nom.split(' ')[0]}</button>)}</div>
            </div>
          )}
          {bio.marche.autres.map((o) => (
            <div key={o.id} className={css.offre}>
              <span><span className={css.pastille} style={{ background: o.deCouleur }} /><b>{o.deNom}</b> offre 1 {ICO[o.donne]} {NOM[o.donne]}</span>
              {o.monContre ? <span style={{ color: 'var(--doux)' }}>Ta contre-offre secrète : 1 {ICO[o.monContre]}</span> : (
                <div className={css.choix}><span style={{ alignSelf: 'center', fontSize: '.8rem' }}>Contre-offre secrète :</span>{RESSOURCES.filter((r) => r.cle !== o.donne).map((r) => <button key={r.cle} type="button" disabled={envoi || bio.moi.ressources[r.cle] < 1} onClick={() => void envoyer('contrer', { offre: o.id, donne: r.cle })}>{r.icone}</button>)}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {!fin && (phase === 'marche' || phase === 'expansion') && (
        <button type="button" className="btn" disabled={envoi || bio.moi.pret} onClick={() => void envoyer('pret', {})}>{bio.moi.pret ? '✓ En attente des autres joueurs' : 'J’ai fini : passer à la suite'}</button>
      )}

      <div className={css.bloc}>
        <h3>Ma main · {bio.main.length} carte{bio.main.length > 1 ? 's' : ''} · pioche {bio.pioche}</h3>
        {phase !== 'expansion' && <div style={{ fontSize: '.82rem', color: 'var(--doux)', marginBottom: '.3rem' }}>Les cartes se jouent pendant la phase 3, Expansion. Prépare ton plan.</div>}
        <div className={css.main}>
          {bio.main.map((c) => (
            <button key={c.code} type="button" className={`${css.carteJeu}${carteCode === c.code ? ` ${css.choisie}` : ''}${c.jouable ? '' : ` ${css.grise}`}`} onClick={() => setCarteCode(carteCode === c.code ? null : c.code)}>
              <span className={css.haut}><span>{ICONE_TYPE[c.type] ?? '🃏'} {c.type}</span><span className={css.cout}>◆ {c.cout}</span></span>
              <b>{c.nom}</b>
              <span className={css.stats}>
                {c.pression !== null && <span className={css.pression}>⚔ {c.pression}</span>}
                {c.resilience !== null && <span className={css.resil}>🛡 {c.resilience}</span>}
                {c.impact !== 0 && <span className={css.impact}>🌍 {c.impact > 0 ? '+' : ''}{c.impact}</span>}
              </span>
              {carteCode === c.code && <small>{c.texte}</small>}
            </button>
          ))}
        </div>
        {carte && (
          <div className={css.detail}>
            {!carte.jouable && <div style={{ color: '#fca5a5', fontSize: '.88rem' }}>{carte.raison}</div>}
            {carte.jouable && valides && !t && <div style={{ fontSize: '.88rem' }}>Touche un territoire sur la carte (contour jaune).</div>}
            {carte.jouable && (carte.type === 'Ressource' || t) && (
              <button type="button" className="btn btn-or" disabled={envoi} onClick={() => void envoyer('jouer', carte.type === 'Ressource' ? { carte: carte.code } : { carte: carte.code, territoire: terr })}>
                {carte.type === 'Ressource' ? `Jouer ${carte.nom}` : `${verbe} · ${TERRITOIRE_PAR_ID[terr!].nom}`}
              </button>
            )}
          </div>
        )}
      </div>

      {erreur && <div className="erreur" role="alert">{erreur}</div>}

      <div className={css.bloc}>
        <h3>Journal du monde</h3>
        <div className={css.journal}>{bio.journal.slice(0, 5).map((l) => <div key={l.n}>{l.icone} {l.texte}</div>)}</div>
      </div>
    </div>
  );
}
