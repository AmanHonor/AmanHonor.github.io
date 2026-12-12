"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { profile } from "@/data/profile";
import { withBase } from "@/lib/base";

type Cmd = { id: string; label: string; hint: string; run: () => void };

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  onRecruiter: () => void;
  onCopy: () => void;
};

export default function CommandPalette({ open, setOpen, onRecruiter, onCopy }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[75] bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
          {/* Mounted only while open, so the search box starts empty every time. */}
          <PaletteBody setOpen={setOpen} onRecruiter={onRecruiter} onCopy={onCopy} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PaletteBody({ setOpen, onRecruiter, onCopy }: Omit<Props, "open">) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);

  const cmds: Cmd[] = useMemo(() => {
    const jump = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    return [
      { id: "rec", label: "Open recruiter mode (one-page résumé)", hint: "view", run: onRecruiter },
      { id: "cv", label: "Download CV (PDF)", hint: "file", run: () => window.open(withBase(profile.cv), "_blank") },
      { id: "copy", label: `Copy email · ${profile.email}`, hint: "contact", run: onCopy },
      { id: "mail", label: "Write an email", hint: "contact", run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "li", label: "Open LinkedIn", hint: "link", run: () => window.open(profile.linkedin, "_blank") },
      { id: "onboard", label: "Start the 60-second onboarding", hint: "section", run: jump("onboard") },
      { id: "about", label: "Go to: At a glance", hint: "section", run: jump("about") },
      { id: "skills", label: "Go to: Skills playground", hint: "section", run: jump("skills") },
      { id: "work", label: "Go to: Case files", hint: "section", run: jump("work") },
      { id: "contact", label: "Go to: Contact", hint: "section", run: jump("contact") },
    ];
  }, [onRecruiter, onCopy]);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  const run = (c?: Cmd) => {
    if (!c) return;
    setOpen(false);
    setTimeout(c.run, 120);
  };

  return (
    <motion.div
      initial={{ y: -20, scale: 0.97, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      exit={{ y: -20, scale: 0.97, opacity: 0 }}
      onClick={(e) => e.stopPropagation()}
      className="mx-auto mt-[14vh] w-[min(560px,92vw)] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f17] shadow-2xl"
      role="dialog"
      aria-label="Command menu"
    >
      <input
        autoFocus
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setIdx(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") setIdx((i) => Math.min(i + 1, list.length - 1));
          if (e.key === "ArrowUp") setIdx((i) => Math.max(i - 1, 0));
          if (e.key === "Enter") run(list[idx]);
        }}
        placeholder="Type a command or search…"
        className="w-full border-b border-line bg-transparent px-5 py-4 text-ink outline-none placeholder:text-muted"
      />
      <ul className="max-h-[50vh] overflow-y-auto p-2">
        {list.map((c, i) => (
          <li key={c.id}>
            <button
              onMouseEnter={() => setIdx(i)}
              onClick={() => run(c)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${i === idx ? "bg-lime text-black" : "text-ink"}`}
            >
              {c.label}
              <span className={`font-mono text-[10px] uppercase ${i === idx ? "text-black/60" : "text-muted"}`}>{c.hint}</span>
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches</li>}
      </ul>
    </motion.div>
  );
}
