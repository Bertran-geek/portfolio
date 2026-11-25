"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";

const stats = [
  { value: "2+", label: "années d'expérience" },
  { value: "6", label: "projets présentés" },
  { value: "4", label: "domaines techniques" },
];

export function About() {
  return (
    <section id="about" className="section-wrap scroll-mt-28 py-20 sm:py-28">
      <SectionHeading eyebrow="À propos" title="Construire, intégrer, améliorer." />
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div className="space-y-5 text-base leading-8 text-slate-600 dark:text-slate-400">
          <p>
            Je suis développeur full stack et analyste programmeur à Ouagadougou. Depuis
            deux ans, je contribue à la réalisation d&apos;applications en environnement
            d&apos;entreprise.
          </p>
          <p>
            J&apos;aime faire le lien entre les besoins métier et des produits simples
            à utiliser : concevoir des interfaces, intégrer des services et participer
            à une livraison logicielle plus fiable.
          </p>
          <p>
            Aujourd&apos;hui, je poursuis un master en cours du soir et je reste ouvert
            aux opportunités en CDI, aux missions freelance et au travail à distance.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.035] sm:p-6"
            >
              <p className="font-display text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[10px] leading-4 text-slate-500 dark:text-slate-400 sm:text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
