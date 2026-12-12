"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { education, evidence, hiringProfiles, profile, roles, systemNodes, type SystemNode } from "@/data/profile";
import { withBase } from "@/lib/base";
import { SectionHead } from "./Reveal";

const STEPS = ["Identity", "Verify employment", "Skills match", "Systems tour", "Offer letter"];

export default function Onboarding({ hiringId, setHiringId }: { hiringId: string; setHiringId: (id: string) => void }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(Math.max(0, Math.min(STEPS.length - 1, n)));
  };

  return (
    <section id="onboard" className="relative mx-auto w-[min(1180px,94vw)] py-16 sm:py-20">
      <SectionHead
        kicker="03 · Onboard me"
        title={<>You onboard people every day. Try it on me.</>}
        sub="Five quick steps, about 60 seconds. Each one answers a question recruiters usually ask."
      />

      <div
        className="rounded-[28px] border border-line bg-bg-2/80 p-4 sm:p-6"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(step + 1);
          if (e.key === "ArrowLeft") go(step - 1);
        }}
      >
        {/* Stepper */}
        <div className="relative mb-6">
          <div className="absolute left-0 right-0 top-[18px] h-px bg-line" />
          <motion.div
            className="absolute left-0 top-[18px] h-px bg-gradient-to-r from-cyan to-lime"
            animate={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
          <ol className="relative grid grid-cols-5 gap-1">
            {STEPS.map((s, i) => (
              <li key={s} className="flex flex-col items-center">
                <button
                  onClick={() => go(i)}
                  className={`grid h-9 w-9 place-items-center rounded-full border font-mono text-xs transition ${
                    i < step ? "border-lime bg-lime text-black" : i === step ? "border-lime bg-bg text-lime shadow-[0_0_24px_rgba(185,162,255,0.4)]" : "border-line bg-bg text-muted"
                  }`}
                  aria-current={i === step ? "step" : undefined}
                >
                  {i < step ? "✓" : i + 1}
                </button>
                <span className={`mt-2 hidden text-center text-xs sm:block ${i === step ? "text-ink" : "text-muted"}`}>{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative min-h-[460px] overflow-hidden rounded-2xl border border-line bg-bg p-5 sm:p-8">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {step === 0 && <Identity />}
              {step === 1 && <Employment />}
              {step === 2 && <SkillsMatch hiringId={hiringId} setHiringId={setHiringId} />}
              {step === 3 && <SystemsTour />}
              {step === 4 && <Offer hiringId={hiringId} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button onClick={() => go(step - 1)} disabled={step === 0} className="rounded-xl border border-line px-4 py-2 text-sm transition enabled:hover:bg-white/5 disabled:opacity-30">
            ← Back
          </button>
          <span className="hidden font-mono text-xs text-muted sm:block">Tip: use ← → keys</span>
          {step < STEPS.length - 1 ? (
            <button onClick={() => go(step + 1)} className="rounded-xl bg-lime px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110">
              Next: {STEPS[step + 1]} →
            </button>
          ) : (
            <a href="#contact" className="rounded-xl bg-lime px-5 py-2 text-sm font-semibold text-black">
              Finish →
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function StepTitle({ n, title, sub }: { n: number; title: string; sub: string }) {
  return (
    <div className="mb-6">
      <div className="font-mono text-xs uppercase tracking-widest text-lime">Step {n} of 5</div>
      <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{title}</h3>
      <p className="mt-1 text-muted">{sub}</p>
    </div>
  );
}

/* ---------- Step 1: flip ID badge ---------- */
function Identity() {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="grid items-center gap-8 md:grid-cols-[340px_1fr]">
      <div className="[perspective:1200px]">
        <motion.button
          onClick={() => setFlipped((f) => !f)}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[420px] w-full [transform-style:preserve-3d]"
          aria-label="Flip employee badge"
        >
          {/* front */}
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#14182a] via-[#0d1020] to-[#0a0c14] p-6 text-left [backface-visibility:hidden]">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
              <span>Employee badge</span>
              <span>ID · 2026-AA-01</span>
            </div>
            <div className="mx-auto mt-8 grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-lime to-cyan p-[3px]">
              <div className="grid h-full w-full place-items-center rounded-full bg-bg font-display text-4xl font-extrabold">
                <span className="text-gradient">{profile.initials}</span>
              </div>
            </div>
            <div className="mt-6 text-center font-display text-2xl font-bold">{profile.name}</div>
            <div className="mt-1 text-center text-sm text-lime">{profile.title}</div>
            <div className="mt-1 text-center text-xs text-muted">{profile.location}</div>
            <div className="mt-auto flex items-end justify-between">
              <div className="flex gap-[3px]">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span key={i} className="w-[3px] bg-white/70" style={{ height: 14 + ((i * 7) % 18) }} />
                ))}
              </div>
              <span className="font-mono text-[10px] text-muted">tap to flip ↻</span>
            </div>
          </div>
          {/* back */}
          <div className="absolute inset-0 flex flex-col rounded-3xl border border-white/15 bg-[#0d1020] p-6 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Badge · back</div>
            <dl className="mt-5 space-y-3 text-sm">
              {[
                ["Experience", "6+ years, since Jul 2020"],
                ["Current", "infithra (KPI), Senior Lead"],
                ["Base", profile.location],
                ["Languages", profile.languages.join(", ")],
                ["Licence", "UAE Driving License"],
                ["Education", education[0].degree + ", KTU"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <span className="mt-auto font-mono text-[10px] text-muted">tap to flip back ↻</span>
          </div>
        </motion.button>
      </div>
      <div>
        <StepTitle n={1} title="Who you're onboarding" sub="Flip the badge for the quick facts." />
        <p className="text-lg leading-relaxed text-ink/90">{profile.summary}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-line bg-white/[0.02] p-4">
              <div className="font-display text-3xl font-bold text-lime">{s.value}</div>
              <div className="mt-1 text-xs text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Step 2: verify employment with stamps ---------- */
function Employment() {
  const [verified, setVerified] = useState<string[]>([]);
  const [scanning, setScanning] = useState<string | null>(null);
  const verify = (id: string) => {
    if (verified.includes(id) || scanning) return;
    setScanning(id);
    setTimeout(() => {
      setVerified((v) => [...v, id]);
      setScanning(null);
    }, 900);
  };
  const verifyAll = async () => {
    for (const r of roles) {
      if (verified.includes(r.id)) continue;
      setScanning(r.id);
      await new Promise((res) => setTimeout(res, 550));
      setVerified((v) => [...v, r.id]);
    }
    setScanning(null);
  };
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <StepTitle n={2} title="Employment verification" sub="Click a role to run its background check and open the details." />
        <div className="mb-6 flex items-center gap-3">
          <span className="font-mono text-sm text-muted">
            {verified.length}/{roles.length} verified
          </span>
          <button onClick={verifyAll} className="rounded-xl border border-lime/50 px-4 py-2 text-sm text-lime transition hover:bg-lime/10">
            Verify all
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {roles.map((r) => {
          const ok = verified.includes(r.id);
          const scan = scanning === r.id;
          return (
            <div key={r.id} className={`relative overflow-hidden rounded-2xl border transition ${ok ? "border-lime/30 bg-lime/[0.03]" : "border-line bg-white/[0.02]"}`}>
              {scan && (
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan/25 to-transparent"
                />
              )}
              <button onClick={() => verify(r.id)} className="flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left">
                <div>
                  <div className="font-semibold">
                    {r.title} <span className="text-muted">· {r.company}</span>
                  </div>
                  <div className="mt-0.5 text-sm text-muted">
                    {r.period} · {r.location}
                  </div>
                </div>
                <AnimatePresence>
                  {ok ? (
                    <motion.span
                      initial={{ scale: 2.2, opacity: 0, rotate: -25 }}
                      animate={{ scale: 1, opacity: 1, rotate: -8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 14 }}
                      className="rounded-md border-2 border-lime px-2.5 py-0.5 font-mono text-sm font-bold tracking-widest text-lime"
                    >
                      VERIFIED
                    </motion.span>
                  ) : (
                    <span className="font-mono text-xs text-muted">{scan ? "checking…" : "click to verify"}</span>
                  )}
                </AnimatePresence>
              </button>
              <AnimatePresence>
                {ok && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="overflow-hidden">
                    <div className="border-t border-line px-4 pb-4 pt-3">
                      <p className="text-sm text-ink/80">{r.oneLiner}</p>
                      <ul className="mt-3 space-y-1.5 text-sm text-muted">
                        {r.bullets.map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="text-lime">›</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Step 3: skills match ring ---------- */
function SkillsMatch({ hiringId, setHiringId }: { hiringId: string; setHiringId: (id: string) => void }) {
  const hp = hiringProfiles.find((h) => h.id === hiringId) ?? hiringProfiles[0];
  const total = hp.required.length + hp.gaps.length;
  const pct = Math.round((hp.required.length / total) * 100);
  const R = 70;
  const C = 2 * Math.PI * R;
  return (
    <div>
      <StepTitle n={3} title="Skills match" sub="Pick the role you're hiring for. Every match links to where I used it." />
      <div className="mb-6 flex flex-wrap gap-2">
        {hiringProfiles.map((h) => (
          <button
            key={h.id}
            onClick={() => setHiringId(h.id)}
            className={`rounded-full border px-4 py-2 text-sm transition ${h.id === hp.id ? "border-lime bg-lime text-black" : "border-line hover:border-white/30"}`}
          >
            {h.label}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-8 md:grid-cols-[220px_1fr]">
        <div className="relative mx-auto h-[200px] w-[200px]">
          <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90">
            <circle cx="90" cy="90" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="12" fill="none" />
            <motion.circle
              key={hp.id}
              cx="90"
              cy="90"
              r={R}
              stroke="url(#ring)"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              animate={{ strokeDashoffset: C * (1 - pct / 100) }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="ring" x1="0" x2="1">
                <stop offset="0%" stopColor="#4fd1ff" />
                <stop offset="100%" stopColor="#b9a2ff" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <motion.div key={hp.id} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-5xl font-extrabold">
                {pct}%
              </motion.div>
              <div className="text-xs text-muted">match</div>
            </div>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {hp.required.map((s, i) => (
            <motion.div
              key={hp.id + s}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="rounded-xl border border-line bg-white/[0.02] p-3"
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-lime text-[11px] text-black">✓</span>
                {s}
              </div>
              <div className="mt-1 pl-7 text-xs text-muted">{evidence[s]}</div>
            </motion.div>
          ))}
          {hp.gaps.map((g) => (
            <div key={g} className="rounded-xl border border-dashed border-line p-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-muted">
                <span className="grid h-5 w-5 place-items-center rounded-full border border-line text-[11px]">–</span>
                {g}
              </div>
              <div className="mt-1 pl-7 text-xs text-muted">Not used in production yet. Happy to ramp up.</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Step 4: systems tour ---------- */
const TIERS: SystemNode["tier"][] = ["Clients", "Edge", "Services", "Data & infra"];
const TIER_COLOR: Record<SystemNode["tier"], string> = { Clients: "#4fd1ff", Edge: "#b9a2ff", Services: "#eef0f6", "Data & infra": "#ff7a59" };

function SystemsTour() {
  const [sel, setSel] = useState<SystemNode>(systemNodes.find((n) => n.id === "payroll")!);
  return (
    <div>
      <StepTitle n={4} title="Systems tour: the platform I lead" sub="Click any box to see what I built or own there. Data flows top to bottom." />
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-0">
          {TIERS.map((tier, ti) => (
            <div key={tier}>
              <div className="flex items-center gap-3">
                <span className="w-24 shrink-0 font-mono text-[10px] uppercase tracking-widest" style={{ color: TIER_COLOR[tier] }}>
                  {tier}
                </span>
                <div className="flex flex-1 flex-wrap gap-2">
                  {systemNodes
                    .filter((n) => n.tier === tier)
                    .map((n) => (
                      <motion.button
                        key={n.id}
                        whileHover={{ y: -3 }}
                        onClick={() => setSel(n)}
                        className={`rounded-xl border px-3 py-2 text-sm transition ${sel.id === n.id ? "bg-white/10" : "bg-white/[0.02] hover:bg-white/5"}`}
                        style={{
                          borderColor: sel.id === n.id ? TIER_COLOR[tier] : "rgba(255,255,255,0.08)",
                          boxShadow: sel.id === n.id ? `0 0 24px ${TIER_COLOR[tier]}55` : undefined,
                        }}
                      >
                        {n.label}
                      </motion.button>
                    ))}
                </div>
              </div>
              {ti < TIERS.length - 1 && (
                <svg className="ml-[7.5rem] block h-8 w-[calc(100%-7.5rem)]" preserveAspectRatio="none" viewBox="0 0 400 32">
                  {[40, 140, 240, 340].map((x) => (
                    <line key={x} x1={x} y1="0" x2={x} y2="32" stroke={TIER_COLOR[TIERS[ti + 1]]} strokeOpacity="0.5" strokeWidth="1.5" className="flow-line" />
                  ))}
                </svg>
              )}
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={sel.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border p-5"
            style={{ borderColor: `${TIER_COLOR[sel.tier]}55`, background: `${TIER_COLOR[sel.tier]}0d` }}
          >
            <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: TIER_COLOR[sel.tier] }}>
              {sel.tier}
            </div>
            <div className="mt-2 font-display text-xl font-bold">{sel.label}</div>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{sel.did}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Step 5: offer letter with animated signature ---------- */
function Offer({ hiringId }: { hiringId: string }) {
  const [signed, setSigned] = useState(false);
  const hp = hiringProfiles.find((h) => h.id === hiringId) ?? hiringProfiles[0];
  const subject = encodeURIComponent(`Opportunity: ${hp.label}`);
  const body = encodeURIComponent(`Hi Amanulla,\n\nI went through your portfolio and would like to talk about a ${hp.label} role.\n\n`);
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_280px]">
      <div className="relative rounded-2xl bg-[#f4f1e8] p-6 text-[#16161a] shadow-[0_30px_80px_-20px_rgba(185,162,255,0.25)] sm:p-8">
        <div className="flex items-center justify-between border-b border-black/10 pb-4">
          <span className="font-display text-lg font-extrabold">Offer of employment</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-black/50">Draft · for your review</span>
        </div>
        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
          {[
            ["Candidate", profile.name],
            ["Position", hp.label],
            ["Location", profile.location],
            ["Strengths", "Architecture, Node.js, team leadership"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-black/50">{k}</dt>
              <dd className="mt-0.5 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm leading-relaxed text-black/70">
          We are pleased to offer {profile.name.split(" ")[0]} the role above. Start date and terms to be agreed in a first call.
        </p>
        <div className="mt-8 flex items-end justify-between gap-4">
          <div className="w-56">
            <svg viewBox="0 0 220 60" className="h-14 w-full">
              {signed && (
                <motion.path
                  d="M5 40 C 25 5, 40 55, 55 28 S 80 10, 92 36 S 115 50, 128 22 S 150 18, 160 38 S 190 30, 215 20"
                  fill="none"
                  stroke="#16161a"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
              )}
            </svg>
            <div className="border-t border-black/30 pt-1 font-mono text-[10px] uppercase tracking-widest text-black/50">Hiring manager</div>
          </div>
          {!signed ? (
            <button onClick={() => setSigned(true)} className="rounded-xl bg-[#16161a] px-5 py-3 text-sm font-semibold text-[#b9a2ff] transition hover:scale-[1.03]">
              Sign the offer ✍︎
            </button>
          ) : (
            <motion.span initial={{ scale: 2, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -10 }} className="rounded-md border-2 border-[#ff7a59] px-3 py-1 font-mono text-sm font-bold tracking-widest text-[#ff7a59]">
              SIGNED
            </motion.span>
          )}
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <StepTitle n={5} title={signed ? "Great, let's talk." : "Make it official"} sub={signed ? "Pick how you'd like to reach me." : "Sign the draft, then pick how to get in touch."} />
        <AnimatePresence>
          {signed && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2">
              <a href={`mailto:${profile.email}?subject=${subject}&body=${body}`} className="rounded-xl bg-lime px-4 py-3 text-center text-sm font-semibold text-black">
                Email me about this role
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-xl border border-line px-4 py-3 text-center text-sm hover:bg-white/5">
                Message on LinkedIn
              </a>
              <a href={withBase(profile.cv)} download className="rounded-xl border border-line px-4 py-3 text-center text-sm hover:bg-white/5">
                Download CV (PDF)
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
