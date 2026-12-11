import {
  Mail,
  MapPin,
  Globe,
  PhoneIcon,
  SmartphoneIcon,
  ChevronRightIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "Qui sommes nous ?", href: "/about" },
  {
    name: "Nos Pôles",
    href: "/poles",
  },
  { name: "Multimédia", href: "/multimedia" },
  { name: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <div className="bg-black text-white">
      <div className="max-w-7xl mx-auto py-large px-small grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="logo-hortyde.svg"
              width={100}
              height={100}
              alt="company Logo"
              className="border-secondary border-r-2 pr-xsmall md:pr-large"
            />
            <div>
              <p className="font-display text-xl">HORTYDE GROUP</p>
              <p className="text-xs uppercase tracking-[0.25em] text-secondary">
                Rêvez, Vivez et Innovez
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm text-white/70 leading-relaxed">
            Entreprise pluridisciplinaire basée à Abidjan, spécialisée en
            événementiel, communication, hospitalité et tourisme.
          </p>
        </div>

        <div>
          <h4 className="uppercase text-secondary! mb-4">Liens Rapides</h4>
          <ul className="space-y-2 text-sm text-white/80">
            {navLinks.map((l) => (
              <li key={l.name} className="flex">
                <ChevronRightIcon className="size-4" />
                <Link
                  href={l.href}
                  className="hover:text-secondary transition-colors"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="uppercase tracking-wider text-secondary! mb-4">
            Contacts
          </h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2">
              <PhoneIcon size={16} className="mt-0.5 text-secondary shrink-0" />
              +225 27 22 59 68 34
            </li>
            <li className="flex gap-2">
              <PhoneIcon size={16} className="mt-0.5 text-secondary shrink-0" />
              +225 21 50 00 06 83
            </li>

            <li className="flex gap-2">
              <SmartphoneIcon
                size={16}
                className="mt-0.5 text-secondary shrink-0"
              />
              +225 01 53 67 97 93
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="mt-0.5 text-secondary shrink-0" />
              info.hortyde@was-groups.com
            </li>
            <li className="flex gap-2">
              <Globe size={16} className="mt-0.5 text-secondary shrink-0" />
              www.hortydegroup.com
            </li>
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 text-secondary shrink-0" />
              Abidjan – Côte d'Ivoire, Cocody Angré 9ème tranche, derrière
              l'immeuble CGK
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 px-small">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} HORTYDE GROUP - Tous droits réservés.
          </p>
          <p className="uppercase tracking-[0.2em]">
            Communiquer - Agir - Se fixer des objectifs - Être positif
          </p>
        </div>
      </div>
    </div>
  );
}
