"use client";
import { useState } from "react";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Validates, then opens the visitor's email app with the message filled in.
// It does NOT send mail by itself (there is no backend), and says so.
export default function ContactForm({ to }) {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);

  const set = (k) => (e) => {
    setV({ ...v, [k]: e.target.value });
    if (err[k]) setErr({ ...err, [k]: undefined });
  };

  function validate() {
    const e = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!emailRe.test(v.email.trim())) e.email = "Enter a valid email address.";
    if (v.message.trim().length < 10) e.message = "Write a short message (10+ characters).";
    return e;
  }

  function submit(ev) {
    ev.preventDefault();
    const e = validate();
    setErr(e);
    const first = Object.keys(e)[0];
    if (first) {
      setDone(false);
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${v.name.trim()}`);
    const body = encodeURIComponent(`${v.message.trim()}\n\n${v.name.trim()} (${v.email.trim()})`);
    setDone(true);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  }

  const field = (k, label, props = {}) => (
    <div className={`field ${err[k] ? "bad" : ""}`}>
      <label htmlFor={`cf-${k}`} className="mono">{label}</label>
      {k === "message" ? (
        <textarea id={`cf-${k}`} name={k} rows={5} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `cf-${k}-e` : undefined} />
      ) : (
        <input id={`cf-${k}`} name={k} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `cf-${k}-e` : undefined} {...props} />
      )}
      {err[k] && <p className="err mono" id={`cf-${k}-e`} role="alert">{err[k]}</p>}
    </div>
  );

  return (
    <form className="cform" onSubmit={submit} noValidate>
      {field("name", "Your name", { autoComplete: "name" })}
      {field("email", "Your email", { type: "email", autoComplete: "email", inputMode: "email" })}
      {field("message", "Your message")}
      <button type="submit" className="btn primary arrow-btn">Write the message <span className="arr">→</span></button>
      {done && (
        <p className="sent mono" role="status">
          Your email app should open with this message ready to send. This form doesn&apos;t send mail by itself; if nothing opens, email {to} directly.
        </p>
      )}
    </form>
  );
}
