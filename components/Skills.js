"use client";
import { useEffect, useRef, useState } from "react";
import SkillIcon from "./SkillIcons";

const CMD = "skills --list";

export default function Skills({ groups }) {
  const ref = useRef(null);
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [note, setNote] = useState("hover a skill");

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); io.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTyped(CMD); return; }
    let i = 0;
    const t = setInterval(() => {
      i++; setTyped(CMD.slice(0, i));
      if (i >= CMD.length) clearInterval(t);
    }, 70);
    return () => clearInterval(t);
  }, [started]);

  const done = typed === CMD;

  return (
    <div className="term mono" ref={ref}>
      <div className="term-bar"><i /><i /><i /><span>jpi444 ~ skills</span></div>
      <p className="term-cmd">
        <span className="prompt">&gt;</span> {typed}
        {!done && <i className="cursor" aria-hidden="true" />}
      </p>
      <div className={`term-out ${done ? "show" : ""}`}>
        {groups.map((g) => (
          <div key={g.group} className="sk-group">
            <h3 className="sk-title">{g.group}</h3>
            <ul>
              {g.items.map(([name, desc], i) => (
                <li key={name} style={{ "--i": i }}>
                  <button
                    className="sk"
                    onMouseEnter={() => setNote(desc)}
                    onFocus={() => setNote(desc)}
                    onMouseLeave={() => setNote("hover a skill")}
                    onBlur={() => setNote("hover a skill")}
                  >
                    <span className="sk-w">{name}</span>
                    <SkillIcon name={name} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="sk-note" aria-live="polite"><span className="prompt">&gt;</span> {note}<i className="cursor" aria-hidden="true" /></p>
      </div>
    </div>
  );
}
