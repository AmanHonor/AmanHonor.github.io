"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";

/*
  A developer setup built from primitives: desk with RGB strip, three monitors (code, dashboard, deploy terminal)
  with live code, gaming PC with RGB fans, laptop with a payroll dashboard,
  keyboard, mouse, mug, plant, gaming chair, and me (cartoon avatar head) waving.
*/

const PURPLE = "#7d5cff";
const PINK = "#ff7ac6";
const CYAN = "#5ee7ff";

/* ---------- live screen textures ---------- */

const CODE_LINES: [string, string][] = [
  ["#ff9fd6", "import { Queue, Worker } from 'bullmq';"],
  ["#d9ccff", ""],
  ["#5ee7ff", "export async function runPayroll(period) {"],
  ["#d9ccff", "  const employees = await db.employee.findAll();"],
  ["#d9ccff", "  for (const e of employees) {"],
  ["#ffb86b", "    await payroll.add('payslip', { e, period });"],
  ["#d9ccff", "  }"],
  ["#5ee7ff", "  return { status: 'queued' };"],
  ["#d9ccff", "}"],
  ["#d9ccff", ""],
  ["#8f86b8", "// Node.js · PostgreSQL · Redis · AWS"],
  ["#ff9fd6", "new Worker('payroll', generatePayslipPdf);"],
];

/*
  A canvas-backed texture repainted on an interval. Kept outside React so the
  texture can be updated every frame without touching component state.
*/
function createLiveScreen(w: number, h: number, ms: number, paint: (g: CanvasRenderingContext2D, frame: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  let frame = 0;
  const tick = () => {
    paint(canvas.getContext("2d")!, frame++);
    texture.needsUpdate = true;
  };
  return {
    texture,
    start() {
      tick();
      const t = setInterval(tick, ms);
      return () => clearInterval(t);
    },
  };
}

const CODE_TOTAL = CODE_LINES.reduce((n, [, l]) => n + l.length + 1, 0);

function paintCode(g: CanvasRenderingContext2D, frame: number) {
  const W = g.canvas.width;
  const H = g.canvas.height;
  const typed = (frame * 2) % (CODE_TOTAL + 60);
  g.fillStyle = "#0e0a24";
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#1b1540";
  g.fillRect(0, 0, W, 26);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(16 + i * 16, 13, 5, 0, Math.PI * 2);
    g.fill();
  });
  g.fillStyle = "#a39cc9";
  g.font = "13px monospace";
  g.fillText("payroll.service.ts", 72, 18);
  g.font = "17px monospace";
  let left = typed;
  CODE_LINES.forEach(([color, line], i) => {
    const shown = line.slice(0, Math.max(0, left));
    left -= line.length + 1;
    g.fillStyle = "#4b4377";
    g.fillText(String(i + 1).padStart(2, " "), 10, 52 + i * 26);
    g.fillStyle = color;
    g.fillText(shown, 44, 52 + i * 26);
    if (left < 0 && left > -line.length - 2 && Math.floor(frame / 7) % 2) {
      g.fillStyle = PINK;
      g.fillRect(44 + g.measureText(shown).width + 2, 38 + i * 26, 9, 18);
    }
  });
}

function paintDashboard(g: CanvasRenderingContext2D, frame: number) {
  const p = (frame * 0.8) % 130;
  const grad = g.createLinearGradient(0, 0, 480, 300);
  grad.addColorStop(0, "#1a1240");
  grad.addColorStop(1, "#0e0a24");
  g.fillStyle = grad;
  g.fillRect(0, 0, 480, 300);
  g.fillStyle = "#f3f0ff";
  g.font = "bold 22px sans-serif";
  g.fillText("infithra · Payroll run", 20, 38);
  g.fillStyle = "#a39cc9";
  g.font = "14px sans-serif";
  g.fillText(`Processing payslips… ${Math.min(100, Math.round(p))}%`, 20, 64);
  g.fillStyle = "#2a2160";
  g.fillRect(20, 76, 440, 10);
  g.fillStyle = CYAN;
  g.fillRect(20, 76, (440 * Math.min(100, p)) / 100, 10);
  [60, 90, 75, 120, 100, 140, 115].forEach((h, i) => {
    const hh = h * (0.6 + 0.4 * Math.abs(Math.sin(p / 20 + i)));
    const gg = g.createLinearGradient(0, 280 - hh, 0, 280);
    gg.addColorStop(0, PINK);
    gg.addColorStop(1, PURPLE);
    g.fillStyle = gg;
    g.fillRect(30 + i * 62, 280 - hh, 38, hh);
  });
}

