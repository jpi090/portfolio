"use client";
import { useState } from "react";
import { MailIcon, CopyIcon, CheckIcon } from "./Icons";

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }
  return (
    <div className="contact-actions">
      <a className="btn primary big-btn with-icon" href={`mailto:${email}`}><MailIcon /> {email}</a>
      <button className="btn copy-btn mono with-icon" onClick={copy} aria-live="polite">
        {copied ? <CheckIcon /> : <CopyIcon />} {copied ? "Copied" : "Copy email"}
      </button>
    </div>
  );
}
