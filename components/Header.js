"use client";
import Link from "next/link";
import { useState } from "react";
import Seal from "./Seal";

const links = [
  ["/#work", "Work"],
  ["/#art", "Art"],
  ["/#about", "About"],
  ["/#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="jpi444 home">
        <Seal size={48} />
        <span className="brand-text">
          <span className="brand-name">jpi444</span>
          <span className="brand-sub">Web developer &amp; artist</span>
        </span>
      </Link>
      <button className={`menu-btn ${open ? "is-open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="menu-dot" aria-hidden="true" />
      </button>
      <nav className={`nav ${open ? "open" : ""}`} aria-label="Primary">
        {links.map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)} className={label === "Art" ? "cancelled" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
