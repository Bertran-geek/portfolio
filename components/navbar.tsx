"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { label: "À propos", href: "/#about" },
  { label: "Compétences", href: "/#skills" },
  { label: "Parcours", href: "/#journey" },
  { label: "Projets", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="glass-panel mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white"
          aria-label={`${profile.name}, accueil`}
          onClick={() => setOpen(false)}
        >
          {profile.name.split(" ")[0]}
          <span className="text-accent dark:text-cyan">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="icon-button md:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
          <Link className="button-primary hidden !px-4 !py-2.5 text-sm sm:inline-flex" href="/#contact">
            Me contacter
          </Link>
        </div>

        {open ? (
          <div className="absolute left-4 right-4 top-[calc(100%+0.65rem)] rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </nav>
    </header>
  );
}
