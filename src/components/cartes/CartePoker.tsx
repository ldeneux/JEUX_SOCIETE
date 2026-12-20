import { SYMBOLE } from '@/lib/jeux/poker/cartes';
import p from './poker.module.css';

const NOM_COULEUR: Record<string, string> = { s: 'pique', h: 'cœur', d: 'carreau', c: 'trèfle' };

/** Carte de jeu classique (52 cartes). `dos` = face cachée, sans `code` = emplacement vide (tableau). */
export function CartePoker({ code, dos, largeur = 60, grise, decor }: { code?: string; dos?: boolean; largeur?: number; grise?: boolean; decor?: boolean }) {
  const style = { width: largeur, height: Math.round(largeur * 1.4), fontSize: largeur * 0.85 };
  if (!code && !dos) return <span className={`${p.carte} ${p.vide}`} style={style} aria-hidden="true" />;
  if (dos || !code) return <span className={`${p.carte} ${p.dos}`} style={style} role="img" aria-label="Carte face cachée" />;
  const rang = code[0] === 'T' ? '10' : code[0];
  const rouge = code[1] === 'h' || code[1] === 'd';
  return (
    <span className={`${p.carte}${rouge ? ` ${p.rouge}` : ''}${grise ? ` ${p.gris}` : ''}`} style={style} {...(decor ? { 'aria-hidden': true } : { role: 'img', 'aria-label': `${rang} de ${NOM_COULEUR[code[1]]}` })}>
      <span className={p.coin}>{rang}<i>{SYMBOLE[code[1]]}</i></span>
      <span className={p.grand}>{SYMBOLE[code[1]]}</span>
    </span>
  );
}
