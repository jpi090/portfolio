"use client";
import Link from "next/link";
import { useState } from "react";

export default function WorkGrid({ projects }) {
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {tags.map((t) => (
          <button
            key={t}
            className={`chip mono ${t === active ? "on" : ""}`}
            aria-pressed={t === active}
            onClick={() => setActive(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid work-grid">
        {shown.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="card">
            <div className="thumb" style={{ background: p.gradient }}>
              <span className="thumb-letter" aria-hidden="true">{p.title[0]}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <p className="mono tags">{p.tags.join(" · ")}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
