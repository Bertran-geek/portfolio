import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { projects } from "@/data/projects";

type ProjectPageProps = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: project.name,
    description: project.shortDescription,
    openGraph: {
      title: project.name,
      description: project.shortDescription,
      images: ["/images/og-image.svg"],
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <main id="main-content" className="section-wrap min-h-[75vh] pb-20 pt-32 sm:pb-28 sm:pt-40">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-accent dark:text-slate-400 dark:hover:text-cyan">
        <ArrowLeft size={16} /> Retour aux projets
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent dark:text-cyan">{project.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-6xl">{project.name}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">{project.shortDescription}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.technologies.map((technology) => <span className="skill-tag" key={technology}>{technology}</span>)}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {project.links?.demo ? (
              <a className="button-primary" href={project.links.demo} target="_blank" rel="noreferrer">Voir la démo <ArrowUpRight size={16} /></a>
            ) : null}
            {project.links?.github ? (
              <a className="button-secondary" href={project.links.github} target="_blank" rel="noreferrer">Code source <Github size={16} /></a>
            ) : null}
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 shadow-soft dark:border-white/10">
          <ProjectVisual project={project} />
        </div>
      </div>
      <div className="mt-16 grid gap-8 border-t border-slate-200 pt-10 dark:border-white/10 sm:grid-cols-2">
        <article>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">À propos du projet</p>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">{project.description}</p>
        </article>
        <article>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Ma contribution</p>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">{project.role}</p>
        </article>
      </div>
    </main>
  );
}