const TERMINAL: [string, string][] = [
  ["#5ee7ff", "$ git push origin release/lab"],
  ["#a39cc9", "▸ GitHub Actions   lint ✓   sonar ✓"],
  ["#a39cc9", "▸ Jenkins          docker build core-hr-payroll"],
  ["#8f86b8", "  Step 7/12 : RUN npm ci --omit=dev"],
  ["#8f86b8", "  Step 12/12 : CMD [\"node\", \"server.js\"]"],
  ["#ffb86b", "  ✓ image pushed  ecr/payroll:1.42.0"],
  ["#a39cc9", "▸ Deploying to AWS …"],
  ["#7cf0b0", "✓ payroll-service healthy (5/5 services)"],
  ["#ff9fd6", "✓ Release 1.42.0 live. Zero downtime."],
];

function paintTerminal(g: CanvasRenderingContext2D, frame: number) {
  const W = g.canvas.width;
  const H = g.canvas.height;
  g.fillStyle = "#07051a";
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#151036";
  g.fillRect(0, 0, W, 26);
  g.fillStyle = "#a39cc9";
  g.font = "13px monospace";
  g.fillText("zsh — deploy", 12, 18);
  g.font = "15px monospace";
  const shown = Math.min(TERMINAL.length, Math.floor(frame / 8) % (TERMINAL.length + 6));
  TERMINAL.slice(0, shown).forEach(([c, line], i) => {
    g.fillStyle = c;
    g.fillText(line, 14, 54 + i * 26);
  });
  if (shown < TERMINAL.length) {
    const pct = (frame % 8) / 8;
    g.fillStyle = "#2a2160";
    g.fillRect(14, 48 + shown * 26, 220, 8);
    g.fillStyle = CYAN;
    g.fillRect(14, 48 + shown * 26, 220 * pct, 8);
  } else if (Math.floor(frame / 6) % 2) {
    g.fillStyle = PINK;
    g.fillRect(14, 40 + shown * 26, 9, 18);
  }
}

function useLiveScreen(w: number, h: number, ms: number, paint: (g: CanvasRenderingContext2D, frame: number) => void) {
  const [screen] = useState(() => createLiveScreen(w, h, ms, paint));
  useEffect(() => screen.start(), [screen]);
  return screen.texture;
}

/* ---------- RGB helpers ---------- */

function RgbMaterial({ offset = 0 }: { offset?: number }) {
  const ref = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    ref.current?.color.setHSL(((clock.getElapsedTime() * 0.12 + offset) % 1 + 0.65) % 1, 0.9, 0.62);
  });
  return <meshBasicMaterial ref={ref} toneMapped={false} />;
}

function Fan({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 6;
  });
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <mesh>
        <torusGeometry args={[0.16, 0.018, 12, 40]} />
        <RgbMaterial offset={position[1]} />
      </mesh>
      <group ref={ref}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]} position={[0, 0, 0]}>
            <boxGeometry args={[0.24, 0.05, 0.01]} />
            <meshStandardMaterial color="#2a2340" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- furniture & devices ---------- */

