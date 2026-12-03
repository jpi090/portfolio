"use client";
import { useEffect, useState } from "react";
import RopeLogo from "./RopeLogo";

const COUNT_MS = 1500; // 000 -> 444
const HOLD_MS = 4000;  // logo rises + name on screen
const EXIT_MS = 1500;   // wipe away

// Plays once per browser session. Add ?intro to the URL to replay it.
const COLS = 8;
const ROWS = 5;

export default function Intro() {
  // phase: 0 count, 1 logo, 2 exit, 3 gone
  const [phase, setPhase] = useState(0);
  const [n, setN] = useState(0);
  const [size, setSize] = useState(220); // logo height, fitted to the screen

  useEffect(() => {
    const force = new URLSearchParams(window.location.search).has("intro");
    const seen = sessionStorage.getItem("jpi-intro") === "1";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ((seen && !force) || reduce) {
      document.documentElement.dataset.ready = "1";
      setPhase(3);
      return;
    }

    // when lying on its side the logo reaches about 1.22x its height to the left of centre
    const fit = Math.floor(Math.min(220, (window.innerWidth / 2 - 18) / 1.22, window.innerHeight * 0.34));
    setSize(Math.max(110, fit));
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" }); // reveal the hero, not a restored scroll position
    const timers = [];
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / COUNT_MS, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * 444));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    timers.push(setTimeout(() => setPhase(1), COUNT_MS + 150));
    timers.push(setTimeout(() => setPhase(2), COUNT_MS + 150 + HOLD_MS));
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase !== 2) return;
    const t = setTimeout(() => setPhase(3), EXIT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase >= 2) document.documentElement.dataset.ready = "1"; // hero animates in as the wipe lifts
    if (phase === 3) {
      document.body.style.overflow = "";
      try { sessionStorage.setItem("jpi-intro", "1"); } catch {}
    }
  }, [phase]);

  useEffect(() => {
    if (phase >= 3) return;
    const onKey = (e) => e.key === "Escape" && setPhase((p) => (p < 2 ? 2 : p));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  if (phase === 3) return null;

  const name = "JOSEPH P. IBRAHIM".split("");
  const rnd = (n) => { const x = Math.sin(n * 91.7) * 10000; return Math.round((x - Math.floor(x)) * 100) / 100; };

  return (
    <div className={`intro ${phase === 2 ? "exit" : ""}`} role="presentation">
      <div className="intro-top mono">
        <span>jpi444</span>
        <button className="intro-skip mono" onClick={() => setPhase(2)}>Skip ↗</button>
      </div>

      <div className={`intro-count mono ${phase >= 1 ? "fade" : ""}`} aria-hidden="true">
        {String(n).padStart(3, "0")}
      </div>

      <div className="intro-bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${n / 444})` }} />
      </div>

      {phase >= 1 && (
        <div className="intro-center">
          <div className="intro-stage" style={{ "--h": `${size}px` }}>
            <RopeLogo size={size} />
            <div className="intro-shadow" aria-hidden="true" />
            <div className="intro-ground" aria-hidden="true" />
          </div>
          <p className="intro-name">
            {name.map((c, i) => (
              <span key={i} style={{ animationDelay: `${2.35 + i * 0.045}s` }}>{c === " " ? " " : c}</span>
            ))}
          </p>
          <p className="intro-sub mono">Web developer &amp; artist</p>
        </div>
      )}

      <div className="intro-edge" aria-hidden="true" />
      <div className="intro-flash" aria-hidden="true" />

      {/* the screen is a wall of tiles that breaks apart when the intro ends */}
      <div className="intro-tiles" aria-hidden="true">
        {Array.from({ length: COLS * ROWS }, (_, k) => {
          const c = k % COLS, r = Math.floor(k / COLS);
          const dist = Math.hypot((c + 0.5) / COLS - 0.5, (r + 0.5) / ROWS - 0.5);
          return (
            <i
              key={k}
              style={{
                left: `${(c / COLS) * 100}%`, top: `${(r / ROWS) * 100}%`, width: `${100 / COLS}%`, height: `${100 / ROWS}%`,
                "--dx": `${Math.round(((c + 0.5) / COLS - 0.5) * 60 + (rnd(k) - 0.5) * 20)}vw`,
                "--dy": `${Math.round(70 + rnd(k + 7) * 60)}vh`,
                "--rot": `${Math.round((rnd(k + 3) - 0.5) * 140)}deg`,
                "--dl": `${(0.12 + dist * 0.5 + rnd(k + 11) * 0.12).toFixed(2)}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
