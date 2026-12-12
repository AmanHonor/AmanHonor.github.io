"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { profile, roles } from "@/data/profile";
import { Reveal, SectionHead } from "./Reveal";

function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border border-line bg-bg-2 p-6 transition-colors hover:border-white/15 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x) var(--y), rgba(185,162,255,0.16), transparent 60%)" }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => ref.current && (ref.current.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

function DubaiClock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
    const first = setTimeout(() => setNow(fmt()), 0);
    const t = setInterval(() => setNow(fmt()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);
  return <span className="tabular-nums">{now || "--:--:--"}</span>;
}

const STACK = ["Node.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "AWS", "Docker", "Jenkins", "Angular", "Next.js", "React", "Laravel", "Vue.js", "MySQL", "Jest", "Ollama", "RAG"];

const PATH = [
  { year: "2020", label: "PACE Group", sub: "Software Developer" },
  { year: "2022", label: "Honor Holding", sub: "Application Developer" },
  { year: "2024", label: "infithra", sub: "Application Developer" },
  { year: "2026", label: "infithra", sub: "Senior Lead" },
];

export default function Bento() {
  const lead = roles[0];
  return (
    <section id="about" className="mx-auto w-[min(1180px,94vw)] py-16 sm:py-20">
      <SectionHead kicker="02 · At a glance" title={<>The 10-second version.</>} sub="Everything a recruiter asks first, on one screen." />

      <div className="grid auto-rows-[minmax(170px,auto)] gap-4 md:grid-cols-4">
        <Reveal className="md:col-span-2 md:row-span-2">
          <Spotlight className="h-full">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Currently</div>
            <h3 className="mt-3 font-display text-3xl font-bold">{lead.title}</h3>
            <div className="mt-1 text-lime">
              {lead.company} · {lead.period}
            </div>
            <p className="mt-5 leading-relaxed text-muted">{profile.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {lead.stack.map((s) => (
                <span key={s} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs">
                  {s}
                </span>
              ))}
            </div>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.05}>
          <Spotlight className="h-full">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Local time · Dubai</div>
            <div className="mt-4 font-display text-4xl font-bold">
              <DubaiClock />
            </div>
            <div className="mt-2 text-sm text-muted">GMT+4 · {profile.extras.join(" · ")}</div>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.1}>
          <Spotlight className="h-full">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Now building with AI</div>
            <div className="mt-4 flex items-center gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2.5 w-2.5 animate-bounce rounded-full bg-cyan" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              <span className="text-ink">RAG pipelines</span> and <span className="text-ink">local LLMs on Ollama</span>, shipped as real product features, not demos.
            </p>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-2">
          <Spotlight className="h-full">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Measured impact</div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {[
                { n: 30, s: "%", l: "faster page loads" },
                { n: 20, s: "%", l: "faster data retrieval" },
                { n: 25, s: "%", l: "team productivity gain" },
              ].map((x) => (
                <div key={x.l}>
                  <div className="font-display text-4xl font-bold text-lime">
                    <CountUp to={x.n} suffix={x.s} />
                  </div>
                  <div className="mt-1 text-xs text-muted">{x.l}</div>
                </div>
              ))}
            </div>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-3">
          <Spotlight className="h-full">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Career path · promoted to lead in under 2 years at infithra</div>
            <div className="relative mt-8 grid grid-cols-4">
              <div className="absolute left-[12.5%] right-[12.5%] top-[7px] h-px bg-gradient-to-r from-cyan via-lime to-lime" />
              {PATH.map((p, i) => (
                <div key={p.year + p.sub} className="relative flex flex-col items-center text-center">
                  <span className={`h-3.5 w-3.5 rounded-full border-2 border-bg ${i === PATH.length - 1 ? "pulse-dot bg-lime" : "bg-cyan"}`} />
                  <div className="mt-3 font-mono text-xs text-muted">{p.year}</div>
                  <div className="mt-1 text-sm font-semibold">{p.label}</div>
                  <div className="text-xs text-muted">{p.sub}</div>
                </div>
              ))}
            </div>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.25}>
          <Spotlight className="h-full">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Speaks</div>
            <div className="mt-4 space-y-1.5 font-display text-xl font-semibold">
              {profile.languages.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </div>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.3} className="md:col-span-4">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-bg-2 py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className="animate-marquee flex w-max gap-3">
              {[...STACK, ...STACK].map((s, i) => (
                <span key={i} className="rounded-xl border border-line bg-white/[0.03] px-4 py-2 font-mono text-sm text-muted">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