function Desk() {
  return (
    <group>
      <RoundedBox args={[3.4, 0.09, 1.35]} radius={0.03} position={[0, 1.02, 0]}>
        <meshStandardMaterial color="#231a3d" roughness={0.45} metalness={0.2} />
      </RoundedBox>
      {/* RGB strip along the front edge */}
      <mesh position={[0, 0.965, 0.676]}>
        <boxGeometry args={[3.3, 0.02, 0.01]} />
        <RgbMaterial />
      </mesh>
      {[-1.55, 1.55].map((x) => (
        <mesh key={x} position={[x, 0.5, 0]}>
          <boxGeometry args={[0.08, 1, 1.15]} />
          <meshStandardMaterial color="#17112c" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {/* desk mat */}
      <RoundedBox args={[1.9, 0.01, 0.62]} radius={0.004} position={[-0.15, 1.07, 0.3]}>
        <meshStandardMaterial color="#120d2e" />
      </RoundedBox>
    </group>
  );
}

function Monitor({ position, rotation, tex, onOpen, w = 1.25, h = 0.74 }: { position: [number, number, number]; rotation: [number, number, number]; tex: THREE.Texture; onOpen: () => void; w?: number; h?: number }) {
  const [hover, setHover] = useState(false);
  return (
    <group
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
    >
      <mesh position={[0, -0.47, -0.05]}>
        <cylinderGeometry args={[0.03, 0.03, 0.42, 12]} />
        <meshStandardMaterial color="#2d2548" metalness={0.7} roughness={0.3} />
      </mesh>
      <RoundedBox args={[0.45, 0.025, 0.28]} radius={0.01} position={[0, -0.68, -0.05]}>
        <meshStandardMaterial color="#2d2548" metalness={0.7} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[w + 0.06, h + 0.06, 0.05]} radius={0.02} position={[0, 0, -0.03]}>
        <meshStandardMaterial color="#0c0920" metalness={0.4} roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {hover && (
        <Html center position={[0, h / 2 + 0.22, 0]} distanceFactor={6} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-white/20 bg-[#120d2e]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
            The payroll platform I lead · click to onboard me
          </div>
        </Html>
      )}
    </group>
  );
}

function PcTower() {
  return (
    <group position={[1.85, 0.62, -0.05]}>
      <RoundedBox args={[0.5, 1.24, 1.0]} radius={0.03}>
        <meshStandardMaterial color="#130e28" metalness={0.5} roughness={0.35} />
      </RoundedBox>
      {/* tempered glass side */}
      <mesh position={[-0.255, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.9, 1.1]} />
        <meshPhysicalMaterial color="#6c5cff" transparent opacity={0.18} roughness={0} metalness={0.2} />
      </mesh>
      <Fan position={[-0.24, 0.3, 0.18]} />
      <Fan position={[-0.24, -0.08, 0.18]} />
      <Fan position={[-0.24, 0.12, -0.22]} />
      <pointLight position={[-0.6, 0.1, 0]} intensity={3} color={PURPLE} distance={2} />
    </group>
  );
}

function Laptop({ tex }: { tex: THREE.Texture }) {
  return (
    <group position={[1.15, 1.075, 0.28]} rotation={[0, -0.6, 0]}>
      <RoundedBox args={[0.78, 0.03, 0.52]} radius={0.01}>
        <meshStandardMaterial color="#c9c3e6" metalness={0.8} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0.017, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.66, 0.28]} />
        <meshStandardMaterial color="#2a2448" />
      </mesh>
      <group position={[0, 0.015, -0.26]} rotation={[-0.32, 0, 0]}>
        <RoundedBox args={[0.78, 0.5, 0.02]} radius={0.01} position={[0, 0.25, 0]}>
          <meshStandardMaterial color="#c9c3e6" metalness={0.8} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0.25, 0.012]}>
          <planeGeometry args={[0.72, 0.44]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Keyboard() {
  return (
    <group position={[-0.05, 1.085, 0.38]}>
      <RoundedBox args={[0.95, 0.04, 0.3]} radius={0.01}>
        <meshStandardMaterial color="#1b1438" />
      </RoundedBox>
      <mesh position={[0, 0.022, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.9, 0.25]} />
        <RgbMaterial offset={0.3} />
      </mesh>
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 13 }).map((_, c) => (
          <mesh key={`${r}-${c}`} position={[-0.42 + c * 0.07, 0.035, -0.09 + r * 0.06]}>
            <boxGeometry args={[0.055, 0.02, 0.045]} />
            <meshStandardMaterial color="#251d48" />
          </mesh>
        ))
      )}
      {/* mouse */}
      <mesh position={[0.65, 0.0, 0.02]} scale={[1, 0.55, 1.4]}>
        <sphereGeometry args={[0.06, 20, 20]} />
        <meshStandardMaterial color="#1b1438" />
      </mesh>
      <mesh position={[0.65, 0.028, -0.03]}>
        <boxGeometry args={[0.012, 0.006, 0.03]} />
        <RgbMaterial offset={0.6} />
      </mesh>
    </group>
  );
}

