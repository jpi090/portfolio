"use client";
import { useEffect, useState } from "react";

export default function ArtGallery({ art }) {
  const cats = ["All", ...new Set(art.map((a) => a.category).filter(Boolean))];
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState(null);
  const shown = cat === "All" ? art : art.filter((a) => a.category === cat);

  useEffect(() => {
    if (sel === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight") setSel((s) => (s + 1) % shown.length);
      if (e.key === "ArrowLeft") setSel((s) => (s - 1 + shown.length) % shown.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel, shown.length]);

  const tile = (a) =>
    a.image ? { backgroundImage: `url(${a.image})`, backgroundSize: "cover", backgroundPosition: "center" } : { background: a.bg };

  const cur = sel !== null ? shown[sel] : null;

  return (
    <>
      <div className="filters art-filters" role="group" aria-label="Filter artwork">
        {cats.map((c) => (
          <button key={c} className={`chip mono ${c === cat ? "on" : ""}`} aria-pressed={c === cat} onClick={() => { setCat(c); setSel(null); }}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid art-grid">
        {shown.map((a, i) => (
          <button key={a.id} className="art" style={tile(a)} onClick={() => setSel(i)} aria-label={`Open ${a.title}`}>
            <span className="cap">{a.title}</span>
          </button>
        ))}
      </div>
      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setSel(null)}>
          <div className="lb-img" style={tile(cur)} onClick={(e) => e.stopPropagation()} />
          <div className="lb-info" onClick={(e) => e.stopPropagation()}>
            <p className="lb-title">{cur.title}</p>
            {cur.category && <p className="mono lb-cat">{cur.category}</p>}
            {cur.description && <p className="lb-desc">{cur.description}</p>}
          </div>
          <p className="mono lb-cap">
            {sel + 1}/{shown.length} · ← → to browse, Esc to close
          </p>
        </div>
      )}
    </>
  );
}
