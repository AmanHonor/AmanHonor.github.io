"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { withBase } from "@/lib/base";

const DeskScene = dynamic(() => import("./DeskScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-white/[0.03]" />,
});

const fade = (d: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

/* A glass panel that drifts with the mouse (depth) and floats on its own. */
function Floating({
  children,
  className,
  depth,
  mx,
  my,
  delay = 0,
}: {
  children: ReactNode;
  className: string;
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  delay?: number;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{
          opacity: { delay, duration: 0.6 },
          scale: { delay, duration: 0.6 },
          y: { delay: delay + 0.6, duration: 5 + depth / 10, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function ExperiencePanel() {
  const R = 34;
  const C = 2 * Math.PI * R;
  return (
    <div className="glass w-[230px] rounded-2xl p-4">
      <div className="flex items-center justify-between text-xs font-semibold text-white/90">
        <span>Experience</span>
        <span className="text-white/40">●●●</span>
      </div>
      <div className="mt-3 flex items-center gap-4">
        <div className="relative h-[84px] w-[84px] shrink-0">
          <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90">
            <circle cx="42" cy="42" r={R} stroke="rgba(255,255,255,0.12)" strokeWidth="7" fill="none" />
            <motion.circle
              cx="42"
              cy="42"
              r={R}
              stroke="url(#exp)"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              animate={{ strokeDashoffset: C * 0.12 }}
              transition={{ duration: 1.8, delay: 0.8, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="exp" x1="0" x2="1">
                <stop offset="0%" stopColor="#5ee7ff" />
                <stop offset="100%" stopColor="#b9a2ff" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center leading-none">
            <div>
              <div className="font-display text-2xl font-extrabold">6+</div>
              <div className="text-[9px] text-white/60">years</div>
            </div>
          </div>
        </div>
        <ul className="space-y-2 text-[11px] text-white/80">
          <li>
            <b className="text-white">100+</b> APIs built
          </li>
          <li>
            <b className="text-white">5</b> services led
          </li>
          <li>
            <b className="text-white">Lead</b> since 2026
          </li>
        </ul>
      </div>
    </div>
  );
}

const CODE = [
  "const payroll = new Queue('payroll-run');",
  "await payroll.add('run', { period });",
  "worker.on('completed', sendPayslips);",
  "// 1,000s of payslips. Zero frozen screens.",
];

function CodePanel() {
  const [shown, setShown] = useState(0);
  const total = CODE.join("\n").length;
  useEffect(() => {
    const t = setInterval(() => setShown((s) => (s >= total + 40 ? 0 : s + 1)), 45);
    return () => clearInterval(t);
  }, [total]);
  const text = CODE.join("\n").slice(0, Math.min(shown, total));
  return (
    <div className="glass w-[340px] overflow-hidden rounded-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[11px] text-white/60">payroll.worker.ts</span>
      </div>
      <pre className="min-h-[112px] whitespace-pre-wrap px-3 py-3 font-mono text-[11px] leading-relaxed">
        {text.split("\n").map((line, i) => (
          <div key={i} className={i === text.split("\n").length - 1 ? "caret" : ""}>
            <span className="mr-3 select-none text-white/25">{i + 1}</span>
            <span className={line.startsWith("//") ? "text-white/45" : "text-[#d9ccff]"}>
              {line.split(/('[^']*')/).map((part, j) =>
                part.startsWith("'") ? (
                  <span key={j} className="text-[#ff9fd6]">
                    {part}
                  </span>
                ) : (
                  <span key={j}>{part}</span>
                )
              )}
            </span>
          </div>
        ))}
      </pre>
    </div>
  );
}

const BARS = [
  { k: "Node.js", v: 95, c: "#b9a2ff" },
  { k: "PostgreSQL", v: 90, c: "#5ee7ff" },
  { k: "Angular · Next.js", v: 88, c: "#ff7ac6" },
  { k: "AWS · Docker", v: 85, c: "#ffb86b" },
];

function SkillsPanel() {
  return (
    <div className="glass w-[230px] rounded-2xl p-4">
      <div className="flex items-center justify-between text-xs font-semibold text-white/90">
        <span>Core stack</span>
        <span className="font-normal text-white/40">self-rated</span>
      </div>
      <div className="mt-3 space-y-3">
        {BARS.map((b, i) => (
          <div key={b.k}>
            <div className="flex justify-between text-[11px] text-white/80">
              <span>{b.k}</span>
              <span>{b.v}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${b.c}, #ffffff)` }}
                initial={{ width: 0 }}
                animate={{ width: `${b.v}%` }}
                transition={{ duration: 1.2, delay: 1 + i * 0.15, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero({ onRecruiter }: { onRecruiter: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 18 });
  const my = useSpring(myRaw, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mxRaw.set(e.clientX / window.innerWidth - 0.5);
      myRaw.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mxRaw, myRaw]);

  // Scroll-linked parallax: text rises, scene recedes as you scroll away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const sceneRotate = useTransform(scrollYProgress, [0, 1], [0, -8]);

  const goOnboard = () => document.getElementById("onboard")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={ref} id="top" className="relative isolate min-h-[100svh] overflow-hidden pt-28 sm:pt-32">
      <div className="grid-bg absolute inset-0 -z-10 opacity-60" />

      <div className="mx-auto grid w-[min(1240px,94vw)] items-center gap-4 lg:grid-cols-[0.95fr_1.25fr]">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10">
          <motion.div {...fade(0.1)} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/85">
            <span className="pulse-dot h-2 w-2 rounded-full bg-cyan" />
            {profile.status} · {profile.location}
          </motion.div>

          <motion.h1 {...fade(0.2)} className="mt-6 font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">
            I build the
            <br />
            systems that
            <br />
            <span className="text-gradient">pay people.</span>
          </motion.h1>

          <motion.p {...fade(0.35)} className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Hi, I&apos;m <span className="text-ink">{profile.name}</span>, {profile.title}. I lead engineering for{" "}
            <span className="text-ink">infithra</span>, a cloud HR &amp; payroll platform for UAE companies.
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-8 flex flex-wrap items-center gap-3">
            <button onClick={goOnboard} className="btn-primary group relative overflow-hidden rounded-full px-6 py-3 font-semibold">
              <span className="relative z-10">Onboard me in 60s →</span>
              <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-500 group-hover:translate-x-0" />
            </button>
            <button onClick={onRecruiter} className="glass rounded-full px-6 py-3 font-semibold transition hover:bg-white/10">
              Just the résumé
            </button>
            <a href={withBase(profile.cv)} download className="px-2 py-3 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
              CV (PDF) ↓
            </a>
          </motion.div>

          <motion.div {...fade(0.65)} className="mt-12">
            <div className="text-xs uppercase tracking-[0.2em] text-muted">Built products at</div>
            <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-2 font-display text-xl font-bold text-white/80">
              <span>infithra</span>
              <span>HonorFX</span>
              <span>PACE · PreparEd</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scene + floating glass panels */}
        <motion.div style={{ scale: sceneScale, y: sceneY, rotate: sceneRotate }} className="relative h-[460px] sm:h-[600px]">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2 }} className="absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7d5cff]/30 blur-[90px]" />
            <DeskScene onOpen={goOnboard} />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
            <Floating className="left-0 top-6" depth={-28} mx={mx} my={my} delay={0.7}>
              <ExperiencePanel />
            </Floating>
            <Floating className="right-0 top-20" depth={-40} mx={mx} my={my} delay={0.9}>
              <SkillsPanel />
            </Floating>
            <Floating className="bottom-6 left-2" depth={34} mx={mx} my={my} delay={1.1}>
              <CodePanel />
            </Floating>
            <Floating className="bottom-16 right-6" depth={50} mx={mx} my={my} delay={1.3}>
              <div className="glass grid h-20 w-20 place-items-center rounded-2xl font-mono text-2xl font-bold text-[#d9ccff]">{"</>"}</div>
            </Floating>
          </div>

          <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-[11px] text-muted backdrop-blur md:hidden">
            drag to look around · tap a monitor
          </div>
        </motion.div>
      </div>

    </section>
  );
}
