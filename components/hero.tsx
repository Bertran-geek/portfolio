"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const roles = ["Développeur Full Stack", "Analyste Programmeur", "Passionné de solutions utiles"];

function TypingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setText(roles[0]);
      return;
    }

    const current = roles[roleIndex];
    const complete = text === current;
    const empty = text.length === 0;
    const delay = complete ? 1550 : empty && deleting ? 300 : deleting ? 35 : 72;
    const timer = window.setTimeout(() => {
      if (complete) {
        setDeleting(true);
      } else if (deleting && empty) {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      } else {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [deleting, reduceMotion, roleIndex, text]);

  return (
    <span className="inline-flex min-h-[1.25em] items-center text-accent dark:text-cyan">
      {text}
      <span className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-current" aria-hidden="true" />
      <span className="sr-only">{roles.join(", ")}</span>
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-glow pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="section-wrap grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur dark:border-orange-200/15 dark:bg-white/[0.04] dark:text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </div>
          <p className="mb-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
            Bonjour, je suis
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-6xl xl:text-7xl">
            {profile.fullName}
            <span className="mt-3 block text-[0.48em] font-semibold tracking-[-0.025em] sm:text-[0.45em]">
              <TypingRole />
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-accent dark:text-cyan" />
              {profile.location}
            </span>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/#projects" className="button-primary">
              Voir mes projets <ArrowRight size={17} />
            </Link>
            <a className="button-secondary" href={profile.resumePath} download>
              Télécharger mon CV <Download size={16} />
            </a>
          </div>
          <Link href="/#about" className="mt-12 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 transition hover:text-accent dark:hover:text-cyan">
            Découvrir mon profil <ArrowDown size={14} />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative order-1 mx-auto w-full max-w-[410px] lg:order-2"
        >
          <div className="relative overflow-hidden rounded-3xl border border-orange-100 bg-white p-2 shadow-lg shadow-slate-900/10 dark:border-white/10 dark:bg-[#211b17] dark:shadow-black/25">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl bg-orange-50 dark:bg-[#28211c]">
              <Image
                src="/images/profile.png"
                alt="Portrait de Bertrand Ouedrago"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 410px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-orange-100/80 bg-white/90 p-3 shadow-md backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Du code utile, pensé pour durer.
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Développement · Intégration · Collaboration
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
