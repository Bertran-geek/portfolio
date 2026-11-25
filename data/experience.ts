export type TimelineItem = {
  type: "experience" | "education";
  period: string;
  title: string;
  organization: string;
  description: string;
  current?: boolean;
};

export const timeline: TimelineItem[] = [
  {
    type: "experience",
    period: "Depuis octobre 2024",
    title: "Analyste Programmeur · Département Intégration",
    organization: "Ticanalyse",
    description:
      "Développement et intégration d'applications en environnement d'entreprise, avec une attention particulière portée à l'intégration continue.",
    current: true,
  },
  {
    type: "experience",
    period: "Avril — septembre 2024 · 6 mois",
    title: "Stagiaire développeur",
    organization: "Ticanalyse",
    description:
      "Première expérience au sein de l'équipe de développement : participation aux activités de réalisation et d'intégration logicielle.",
  },
  {
    type: "education",
    period: "2025 — 2027",
    title: "Master en Ingénierie des Systèmes d'Information en Entreprise",
    organization: "Cours du soir · M1 en cours",
    description:
      "M1 en cours pour l'année 2025–2026, puis poursuite en M2 pour l'année 2026–2027.",
    current: true,
  },
  {
    type: "education",
    period: "2024",
    title: "Licence",
    organization: "Ouaga 3S",
    description: "Formation supérieure en informatique.",
  },
  {
    type: "experience",
    period: "Août — octobre 2023 · 2 mois",
    title: "Stagiaire développeur",
    organization: "CK Technologie",
    description:
      "Stage de découverte et de pratique du développement logiciel en équipe.",
  },
];
