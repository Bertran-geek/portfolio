export type ProjectCategory = "Entreprise" | "Personnel";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  eyebrow: string;
  shortDescription: string;
  description: string;
  role: string;
  technologies: string[];
  visual: string;
  featured?: boolean;
  links?: {
    demo?: string;
    github?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "campaign-manager",
    name: "Campaign Manager",
    category: "Personnel",
    eyebrow: "Santé · Gestion de campagnes",
    shortDescription:
      "Une application pour organiser et suivre des campagnes de vaccination, de la planification au bilan.",
    description:
      "Campaign Manager centralise les informations utiles à la préparation des campagnes de vaccination. L'application a pour ambition de faciliter le suivi des activités, la coordination des équipes et la consultation des données de campagne.",
    role: "Conception et développement d'une application de gestion orientée suivi opérationnel.",
    technologies: ["Application web", "Gestion de données", "Santé"],
    visual: "campaign",
    featured: true,
    links: { github: "https://github.com/Bertran-geek/Health-campain-Manager" },
  },
  {
    slug: "denomer-health-ia",
    name: "Denomer Health IA",
    category: "Personnel",
    eyebrow: "Santé · Exploration de données",
    shortDescription:
      "Un projet d'IA qui facilite l'interprétation et l'exploration de bases de données de santé.",
    description:
      "Denomer Health IA explore comment rendre des bases de données de santé plus faciles à interroger et à interpréter. Le projet met l'accent sur une expérience accessible pour transformer les données disponibles en informations compréhensibles.",
    role: "Exploration du produit, de l'expérience utilisateur et de l'interprétation de données assistée par IA.",
    technologies: ["IA", "Données", "Santé"],
    visual: "denomer",
    featured: true,
    links: { github: "https://github.com/Bertran-geek/Health-IA" },
  },
  {
    slug: "mhealth-device-management",
    name: "mHealth Device Management",
    category: "Entreprise",
    eyebrow: "Entreprise · Santé numérique",
    shortDescription:
      "Contribution à une solution de gestion d'équipements dans un environnement de santé numérique.",
    description:
      "Projet réalisé en environnement professionnel. Les informations présentées ici restent volontairement générales afin de respecter la confidentialité du projet et de ses utilisateurs.",
    role: "Contribution au développement et à l'intégration de fonctionnalités applicatives.",
    technologies: ["Développement web", "Intégration", "Santé numérique"],
    visual: "mhealth",
  },
  {
    slug: "transit-master",
    name: "Transit Master",
    category: "Entreprise",
    eyebrow: "Entreprise · Solution métier",
    shortDescription:
      "Participation au développement et à l'intégration d'une application métier de transit.",
    description:
      "Projet confidentiel développé en équipe dans un contexte d'entreprise. Ce portfolio n'en présente ni captures d'écran ni données internes.",
    role: "Participation aux travaux de développement et d'intégration applicative.",
    technologies: ["Application métier", "Développement web", "Intégration"],
    visual: "transit",
  },
  {
    slug: "mhealth-ci",
    name: "mHealth CI",
    category: "Entreprise",
    eyebrow: "Entreprise · Intégration continue",
    shortDescription:
      "Mise en œuvre de pratiques d'intégration continue pour fiabiliser le cycle de livraison.",
    description:
      "Projet lié aux pratiques d'intégration continue dans un contexte de santé numérique. Les détails d'implémentation restent confidentiels.",
    role: "Contribution aux activités d'intégration continue et à la fiabilisation des livraisons.",
    technologies: ["CI", "Automatisation", "Qualité logicielle"],
    visual: "ci",
  },
  {
    slug: "lagfo",
    name: "Lagfo",
    category: "Entreprise",
    eyebrow: "Entreprise · Paiement sécurisé",
    shortDescription:
      "Contribution à un projet de paiement conçu dans le respect des exigences PCI DSS.",
    description:
      "Projet réalisé dans un contexte où la sécurité des paiements est essentielle. La description reste volontairement succincte et ne divulgue aucun détail sensible.",
    role: "Participation au développement et à l'intégration en tenant compte des exigences de sécurité du projet.",
    technologies: ["Paiement", "Sécurité", "PCI DSS"],
    visual: "lagfo",
  },
];
