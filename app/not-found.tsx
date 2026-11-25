import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="section-wrap flex min-h-[70vh] flex-col items-start justify-center pt-24">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent dark:text-cyan">404 · Introuvable</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-slate-950 dark:text-white">Cette page n&apos;existe pas.</h1>
      <Link href="/" className="button-primary mt-7">Retour à l&apos;accueil</Link>
    </main>
  );
}
