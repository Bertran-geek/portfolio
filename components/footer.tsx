import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 py-7 dark:border-white/10">
      <div className="section-wrap flex flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} {profile.name}. Fait avec soin à Ouagadougou.</p>
        <Link href="/#hero" className="font-medium transition hover:text-accent dark:hover:text-cyan">Retour en haut ↑</Link>
      </div>
    </footer>
  );
}
