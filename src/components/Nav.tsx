"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";

const links = [
  { href: "#meet", label: "Meet me" },
  { href: "#about", label: "About" },
  { href: "#onboard", label: "Onboard me" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ onRecruiter, onPalette }: { onRecruiter: () => void; onPalette: () => void }) {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-3 z-50 mx-auto flex w-[min(1180px,94vw)] items-center justify-between rounded-2xl px-3 py-2 glass"
    >
      <a href="#top" className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl btn-primary font-display text-sm font-extrabold">{profile.initials}</span>
        <span className="hidden text-sm font-semibold sm:block">{profile.name}</span>
      </a>
      <nav className="hidden items-center gap-1 md:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="rounded-lg px-3 py-1.5 text-sm text-muted transition hover:bg-white/5 hover:text-ink">
            {l.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <button
          onClick={onPalette}
          className="hidden items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 font-mono text-xs text-muted transition hover:text-ink sm:flex"
          aria-label="Open command menu"
        >
          <kbd>⌘</kbd>K
        </button>
        <button
          onClick={onRecruiter}
          className="btn-primary rounded-full px-4 py-1.5 text-sm font-semibold transition hover:brightness-110"
        >
          Recruiter mode
        </button>
      </div>
    </motion.header>
  );
}
