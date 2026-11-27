"use client";
import { useEffect, useState } from "react";

export default function ArtGallery({ art }) {
  const [sel, setSel] = useState(null);

  useEffect(() => {
    if (sel === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight") setSel((s) => (s + 1) % art.length);
      if (e.key === "ArrowLeft") setSel((s) => (s - 1 + art.length) % art.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel, art.length]);

  const tile = (a) =>
    a.image ? { backgroundImage: `url(${a.image})`, backgroundSize: "cover", backgroundPosition: "center" } : { background: a.bg };

  return (
    <>
      <div className="grid art-grid">
        {art.map((a, i) => (
          <button key={a.id} className="art" style={tile(a)} onClick={() => setSel(i)} aria-label={`Open ${a.title}`}>
            <span className="cap">{a.title}</span>
          </button>
        ))}
      </div>
      {sel !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={art[sel].title} onClick={() => setSel(null)}>
          <div className="lb-img" style={tile(art[sel])} onClick={(e) => e.stopPropagation()} />
          <p className="mono lb-cap">
            {art[sel].title} · {sel + 1}/{art.length} · ← → to browse, Esc to close
          </p>
        </div>
      )}
    </>
  );
}
