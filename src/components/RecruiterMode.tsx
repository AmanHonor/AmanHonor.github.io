"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { education, profile, roles } from "@/data/profile";
import { withBase } from "@/lib/base";

const SKILL_ROWS: [string, string][] = [
  ["Backend", "Node.js, Express.js, TypeScript, PHP, Laravel, REST APIs, Microservices, Sequelize, BullMQ"],
  ["Frontend", "Angular, React, Next.js, Vue.js, JavaScript, HTML5, CSS3"],
  ["Data", "PostgreSQL, MySQL, Redis"],
  ["Cloud & DevOps", "AWS (Cognito, S3, RDS), Docker, Jenkins, GitHub Actions, SonarQube"],
  ["AI", "RAG, LLM integration, Ollama"],
  ["Leadership", "System architecture, mentoring, code review, technical hiring"],
];

export default function RecruiterMode({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] overflow-y-auto bg-black/70 backdrop-blur-sm" onClick={onClose}>
          <motion.article
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto my-6 w-[min(860px,94vw)] rounded-3xl bg-[#f7f7f5] p-6 text-[#15161a] shadow-2xl sm:p-10 print:my-0 print:rounded-none print:shadow-none"
            aria-label="One-page résumé"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 print:hidden">
              <span className="rounded-full bg-black px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#b9a2ff]">Recruiter mode · 1 page</span>
              <div className="flex gap-2">
                <a href={withBase(profile.cv)} download className="rounded-lg bg-black px-3 py-1.5 text-sm font-semibold text-white">
                  Download PDF
                </a>
                <button onClick={() => window.print()} className="rounded-lg border border-black/20 px-3 py-1.5 text-sm">
                  Print
                </button>
                <button onClick={onClose} className="rounded-lg border border-black/20 px-3 py-1.5 text-sm" aria-label="Close recruiter mode">
                  ✕
                </button>
              </div>
            </div>

            <header className="mt-6 border-b-2 border-black pb-4">
              <h1 className="font-display text-4xl font-extrabold">{profile.name}</h1>
              <div className="mt-1 text-lg font-semibold">{profile.title}</div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-black/70">
                <span>{profile.location}</span>
                <a className="underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <a className="underline" href={profile.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/amanullaaman
                </a>
                {profile.github && (
                  <a className="underline" href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}
                <span>{profile.extras.join(" · ")}</span>
              </div>
            </header>

            <section className="mt-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-black/60">Summary</h2>
              <p className="mt-2 leading-relaxed">{profile.summary}</p>
            </section>

            <section className="mt-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-black/60">Skills</h2>
              <dl className="mt-2 grid gap-1 text-sm">
                {SKILL_ROWS.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[130px_1fr]">
                    <dt className="font-semibold">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-black/60">Experience</h2>
              {roles.map((r) => (
                <div key={r.id} className="mt-3">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold">
                      {r.title} · {r.company}
                    </span>
                    <span className="text-sm text-black/60">
                      {r.period} · {r.location}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="mt-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-black/60">Education</h2>
              {education.map((e) => (
                <div key={e.degree} className="mt-1 flex flex-wrap justify-between gap-2 text-sm">
                  <span>
                    <b>{e.degree}</b>, {e.school} · {e.note}
                  </span>
                  <span className="text-black/60">{e.period}</span>
                </div>
              ))}
              <div className="mt-2 text-sm">
                <b>Languages:</b> {profile.languages.join(", ")}
              </div>
            </section>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