function Props() {
  return (
    <group>
      {/* mug */}
      <group position={[-0.95, 1.14, 0.42]}>
        <mesh>
          <cylinderGeometry args={[0.07, 0.065, 0.15, 24]} />
          <meshStandardMaterial color="#120d2e" />
        </mesh>
        <mesh position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.04, 0.012, 8, 20]} />
          <meshStandardMaterial color="#120d2e" />
        </mesh>
        <Sparkles count={8} scale={[0.15, 0.4, 0.15]} position={[0, 0.25, 0]} size={2} speed={0.6} color="#ffffff" opacity={0.6} />
      </group>
      {/* plant */}
      <group position={[-1.52, 1.07, 0.4]}>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.1, 0.08, 0.2, 16]} />
          <meshStandardMaterial color="#f3f0ff" />
        </mesh>
        {[
          [0, 0.35, 0, 0.14],
          [0.09, 0.28, 0.05, 0.1],
          [-0.08, 0.3, -0.03, 0.11],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]}>
            <icosahedronGeometry args={[r, 0]} />
            <meshStandardMaterial color="#4fcf8a" flatShading />
          </mesh>
        ))}
      </group>
      {/* desk lamp */}
      <group position={[0.45, 1.07, -0.48]}>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.03, 20]} />
          <meshStandardMaterial color="#2d2548" />
        </mesh>
        <mesh position={[0, 0.25, 0]} rotation={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.45, 8]} />
          <meshStandardMaterial color="#2d2548" />
        </mesh>
        <mesh position={[-0.08, 0.46, 0.05]} rotation={[0.5, 0, 0.5]}>
          <coneGeometry args={[0.09, 0.14, 20, 1, true]} />
          <meshStandardMaterial color={PINK} side={THREE.DoubleSide} emissive={PINK} emissiveIntensity={0.6} />
        </mesh>
        <pointLight position={[-0.1, 0.38, 0.1]} intensity={2.5} color="#ffd9b0" distance={1.6} />
      </group>
    </group>
  );
}

function GamingChair({ children }: { children?: React.ReactNode }) {
  return (
    <group>
      {/* star base + wheels */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, a, 0]}>
            <mesh position={[0.22, 0.09, 0]}>
              <boxGeometry args={[0.44, 0.04, 0.06]} />
              <meshStandardMaterial color="#1a1430" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0.43, 0.04, 0]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial color="#0b0818" />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 0.42, 12]} />
        <meshStandardMaterial color="#3a3458" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* seat */}
      <RoundedBox args={[0.62, 0.14, 0.6]} radius={0.06} position={[0, 0.56, 0]}>
        <meshStandardMaterial color="#1c1436" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.635, 0]}>
        <boxGeometry args={[0.2, 0.01, 0.56]} />
        <meshStandardMaterial color={PURPLE} />
      </mesh>
      {/* backrest with wings and headrest */}
      <group position={[0, 1.05, -0.3]} rotation={[-0.14, 0, 0]}>
        <RoundedBox args={[0.6, 0.95, 0.13]} radius={0.06}>
          <meshStandardMaterial color="#1c1436" roughness={0.6} />
        </RoundedBox>
        <mesh position={[0, 0, 0.068]}>
          <boxGeometry args={[0.16, 0.85, 0.01]} />
          <meshStandardMaterial color={PURPLE} />
        </mesh>
        {[-0.21, 0.21].map((x) => (
          <mesh key={x} position={[x, 0, 0.068]}>
            <boxGeometry args={[0.03, 0.8, 0.01]} />
            <meshBasicMaterial color={PINK} toneMapped={false} />
          </mesh>
        ))}
        <RoundedBox args={[0.32, 0.14, 0.1]} radius={0.05} position={[0, 0.38, 0.1]}>
          <meshStandardMaterial color={PURPLE} />
        </RoundedBox>
      </group>
      {/* armrests */}
      {[-0.34, 0.34].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.72, 0]}>
            <boxGeometry args={[0.04, 0.22, 0.04]} />
            <meshStandardMaterial color="#1a1430" />
          </mesh>
          <RoundedBox args={[0.09, 0.04, 0.32]} radius={0.015} position={[x, 0.84, 0.02]}>
            <meshStandardMaterial color="#1a1430" />
          </RoundedBox>
        </group>
      ))}
      {children}
    </group>
  );
}

