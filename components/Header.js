"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Seal from "./Seal";
import { SEAL } from "./sealData";
import { site } from "@/data/site";

const links = [
  ["work", "Work"],
  ["art", "Art"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const indRef = useRef(null);
  const itemRefs = useRef({});

  // which section is on screen
  useEffect(() => {
    const els = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const top = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 200) setActive("");
    };
    top();
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  // sliding indicator under the nav links (desktop)
  const moveTo = (id) => {
    const el = itemRefs.current[id];
    const ind = indRef.current;
    if (!ind) return;
    if (!el) {
      ind.style.opacity = "0";
      return;
    }
    ind.style.opacity = "1";
    ind.style.width = `${el.offsetWidth}px`;
    ind.style.transform = `translateX(${el.offsetLeft}px)`;
  };
  useEffect(() => {
    moveTo(active);
    const onResize = () => moveTo(active);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  // full-screen menu: lock scroll, close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className={`site-header ${open ? "menu-open" : ""} ${scrolled ? "scrolled" : ""}`}>
      <Link className="brand" href="/" aria-label="jpi444 home" onClick={() => setOpen(false)}>
        <Seal size={52} />
        <span className="brand-text">
          <span className="brand-name">
            <span className="bn-word">jpi444</span>
            <svg className="bn-draw" viewBox={`0 0 ${SEAL.w} ${SEAL.h}`} height="34" width={Math.round((34 * SEAL.w) / SEAL.h)} aria-hidden="true">
              <path d={SEAL.path} pathLength="1" fill="none" stroke="#C8F031" strokeWidth="16" strokeLinejoin="round" fillRule="evenodd" />
            </svg>
          </span>
          <span className="brand-sub">Web developer &amp; artist</span>
        </span>
      </Link>

      <nav className="nav" aria-label="Primary" ref={navRef} onMouseLeave={() => moveTo(active)}>
        <span className="nav-ind" ref={indRef} aria-hidden="true" />
        {links.map(([id, label]) => (
          <Link
            key={id}
            href={`/#${id}`}
            ref={(el) => (itemRefs.current[id] = el)}
            className={label === "Art" ? "cancelled" : undefined}
            aria-current={active === id ? "true" : undefined}
            onMouseEnter={() => moveTo(id)}
            onFocus={() => moveTo(id)}
          >
            {label}
          </Link>
        ))}
      </nav>

      <button className={`menu-btn ${open ? "is-open" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu-overlay" onClick={() => setOpen(!open)}>
        <span className="menu-dot" aria-hidden="true" />
      </button>

    </header>
    <div id="menu-overlay" className={`menu-overlay ${open ? "open" : ""}`} inert={!open} aria-hidden={!open}>
      <div className="mo-a" />
      <div className="mo-b" />
      <nav className="mo-links" aria-label="Menu">
        {links.map(([id, label], i) => (
          <Link key={id} href={`/#${id}`} style={{ "--i": i }} onClick={() => setOpen(false)}>
            <span className="mono">0{i + 1}</span>
            <b>{label}</b>
          </Link>
        ))}
      </nav>
      <div className="mo-foot mono">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {site.instagram.handle}</a>
      </div>
    </div>
    </>
  );
}
