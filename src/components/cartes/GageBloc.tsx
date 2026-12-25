import { GageCarte } from '@/components/couple/GageCarte';
import css from './cartes.module.css';

interface GageVue { pour: string; texte: string; code?: string }

/** Bloc de gage du mode adulte (même rendu que Skyjo) : texte ou carte du jeu de couple, boutons pour le joueur concerné. */
export function GageBloc({ gage, joueurs, variante, moiId, envoi, envoyer, aide }: {
  gage: GageVue | null; joueurs: { id: string; pseudo: string }[]; variante: 'plein' | 'mobile';
  moiId?: string; envoi?: boolean; envoyer?: (id: string) => void; aide?: boolean;
}) {
  if (!gage) return null;
  const nom = joueurs.find((j) => j.id === gage.pour)?.pseudo;
  const pourMoi = !!moiId && gage.pour === moiId;
  return (
    <>
      {gage.code
        ? <><div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {nom}</div><GageCarte code={gage.code} variante={variante} /></>
        : <div className={css.texte} style={{ color: '#e0a1c9' }}>🎭 Gage pour {nom} : {gage.texte}</div>}
      {pourMoi && envoyer && <button type="button" className={`${css.bouton} ${css.or}`} disabled={envoi} onClick={() => envoyer('gage_fait')}>C’est fait ✓</button>}
      {pourMoi && envoyer && <button type="button" className={css.bouton} disabled={envoi} onClick={() => envoyer('gage_change')}>🔄 Changer de gage</button>}
      {aide && <div className={css.texte} style={{ opacity: .7, fontSize: '.85rem' }}>Le joueur concerné peut valider ou changer son gage depuis son téléphone.</div>}
    </>
  );
}
