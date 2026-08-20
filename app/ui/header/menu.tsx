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
    name: "Nos Activités",
    submenu: [
      {
        name: "Hortyde Event",
        href: "/activites/hortyde-event",
      },
      {
        name: "Hortyde Com",
        href: "/activites/hortyde-com",
      },
      { name: "HORTYDE Log", href: "/activites/hortyde-log" },
      { name: "HORTYDE Tour", href: "/activites/hortyde-tour" },
    ],
  },
  { name: "Multimédia", href: "/multimedia" },
  { name: "Carrière", href: "/carriere" },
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

  function handleSubmenuToggle(linkName: string) {
    setOpenSubmenu(openSubmenu === linkName ? null : linkName);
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
            const isActive = link.submenu
              ? link.submenu.some((sublink) => pathname === sublink.href)
              : pathname === link.href;

            return (
              <li
                key={link.name}
                className="relative"
                ref={link.submenu ? submenuRef : null}
              >
                {link.submenu ? (
                  <>
                    <button
                      onClick={() => handleSubmenuToggle(link.name)}
                      className={clsx(
                        "w-full block p-small text-center border-b border-gray-400 hover:bg-secondary hover:text-black hover:font-semibold transition-colors duration-300 md:border-x md:border-b-0 md:px-medium",
                        {
                          "bg-secondary text-black font-semibold":
                            isActive || openSubmenu === link.name,
                          "text-white": !isActive && openSubmenu !== link.name,
                        },
                      )}
                    >
                      {link.name}
                      <span
                        className="ml-1 inline-block transition-transform duration-200"
                        style={{
                          transform:
                            openSubmenu === link.name
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                        }}
                      >
                        ▼
                      </span>
                    </button>

                    {/* Submenu - Mobile */}
                    <ul
                      className={clsx(
                        "md:hidden bg-gray-700 overflow-hidden transition-all duration-300",
                        {
                          "max-h-96": openSubmenu === link.name,
                          "max-h-0": openSubmenu !== link.name,
                        },
                      )}
                    >
                      {link.submenu.map((sublink) => (
                        <li key={sublink.name}>
                          <Link
                            href={sublink.href}
                            onClick={() => setOpenSubmenu(null)}
                            className={clsx(
                              "block p-small pl-8 border-b border-gray-400 hover:bg-gray-400 transition-colors duration-300",
                              {
                                "bg-secondary text-black font-semibold":
                                  pathname === sublink.href,
                                "text-white": pathname !== sublink.href,
                              },
                            )}
                          >
                            {sublink.name}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {/* Submenu - Desktop */}
                    <ul
                      className={clsx(
                        "hidden md:block md:absolute md:top-full md:left-0 md:bg-primary md:shadow-lg md:min-w-max md:z-50 md:transition-all md:duration-300",
                        {
                          "md:opacity-100 md:visible":
                            openSubmenu === link.name,
                          "md:opacity-0 md:invisible":
                            openSubmenu !== link.name,
                        },
                      )}
                    >
                      {link.submenu.map((sublink) => (
                        <li key={sublink.name}>
                          <Link
                            href={sublink.href}
                            onClick={() => setOpenSubmenu(null)}
                            className={clsx(
                              "block p-small px-medium whitespace-nowrap border-b border-gray-400 hover:bg-secondary hover:text-black hover:font-semibold transition-colors duration-300",
                              {
                                "bg-secondary text-black font-semibold":
                                  pathname === sublink.href,
                                "text-white": pathname !== sublink.href,
                              },
                            )}
                          >
                            {sublink.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  // Regular links without submenu
                  <Link
                    href={link.href}
                    className={clsx(
                      "block p-small text-center border-b border-gray-400 hover:bg-secondary hover:text-black hover:font-semibold transition-colors duration-300 md:border-x md:border-b-0 md:px-medium",
                      {
                        "bg-secondary text-black font-semibold":
                          pathname === link.href,
                        "text-white": pathname !== link.href,
                      },
                    )}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
