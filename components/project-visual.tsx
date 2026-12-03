import { Activity, ArrowUpRight, CreditCard, Database, HeartPulse, Layers3, Workflow } from "lucide-react";
import type { Project } from "@/data/projects";

const visualConfig = {
  campaign: { icon: Activity, label: "Campagnes mieux coordonnées", color: "from-orange-300/30 via-orange-100/30 to-amber-200/35", accent: "text-orange-700 dark:text-orange-300" },
  denomer: { icon: Database, label: "Les données, plus accessibles", color: "from-amber-300/35 via-orange-50/40 to-stone-200/45", accent: "text-amber-700 dark:text-amber-300" },
  mhealth: { icon: HeartPulse, label: "Santé numérique", color: "from-rose-200/45 via-orange-100/30 to-amber-100/40", accent: "text-rose-700 dark:text-rose-300" },
  transit: { icon: Layers3, label: "Outils métier intégrés", color: "from-stone-200/60 via-orange-100/30 to-amber-200/35", accent: "text-stone-700 dark:text-stone-300" },
  ci: { icon: Workflow, label: "Livraisons plus fiables", color: "from-amber-300/30 via-orange-200/30 to-rose-200/40", accent: "text-orange-700 dark:text-orange-300" },
  lagfo: { icon: CreditCard, label: "Paiement sécurisé", color: "from-orange-200/40 via-amber-100/35 to-stone-200/45", accent: "text-amber-700 dark:text-amber-300" },
} as const;

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  const config = visualConfig[project.visual as keyof typeof visualConfig];
  const Icon = config.icon;

  return (
    <div className={`group/visual relative flex overflow-hidden bg-gradient-to-br ${config.color} ${compact ? "h-52" : "min-h-[270px]"} items-center justify-center`}>
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(120,130,160,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(120,130,160,.12)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full border border-current/10" />
      <div className="absolute -bottom-28 -left-16 h-64 w-64 rounded-full border border-current/10" />
      <div className="relative grid place-items-center">
        <div className="absolute h-36 w-36 rounded-[2rem] border border-white/50 rotate-45 transition-transform duration-700 group-hover/visual:rotate-[60deg]" />
        <div className="grid h-28 w-28 place-items-center rounded-[2rem] border border-white/70 bg-white/55 shadow-lg backdrop-blur-xl dark:border-white/20 dark:bg-slate-950/40">
          <Icon className={config.accent} size={42} strokeWidth={1.35} />
        </div>
      </div>
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/60 bg-white/65 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/55 dark:text-slate-200">
        {config.label}
        {!compact ? <ArrowUpRight size={14} /> : null}
      </div>
    </div>
  );
}
