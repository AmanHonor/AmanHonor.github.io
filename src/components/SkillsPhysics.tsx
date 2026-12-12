"use client";

import Matter from "matter-js";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { evidence } from "@/data/profile";
import { SectionHead } from "./Reveal";

const GROUP: Record<string, string> = {
  "Node.js": "#b9a2ff", TypeScript: "#b9a2ff", "Express.js": "#b9a2ff", Microservices: "#b9a2ff", "REST APIs": "#b9a2ff", BullMQ: "#b9a2ff", Integrations: "#b9a2ff",
  PostgreSQL: "#ff7a59", Redis: "#ff7a59", MySQL: "#ff7a59", "Performance tuning": "#ff7a59",
  AWS: "#4fd1ff", Docker: "#4fd1ff", "CI/CD": "#4fd1ff", Jest: "#4fd1ff",
  Angular: "#7cf0b0", "Next.js": "#7cf0b0", React: "#7cf0b0", "Vue.js": "#7cf0b0", Laravel: "#7cf0b0", PHP: "#7cf0b0",
  "System design": "#ffd166", "Code review": "#ffd166", Mentoring: "#ffd166", Hiring: "#ffd166",
  RAG: "#5eead4", "LLM integration": "#5eead4",
};
const SKILLS = Object.keys(evidence);

export default function SkillsPhysics() {
  const box = useRef<HTMLDivElement>(null);
  const pills = useRef<(HTMLDivElement | null)[]>([]);
  const inView = useInView(box, { once: true, margin: "-120px" });
  const [picked, setPicked] = useState<string | null>("Node.js");
  const engineRef = useRef<Matter.Engine | null>(null);

  useEffect(() => {
    if (!inView || !box.current) return;
    const el = box.current;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const engine = Matter.Engine.create({ gravity: { x: 0, y: 1 } });
    engineRef.current = engine;
    const wall = { isStatic: true, render: { visible: false } };
    Matter.Composite.add(engine.world, [
      Matter.Bodies.rectangle(W / 2, H + 30, W * 2, 60, wall),
      Matter.Bodies.rectangle(-30, H / 2, 60, H * 3, wall),
      Matter.Bodies.rectangle(W + 30, H / 2, 60, H * 3, wall),
    ]);

    const bodies = SKILLS.map((s, i) => {
      const node = pills.current[i]!;
      const w = node.offsetWidth;
      const h = node.offsetHeight;
      const body = Matter.Bodies.rectangle(40 + Math.random() * (W - 80), -60 - i * 45, w, h, {
        chamfer: { radius: h / 2 },
        restitution: 0.5,
        friction: 0.1,
        angle: (Math.random() - 0.5) * 0.6,
      });
      return { body, node, w, h };
    });
    Matter.Composite.add(engine.world, bodies.map((b) => b.body));

    const mouse = Matter.Mouse.create(el);
    // Let the page scroll normally over the pit.
    const m = mouse as unknown as { mousewheel: EventListener; element: HTMLElement };
    m.element.removeEventListener("wheel", m.mousewheel);
    m.element.removeEventListener("mousewheel", m.mousewheel);
    m.element.removeEventListener("DOMMouseScroll", m.mousewheel);
    const mc = Matter.MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } });
    Matter.Composite.add(engine.world, mc);

    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      Matter.Engine.update(engine, Math.min(t - last, 32));
      last = t;
      for (const { body, node, w, h } of bodies) {
        // Keep labels readable: never let a pill tip past ~35 degrees.
        const max = 0.6;
        if (Math.abs(body.angle) > max) {
          Matter.Body.setAngle(body, Math.sign(body.angle) * max);
          Matter.Body.setAngularVelocity(body, body.angularVelocity * -0.3);
        }
        node.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      Matter.Engine.clear(engine);
      Matter.Composite.clear(engine.world, false);
    };
  }, [inView]);

  const shake = () => {
    const e = engineRef.current;
    if (!e) return;
    Matter.Composite.allBodies(e.world)
      .filter((b) => !b.isStatic)
      .forEach((b) => Matter.Body.setVelocity(b, { x: (Math.random() - 0.5) * 18, y: -12 - Math.random() * 10 }));
  };

  // Distinguish a click from a drag.
  const down = useRef({ x: 0, y: 0 });

  return (
    <section id="skills" className="mx-auto w-[min(1180px,94vw)] py-16 sm:py-20">
      <SectionHead kicker="04 · Skills" title={<>Every skill comes with proof.</>} sub="Grab them, throw them around, click any one to see where I used it in production." />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div ref={box} className="relative h-[460px] cursor-grab touch-pan-y overflow-hidden rounded-3xl border border-line bg-bg-2 active:cursor-grabbing">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
          {SKILLS.map((s, i) => (
            <div
              key={s}
              ref={(n) => {
                pills.current[i] = n;
              }}
              onPointerDown={(e) => (down.current = { x: e.clientX, y: e.clientY })}
              onPointerUp={(e) => {
                if (Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y) < 6) setPicked(s);
              }}
              className="absolute left-0 top-0 select-none whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold will-change-transform"
              style={{
                transform: "translate(-999px,-999px)",
                borderColor: `${GROUP[s]}66`,
                background: picked === s ? GROUP[s] : `${GROUP[s]}14`,
                color: picked === s ? "#000" : GROUP[s],
              }}
            >
              {s}
            </div>
          ))}
          <button onClick={shake} className="absolute right-3 top-3 z-10 rounded-lg border border-line bg-black/60 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur hover:text-ink">
            shake ↯
          </button>
        </div>
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {picked && (
              <motion.div
                key={picked}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl border p-6"
                style={{ borderColor: `${GROUP[picked]}55`, background: `${GROUP[picked]}0f` }}
              >
                <div className="font-mono text-xs uppercase tracking-widest text-muted">Proof of skill</div>
                <div className="mt-2 font-display text-3xl font-bold" style={{ color: GROUP[picked] }}>
                  {picked}
                </div>
                <p className="mt-3 text-ink/85">{evidence[picked]}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="rounded-3xl border border-line bg-bg-2 p-6 text-sm text-muted">
            <div className="mb-3 font-mono text-xs uppercase tracking-widest">Legend</div>
            {[
              ["#b9a2ff", "Backend"],
              ["#ff7a59", "Data"],
              ["#4fd1ff", "Cloud, DevOps & testing"],
              ["#7cf0b0", "Frontend & PHP"],
              ["#ffd166", "Leadership"],
              ["#5eead4", "AI"],
            ].map(([c, l]) => (
              <div key={l} className="flex items-center gap-2 py-0.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
