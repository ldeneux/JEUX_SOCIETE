'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import s from './regles.module.css';
import type { Chapitre, Diapo, Diaporama, ItemGalerie, PointCarte } from './types';

/**
 * Module « Règle du jeu » : fenêtre modale façon présentation (chapitres, navigation, mode diaporama plein écran).
 * Autonome : aucune dépendance au reste du site (React uniquement). Les styles sont dans regles.module.css.
 */
export interface ReglesModalProps {
  diaporama: Diaporama;
  ouvert: boolean;
  onFermer: () => void;
  /** Id de la diapositive à afficher à l'ouverture (ex. 'plateau/carte' ou 'carte'). */
  diapoInitiale?: string;
  /** Durée par défaut d'une diapositive en mode diaporama (secondes). */
  dureeDiapo?: number;
}

const DUREES = [6, 10, 15, 25];

/** Toutes les images d'une diapositive (pour les précharger avant qu'elle n'apparaisse). */
function imagesDe(d: Diapo): string[] {
  switch (d.type) {
    case 'galerie': return d.items.map((i) => i.image).filter((x): x is string => !!x);
    case 'couverture': case 'final': case 'texte': return d.image ? [d.image] : [];
    case 'carte': return [d.image];
    default: return [];
  }
}


interface Plate { diapo: Diapo; chapitre: Chapitre; ci: number; indexDansChapitre: number }

export default function ReglesModal({ diaporama, ouvert, onFermer, diapoInitiale, dureeDiapo = 10 }: ReglesModalProps) {
  const [monte, setMonte] = useState(false);
  useEffect(() => setMonte(true), []);
  if (!monte || !ouvert) return null;
  return createPortal(<Fenetre diaporama={diaporama} onFermer={onFermer} diapoInitiale={diapoInitiale} dureeDiapo={dureeDiapo} />, document.body);
}

