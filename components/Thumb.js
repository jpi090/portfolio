"use client";
import { useState } from "react";

// Shows the first candidate image that loads; falls back to the gradient + initial.
export default function Thumb({ project, className }) {
  const imgs = project.images || (project.image ? [project.image] : []);
  const [i, setI] = useState(0);
  const src = imgs[i];
  return (
    <div className={className} style={{ background: project.gradient }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt={`${project.title} preview`} loading="lazy" onError={() => setI(i + 1)} />
      ) : (
        <span className="thumb-letter" aria-hidden="true">{project.title[0]}</span>
      )}
    </div>
  );
}
