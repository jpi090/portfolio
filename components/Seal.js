import { SEAL } from "./sealData";

// The jpi444 "444 stamp" logo, traced from the brand artwork.
// `size` is the height in px; width follows the artwork's proportions.
export default function Seal({ size = 48, animate = true, dim = 1, className = "", title = "jpi444 logo" }) {
  const width = Math.round((size * SEAL.w) / SEAL.h);
  return (
    <svg
      className={`seal-svg ${animate ? "is-animated" : ""} ${className}`}
      viewBox={`0 0 ${SEAL.w} ${SEAL.h}`}
      width={width}
      height={size}
      role="img"
      aria-label={title}
    >
      <path d={SEAL.path} fill="#C8F031" fillOpacity={dim} fillRule="evenodd" />
    </svg>
  );
}
