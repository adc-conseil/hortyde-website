"use client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { LinkButton } from "./link-button";

export default function Hero() {
  return (
    <div className="relative w-full h-125 md:h-150 overflow-hidden mb-large">
      {/* Image avec animations */}
      <picture className="block w-full h-full">
        <source
          media="(min-width: 768px)"
          srcSet="/hero-image.webp 1x"
          type="image/webp"
        />
        <Image
          src="/hero-mobile.webp"
          alt="Hero Banner"
          loading="lazy"
          width={767}
          height={431}
          className="w-full h-full object-cover animate-[fadeIn_1.5s_ease-in-out] 
          hover:scale-110 transition-transform duration-700 ease-in-out cursor-pointer"
        />
      </picture>
      <div className="absolute top-0 left-0 bg-primary/80 z-10 w-full h-full pointer-events-none"></div>
      <div className="absolute w-full px-medium top-5 md:top-20 z-20">
        <div className="max-w-7xl mx-auto">
          <p className=" text-white fade-up">Abidjan · Côte d'Ivoire</p>
          <h1 className="mt-6 font-display text-5xl md:text-7xl fade-up text-shadow-md">
            <span className="text-white">Rêvez. Vivez. </span>
            <span className="italic text-secondary">Innovez.</span>
          </h1>
          <p className="mt-xsmall max-w-2xl text-lg md:text-xl text-white/85 fade-up">
            Une entreprise pluridisciplinaire qui orchestre vos événements,
            votre communication, vos séjours et la valorisation du patrimoine
            ivoirien.
          </p>
          <div className="mt-xsmall md:mt-small flex flex-wrap gap-4 fade-up">
            <LinkButton href="/contact">
              Parlons de votre projet <ArrowRight size={18} />
            </LinkButton>
            <LinkButton href="/poles" variant="outline" className="text-white!">
              Découvrir nos pôles
            </LinkButton>
          </div>
          <div
            className="md:mt-large grid grid-cols-2 md:grid-cols-4 gap-6 border-t
           border-white/15 md:pt-medium fade-up"
          >
            {[
              { k: "04", v: "Pôles d'expertise" },
              { k: "100%", v: "Solutions intégrées" },
              { k: "CASE", v: "Notre méthode" },
              { k: "RVI", v: "Notre signature" },
            ].map((s) => (
              <div key={s.k}>
                <h2 className="font-display text-3xl md:text-4xl text-secondary!">
                  {s.k}
                </h2>
                <p className="mt-1 text-sm text-white uppercase ">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
