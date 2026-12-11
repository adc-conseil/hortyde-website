"use client";

import { useState } from "react";

import {
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CameraIcon,
} from "lucide-react";
import styles from "../ui/container.module.css";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/data/multimedia";
import Newsletter from "../ui/newsletter";

const categories = ["Tous", "Partenariats", "Équipe", "Événements", "Missions"];

export default function Actualites() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;

  const filteredArticles =
    selectedCategory === "Tous"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const currentArticles = filteredArticles.slice(
    (currentPage - 1) * articlesPerPage,
    currentPage * articlesPerPage,
  );

  return (
    <>
      {/* Hero Section */}
      <div className="bg-primary border border-t-gray-500">
        <section className="mx-auto max-w-7xl px-small py-large md:py-massive">
          <span className="text-xs uppercase text-secondary">Multimédia</span>
          <h1 className="mt-xsmall max-w-4xl text-5xl text-white! md:text-7xl">
            Multimédia
          </h1>
          <p className="mt-small max-w-2xl text-lg text-white">
            Découvrez les moments forts de nos activités, partenariats et
            événements.
          </p>
        </section>
      </div>

      {/* Filter */}
      <section className="py-8 border-b border-border">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === category
                  ? "bg-secondary "
                  : "bg-background text-primary hover:bg-secondary/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className={`${styles.container} py-massive`}>
        {currentArticles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Aucun article trouvé dans cette catégorie.
            </p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-gray-100/20 overflow-hidden group shadow-sm hover:-translate-y-4 transition-all duration-300 ease-in-out"
                >
                  <div className=" overflow-hidden">
                    <div className="w-full h-full bg-primary/10 to-secondary/10 flex items-center justify-center">
                      <Image
                        src={article.image}
                        width={1920}
                        height={1080}
                        alt="Hero Image"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-xs font-semibold text-secondary bg-secondary/10 px-3 py-1">
                        {article.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {article.date}
                      </span>
                    </div>
                    <h3 className="text-lg  text-primary mb-3 group-hover:text-secondary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                      {article.excerpt}
                    </p>
                    <Link
                      href={`/multimedia/${article.slug}`}
                      className="text-secondary font-medium text-sm flex items-center gap-2 hover:gap-3 transition-all"
                    >
                      Lire la suite
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-12">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 flex items-center justify-center border border-border rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm text-muted-foreground">
                  Page {currentPage} sur {totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 flex items-center justify-center border border-border rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Newsletter CTA */}
      <Newsletter />
    </>
  );
}
