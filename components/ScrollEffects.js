"use client";
import { useEffect } from "react";

// Scroll progress bar + parallax for [data-speed] shapes + gentle pointer drift.
// Everything is transform-only and switched off for prefers-reduced-motion.
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = document.querySelector(".progress i");
    const root = document.documentElement;
    let ticking = false;

    const update = () => {
      ticking = false;
      const max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      if (reduce) return;
      const vh = window.innerHeight;
      document.querySelectorAll("[data-speed]").forEach((el) => {
        const box = (el.parentElement || el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) return; // off screen: skip
        const centre = box.top + box.height / 2 - vh / 2;
        el.style.setProperty("--py", `${(-centre * parseFloat(el.dataset.speed)).toFixed(1)}px`);
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e) => {
      root.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      root.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (fine && !reduce) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="progress" aria-hidden="true">
      <i />
    </div>
  );
}
