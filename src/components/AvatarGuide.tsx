"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { withBase } from "@/lib/base";
import Avatar from "./Avatar";

// What the mini avatar says while each section is on screen.
const TIPS: Record<string, string> = {
  meet: "That's me, bigger. Ask me something!",
  about: "Here's the 10-second version of my career.",
  onboard: "Try 'Verify all'. The stamps are satisfying.",
  skills: "Grab a skill and throw it. Click one for proof.",
  work: "Open a case file to see the problem and the fix.",
  contact: "Let's talk. Email is the fastest way to reach me.",
};

export default function AvatarGuide({ onRecruiter }: { onRecruiter: () => void }) {
  const [section, setSection] = useState("");
  const [open, setOpen] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const ids = ["top", ...Object.keys(TIPS)];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) {
          setSection(vis.target.id === "top" ? "" : vis.target.id);
          setOpen(true);
        }
      },
      { threshold: [0.3, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Hidden in the hero (it has its own CTA) and in "Meet me" (big avatar is on screen).
  const show = !hidden && section !== "" && section !== "meet";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.8 }}
          className="fixed bottom-4 left-4 z-[55] flex items-end gap-2 print:hidden"
        >
          <motion.button
            onClick={() => setOpen((o) => !o)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="relative shrink-0 rounded-full drop-shadow-[0_10px_30px_rgba(185,162,255,0.5)]"
            aria-label="Toggle Amanulla's guide"
          >
            <Avatar size={76} />
          </motion.button>
          <AnimatePresence mode="wait">
            {open && (
              <motion.div
                key={section}
                initial={{ opacity: 0, x: -10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -10 }}
                className="glass mb-3 hidden max-w-[260px] rounded-2xl rounded-bl-md p-3 text-sm sm:block"
              >
                <p className="leading-snug text-ink">{TIPS[section]}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <button onClick={onRecruiter} className="btn-primary rounded-full px-3 py-1 text-xs font-semibold">
                    Résumé
                  </button>
                  <a href={withBase(profile.cv)} download className="rounded-full border border-white/20 px-3 py-1 text-xs hover:bg-white/10">
                    CV ↓
                  </a>
                  <button onClick={() => setHidden(true)} className="rounded-full px-2 py-1 text-xs text-muted hover:text-ink" aria-label="Hide guide">
                    hide
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
