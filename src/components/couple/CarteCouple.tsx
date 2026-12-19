'use client';
import { useState } from 'react';
import { imageCarte, type CarteCouple as Carte } from '@/lib/couple/types';
import s from './couple.module.css';

/** Taille du texte selon la quantité à faire tenir dans les 4 panneaux. */
function taille(c: Carte): string {
  const n = c.definition.length + c.installation.length + c.defi.length + c.conseils.length;
  return n <= 380 ? s.t1 : n <= 470 ? s.t2 : n <= 550 ? s.t3 : n <= 640 ? s.t4 : s.t5;
}

/** Carte 2320×1360 générée depuis la base : tout s'adapte à la largeur du conteneur (container query). */
export function CarteCouple({ carte: c }: { carte: Carte }) {
  const [sansPhoto, setSansPhoto] = useState(false);
  const conseils = c.conseils.split(';').map((x) => x.trim()).filter(Boolean);
  return (
    <div className={s.cadre}>
      <article className={`${s.carte} ${taille(c)}`} aria-label={`${c.code} ${c.titre}`}>
        <header className={s.entete}>
          <div className={`${s.pilule} ${s.code}`}>{c.code}</div>
          <div className={`${s.pilule} ${s.titre}`}>
            <h3 className={c.titre.length > 40 ? s.long : undefined}><span className={s.coeur}>♥</span> {c.titre}</h3>
            <em>Catégorie : {c.categorie}</em>
          </div>
          <div className={`${s.pilule} ${s.etoiles}`} aria-label={`Intensité ${c.intensite} sur 5`}>
            {'★'.repeat(c.intensite)}{'☆'.repeat(5 - c.intensite)}
          </div>
          <div className={`${s.pilule} ${s.duree}`}>⏱ {c.duree}</div>
        </header>

        <div className={s.photo}>
          {sansPhoto ? (
            <div className={s.sansPhoto}>{c.code}</div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageCarte(c)} alt="" loading="lazy" onError={() => setSansPhoto(true)} />
          )}
        </div>

        <div className={s.panneaux}>
          <section className={s.panneau}><h4>📖 Qu&apos;est-ce que c&apos;est ?</h4><p>{c.definition}</p></section>
          <section className={s.panneau}><h4>👥 Installation</h4><p>{c.installation}</p></section>
          <section className={s.panneau}><h4>🎯 Défi</h4><p>{c.defi}</p></section>
          <section className={s.panneau}>
            <h4>💡 Conseils</h4>
            <ul>{conseils.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </section>
        </div>

        <footer className={s.pied}>
          <div className={`${s.pilule} ${s.clair}`}>👥 {c.joueurs}</div>
          <div className={`${s.pilule} ${s.clair} ${c.accessoires.length > 20 ? s.petit : ''}`}>🔥 {c.accessoires}</div>
          <div className={`${s.pilule} ${s.clair} ${s.consent}`}>♥ <u>Consentement {c.consentement.toLowerCase()}</u></div>
          <div className={`${s.pilule} ${s.clair} ${c.lieu.length > 20 ? s.petit : ''}`}>📍 {c.lieu}</div>
        </footer>
      </article>
    </div>
  );
}

/** Version lisible sur téléphone (portrait) : mêmes informations que la carte, empilées. */
export function CarteCoupleMobile({ carte: c }: { carte: Carte }) {
  const [sansPhoto, setSansPhoto] = useState(false);
  const conseils = c.conseils.split(';').map((x) => x.trim()).filter(Boolean);
  return (
    <article className={s.mobile} aria-label={`${c.code} ${c.titre}`}>
      <div className={s.mHaut}>
        <span className={s.mCode}>{c.code}</span>
        <span className={s.mEtoiles}>{'★'.repeat(c.intensite)}{'☆'.repeat(5 - c.intensite)}</span>
        <span>⏱ {c.duree}</span>
      </div>
      <h3><span className={s.coeur}>♥</span> {c.titre}</h3>
      <em>{c.categorie}</em>
      {!sansPhoto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageCarte(c)} alt="" onError={() => setSansPhoto(true)} />
      )}
      <h4>🎯 Défi</h4><p>{c.defi}</p>
      <h4>📖 Qu&apos;est-ce que c&apos;est ?</h4><p>{c.definition}</p>
      <h4>👥 Installation</h4><p>{c.installation}</p>
      <h4>💡 Conseils</h4><ul>{conseils.map((x, i) => <li key={i}>{x}</li>)}</ul>
      <div className={s.mPied}><span>🔥 {c.accessoires}</span><span>📍 {c.lieu}</span><span>♥ Consentement {c.consentement.toLowerCase()}</span></div>
    </article>
  );
}
