"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState, type MouseEvent } from "react";
import { caseFiles } from "@/data/profile";
import { Reveal, SectionHead } from "./Reveal";

function TiltCard({ c, i }: { c: (typeof caseFiles)[number]; i: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 18 });
  const [open, setOpen] = useState(false);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const accent = ["#b9a2ff", "#4fd1ff", "#ff7a59"][i % 3];
  return (
    <Reveal delay={i * 0.08} className="[perspective:1000px]">
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative h-full rounded-3xl border border-line bg-gradient-to-b from-bg-2 to-bg p-6"
      >
        <div className="absolute -top-px left-8 right-8 h-px" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
        <div style={{ transform: "translateZ(40px)" }}>
          <div className="font-mono text-xs uppercase tracking-widest" style={{ color: accent }}>
            Case file 0{i + 1} · {c.context}
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold leading-tight">{c.title}</h3>
          <div className="mt-5 rounded-2xl border border-line bg-white/[0.02] p-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Outcome</div>
            <p className="mt-1 font-semibold">{c.outcome}</p>
          </div>
          <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} className="overflow-hidden">
            <div className="space-y-3 pt-4 text-sm leading-relaxed">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Problem</span>
                <p className="text-ink/80">{c.problem}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">What I did</span>
                <p className="text-ink/80">{c.approach}</p>
              </div>
            </div>
          </motion.div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {c.stack.map((s) => (
                <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                  {s}
                </span>
              ))}
            </div>
            <button onClick={() => setOpen((o) => !o)} className="text-sm font-semibold" style={{ color: accent }}>
              {open ? "Close file −" : "Open file +"}
            </button>
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function CaseFiles() {
  return (
    <section id="work" className="mx-auto w-[min(1180px,94vw)] py-16 sm:py-20">
      <SectionHead kicker="05 · Work" title={<>Case files.</>} sub="The problem, what I did, and what changed. Open any file for the details." />
      <div className="grid gap-5 md:grid-cols-3">
        {caseFiles.map((c, i) => (
          <TiltCard key={c.id} c={c} i={i} />
        ))}
      </div>
    </section>
  );
}
