"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ProjectVisual } from "@/components/project-visual";
import { projects, type ProjectCategory } from "@/data/projects";

type Filter = "Tous" | ProjectCategory;
const filters: Filter[] = ["Tous", "Entreprise", "Personnel"];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("Tous");
  const filteredProjects = useMemo(
    () => projects.filter((project) => filter === "Tous" || project.category === filter),
    [filter],
  );

  return (
    <section id="projects" className="scroll-mt-28 bg-slate-100/70 py-20 dark:bg-white/[0.025] sm:py-28">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Projets"
            title="Quelques projets, beaucoup d'apprentissages."
            description="Une sélection de projets personnels et d'expériences professionnelles, présentées avec le niveau de détail adapté."
          />
          <div className="mb-12 flex w-fit rounded-full border border-slate-200 bg-white/70 p-1 dark:border-white/10 dark:bg-white/[0.04]" role="group" aria-label="Filtrer les projets">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-3 py-2 text-xs font-semibold transition sm:px-4 ${filter === item ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950" : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
              className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow hover:shadow-soft dark:border-white/10 dark:bg-slate-900/80"
            >
              <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <ProjectVisual project={project} compact />
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-accent dark:text-cyan">
                      {project.eyebrow}
                    </p>
                    <ArrowUpRight size={17} className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:group-hover:text-cyan" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="skill-tag">{technology}</span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
