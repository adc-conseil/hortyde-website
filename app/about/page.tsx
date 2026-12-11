import type { Metadata } from "next";
import { LinkButton } from "../ui/link-button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "À propos - HORTYDE GROUP",
  description:
    "Découvrez HORTYDE GROUP : histoire, mission, vision, valeurs C.A.S.E et approche intégrée pour des solutions professionnelles à forte valeur ajoutée.",
  openGraph: {
    title: "À propos - HORTYDE GROUP",
    description:
      "Mission, vision et valeurs d'HORTYDE GROUP, entreprise pluridisciplinaire basée à Abidjan.",
  },
};

const SECTORS = ["Événementiel", "Communication & Digital", "Tourisme"];

const PILLARS = [
  {
    t: "Écoute",
    d: "Chaque mission démarre par une phase d'écoute approfondie : vos enjeux, votre marché, votre public. Rien ne se conçoit avant d'avoir été compris.",
  },
  {
    t: "Expertise sectorielle",
    d: "Nos équipes combinent une connaissance fine de l'événementiel, du digital, de l'hospitalité et du tourisme — quatre métiers, une même exigence.",
  },
  {
    t: "Exécution",
    d: "De la conception à la livraison, nous pilotons chaque étape avec la même rigueur, du brief stratégique à la logistique du jour J.",
  },
  {
    t: "Impact mesuré",
    d: "Nous suivons les résultats de chaque projet pour ajuster notre approche et démontrer, chiffres à l'appui, la valeur créée.",
  },
];

const CASE_VALUES = [
  {
    letter: "C",
    word: "Communiquer",
    d: "Rester lisible et transparent à chaque étape du projet, avec nos partenaires comme en interne. Une bonne idée mal expliquée reste une idée qui n'aboutit pas.",
  },
  {
    letter: "A",
    word: "Agir",
    d: "Transformer les intentions en livrables concrets, dans les délais convenus. Nous préférons l'exécution disciplinée aux promesses non tenues.",
  },
  {
    letter: "S",
    word: "Se fixer des objectifs",
    d: "Définir des jalons clairs, mesurer ce qui compte et ajuster la trajectoire en continu plutôt que de suivre un plan figé.",
  },
  {
    letter: "E",
    word: "Être positif",
    d: "Aborder chaque contrainte comme un problème de design à résoudre, pas comme un obstacle. L'énergie de l'équipe se ressent dans le résultat.",
  },
];

