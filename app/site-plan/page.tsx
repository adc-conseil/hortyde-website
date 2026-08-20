export default function SitePlan() {
  return (
    <div className="max-w-7xl h-screen p-4 m-auto">
      <header className="pb-medium mb-massive text-center border-b-2 border-primary">
        <h1 className="text-4xl">HORTYDE GROUP</h1>
        <p className="text-secondary text-3xl">Rêvez - Vivez - Innovez</p>
        <p>
          <strong>Website Planning Document</strong>
        </p>
      </header>

      <main>
        <section className="bg-background p-large rounded-md shadow-md mb-medium">
          <h2 className="text-3xl pb-small">1. Site Name & Description</h2>
          <p className="pb-small">
            <strong>Nom du site :</strong> HORTYDE GROUP
          </p>
          <p className="pb-small">
            <strong>Description du choix :</strong> Ce nom représente une
            entreprise multidisciplinaire ivoirienne spécialisée dans les
            solutions professionnelles intégrées (Événementiel, Communication,
            Hospitalité, et Tourisme). L'identité visuelle inclut un logo
            comportant les initiales "HG" entourées d'une couronne et de
            lauriers, symbolisant l'excellence opérationnelle.
          </p>
          <p>
            <strong>Domaine proposé :</strong>
            <a href="http://www.hortydegroup.com" target="_blank">
              www.hortydegroup.com
            </a>
          </p>
        </section>

        <section className="bg-background p-large rounded-md shadow-md mb-medium">
          <h2 className="text-3xl pb-small">2. Site Purpose</h2>
          <p className="pb-small">
            Le but de ce site web est de digitaliser la présence de HORTYDE
            GROUP afin de transformer sa visibilité en une véritable "machine à
            clients". Le site servira de vitrine globale pour présenter ses 4
            pôles d'expertise clés :
          </p>
          <ul>
            <li className="pb-xsmall">
              <strong>HORTYDE EVENT :</strong> Organisation d'événements
              professionnels clés en main (salons, séminaires, team building).
            </li>
            <li className="pb-xsmall">
              <strong>HORTYDE COM :</strong> Stratégies de communication
              visuelle, print, digitale et audiovisuelle.
            </li>
            <li className="pb-xsmall">
              <strong>HORTYDE LOG (Hébergement) :</strong> Solutions
              d'hébergement moyen et haut de gamme pour les cadres et expatriés.
            </li>
            <li className="pb-xsmall">
              <strong>HORTYDE TOUR :</strong> Valorisation du patrimoine
              culturel et circuits touristiques en Côte d'Ivoire.
            </li>
          </ul>
        </section>

        <section className="bg-background p-large rounded-md shadow-md mb-medium">
          <h2 className="text-3xl pb-small">3. Target Audience & Scenarios</h2>
          <p className="pb-small">
            Le site s'adresse principalement aux entreprises, institutions,
            professionnels et partenaires internationaux (expatriés,
            investisseurs) à la recherche de services corporatifs centralisés.
          </p>

          <h3 className="pb-small text-2xl">Scénarios de visite :</h3>
          <p className="pb-small">
            <strong>Scénario 1 :</strong> "Je suis directeur d'une
            multinationale et je prévois d'envoyer une équipe d'expatriés à
            Abidjan. Est-ce que HORTYDE GROUP peut prendre en charge à la fois
            leur hébergement sécurisé et l'organisation de notre séminaire
            d'entreprise ?"
          </p>
          <p className="pb-small">
            <strong>Scénario 2 :</strong> "Je suis propriétaire d'un commerce
            local et je souhaite booster mes revenus. Quelles sont les solutions
            de création de site web (vitrine ou e-commerce) et de création
            graphique que propose l'agence ?"
          </p>
        </section>

        <section className="bg-background p-large rounded-md shadow-md mb-medium">
          <h2 className="text-3xl pb-small">4. Color Schema</h2>
          <p>
            Conformément au logo officiel de l'entreprise, la palette de
            couleurs sélectionnée reflète le professionnalisme et le prestige :
          </p>
          <p className="pb-small">
            <a
              href="https://coolors.co/1a5f7a-f0b243-fffdf9"
              target="_blank"
              className="text-primary"
            >
              https://coolors.co/1a5f7a-f0b243-fffdf9
            </a>
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center gap-medium">
            <div className="bg-primary p-medium rounded-md flex-1 text-center text-white">
              <p>Bleu Canard (#1A5F7A)</p>
              <p>Titres & Éléments Principaux</p>
            </div>
            <div className="bg-secondary p-medium rounded-md flex-1  text-center">
              <p>Jaune Or (#F0B243)</p>
              <p>Accents & Liens d'action</p>
            </div>
            <div
              className="bg-background border border-gray-200 p-medium 
            rounded-md flex-1  text-center text-muted"
            >
              <p>Blanc Crème (#222222)</p>
              <p>Arrière-plan (Fond)</p>
            </div>
          </div>
        </section>

        <section className="bg-background p-large rounded-md shadow-md mb-medium">
          <h2 className="text-3xl pb-small">5. Typography</h2>
          <ul>
            <li>
              <strong>Police de Titrage (Headings) :</strong>
              'Avigea', serif - Moderne, géométrique et corporative, idéale pour
              affirmer l'image professionnelle de la marque.
            </li>
            <li>
              <strong>Police de Contenu (Body text) :</strong>
              'Roboto', sans-serif— Hautement lisible sur tous les types
              d'écrans (optimisation mobile).
            </li>
          </ul>
        </section>

        <section className="bg-background p-large rounded-md shadow-md mb-medium">
          <h2 className="text-3xl pb-small">
            6. Wireframes (Structure de la Page d'Accueil)
          </h2>
          <p>
            L'organisation visuelle de la future page d'accueil s'articulera
            ainsi :
          </p>

          <h3>Vue Mobile (Mobile View)</h3>
          <div className="wireframe-placeholder">
            [ [En-tête : Logo HG + Menu Burger] ]<br />
            [ Bannière : "Boostez votre business avec le digital" + Bouton Appel
            ]<br />
            [ Grille verticale : Nos 4 Pôles d'Expertise (Event, Com, Log, Tour)
            ]<br />[ Formulaire de Contact simplifié + Pied de page ]
          </div>

          <h3>Vue Ordinateur (Desktop View)</h3>
          <div className="wireframe-placeholder">
            [ Logo HG ] ------------------ [ Menu de Navigation : Accueil |
            Services | À Propos | Contact ]<br />
            =========================================================================
            <br />
            [ Bannière Large (Slogan : Rêvez - Vivez - Innovez) + Bouton
            d'action principal ]<br />
            =========================================================================
            <br />
            [ Zone Services : 4 Colonnes côte à côte détaillant l'approche
            intégrée unique ]<br />
            =========================================================================
            <br />[ Section Partenaires (Logos) ] ------ [ Zone de contact
            (Adresse : Cocody Angré 9e tranche) ]
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 HORTYDE GROUP Site Plan | Conçu pour le cours WDD 131</p>
      </footer>
    </div>
  );
}
