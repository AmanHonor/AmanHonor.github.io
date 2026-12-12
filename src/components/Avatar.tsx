"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

/*
  Interactive "AA" monogram avatar (no face).
  - tilts in 3D toward the cursor, with a light sheen that follows it
  - rotating gradient ring
  - waves (👋) and zooms slightly on hover, or when `wave` is true
  - shows sound-wave bars and a pulsing glow while `talking` is true
*/
export default function Avatar({
  size = 240,
  talking = false,
  wave: waveProp = false,
  ring = true,
  className = "",
}: {
  size?: number;
  talking?: boolean;
  wave?: boolean;
  ring?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const wave = waveProp || hover;
  const small = size < 120;

  const lx = useMotionValue(0);
  const ly = useMotionValue(0);
  const sx = useSpring(lx, { stiffness: 120, damping: 16 });
  const sy = useSpring(ly, { stiffness: 120, damping: 16 });
  const rotateY = useTransform(sx, [-1, 1], [-16, 16]);
  const rotateX = useTransform(sy, [-1, 1], [12, -12]);
  const sheenX = useTransform(sx, [-1, 1], ["20%", "80%"]);
  const sheenY = useTransform(sy, [-1, 1], ["15%", "75%"]);
  const sheen = useTransform([sheenX, sheenY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.28), transparent 45%)`);

  // Track the cursor anywhere on the page.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      lx.set(Math.max(-1, Math.min(1, dx)));
      ly.set(Math.max(-1, Math.min(1, dy)));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [lx, ly]);

  return (
    <div
      ref={ref}
      className={`relative select-none [perspective:900px] ${className}`}
      style={{ width: size, height: size }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {/* pulsing glow while talking */}
      <motion.div
        className="absolute -inset-3 rounded-full bg-gradient-to-br from-[#b9a2ff] via-[#ff7ac6] to-[#5ee7ff] blur-2xl"
        animate={{ opacity: talking ? [0.35, 0.75, 0.35] : hover ? 0.55 : 0.3, scale: talking ? [1, 1.06, 1] : 1 }}
        transition={{ duration: 1, repeat: talking ? Infinity : 0 }}
      />

      {/* rotating gradient ring */}
      {ring && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: "conic-gradient(from 0deg, #b9a2ff, #ff7ac6, #5ee7ff, #ffb86b, #b9a2ff)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* the monogram, tilting toward the cursor */}
      <motion.div
        className="absolute grid place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#2e2266,#120d2e_70%)]"
        style={{ inset: ring ? (small ? 3 : 6) : 0, rotateX, rotateY, transformStyle: "preserve-3d" }}
        role="img"
        aria-label={`${profile.name} monogram`}
      >
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
        <motion.span
          className="text-gradient relative font-display font-extrabold leading-none tracking-tight"
          style={{ fontSize: size * 0.4, translateZ: 30 }}
          animate={{ scale: hover ? 1.1 : 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 14 }}
        >
          {profile.initials}
        </motion.span>
        {!small && (
          <span className="absolute bottom-[22%] font-mono uppercase tracking-[0.3em] text-white/50" style={{ fontSize: Math.max(9, size * 0.035) }}>
            Senior Lead
          </span>
        )}
        <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: sheen }} />
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(18,13,46,0.55)]" />
      </motion.div>

      {/* online dot */}
      {!small && (
        <span className="absolute bottom-[9%] left-[9%] h-4 w-4 rounded-full border-[3px] border-[#120d2e] bg-cyan pulse-dot" />
      )}

      {/* wave */}
      <AnimatePresence>
        {wave && (
          <motion.span
            key="wave"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: [0, 20, -10, 20, -5, 0] }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ rotate: { duration: 1.1, repeat: Infinity, repeatDelay: 0.4 }, scale: { type: "spring", stiffness: 300, damping: 15 } }}
            className="glass absolute -right-1 top-[6%] grid place-items-center rounded-full"
            style={{ width: small ? 26 : 56, height: small ? 26 : 56, fontSize: small ? 14 : 28, originX: 0.7, originY: 0.8 }}
          >
            👋
          </motion.span>
        )}
      </AnimatePresence>

      {/* sound-wave bars while talking */}
      <AnimatePresence>
        {talking && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="glass absolute -bottom-2 left-1/2 flex h-9 -translate-x-1/2 items-center gap-1 rounded-full px-3"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                className="w-1 rounded-full bg-gradient-to-t from-[#b9a2ff] to-[#ff7ac6]"
                animate={{ height: [6, 18, 8, 22, 6] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
