import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { BoutonRegles } from '@/components/regles';
import { catalogue } from '@/lib/jeux/registre';
import { ACCROCHE, NOM_PLATEFORME } from '@/lib/marque';

export default function Accueil() {
  const loups = catalogue().find((j) => j.code === 'loupgarou')!;
  return (
    <>
      <div className="fond" />
      <Nav />
      <main>
        <section className="conteneur hero">
          <div className="sur-titre">Jeux de société à secrets</div>
          <h1>{NOM_PLATEFORME}</h1>
          <p>{ACCROCHE} Pas assez d’amis ce soir ? Ajoutez des joueurs IA : ils complètent la table, ou jouent avec vous en solo.</p>
          <div className="actions">
            <Link href="/console" className="btn btn-or btn-grand">Créer une partie</Link>
            <Link href="/jouer" className="btn btn-grand">Rejoindre avec un code</Link>
          </div>
        </section>

        <section id="jeux" className="conteneur section">
          <div className="etiquette">Les jeux</div>
          <h2>Choisissez votre aventure</h2>
          <div className="liste-bannieres">
            <article className="banniere visuel" style={{ backgroundImage: 'url(/jeux/esquisse.webp)', backgroundPosition: 'center 75%', ['--ratio' as string]: 1.7768 }}>
              <span className="badge badge-ok coin">Jouable</span>
              <div className="contenu">
                <h3>ESQUISSE</h3>
                <p>Un trait, une idée : dessinez sur votre téléphone, les autres devinent.</p>
                <div className="rang">
                  <span className="puce">1–12 joueurs</span>
                  <span className="puce">4 modes de jeu</span>
                </div>
                <div className="actions-jeu"><Link href="/console?jeu=esquisse" className="btn btn-or">Dessiner</Link></div>
              </div>
            </article>
            <article className="banniere visuel" style={{ backgroundImage: `url(${loups.visuel})`, ['--ratio' as string]: 1.7768 }}>
              <span className="badge badge-ok coin">Jouable</span>
              <div className="contenu">
                <h3>{loups.nom}</h3>
                <p>Le village dort, les loups rôdent, et une fenêtre s’illumine chaque nuit au sommet du château Corvin. 29 rôles, dont le Comte Dracula.</p>
                <div className="rang">
                  <span className="puce">{loups.joueurs.min}–{loups.joueurs.max} joueurs</span>
                  <span className="puce">~{loups.dureeMinutes} min</span>
                  <span className="puce">{loups.modes.length} modes</span>
                  <span className="puce">🤖 IA acceptées</span>
                </div>
                <div><Link href="/console?jeu=loupgarou" className="btn btn-or">Jouer</Link> <BoutonRegles jeu="loupgarou" className="btn" /> <Link href="/roles" className="btn">Les 29 rôles</Link></div>
              </div>
            </article>

            <article className="banniere archives visuel" style={{ backgroundImage: 'url(/archives/fond.webp)', ['--ratio' as string]: 1.7768 }}>
              <span className="badge badge-ok coin">Jouable</span>
              <div className="contenu">
                <h3>CLUEDO : LES ARCHIVES DU TEMPS</h3>
                <p>Un artefact a disparu des Archives du Temps. Voyagez d’une civilisation à l’autre, interrogez, déduisez, accusez : chaque partie raconte une nouvelle enquête.</p>
                <div className="rang">
                  <span className="puce">2–6 joueurs</span>
                  <span className="puce">Enquêtes générées</span>
                  <span className="puce">3 modes de jeu</span>
                  <span className="puce">🤖 IA acceptées</span>
                </div>
                <div className="actions-jeu"><Link href="/console?jeu=archives" className="btn btn-or">Mener l’enquête</Link> <BoutonRegles jeu="cluedo" className="btn" /></div>
              </div>
            </article>

            <article className="banniere bataille visuel" style={{ backgroundImage: 'url(/bataille/fond.webp)', ['--ratio' as string]: 1.7768 }}>
              <span className="badge badge-ok coin">Jouable</span>
              <div className="contenu">
                <h3>BATAILLE NAVALE : À LA CONQUÊTE DES ARCHIPELS</h3>
                <p>La guerre pour les routes maritimes commence. Chaque île compte, chaque tir décide : traquez, esquivez, coulez, sur de vraies mers vues du ciel.</p>
                <div className="rang">
                  <span className="puce">2–6 joueurs</span>
                  <span className="puce">~15 min</span>
                  <span className="puce">3 modes de jeu</span>
                  <span className="puce">Semi-temps réel</span>
                  <span className="puce">🤖 IA acceptées</span>
                </div>
                <div className="actions-jeu"><Link href="/console?jeu=bataille" className="btn btn-or">Prendre la mer</Link> <BoutonRegles jeu="bataille" className="btn" /></div>
              </div>
            </article>

            <article className="banniere cartes visuel" style={{ backgroundImage: 'url(/cartes/fond.webp)', ['--ratio' as string]: 1.7768 }}>
              <span className="badge badge-ok coin">Jouable</span>
              <div className="contenu">
                <h3>LA TOUR DES AS</h3>
                <p>Tous les classiques réunis pour toute la famille. La table de casino à la maison : chacun sa main sur son téléphone, la table sur la télé. UNO, Poker, Skyjo, Tarot, Scopa, 6 qui prend !, Flip 7, Trivial Poursuit, Les 5 Rois et Blackjack : une seule règle du jeu pour toute la table.</p>
                <div className="rang">
                  <span className="puce">2–8 joueurs</span>
                  <span className="puce">10 jeux de cartes et de quiz</span>
                  <span className="puce">20 à 45 min</span>
                  <span className="puce">🤖 IA acceptées</span>
                </div>
                <div className="actions-jeu">
                  {([['uno', 'UNO'], ['poker', 'Poker'], ['skyjo', 'Skyjo'], ['tarot', 'Tarot'], ['scopa', 'Scopa'], ['sixquiprend', '6 qui prend !'], ['flip7', 'Flip 7'], ['trivial', 'Trivial Poursuit'], ['cinqrois', 'Les 5 Rois'], ['blackjack', 'Blackjack']] as const).map(([code, nom]) => (
                    <Link key={code} href={`/console?jeu=${code}`} className="btn btn-or">{nom}</Link>
                  ))}
                  <BoutonRegles jeu="tourdesas" className="btn">📖 Règle du jeu</BoutonRegles>
                </div>
              </div>
            </article>

            <article className="banniere eldoria visuel" style={{ backgroundImage: 'url(/eldoria/fond.webp)', ['--ratio' as string]: 1.7917 }}>
              <span className="badge badge-ok coin">Nouvelle version · jouable</span>
              <div className="contenu">
                <h3>ELDORIA : L’ÉVEIL DES BIOMES</h3>
                <p>Dix peuples réels, des falaises du Mali aux banquises de l’Arctique, se disputent une planète fragile. Prospérez sans détruire : celui qui domine trop vite épuise le monde, celui qui le protège trop se fait dépasser. Territoires, saisons, ressources et équilibre écologique : un jeu de cartes de stratégie et d’écologie.</p>
                <div className="rang">
                  <span className="puce">2–5 joueurs</span>
                  <span className="puce">30–45 min</span>
                  <span className="puce">Dès 10 ans</span>
                  <span className="puce">Jeu de cartes</span>
                  <span className="puce">10 peuples réels</span>
                  <span className="puce">24 territoires · 4 saisons</span>
                  <span className="puce">Écologie &amp; stratégie</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem' }}><Link href="/console?jeu=eldoria" className="btn btn-or">Jouer</Link> <Link href="/roles#eldoria" className="btn">Découvrir les 10 peuples</Link><Link href="/eldoria" className="btn">Ouvrir la console de table</Link></div>
              </div>
            </article>
          </div>
        </section>

        <section id="comment" className="conteneur section">
          <div className="etiquette">Comment jouer</div>
          <h2>Prêt en trente secondes</h2>
          <div className="etapes">
            <div className="etape panneau"><h3>Ouvre la console</h3><p>Sur la télé ou l’ordinateur, crée une partie, choisis un mode et, si besoin, le nombre de joueurs IA.</p></div>
            <div className="etape panneau"><h3>Scannez le code</h3><p>Chaque joueur scanne le QR code avec son téléphone et choisit un pseudo. Rien à installer.</p></div>
            <div className="etape panneau"><h3>Reçois ton rôle</h3><p>Ta carte reste secrète sur ton écran. La nuit, ton téléphone te dit quand agir.</p></div>
            <div className="etape panneau"><h3>Débattez, votez</h3><p>La console raconte la nuit et anime le village. Les IA jouent leur rôle, sans jamais tricher.</p></div>
          </div>
        </section>
      </main>
      <footer className="conteneur pied">{NOM_PLATEFORME} · une console, des téléphones</footer>
    </>
  );
}
