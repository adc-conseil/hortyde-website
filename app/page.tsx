import { ArrowRight, Heart, Sparkles, Target, Users } from "lucide-react";
import Hero from "./ui/hero";
import { LinkButton } from "./ui/link-button";
import Link from "next/link";
import Image from "next/image";

const poles = [
  {
    id: "event",
    title: "HORTYDE Event",
    tag: "Événementiel",
    desc: "Salons, séminaires, JPO, team building, rencontres B2B — clé en main.",
    img: "pole-event.webp",
  },
  {
    id: "com",
    title: "HORTYDE Com",
    tag: "Communication & Digital",
    desc: "Stratégie, identité visuelle, print, réseaux sociaux, audiovisuel.",
    img: "pole-com.webp",
  },
  {
    id: "log",
    title: "HORTYDE Log",
    tag: "Logement & Hospitalité",
    desc: "Hébergement moyen et haut de gamme pour vos partenaires et expatriés.",
    img: "pole-log.webp",
  },
  {
    id: "tour",
    title: "HORTYDE Tour",
    tag: "Tourisme & Culture",
    desc: "Valorisation des sites, guides digitaux, promotion des terroirs ivoiriens.",
    img: "pole-tour.webp",
  },
];

const valeurs = [
  {
    letter: "C",
    word: "Communiquer",
    desc: "Écouter, partager, transmettre avec clarté.",
    icon: Users,
  },
  {
    letter: "A",
    word: "Agir",
    desc: "Passer de l'idée à l'exécution sans détour.",
    icon: Sparkles,
  },
  {
    letter: "S",
    word: "Se fixer des objectifs",
    desc: "Mesurer, structurer, viser l'impact.",
    icon: Target,
  },
  {
    letter: "E",
    word: "Être positif",
    desc: "Avancer avec énergie et exigence.",
    icon: Heart,
  },
];

const methodes = [
  "Organisation d'un événement professionnel",
  "Communication 360° autour de l'événement",
  "Hébergement des participants & invités",
  "Promotion touristique & culturelle associée",
];

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Qui sommes nous */}
      <section className="max-w-7xl mx-auto py-large md:py-massive px-small">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:col-span-5">
            <p
              className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary 
           before:mr-xsmall uppercase font-semibold text-primary"
            >
              Qui sommes-nous
            </p>
            <h2 className="mt-4 text-4xl md:text-5xl leading-tight">
              L'expertise pluridisciplinaire au service de votre ambition.
            </h2>
          </div>
          <div className=" md:border-l-2 md:pl-large md:border-primary text-muted">
            <p className="text-lg leading-relaxed">
              <strong className="text-primary">HORTYDE GROUP</strong> accompagne
              entreprises, institutions et professionnels dans la réalisation de
              leurs projets à travers une approche globale combinant expertise
              stratégique, créativité et excellence opérationnelle.
            </p>
            <p className="my-small leading-relaxed text-md">
              Notre ambition est simple : offrir des solutions complètes,
              cohérentes et à forte valeur ajoutée - un seul interlocuteur pour
              orchestrer toute la chaîne de valeur de votre projet.
            </p>
            <LinkButton href="/a-propos">
              En savoir plus sur notre mission <ArrowRight size={16} />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* VALEURS — CASE */}
      <div className="bg-secondary/10">
        <section className="max-w-7xl mx-auto py-large md:py-massive px-small">
          <div className="text-center mb-large">
            <p
              className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary
          before:mr-xsmall uppercase text-primary font-semibold"
            >
              Nos valeurs
            </p>
            <h2 className="mt-4 text-4xl md:text-5xl">
              La <span className="text-secondary">CASE</span> du
              professionnalisme.
            </h2>
            <p className="mt-4 text-muted">
              Quatre principes qui guident chaque projet et chaque
              collaboration.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-small">
            {valeurs.map(({ letter, word, desc, icon: Icon }) => (
              <div
                key={letter}
                className="bg-white shadow-md border border-gray-200  rounded-md 
                p-small hover:-translate-y-1 transition-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="text-5xl text-secondary">{letter}</span>
                  <span
                    className="inline-flex h-10 w-10 rounded-lg items-center 
                  justify-center bg-secondary/40 text-primary"
                  >
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl text-primary-deep">
                  {word}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* POLES */}
      <section className="max-w-7xl mx-auto py-large md:py-massive px-small">
        <div className="container-page">
          <div className="text-center">
            <p
              className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary
          before:mr-xsmall uppercase text-primary font-semibold"
            >
              Nos pôles d'expertise
            </p>
            <h2 className="mt-4 text-4xl md:text-5xl">
              Quatre métiers,{" "}
              <span className="text-primary">une seule signature.</span>
            </h2>
            <p className="mt-4 text-muted">
              Chaque pôle peut intervenir seul ou s'orchestrer avec les autres
              pour livrer une expérience cohérente, du concept à l'exécution.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {poles.map((p) => (
              <article
                key={p.id}
                className="shadow-md rounded-md group overflow-hidden"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={`/${p.img}`}
                    alt={p.title}
                    fill
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/60" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-secondary text-primary-deep text-xs font-bold rounded-full uppercase tracking-wider">
                    {p.tag}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl font-bold text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground">{p.desc}</p>
                  <Link
                    href="/activites"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
                  >
                    Découvrir <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-primary">
        {/* APPROCHE INTÉGRÉE */}
        <section className="max-w-7xl mx-auto py-large md:py-massive px-small">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <p
                className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary
          before:mr-xsmall uppercase text-secondary font-semibold"
              >
                Une approche intégrée unique
              </p>
              <h2 className="mt-small !text-white text-4xl md:text-5xl">
                Un seul partenaire.
                <br />
                <span className="italic text-secondary">
                  Une solution complète.
                </span>
              </h2>
              <p className="my-small text-white leading-relaxed">
                Un projet peut mobiliser plusieurs de nos expertises : organiser
                l'événement, orchestrer la communication, héberger les
                participants, valoriser la destination. Tout s'aligne - du
                premier brief au dernier détail.
              </p>
              <LinkButton href="/contact">
                Démarrer un projet <ArrowRight size={18} />
              </LinkButton>
            </div>
            <ol className="space-y-4">
              {methodes.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-xsmall p-small bg-white/5 border border-white/10 rounded-md"
                >
                  <span className="text-4xl text-secondary w-10 shrink-0">
                    0{i + 1}
                  </span>
                  <p className="text-white/90 pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      {/* CTA */}
      <section className="max-w-7xl mx-auto py-large md:py-massive px-small">
        <div className="p-small text-center from-secondary-soft to-background border-secondary/30">
          <p
            className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary
          before:mr-xsmall uppercase text-primary font-semibold"
          >
            Prêt à collaborer ?
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-primary-deep max-w-2xl mx-auto">
            Transformons vos idées en succès.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Notre équipe est à votre écoute pour donner vie à votre prochain
            projet.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href="/contact" className="btn-primary">
              Nous contacter <ArrowRight size={18} />
            </LinkButton>
            <LinkButton href="tel:+2252722596834" variant="outline">
              +225 27 22 59 68 34
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
