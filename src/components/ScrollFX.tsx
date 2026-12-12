"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

/* Scroll progress bar + glossy orbs and cubes that drift at different speeds as you scroll. */
export default function ScrollFX() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -900]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -1600]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -600]);
  const r1 = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const r2 = useTransform(scrollYProgress, [0, 1], [20, -180]);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[65] h-[3px] origin-left bg-gradient-to-r from-[#5ee7ff] via-[#b9a2ff] to-[#ff7ac6]"
      />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <motion.div style={{ y: y1 }} className="orb absolute left-[4%] top-[125vh] h-24 w-24 blur-[1px]" />
        <motion.div style={{ y: y2, rotate: r1 }} className="cube absolute right-[8%] top-[90vh] h-14 w-14" />
        <motion.div style={{ y: y3 }} className="orb absolute right-[22%] top-[140vh] h-12 w-12 opacity-70" />
        <motion.div style={{ y: y2, rotate: r2 }} className="cube absolute left-[14%] top-[170vh] h-10 w-10 opacity-80" />
        <motion.div style={{ y: y1 }} className="orb absolute left-[46%] top-[210vh] h-16 w-16 opacity-60" />
        <motion.div style={{ y: y3, rotate: r1 }} className="cube absolute right-[4%] top-[240vh] h-20 w-20 opacity-70" />
      </div>
    </>
  );
}
