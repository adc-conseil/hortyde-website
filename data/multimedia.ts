export type MediaArticle = {
  id: number;
  slug: string; // utilisé dans l'URL : /multimedia/partenariat-souare
  title: string;
  excerpt: string;
  content: string[]; // un élément = un paragraphe
  date: string;
  category: string;
  image: string;
  gallery?: string[]; // images supplémentaires (optionnel)
  videoId?: string; // ID YouTube (optionnel)
};

export const articles: MediaArticle[] = [
  {
    id: 4,
    slug: "journee-excellence-epp-venise-san-pedro",
    title: "Journée d'excellence à l'EPP Venise de San-Pedro",
    excerpt:
      "HORTYDE GROUP a organisé, le 19 mai 2026 à San-Pedro, la cérémonie de la journée d'excellence de l'EPP Venise, pour célébrer le mérite et l'effort des élèves.",
    content: [
      "HORTYDE GROUP a organisé, le 19 mai 2026 à San-Pedro, la cérémonie de la journée d'excellence de l'EPP Venise. Cette rencontre a réuni élèves, enseignants et invités autour d'un même objectif : célébrer le travail, le mérite et la réussite scolaire.",

      "La journée d'excellence est un moment fort de la vie d'un établissement. Elle permet de mettre à l'honneur les élèves qui se sont distingués par leurs résultats, leur assiduité et leur comportement, et d'encourager l'ensemble de la communauté éducative à poursuivre ses efforts.",

      "En portant cette cérémonie, HORTYDE GROUP a souhaité marquer son attachement à l'éducation et à la valorisation des jeunes talents. Cette initiative traduit sa volonté d'agir concrètement auprès des communautés où le groupe est présent.",

      "Au-delà de la reconnaissance des meilleurs élèves, ce type d'événement vise à susciter l'émulation, à renforcer la confiance des enfants en leurs capacités et à les encourager à viser l'excellence tout au long de leur parcours.",

      "Cette journée a ainsi été un moment de partage et de fierté pour les élèves, leurs familles et l'équipe pédagogique de l'EPP Venise.",
    ],
    date: "19 Mai 2026",
    category: "Événements",
    image: "/multimedia/excellence-epp-venise.webp",
    gallery: [
      "/multimedia/excellence-epp-venise-2.webp",
      "/multimedia/excellence-epp-venise-3.webp",
    ],
  },
];
