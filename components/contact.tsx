"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";

type SubmissionState = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "Le message n'a pas pu être envoyé.");
      setStatus("success");
      setMessage("Merci pour votre message. Je vous répondrai dès que possible.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Une erreur est survenue. Réessayez plus tard.");
    }
  }

  return (
    <section id="contact" className="section-wrap scroll-mt-28 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Parlons de votre prochain projet."
        description="Une opportunité, une idée ou simplement envie d'échanger ? Laissez-moi un message."
      />
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-3xl bg-[#30231d] p-7 text-white dark:bg-white/[0.06] sm:p-9">
          <p className="font-display text-xl font-semibold">Restons en contact.</p>
          <p className="mt-3 text-sm leading-7 text-slate-300 dark:text-slate-400">
            Je suis ouvert aux opportunités en CDI, aux missions freelance et aux collaborations à distance.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/10">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-orange-200"><Mail size={18} /></span>
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.15em] text-slate-400">Email</span>
              <span className="mt-1 block truncate text-sm font-medium">{profile.email}</span>
            </span>
          </a>
          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-orange-200"><MapPin size={18} /></span>
            <span>
              <span className="block text-[10px] uppercase tracking-[0.15em] text-slate-400">Localisation</span>
              <span className="mt-1 block text-sm font-medium">{profile.location}</span>
            </span>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition hover:text-orange-200">
                {social.label}<ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200/80 bg-white/75 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.035] sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-label">
              Votre nom
              <input className="form-input" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Nom Prénom" />
            </label>
            <label className="form-label">
              Votre email
              <input className="form-input" type="email" name="email" autoComplete="email" required maxLength={254} placeholder="vous@exemple.com" />
            </label>
          </div>
          <label className="form-label mt-5">
            Sujet
            <input className="form-input" name="subject" required minLength={3} maxLength={150} placeholder="Comment puis-je vous aider ?" />
          </label>
          <label className="form-label mt-5">
            Votre message
            <textarea className="form-input min-h-36 resize-y" name="message" required minLength={10} maxLength={5000} placeholder="Quelques mots sur votre projet ou votre demande..." />
          </label>
          <div className="hidden" aria-hidden="true">
            <label>
              Ne pas remplir
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="button-primary" disabled={status === "sending"}>
              {status === "sending" ? "Envoi en cours..." : "Envoyer le message"}
              <Send size={15} />
            </button>
            {message ? (
              <p role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"}`}>
                {message}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
