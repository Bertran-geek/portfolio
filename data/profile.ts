export const profile = {
  name: "Bertrand Ouedrago",
  fullName: "W Bertrand A Kader Ouedrago",
  title: "Développeur Full Stack · Analyste Programmeur",
  location: "Ouagadougou, Burkina Faso",
  intro:
    "Développeur full stack avec 2 ans d'expérience en entreprise, spécialisé dans l'intégration, les applications web et mobiles et l'intégration continue.",
  availability: "Ouvert aux opportunités · CDI, freelance et remote",
  email: "[votre.email@example.com]",
  linkedin: "https://www.linkedin.com/in/votre-profil",
  github: "https://github.com/Bertran-geek",
  whatsapp: "https://wa.me/22600000000",
  resumePath: "/cv.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://votre-portfolio.vercel.app",
};

export const socialLinks = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "WhatsApp", href: profile.whatsapp },
];
