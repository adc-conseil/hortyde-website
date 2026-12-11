import type { Metadata } from "next";
import { Calistoga, Roboto } from "next/font/google";
import "./globals.css";
import TopHeader from "./ui/header/top-header";
import Menu from "./ui/header/menu";
import { Footer } from "./ui/footer";

const calistoga = Calistoga({
  variable: "--font-calistoga",
  weight: "400",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hortyde.com"),
  title: { default: "HORTYDE", template: "%s | HORTYDE" },
  description:
    "HORTYDE accompagne entreprises, institutions et professionnels dans la réalisation de leurs projets à travers une approche globale combinant expertise stratégique, créativité et excellence opérationnelle.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HORTYDE",
    description:
      "HORTYDE accompagne entreprises, institutions et professionnels dans la réalisation de leurs projets à travers une approche globale combinant expertise stratégique, créativité et excellence opérationnelle.",
    url: "https://hortyde.com",
    siteName: "HORTYDE",
    images: [{ url: "/multimedia/excellence-epp-venise.webp" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${calistoga.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header>
          <TopHeader />
          <Menu />
        </header>
        <main>{children}</main>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
