"use client";

import { motion } from "framer-motion";
import { Braces, Database, PanelsTopLeft, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/skills";

const icons = { PanelsTopLeft, Braces, Database, Workflow };

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 bg-slate-100/70 py-20 dark:bg-white/[0.025] sm:py-28">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Compétences"
          title="Les bons outils pour chaque étape."
          description="Une boîte à outils que je développe au fil des projets, de l'interface à l'intégration."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon as keyof typeof icons];
            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900/70"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent dark:bg-cyan/10 dark:text-cyan">
                    <Icon size={20} />
                  </span>
                  <span className="font-display text-xs font-semibold text-slate-300 dark:text-slate-600">{group.number}</span>
                </div>
                <h3 className="mt-7 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-slate-500 dark:text-slate-500">
          Compétences présentées d&apos;après les technologies et pratiques utilisées ou étudiées.
        </p>
      </div>
    </section>
  );
}
