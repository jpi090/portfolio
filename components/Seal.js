import { SEAL } from "./sealData";

// The jpi444 "Sketch Seal", traced from the brand sheet.
// The circle is a single stroke that draws itself, holds, wipes away and redraws.
export default function Seal({ size = 40, animate = true, className = "", title = "jpi444 seal" }) {
  return (
    <svg
      className={`seal-svg ${animate ? "is-animated" : ""} ${className}`}
      viewBox={SEAL.viewBox}
      width={size}
      height={size}
      role="img"
      aria-label={title}
    >
      <path className="seal-ring" d={SEAL.ring} pathLength="1" fill="none" stroke="#C8F031" strokeWidth={SEAL.stroke} strokeLinecap="round" strokeLinejoin="round" />
      <path className="seal-cream" d={SEAL.cream} fill="#F4F1EA" fillRule="evenodd" />
      <path className="seal-lime" d={SEAL.lime} fill="#C8F031" fillRule="evenodd" />
    </svg>
  );
}
