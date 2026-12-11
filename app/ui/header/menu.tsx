"use client";
import Link from "next/link";
import styles from "./menu.module.css";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navlinks = [
  { name: "Accueil", href: "/" },
  { name: "Qui sommes nous ?", href: "/about" },
  {
    name: "Nos Pôles",
    href: "/poles",
  },
  { name: "Multimédia", href: "/multimedia" },
  { name: "Contact", href: "/contact" },
];

export default function Menu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const submenuRef = useRef<HTMLLIElement>(null);

  function handleToggle() {
    setIsOpen(!isOpen);
  }

  // Close submenu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        submenuRef.current &&
        !submenuRef.current.contains(event.target as Node)
      ) {
        setOpenSubmenu(null);
      }
    }

    if (openSubmenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openSubmenu]);

  return (
    <>
      <Link
        href="#"
        className={`${styles.menu} ${isOpen ? styles.open : ""} md:hidden`}
        aria-label="Menu"
        onClick={handleToggle}
      ></Link>
      <nav
        className={`${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } absolute top-30 left-0 z-50 w-full bg-primary overflow-hidden transition-all 
        duration-500 ease-in-out md:max-h-full md:opacity-100 md:block md:relative md:top-0 md:overflow-visible`}
      >
        <ul className="flex flex-col md:flex-row md:justify-center">
          {navlinks.map((link) => {
            return (
              <li key={link.name} className="relative">
                <Link
                  href={link.href}
                  className={clsx(
                    "block p-small text-center border-b border-gray-400 hover:bg-secondary hover:text-black font-semibold transition-colors duration-300 md:border-x md:border-b-0 md:px-medium",
                    {
                      "text-black bg-secondary border-b-0":
                        pathname === link.href ||
                        (link.href === "/multimedia" &&
                          pathname.startsWith("/multimedia/")),
                      "text-white":
                        pathname !== link.href &&
                        !(
                          link.href === "/multimedia" &&
                          pathname.startsWith("/multimedia/")
                        ),
                    },
                  )}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