/* ---------- room fill: headphones, bookshelf, floor plant ---------- */

function Headphones() {
  return (
    <group position={[0.62, 1.07, 0.05]}>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.03, 20]} />
        <meshStandardMaterial color="#2d2548" />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.36, 8]} />
        <meshStandardMaterial color="#2d2548" metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.38, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.11, 0.018, 10, 30, Math.PI]} />
        <meshStandardMaterial color="#1b1438" />
      </mesh>
      {[-0.11, 0.11].map((z) => (
        <group key={z} position={[0, 0.34, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.04, 20]} />
            <meshStandardMaterial color="#1b1438" />
          </mesh>
          <mesh position={[0, 0, z > 0 ? 0.021 : -0.021]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.03, 0.05, 24]} />
            <RgbMaterial offset={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Bookshelf() {
  const books = [
    ["#b9a2ff", 0.22], ["#ff7ac6", 0.26], ["#5ee7ff", 0.2], ["#ffb86b", 0.24], ["#7cf0b0", 0.21],
  ] as const;
  return (
    <group position={[-2.35, 0, 0.05]} rotation={[0, 0.5, 0]}>
      {/* frame */}
      {[0, 0.55, 1.1].map((y) => (
        <mesh key={y} position={[0, y + 0.02, 0]}>
          <boxGeometry args={[0.7, 0.04, 0.32]} />
          <meshStandardMaterial color="#2b2052" />
        </mesh>
      ))}
      {[-0.33, 0.33].map((x) => (
        <mesh key={x} position={[x, 0.56, 0]}>
          <boxGeometry args={[0.04, 1.12, 0.32]} />
          <meshStandardMaterial color="#2b2052" />
        </mesh>
      ))}
      {/* books */}
      {books.map(([c, h], i) => (
        <mesh key={i} position={[-0.24 + i * 0.075, 0.04 + h / 2, 0]} rotation={[0, 0, i === 4 ? -0.25 : 0]}>
          <boxGeometry args={[0.06, h, 0.22]} />
          <meshStandardMaterial color={c} />
        </mesh>
      ))}
      {/* trophy */}
      <group position={[0.14, 0.6, 0]}>
        <mesh position={[0, 0.03, 0]}>
          <boxGeometry args={[0.12, 0.06, 0.12]} />
          <meshStandardMaterial color="#3a2f6e" />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.12, 8]} />
          <meshStandardMaterial color="#ffcf6b" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.07, 0.03, 0.12, 16]} />
          <meshStandardMaterial color="#ffcf6b" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
      {/* small cube plant on the top shelf */}
      <mesh position={[-0.12, 1.22, 0]}>
        <boxGeometry args={[0.14, 0.14, 0.14]} />
        <meshStandardMaterial color="#f3f0ff" />
      </mesh>
      <mesh position={[-0.12, 1.36, 0]}>
        <icosahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial color="#4fcf8a" flatShading />
      </mesh>
    </group>
  );
}