export default function About() {
  return (
    <>
      {/* HERO */}
      <div className="bg-primary border border-t-gray-100/20">
        <section className="mx-auto max-w-7xl px-small py-large md:py-massive">
          <span className="text-xs font-semibold uppercase text-secondary">
            À propos - HORTYDE GROUP
          </span>
          <h1 className="mt-small max-w-3xl text-4xl md:text-6xl text-white! text-shadow">
            L'excellence
            <span className="text-secondary!"> pluridisciplinaire</span> au
            service de vos ambitions.
          </h1>
          <p className="mt-small max-w-2xl text-lg leading-relaxed text-white">
            Née à Abidjan, HORTYDE GROUP réunit sous une même signature des
            expertises complémentaires : événementiel, communication et
            marketing digital, hospitalité et tourisme. Notre conviction est
            simple - une marque forte se construit à l'intersection de la
            stratégie, de la créativité et d'une exécution sans faille.
          </p>

          <div className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-gray-100 pt-8">
            {SECTORS.map((s, i) => (
              <span key={s} className="flex items-center gap-3">
                <span className="text-sm uppercase font-semibold text-secondary">
                  {s}
                </span>
                {i < SECTORS.length - 1 && (
                  <span className="text-secondary">-</span>
                )}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* NOTRE HISTOIRE */}
      <div className="bg-stone-50">
        <section className="max-w-5xl mx-auto grid py-large  px-small md:py-massive md:grid-cols-[300px_1fr] gap-medium">
          <div>
            <h2 className="text-2xl">
              <span
                className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary 
           before:mr-xsmall uppercase font-semibold text-primary"
              ></span>
              Notre histoire
            </h2>
            <div>
              <Image
                src="/logo-hortyde.svg"
                width={400}
                height={400}
                alt="Siège social ADC CONSULTING"
                className="object-cover rounded-md py-large"
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl leading-snug">
              <span className="text-secondary">HORTYDE GROUP</span> est né d'un
              constat simple : trop de projets perdent leur souffle entre l'idée
              et sa mise en œuvre.
            </h2>
            <p className="mt-small leading-relaxed">
              Nous avons construit un groupe pluridisciplinaire capable de
              porter une ambition de bout en bout - du positionnement de marque
              à l'expérience vécue par le public, du brief stratégique à la
              logistique du jour J. Cette approche intégrée nous permet
              d'aligner chaque décision créative sur un objectif business clair,
              et de garantir une cohérence totale, quel que soit le nombre
              d'expertises mobilisées sur un même projet.
            </p>
            <p className="mt-small border-l-2 border-secondary pl-5 font-serif text-xl italic text-muted">
              Nous ne vendons pas des prestations isolées. Nous construisons des
              trajectoires.
            </p>
          </div>
        </section>
      </div>

      {/* MISSION & VISION */}
      <div className="bg-white border-t border-stone-200">
        <section
          className="max-w-7xl mx-auto px-small py-large md:py-massive 
        grid md:grid-cols-2 gap-massive"
        >
          <div>
            <span
              className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary 
           before:mr-xsmall uppercase font-semibold text-primary"
            >
              Vision
            </span>
            <h3 className="mt-small text-2xl">
              Devenir un acteur de référence en Afrique dans l'événementiel, la
              communication et le marketing digital, l'hospitalité et le
              tourisme.
            </h3>
            <p className="mt-xsmall text-muted">
              Nous voulons que le nom HORTYDE soit synonyme d'exigence et de
              créativité maîtrisée, bien au-delà d'Abidjan.
            </p>
          </div>
          <div>
            <span
              className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary 
           before:mr-xsmall uppercase font-semibold text-primary"
            >
              Mission
            </span>
            <h3 className="mt-small text-2xl">
              Apporter des solutions innovantes et efficaces qui contribuent au
              développement, à la visibilité et à la performance de nos
              partenaires.
            </h3>
            <p className="mt-xsmall text-muted">
              Concrètement, cela signifie des solutions taillées sur mesure,
              pensées pour produire un impact mesurable - en visibilité, en
              engagement, en résultats.
            </p>
          </div>
        </section>
      </div>

      <div className="bg-secondary/10">
        <section className="max-w-7xl mx-auto py-large px-small md:py-massive ">
          <div className="text-center mb-large">
            <p
              className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary
          before:mr-xsmall uppercase text-primary font-semibold"
            >
              Notre approche
            </p>
            <h2 className="mt-4 text-4xl md:text-5xl">
              Quatre principes qui guident chaque projet.
            </h2>
          </div>

          <div className="mt-massive grid gap-x-small gap-y-massive sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <div key={p.t} className="flex gap-xsmall">
                <span className="font-serif text-2xl text-secondary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg text-white">{p.t}</h3>
                  <p className="mt-2  leading-relaxed">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* VALEURS — C.A.S.E */}
      <section className="max-w-7xl mx-auto py-large md:py-massive px-small">
        <div className="text-center mb-large">
          <p
            className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary
          before:mr-xsmall uppercase text-primary font-semibold"
          >
            Nos valeurs
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl">
            La <span className="text-secondary uppercase">case</span> du
            professionnalisme.
          </h2>
        </div>

        <div className="mt-14 divide-y divide-stone-200 border-t border-stone-200">
          {CASE_VALUES.map((v) => (
            <div
              key={v.letter}
              className="grid sm:grid-cols-3 gap-4 sm:gap-8 py-8 items-start"
            >
              <h2 className="text-5xl text-secondary!">{v.letter}</h2>
              <h3 className="text-lg">{v.word}</h3>
              <p className="text-stone-600 leading-relaxed max-w-xl">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SLOGAN / CTA */}
      <section className="bg-primary text-center">
        <div className="mx-auto max-w-7xl px-small py-large md:py-massive">
          <span
            className="before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-secondary 
           before:mr-xsmall uppercase font-semibold text-secondary"
          >
            Slogan
          </span>
          <blockquote className="mt-6 font-serif text-4xl md:text-6xl font-medium leading-tight text-white">
            «&nbsp;Rêvez. Vivez. Innovez.&nbsp;»
          </blockquote>
          <p className="my-small max-w-xl mx-auto text-lg text-white/80">
            Trois verbes, une promesse : porter vos projets de l'intuition
            initiale jusqu'à leur déploiement le plus audacieux - avec une
            équipe qui reste à vos côtés à chaque étape.
          </p>

          <LinkButton href="/contact">
            Travaillons ensemble
            <ArrowRight size={18} />
          </LinkButton>
        </div>
      </section>
    </>
  );
}
