import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar } from "lucide-react";
import styles from "../../ui/container.module.css";
import { articles } from "@/data/multimedia";


type Props = { params: Promise<{ slug: string }> };

// Pré-génère toutes les pages au build
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

// Titre et description SEO propres à chaque article
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { images: [article.image] },
  };
}

export default async function MultimediaDetail({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) notFound();

  const others = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Image de couverture */}
      <section className="relative h-80 md:h-112 w-full overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </section>

      <article className={`${styles.container} py-massive max-w-4xl mx-auto`}>
        <Link
          href="/multimedia"
          className="inline-flex items-center gap-2 text-sm text-secondary mb-6 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour au multimédia
        </Link>

        <div className="flex items-center gap-4 mb-4">
          <span className="text-xs font-semibold text-secondary bg-secondary/10 px-3 py-1">
            {article.category}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {article.date}
          </span>
        </div>

        <h1 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-8">
          {article.title}
        </h1>

        <div className="space-y-5 text-lg leading-relaxed">
          {article.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Galerie (si présente) */}
        {article.gallery && article.gallery.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {article.gallery.map((src) => (
              <Image
                key={src}
                src={src}
                alt={article.title}
                width={1200}
                height={800}
                className="w-full h-auto"
              />
            ))}
          </div>
        )}
      </article>

      {/* Autres articles */}
      {others.length > 0 && (
        <section className="bg-background">
          <div className={`${styles.container} py-massive`}>
            <h2 className="text-2xl font-bold text-primary mb-8">
              À lire aussi
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {others.map((a) => (
                <Link
                  key={a.id}
                  href={`/multimedia/${a.slug}`}
                  className="group block"
                >
                  <Image
                    src={a.image}
                    alt={a.title}
                    width={800}
                    height={450}
                    className="w-full h-auto"
                  />
                  <h3 className="mt-3 font-bold text-primary group-hover:text-secondary transition-colors line-clamp-2">
                    {a.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
