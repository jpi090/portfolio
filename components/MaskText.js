"use client";
import { useEffect, useRef, useState } from "react";

// Words slide up out of a mask when the heading scrolls into view.
export default function MaskText({ as: Tag = "span", children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const text = String(children);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`mask ${on ? "on" : ""} ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span className="mask-w" aria-hidden="true" key={i}>
          <span style={{ transitionDelay: `${delay + i * 70}ms` }}>{w}</span>{" "}
        </span>
      ))}
    </Tag>
  );
}