function Fenetre({ diaporama, onFermer, diapoInitiale, dureeDiapo }: Omit<ReglesModalProps, 'ouvert'> & { dureeDiapo: number }) {
  const idTitre = useId();
  const racine = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  const plat = useMemo<Plate[]>(
    () => diaporama.chapitres.flatMap((chapitre, ci) => chapitre.diapos.map((diapo, indexDansChapitre) => ({ diapo, chapitre, ci, indexDansChapitre }))),
    [diaporama],
  );
  const total = plat.length;

  const depart = useMemo(() => {
    if (!diapoInitiale) return 0;
    const i = plat.findIndex((p) => p.diapo.id === diapoInitiale || `${p.chapitre.id}/${p.diapo.id}` === diapoInitiale);
    return i >= 0 ? i : 0;
  }, [plat, diapoInitiale]);

  const [index, setIndex] = useState(depart);
  const [sens, setSens] = useState<1 | -1>(1);
  const [plan, setPlan] = useState(false);
  const [diapo, setDiapo] = useState(false);
  const [lecture, setLecture] = useState(false);
  const [duree, setDuree] = useState(dureeDiapo);
  const [controles, setControles] = useState(true);
  const fsReel = useRef(false);

  const indexRef = useRef(depart);
  const aller = useCallback((i: number) => {
    const n = Math.max(0, Math.min(total - 1, i));
    if (n !== indexRef.current) { setSens(n > indexRef.current ? 1 : -1); indexRef.current = n; setIndex(n); }
    setPlan(false);
  }, [total]);
  const suivant = useCallback(() => aller(index + 1), [aller, index]);
  const precedent = useCallback(() => aller(index - 1), [aller, index]);

  // ---- ouverture : verrouille le défilement de la page, rend le focus à la fermeture
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    const ov = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    racine.current?.focus();
    return () => { document.body.style.overflow = ov; avant?.focus?.(); };
  }, []);

  // ---- diaporama : plein écran + lecture automatique
  const quitterDiapo = useCallback(() => {
    setDiapo(false); setLecture(false); setControles(true);
    if (fsReel.current && document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    fsReel.current = false;
  }, []);
  const lancerDiapo = useCallback(async () => {
    setDiapo(true); setLecture(true); setPlan(false); setControles(true);
    try {
      if (racine.current?.requestFullscreen && !document.fullscreenElement) { await racine.current.requestFullscreen(); fsReel.current = true; }
    } catch { fsReel.current = false; }
  }, []);
  useEffect(() => {
    const surFs = () => { if (fsReel.current && !document.fullscreenElement) { fsReel.current = false; setDiapo(false); setLecture(false); setControles(true); } };
    document.addEventListener('fullscreenchange', surFs);
    return () => { document.removeEventListener('fullscreenchange', surFs); if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); };
  }, []);

  useEffect(() => {
    if (!diapo || !lecture) return;
    if (index >= total - 1) { setLecture(false); return; }
    const t = setTimeout(() => aller(index + 1), duree * 1000);
    return () => clearTimeout(t);
  }, [diapo, lecture, index, duree, total, aller]);

  // masque les commandes après 3 s d'inactivité en mode diaporama
  const minuteur = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reveiller = useCallback(() => {
    setControles(true);
    if (minuteur.current) clearTimeout(minuteur.current);
    if (diapo) minuteur.current = setTimeout(() => setControles(false), 3000);
  }, [diapo]);
  useEffect(() => { reveiller(); return () => { if (minuteur.current) clearTimeout(minuteur.current); }; }, [reveiller]);

  // ---- clavier
  useEffect(() => {
    const clavier = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement | null;
      if (cible && /^(INPUT|SELECT|TEXTAREA)$/.test(cible.tagName)) return;
      switch (e.key) {
        case 'ArrowRight': case 'ArrowDown': case 'PageDown': e.preventDefault(); suivant(); break;
        case 'ArrowLeft': case 'ArrowUp': case 'PageUp': e.preventDefault(); precedent(); break;
        case 'Home': e.preventDefault(); aller(0); break;
        case 'End': e.preventDefault(); aller(total - 1); break;
        case 'p': case 'P':
          if (!diapo) void lancerDiapo(); else setLecture((l) => !l);
          break;
        case 'Escape':
          e.preventDefault();
          if (diapo) quitterDiapo(); else if (plan) setPlan(false); else onFermer();
          break;
        case 'Tab': {
          const nodes = racine.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), select, [tabindex]:not([tabindex="-1"])');
          const vis = Array.from(nodes ?? []).filter((n) => n.offsetParent !== null);
          if (!vis.length) break;
          const premier = vis[0]; const dernier = vis[vis.length - 1];
          if (e.shiftKey && (document.activeElement === premier || document.activeElement === racine.current)) { e.preventDefault(); dernier.focus(); }
          else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
          break;
        }
      }
    };
    window.addEventListener('keydown', clavier);
    return () => window.removeEventListener('keydown', clavier);
  }, [suivant, precedent, aller, total, diapo, plan, lancerDiapo, quitterDiapo, onFermer]);

  // ---- glisser sur mobile
  const toucher = useRef<{ x: number; y: number } | null>(null);
  const debutToucher = (e: React.TouchEvent) => {
    // un tableau défilable ne doit pas changer de diapositive quand on le fait glisser
    toucher.current = (e.target as HTMLElement).closest('[data-noswipe]') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
    reveiller();
  };
  const finToucher = (e: React.TouchEvent) => {
    const t = toucher.current; toucher.current = null;
    if (!t) return;
    const dx = e.changedTouches[0].clientX - t.x; const dy = e.changedTouches[0].clientY - t.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? suivant : precedent)();
  };

  // précharge les images des deux diapositives suivantes pour un affichage immédiat
  useEffect(() => {
    for (const p of plat.slice(index, index + 3)) for (const src of imagesDe(p.diapo)) { const im = new Image(); im.src = src; }
  }, [plat, index]);

  // à chaque changement de diapo : remonte le défilement et annonce le titre aux lecteurs d'écran
  useEffect(() => { scene.current?.scrollTo({ top: 0 }); }, [index]);

  const cur = plat[index];
  const accent = diaporama.accent ?? undefined;
  const styleRacine = { ['--rg-accent' as string]: accent, ['--rg-fond' as string]: diaporama.fond ? `url(${diaporama.fond})` : 'none' } as CSSProperties;
  const derniere = index === total - 1;

  return (
    <div
      ref={racine} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={idTitre}
      className={`${s.racine} ${diapo ? s.modeDiapo : ''} ${diapo && !controles ? s.sansCurseur : ''}`}
      style={styleRacine} onMouseMove={diapo ? reveiller : undefined}
    >
      <div className={s.voile} onClick={diapo ? undefined : onFermer} aria-hidden="true" />
      <div className={s.fenetre}>
        {/* ---------- en-tête */}
        <header className={s.entete}>
          <button type="button" className={`${s.icone} ${s.btnPlan}`} onClick={() => setPlan((v) => !v)} aria-expanded={plan} aria-controls={`${idTitre}-plan`} aria-label="Chapitres">
            <span aria-hidden="true">☰</span><span className={s.libelleCourt}>Chapitres</span>
          </button>
          <div className={s.titres}>
            <h2 id={idTitre} className={s.titreJeu}>{diaporama.titre}</h2>
            <div className={s.fil}>
              {diaporama.sousTitre ? `${diaporama.sousTitre} · ` : ''}
              <span aria-hidden="true">{cur.chapitre.icone} </span>{cur.chapitre.titre}
            </div>
          </div>
          <div className={s.actionsEntete}>
            <button type="button" className={`${s.bouton} ${s.btnDiapo}`} onClick={() => void lancerDiapo()} title="Lancer le diaporama (P)">
              <span aria-hidden="true">▶</span> <span className={s.libelleCourt}>Diaporama</span>
            </button>
            <button type="button" className={s.icone} onClick={onFermer} aria-label="Fermer la règle du jeu" title="Fermer (Échap)">✕</button>
          </div>
        </header>

        <div className={s.corps}>
          {/* ---------- plan des chapitres */}
          <nav id={`${idTitre}-plan`} aria-label="Chapitres" className={`${s.plan} ${plan ? s.planOuvert : ''}`}>
            {diaporama.chapitres.map((ch, ci) => {
              const premier = plat.findIndex((p) => p.ci === ci);
              const actif = cur.ci === ci;
              return (
                <div key={ch.id} className={`${s.chapitre} ${actif ? s.chapitreActif : ''}`}>
                  <button type="button" className={s.chapitreBtn} onClick={() => aller(premier)} aria-current={actif ? 'true' : undefined}>
                    <span className={s.chapitreNum} aria-hidden="true">{ch.icone ?? ci + 1}</span>
                    <span className={s.chapitreTitre}>{ch.titre}</span>
                    <span className={s.chapitreNb}>{ch.diapos.length}</span>
                  </button>
                  {actif && (
                    <ol className={s.diapos}>
                      {ch.diapos.map((d, di) => (
                        <li key={d.id}>
                          <button type="button" className={`${s.diapoBtn} ${premier + di === index ? s.diapoActive : ''}`} onClick={() => aller(premier + di)} aria-current={premier + di === index ? 'true' : undefined}>
                            {d.titre}
                          </button>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}
            {diaporama.cta && <a className={`${s.bouton} ${s.btnPlanCta}`} href={diaporama.cta.href}>{diaporama.cta.label}</a>}
          </nav>
          {plan && <div className={s.planVoile} onClick={() => setPlan(false)} aria-hidden="true" />}

          {/* ---------- scène */}
          <main className={s.scene} ref={scene} onTouchStart={debutToucher} onTouchEnd={finToucher}>
            <div key={index} className={`${s.diapo} ${sens === 1 ? s.versAvant : s.versArriere}`}>
              <Vue d={cur.diapo} diaporama={diaporama} onAller={aller} />
            </div>
            <div className={s.annonce} aria-live="polite" role="status">{`Diapositive ${index + 1} sur ${total} : ${cur.diapo.titre}`}</div>
          </main>
        </div>

        {/* ---------- pied : navigation */}
        <footer className={s.pied}>
          <button type="button" className={s.fleche} onClick={precedent} disabled={index === 0} aria-label="Diapositive précédente" title="Précédente (←)">‹</button>
          <div className={s.segments} role="group" aria-label="Avancement par chapitre">
            {diaporama.chapitres.map((ch, ci) => {
              const premier = plat.findIndex((p) => p.ci === ci);
              const fait = Math.max(0, Math.min(ch.diapos.length, index - premier + 1));
              return (
                <button key={ch.id} type="button" className={`${s.segment} ${cur.ci === ci ? s.segmentActif : ''}`} style={{ flexGrow: ch.diapos.length }}
                  onClick={() => aller(premier)} title={ch.titre} aria-label={`Chapitre ${ci + 1} : ${ch.titre}`}>
                  <span style={{ width: `${(fait / ch.diapos.length) * 100}%` }} />
                </button>
              );
            })}
          </div>
          <span className={s.compteur} aria-hidden="true">{index + 1} / {total}</span>
          <button type="button" className={s.fleche} onClick={suivant} disabled={derniere} aria-label="Diapositive suivante" title="Suivante (→)">›</button>
        </footer>

        {/* ---------- commandes du diaporama (plein écran) */}
        {diapo && (
          <div className={`${s.commandes} ${controles ? '' : s.commandesCachees}`}>
            <button type="button" className={s.icone} onClick={precedent} disabled={index === 0} aria-label="Précédente">‹</button>
            <button type="button" className={s.icone} onClick={() => (derniere ? aller(0) : setLecture((l) => !l))} aria-label={lecture ? 'Pause' : 'Lecture'}>{derniere ? '↺' : lecture ? '⏸' : '▶'}</button>
            <button type="button" className={s.icone} onClick={suivant} disabled={derniere} aria-label="Suivante">›</button>
            <button type="button" className={s.pastille} onClick={() => setDuree((d) => DUREES[(DUREES.indexOf(d) + 1) % DUREES.length] ?? DUREES[0])} title="Durée par diapositive" aria-label={`Durée par diapositive : ${duree} secondes (cliquer pour changer)`}>⏱ {duree} s</button>
            <button type="button" className={s.icone} onClick={quitterDiapo} aria-label="Quitter le diaporama" title="Quitter (Échap)">✕</button>
          </div>
        )}
        {diapo && lecture && !derniere && (
          <div className={s.minuteur} aria-hidden="true"><span key={`${index}-${duree}`} style={{ animationDuration: `${duree}s` }} /></div>
        )}
      </div>
    </div>
  );
}

// ================================================================= vues des diapositives

function Entete({ d }: { d: Diapo }) {
  return (
    <div className={s.enteteDiapo}>
      <h3 className={s.titreDiapo}>{d.titre}</h3>
      {d.chapeau && <p className={s.chapeau}>{d.chapeau}</p>}
    </div>
  );
}

function Img({ src, alt = '', className }: { src?: string; alt?: string; className?: string }) {
  const [ko, setKo] = useState(false);
  if (!src || ko) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} decoding="async" draggable={false} onError={() => setKo(true)} />;
}

function Vignette({ it, carte }: { it: ItemGalerie; carte?: boolean }) {
  const [ko, setKo] = useState(false);
  return (
    <figure className={`${s.carte} ${carte ? s.carteEntiere : ''}`}>
      <div className={s.vignette}>
        {it.image && !ko
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={it.image} alt={carte ? it.nom : ''} decoding="async" draggable={false} onError={() => setKo(true)} />
          : <span className={s.initiale} aria-hidden="true">{it.nom.replace(/^(L’|L'|Le |La |Les )/, '').charAt(0)}</span>}
        {it.badge && <span className={s.badge}>{it.badge}</span>}
      </div>
      <figcaption>
        <strong className={carte ? s.masque : undefined}>{it.nom}</strong>
        {it.sous && <span className={s.sous}>{it.sous}</span>}
        {it.texte && <span className={s.texteCarte}>{it.texte}</span>}
      </figcaption>
    </figure>
  );
}

const COULEUR_JOURS: Record<number, string> = { 1: '#5fb07a', 2: '#4f93e6', 3: '#e2b44f', 4: '#e8863a', 5: '#d9514a' };

function CarteMonde({ d }: { d: Extract<Diapo, { type: 'carte' }> }) {
  const par = new Map(d.points.map((p) => [p.id, p]));
  const couleur = (p: PointCarte) => (p.type === 'special' ? '#7ad7ff' : p.type === 'principal' ? '#f5d98a' : '#ffffff');
  return (
    <>
      <Entete d={d} />
      <div className={s.carteMonde}>
        <svg viewBox={`0 0 ${d.largeur} ${d.hauteur}`} role="img" aria-label="Carte du monde avec les 17 monuments et la durée des trajets en jours">
          <image href={d.image} width={d.largeur} height={d.hauteur} preserveAspectRatio="xMidYMid slice" />
          <rect width={d.largeur} height={d.hauteur} fill="rgba(6,9,16,.35)" />
          {d.liens.map(([a, b, j]) => {
            const pa = par.get(a); const pb = par.get(b);
            if (!pa || !pb) return null;
            return <line key={`${a}-${b}`} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={COULEUR_JOURS[j]} strokeWidth={5} strokeOpacity={0.85} strokeLinecap="round" />;
          })}
          {d.liens.map(([a, b, j]) => {
            const pa = par.get(a); const pb = par.get(b);
            if (!pa || !pb) return null;
            const x = (pa.x + pb.x) / 2; const y = (pa.y + pb.y) / 2;
            return (
              <g key={`t-${a}-${b}`}>
                <circle cx={x} cy={y} r={17} fill="#0b0f18" stroke={COULEUR_JOURS[j]} strokeWidth={3} />
                <text x={x} y={y + 7} textAnchor="middle" fontSize={21} fontWeight={700} fill="#fff">{j}</text>
              </g>
            );
          })}
          {d.points.map((p) => (
            <g key={p.id}>
              <circle cx={p.x} cy={p.y} r={p.type === 'secondaire' ? 12 : 17} fill={couleur(p)} stroke="#0b0f18" strokeWidth={4} />
              <text x={p.x} y={p.y - 26} textAnchor="middle" fontSize={27} fontWeight={700} fill="#fff" stroke="#05070c" strokeWidth={7} paintOrder="stroke" strokeLinejoin="round">{p.nom}</text>
            </g>
          ))}
        </svg>
      </div>
      <ul className={s.legendeCarte} aria-label="Légende">
        {[1, 2, 3, 4, 5].map((j) => <li key={j}><i style={{ background: COULEUR_JOURS[j] }} />{j} jour{j > 1 ? 's' : ''}</li>)}
        <li><i className={s.rond} style={{ background: '#f5d98a' }} />Lieu principal</li>
        <li><i className={s.rond} style={{ background: '#fff' }} />Site secondaire</li>
        <li><i className={s.rond} style={{ background: '#7ad7ff' }} />Atlantide</li>
      </ul>
      {d.legende && <p className={s.legende}>{d.legende}</p>}
    </>
  );
}

function Vue({ d, diaporama, onAller }: { d: Diapo; diaporama: Diaporama; onAller: (i: number) => void }): ReactNode {
  switch (d.type) {
    case 'couverture':
      return (
        <div className={s.couverture}>
          <Img src={d.image} className={s.couvertureImg} />
          <div className={s.couvertureTexte}>
            {diaporama.sousTitre && <div className={s.surTitre}>{diaporama.sousTitre}</div>}
            <h3 className={s.titreCouverture}>{d.titre}</h3>
            <p className={s.accroche}>{d.accroche}</p>
            {d.puces && <ul className={s.puces}>{d.puces.map((p) => <li key={p}>{p}</li>)}</ul>}
          </div>
        </div>
      );
    case 'texte':
      return (
        <>
          <Entete d={d} />
          <div className={`${s.texteDiapo} ${d.image ? (d.imageCote === 'gauche' ? s.imageGauche : s.imageDroite) : ''}`}>
            <div className={s.colTexte}>
              {d.paragraphes?.map((p, i) => <p key={i} className={s.paragraphe}>{p}</p>)}
              {d.points && (
                <ul className={s.points}>
                  {d.points.map((p, i) => (
                    <li key={i}>
                      {p.icone && <span className={s.puceIcone} aria-hidden="true">{p.icone}</span>}
                      <span>{p.titre && <strong>{p.titre}. </strong>}{p.texte}</span>
                    </li>
                  ))}
                </ul>
              )}
              {d.citation && <blockquote className={s.citation}>{d.citation}</blockquote>}
            </div>
            {d.image && <div className={s.colImage}><Img src={d.image} alt={d.imageAlt} /></div>}
          </div>
        </>
      );
    case 'etapes':
      return (
        <>
          <Entete d={d} />
          <ol className={s.etapes}>
            {d.etapes.map((e, i) => (
              <li key={i} className={s.etape}>
                <span className={s.etapeNum} aria-hidden="true">{i + 1}</span>
                <div><strong>{e.titre}</strong>{e.badge && <span className={s.badgeInline}>{e.badge}</span>}<p>{e.texte}</p></div>
              </li>
            ))}
          </ol>
        </>
      );
    case 'grille':
      return (
        <>
          <Entete d={d} />
          <ul className={s.grille} style={{ ['--cols' as string]: d.colonnes ?? 3 } as CSSProperties}>
            {d.items.map((it, i) => (
              <li key={i} className={s.tuile}>
                {it.icone && <span className={s.tuileIcone} aria-hidden="true">{it.icone}</span>}
                {it.titre && <strong>{it.titre}</strong>}
                <p>{it.texte}</p>
              </li>
            ))}
          </ul>
        </>
      );
    case 'galerie':
      return (
        <>
          <Entete d={d} />
          <div className={s.galerie} style={{ ['--cols' as string]: d.colonnes ?? 4, ['--rows' as string]: Math.ceil(d.items.length / (d.colonnes ?? 4)) } as CSSProperties}>
            {d.items.map((it) => <Vignette key={it.nom} it={it} carte={d.forme === 'carte'} />)}
          </div>
          {d.legende && <p className={s.legende}>{d.legende}</p>}
        </>
      );
    case 'tableau':
      return (
        <>
          <Entete d={d} />
          <div className={s.tableau} data-noswipe="">
            <table>
              <thead><tr>{d.colonnes.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>{d.lignes.map((l, i) => <tr key={i}>{l.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
            </table>
          </div>
          {d.legende && <p className={s.legende}>{d.legende}</p>}
        </>
      );
    case 'chiffres':
      return (
        <>
          <Entete d={d} />
          <ul className={s.chiffres}>{d.chiffres.map((c) => <li key={c.label}><b>{c.valeur}</b><span>{c.label}</span></li>)}</ul>
          {d.paragraphes?.map((p, i) => <p key={i} className={s.paragraphe}>{p}</p>)}
        </>
      );
    case 'carte':
      return <CarteMonde d={d} />;
    case 'final':
      return (
        <div className={s.couverture}>
          <Img src={d.image} className={s.couvertureImg} />
          <div className={s.couvertureTexte}>
            <h3 className={s.titreCouverture}>{d.titre}</h3>
            <p className={s.accroche}>{d.texte}</p>
            <div className={s.finalActions}>
              {diaporama.cta && <a className={`${s.bouton} ${s.boutonOr}`} href={diaporama.cta.href}>{diaporama.cta.label}</a>}
              <button type="button" className={s.bouton} onClick={() => onAller(0)}>↺ Revoir la règle</button>
            </div>
          </div>
        </div>
      );
  }
}
