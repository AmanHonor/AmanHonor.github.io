"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import Avatar from "./Avatar";
import { Reveal } from "./Reveal";

type Msg = { from: "me" | "you"; text: string };

const QA: { q: string; a: string }[] = [
  {
    q: "What do you do right now?",
    a: "I'm the Senior Lead Full Stack Engineer at infithra, a cloud HR and payroll platform for UAE companies. I own the backend architecture (five Node.js services on PostgreSQL, Redis and AWS) and lead the team that ships it.",
  },
  {
    q: "What's your strongest stack?",
    a: "Node.js and TypeScript on PostgreSQL and Redis, with BullMQ for heavy jobs, on AWS with Docker and CI/CD. On the frontend: Angular and Next.js. Before that, four years of Laravel and Vue.js.",
  },
  {
    q: "Why should we hire you?",
    a: "I've built and now lead a production payroll platform, where mistakes cost real salaries. I care about clean data models, code reviews and shipping without breaking production. I went from developer to lead in under two years.",
  },
  {
    q: "Do you work with AI?",
    a: "Yes. I'm adding RAG pipelines and locally hosted LLMs on Ollama to infithra as real product features, not demos.",
  },
  {
    q: "How do I reach you?",
    a: `Email is fastest: ${profile.email}. You can also message me on LinkedIn or download my CV from this page.`,
  },
];

export default function MeetMe() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "me", text: "Hi! I'm Amanulla 👋 Tap a question and I'll answer it." },
  ]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const ask = (q: string, a: string) => {
    if (typing) return;
    setAsked((x) => [...x, q]);
    setMsgs((m) => [...m, { from: "you", text: q }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "me", text: a }]);
    }, 700 + Math.min(a.length * 8, 1600));
  };

  return (
    <section id="meet" className="mx-auto w-[min(1180px,94vw)] py-16 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative mx-auto">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-[#b9a2ff]/40 via-[#ff7ac6]/30 to-[#5ee7ff]/30 blur-[70px]" />
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <Avatar size={320} talking={typing} />
          </motion.div>
          <div className="glass absolute -right-2 top-8 rounded-2xl px-3 py-2 text-xs font-semibold sm:-right-8">
            🧭 I tilt toward your cursor
          </div>
          <div className="glass absolute -left-2 -bottom-2 rounded-2xl px-3 py-2 text-xs font-semibold sm:-left-10">
            hover me to say hi 👋
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-lime">01 · Meet me</div>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Ask me <span className="text-gradient">anything.</span>
          </h2>
          <p className="mt-3 text-lg text-muted">The questions recruiters ask first, answered by me.</p>

          <div className="glass mt-6 rounded-3xl p-4">
            <div ref={box} className="h-[280px] space-y-3 overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {msgs.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.from === "you" ? "btn-primary rounded-br-md font-medium" : "rounded-bl-md bg-white/10 text-ink"
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
                {typing && (
                  <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-1.5 px-2 py-2">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-2 w-2 rounded-full bg-lime"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
              {QA.map((x) => (
                <button
                  key={x.q}
                  onClick={() => ask(x.q, x.a)}
                  disabled={typing}
                  className={`rounded-full border px-3 py-1.5 text-xs transition disabled:opacity-50 ${
                    asked.includes(x.q) ? "border-white/10 text-muted" : "border-lime/50 text-ink hover:bg-lime/15"
                  }`}
                >
                  {x.q}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
