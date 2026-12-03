"use client";
import { useEffect, useRef } from "react";
import Seal from "./Seal";
import { SEAL } from "./sealData";

const DURATION = 2800; // ms, lying -> raised -> ropes drop

// [progress 0..1, angle in degrees]: lies on its side, then ropes haul it upright
const KEYS = [
  [0, -90],
  [0.34, -90],
  [0.7, 4],
  [0.8, -1.5],
  [0.86, 0],
  [1, 0],
];

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function angleAt(p) {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [t0, a0] = KEYS[i];
    const [t1, a1] = KEYS[i + 1];
    if (p <= t1) return a0 + (a1 - a0) * ease(clamp01((p - t0) / (t1 - t0)));
  }
  return 0;
}

// The logo is hauled up by two ropes that run to a hook high above it.
export default function RopeLogo({ size = 220 }) {
  const SIZE = size;
  const W = Math.round((SIZE * SEAL.w) / SEAL.h);
  const logoRef = useRef(null);
  const ropesRef = useRef(null);
  const baseRef = useRef([]);
  const strandRef = useRef([]);
  const knotRef = useRef([]);

  useEffect(() => {
    const logo = logoRef.current;
    const ropes = ropesRef.current;
    if (!logo || !ropes) return;
    const px = 0, py = SIZE; // pivot: bottom-left corner of the logo
    const hook = { x: W / 2, y: -(window.innerHeight / 2 + 140) }; // always off the top of the screen
    const corners = [
      { x: 0, y: 0 },
      { x: W, y: 0 },
    ];
    const start = performance.now();
    let raf;

    const frame = (now) => {
      const p = clamp01((now - start) / DURATION);
      const deg = angleAt(p);
      const a = (deg * Math.PI) / 180;
      const cos = Math.cos(a), sin = Math.sin(a);

      logo.style.transform = `rotate(${deg}deg)`;
      logo.style.opacity = String(clamp01(p / 0.1));

      // ropes: visible while hauling, then they go slack and fade
      const haul = clamp01((p - 0.2) / 0.1);          // ropes tighten as the pull begins
      const release = clamp01((p - 0.86) / 0.14);     // ropes let go at the end
      ropes.style.opacity = String(clamp01(p / 0.12) * (1 - release));

      corners.forEach((c, i) => {
        const vx = c.x - px, vy = c.y - py;
        const ax = px + vx * cos - vy * sin;
        const ay = py + vx * sin + vy * cos;
        // slack hangs lower; tight when hauling
        const sag = 70 * (1 - haul) * (1 - 0.0) + 90 * release;
        const mx = (ax + hook.x) / 2;
        const my = (ay + hook.y) / 2 + sag;
        const d = `M${ax.toFixed(1)},${ay.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${hook.x},${hook.y}`;
        baseRef.current[i]?.setAttribute("d", d);
        strandRef.current[i]?.setAttribute("d", d);
        knotRef.current[i]?.setAttribute("cx", ax.toFixed(1));
        knotRef.current[i]?.setAttribute("cy", ay.toFixed(1));
      });

      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [W, SIZE]);

  return (
    <div className="rope-logo" style={{ width: W, height: SIZE }}>
      <div className="rope-logo-img" ref={logoRef} style={{ opacity: 0 }}>
        <Seal size={SIZE} animate={false} title="jpi444 logo" />
      </div>
      <svg className="rope-svg" ref={ropesRef} width="1" height="1" overflow="visible" aria-hidden="true" style={{ opacity: 0 }}>
        {[0, 1].map((i) => (
          <g key={i}>
            <path ref={(el) => (baseRef.current[i] = el)} fill="none" stroke="#1d1c16" strokeWidth="6" strokeLinecap="round" />
            <path ref={(el) => (strandRef.current[i] = el)} fill="none" stroke="#d8cba3" strokeWidth="3.4" strokeDasharray="7 4" strokeLinecap="round" />
            <circle ref={(el) => (knotRef.current[i] = el)} r="5" fill="#d8cba3" stroke="#1d1c16" strokeWidth="2" />
          </g>
        ))}
      </svg>
    </div>
  );
}
