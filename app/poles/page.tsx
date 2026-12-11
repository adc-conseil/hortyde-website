import { Metadata } from "next";
import Link from "next/link";
import event from "@/public/poles/pole-event.webp";
import com from "@/public/poles/pole-com.webp";
import log from "@/public/poles/pole-log.webp";
import tour from "@/public/poles/pole-tour.webp";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LinkButton } from "../ui/link-button";

export const metadata: Metadata = {
  title: "HORTYDE GROUP - Rêvez · Vivez · Innovez",
  description:
    "Entreprise pluridisciplinaire à Abidjan : événementiel, communication, hospitalité et tourisme. Un seul partenaire, une solution complète.",
  openGraph: {
    title: "Activités - HORTYDE GROUP",
    description:
      "Solutions professionnelles intégrées : événementiel, communication, hospitalité et tourisme.",
  },
};

const poles = [
  {
    id: "01 - Hortyde Event",
    name: "Événementiel",
    title: "L'excellence dans l'événementiel professionnel",
    tagline:
      "Nous concevons et réalisons des événements sur mesure, pensés pour marquer les esprits et atteindre vos objectifs stratégiques.",
    image: event,
    services: [
      "Organisation de salons, foires et forums",
      "Journées portes ouvertes (JPO)",
      "Séminaires et conférences",
      "Team building & rencontres B2B",
      "Gestion complète d'événements clé en main",
    ],
    punch:
      "Nous transformons vos événements en véritables leviers de croissance.",
  },
  {
    id: "02 - Hortyde Com",
    name: "Communication & Marketing",
    title: "Valorisez votre image, amplifiez votre impact",
    tagline:
      "Nous développons des stratégies de communication performantes pour renforcer votre visibilité et votre crédibilité.",
    image: com,
    services: [
      "Communication visuelle & print - flyers, brochures, catalogues",
      "Communication digitale & gestion des réseaux sociaux",
      "Création de sites web & stratégie digitale",
      "Production audiovisuelle & films institutionnels",
      "Identité de marque & tenues professionnelles",
    ],
    punch: "Nous donnons à votre marque une identité forte et cohérente.",
  },
  {
    id: "03 - Hortyde Log",
    name: "Hospitalité & Logement",
    title: "L'hospitalité au service du confort professionnel",
    tagline:
      "Solutions d'hébergement moyen et haut de gamme adaptées aux besoins des entreprises et de leurs partenaires.",
    image: log,
    services: [
      "Hébergement de partenaires",
      "Accueil d'expatriés",
      "Gestion de séjours professionnels",
      "Collaboration avec établissements hôteliers",
    ],
    punch: "Un cadre confortable et sécurisé pour vos collaborateurs.",
  },
  {
    id: "04 - Hortyde Tour",
    name: "Tourisme & Culture",
    title: "Révéler les richesses culturelles et touristiques",
    tagline:
      "Nous contribuons à la promotion et à la valorisation du patrimoine touristique et culturel de la Côte d'Ivoire.",
    image: tour,
    services: [
      "Identification de sites touristiques",
      "Création de guides digitaux",
      "Promotion des terroirs et cultures locales",
    ],
    punch: "Nous mettons en lumière l'authenticité de la culture ivoirienne.",
  },
];

export default function Page() {
  return (
    <>
      {/* HERO */}
      <div className="bg-primary border border-t-gray-500">
        <section className="mx-auto max-w-7xl px-small py-large md:py-massive">
          <span className="text-xs font-semibold uppercase text-secondary">
            Pôles d'expertise
          </span>
          <h1 className="mt-xsmall max-w-4xl text-5xl text-white! md:text-7xl">
            Quatre métiers,
            <span className="text-secondary"> une vision commune.</span>
          </h1>
          <p className="mt-small max-w-2xl text-lg  text-white">
            HORTYDE GROUP conçoit et déploie des solutions professionnelles
            intégrées : événementiel, communication, hospitalité et tourisme. Un
            seul partenaire pour transformer vos idées en succès.
          </p>
        </section>
      </div>
      <section>
        {poles.map((pole, index) => {
          const reverse = index % 2 === 1;
          const isOdd = index % 2 === 0;

          return (
            <div
              key={index}
              className={`relative ${isOdd ? "bg-gray-100" : ""}`}
            >
              <article className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-large items-center py-massive">
                <div className={reverse ? "md:order-2" : ""}>
                  <div className="rounded-md overflow-hidden">
                    <Image
                      src={pole.image}
                      alt={pole.name}
                      loading="lazy"
                      width={1280}
                      height={896}
                      className="w-full h-105 object-cover rounded-md transition-all duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <div className={reverse ? "md:order-1" : ""}>
                  <p className="eyebrow eyebrow-line">
                    <span
                      className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary 
           before:mr-xsmall uppercase font-semibold text-primary"
                    >
                      {pole.name}
                    </span>
                  </p>

                  <h3 className="mt-3 text-3xl md:text-4xl font-medium text-primary-deep">
                    {pole.title}
                  </h3>

                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {pole.tagline}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {pole.services.map((s) => (
                      <li
                        key={s}
                        className="flex gap-3 text-sm text-foreground/85"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 bg-secondary shrink-0"
                          style={{ borderRadius: 2 }}
                        />
                        {s}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-sm italic text-primary flex items-start gap-2">
                    <ArrowUpRight
                      size={18}
                      className="mt-0.5 text-secondary shrink-0"
                    />
                    {pole.punch}
                  </p>
                </div>
              </article>
            </div>
          );
        })}
      </section>
      <div className="bg-secondary ">
        <section className="max-w-7xl mx-auto text-center px-small py-large md:py-massive ">
          <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl mx-auto text-black!">
            Un projet qui combine plusieurs pôles ?
          </h2>
          <p className="mt-xsmall max-w-xl mx-auto">
            Parlons-en. Un seul interlocuteur, une exécution alignée du début à
            la fin.
          </p>
          <div className="mt-small flex flex-wrap justify-center gap-xsmall">
            <LinkButton href="/contact" variant="hero" size="lg">
              Démarrer la conversation
              <ArrowRight size={18} />
            </LinkButton>
          </div>
        </section>
      </div>
    </>
  );
}