function FloorPlant() {
  const leaves = [
    [0, 1.05, 0, 0.26], [0.18, 0.85, 0.05, 0.2], [-0.17, 0.9, -0.04, 0.21], [0.06, 0.7, 0.16, 0.17], [-0.08, 1.25, 0.05, 0.17],
  ];
  return (
    <group position={[2.45, 0, -1.05]} scale={0.8}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 0.4, 20]} />
        <meshStandardMaterial color="#f3f0ff" />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.015, 0.02, 0.5, 6]} />
        <meshStandardMaterial color="#3d7a4f" />
      </mesh>
      {leaves.map(([x, y, z, r], i) => (
        <Float key={i} speed={1.2} floatIntensity={0.15} rotationIntensity={0.2}>
          <mesh position={[x, y, z]}>
            <icosahedronGeometry args={[r, 0]} />
            <meshStandardMaterial color={i % 2 ? "#3cc47f" : "#2fa36b"} flatShading />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* ---------- scene ---------- */

function Setup({ onOpen }: { onOpen: () => void }) {
  const code = useLiveScreen(640, 380, 60, paintCode);
  const dash = useLiveScreen(480, 300, 50, paintDashboard);
  const term = useLiveScreen(560, 300, 90, paintTerminal);
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -0.35 + state.pointer.x * 0.15, 0.04);
  });
  return (
    <group ref={group} position={[0.15, -1.25, 0]} scale={1.08}>
      {/* glowing platform */}
      <mesh position={[0, -0.05, 0.2]}>
        <cylinderGeometry args={[2.9, 3, 0.1, 64]} />
        <meshStandardMaterial color="#160f33" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.002, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.86, 2.95, 96]} />
        <RgbMaterial offset={0.5} />
      </mesh>

      <group position={[0, 0, -0.55]}>
        <Desk />
        <Monitor position={[-0.15, 1.82, -0.32]} rotation={[0, 0, 0]} tex={code} onOpen={onOpen} />
        <Monitor position={[1.0, 1.75, -0.18]} rotation={[0, -0.55, 0]} tex={dash} onOpen={onOpen} w={0.85} h={0.52} />
        <Monitor position={[-1.3, 1.75, -0.18]} rotation={[0, 0.55, 0]} tex={term} onOpen={onOpen} w={0.85} h={0.48} />
        <Headphones />
        <Laptop tex={dash} />
        <Keyboard />
        <Props />
        <PcTower />
      </group>

      {/* chair pushed in, facing the desk */}
      <group position={[-0.15, 0, 0.62]} rotation={[0, Math.PI - 0.12, 0]}>
        <GamingChair />
      </group>

      <Bookshelf />
      <FloorPlant />

      <Float speed={2} floatIntensity={1.2} rotationIntensity={1.5}>
        <mesh position={[-2.4, 2.9, -0.6]}>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshPhysicalMaterial color="#b9a2ff" roughness={0.1} clearcoat={1} flatShading />
        </mesh>
      </Float>
      <Float speed={2.4} floatIntensity={1.4} rotationIntensity={2}>
        <mesh position={[2.5, 3.1, 0.2]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshPhysicalMaterial color={PINK} roughness={0.1} clearcoat={1} flatShading />
        </mesh>
      </Float>
      <Sparkles count={60} scale={[7, 4, 5]} position={[0, 2, 0]} size={2} speed={0.4} color="#e9e1ff" opacity={0.7} />
    </group>
  );
}

export default function DeskScene({ onOpen }: { onOpen: () => void }) {
  return (
    <Canvas camera={{ position: [3.0, 1.7, 5.4], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 6, 4]} intensity={1.8} color="#fff1e6" />
      <pointLight position={[-4, 2, 2]} intensity={20} color={PINK} />
      <pointLight position={[4, 1, 3]} intensity={18} color={CYAN} />
      <Environment resolution={128}>
        <Lightformer form="ring" intensity={3} color="#b9a2ff" position={[0, 4, 4]} scale={4} />
        <Lightformer form="rect" intensity={2} color={PINK} position={[-5, 1, -2]} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={2} color={CYAN} position={[5, 1, -2]} scale={[4, 6, 1]} />
      </Environment>
      <Suspense fallback={null}>
        <Setup onOpen={onOpen} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 2.1} minAzimuthAngle={-0.9} maxAzimuthAngle={0.9} target={[0, 0.05, 0]} />
    </Canvas>
  );
}
