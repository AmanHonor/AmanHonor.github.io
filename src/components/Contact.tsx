"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { withBase } from "@/lib/base";
import { Reveal } from "./Reveal";

export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return { copied, copy };
}

export function Toast({ show, text }: { show: boolean; text: string }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-xl bg-lime px-4 py-2.5 text-sm font-semibold text-black shadow-2xl"
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Contact() {
  const { copied, copy } = useCopyEmail();
  return (
    <section id="contact" className="relative mx-auto w-[min(1180px,94vw)] pb-16 pt-16 sm:pt-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] border border-line bg-bg-2 px-6 py-16 text-center sm:px-12">
          <div className="absolute left-1/2 top-0 h-72 w-[680px] -translate-x-1/2 rounded-full bg-lime/15 blur-[110px]" />
          <div className="relative">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-lime">06 · Contact</div>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              Hiring a lead who ships <span className="text-gradient">and grows the team?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">Email is the fastest way to reach me. CV and LinkedIn are one click away.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <button onClick={copy} className="btn-primary rounded-xl px-6 py-3.5 font-semibold transition hover:brightness-110">
                {profile.email} · copy
              </button>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-xl border border-line px-6 py-3.5 font-semibold hover:bg-white/5">
                LinkedIn ↗
              </a>
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-xl border border-line px-6 py-3.5 font-semibold hover:bg-white/5">
                  GitHub ↗
                </a>
              )}
              <a href={withBase(profile.cv)} download className="rounded-xl border border-line px-6 py-3.5 font-semibold hover:bg-white/5">
                CV (PDF) ↓
              </a>
            </div>
          </div>
        </div>
      </Reveal>
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <span>Built with Next.js, Three.js, Matter.js and Motion</span>
      </footer>
      <Toast show={copied} text="Email copied to clipboard" />
    </section>
  );
}
