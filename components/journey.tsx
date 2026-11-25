"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { timeline } from "@/data/experience";

export function Journey() {
  return (
    <section id="journey" className="section-wrap scroll-mt-28 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Parcours"
        title="Expérience et apprentissage."
        description="Un parcours construit sur le terrain et prolongé par une formation continue."
      />
      <div className="relative ml-3 space-y-8 border-l border-slate-200 pl-7 dark:border-white/10 sm:ml-5 sm:pl-10">
        {timeline.map((item, index) => {
          const Icon = item.type === "experience" ? BriefcaseBusiness : GraduationCap;
          return (
            <motion.article
              key={`${item.organization}-${item.period}`}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="relative rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035] sm:p-7"
            >
              <span className="absolute -left-[2.4rem] top-7 grid h-9 w-9 place-items-center rounded-full border-4 border-paper bg-accent text-white dark:border-[#0a0d15] dark:bg-cyan dark:text-slate-950 sm:-left-[3.1rem]">
                <Icon size={15} />
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-accent dark:text-cyan">
                  {item.period}
                </p>
                {item.current ? <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">En cours</span> : null}
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{item.organization}</p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400">{item.description}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
