// The jpi444 shape language, built from the logo's "imperfect" idea:
// hand-drawn rings that never quite close, morphing blobs, arches, tilted squares and wavy separators.
// All decorative: aria-hidden, no pointer events. Motion is transform-only.

/** Positioned wrapper. `speed` = scroll parallax, `pm` = pointer drift in px. */
export function Shape({ speed = 0, pm = 0, className = "", style, children }) {
  return (
    <div
      className={`shape ${className}`}
      data-speed={speed || undefined}
      style={{ "--pm": `${pm}px`, ...style }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

/** A hand-drawn circle that doesn't quite close. Draws itself when its section enters view. */
export function Ring({ size = "320px", stroke = "currentColor", width = 2, opacity = 1, spin = 0 }) {
  return (
    <svg
      className={`ring ${spin ? "spin" : ""}`}
      viewBox="0 0 100 100"
      style={{ width: size, height: size, color: stroke, opacity, "--spin": `${spin}s` }}
      fill="none"
    >
      <path
        className="draw"
        pathLength="1"
        d="M54 6 C79 5 96 26 94 52 C92 79 70 96 47 94 C23 92 5 72 7 47 C9 22 30 6 56 9 C60 10 63 12 65 10"
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Organic blob that slowly morphs. */
export function Blob({ size = "420px", color = "var(--lime)", opacity = 0.14, duration = 16 }) {
  return <div className="blob" style={{ width: size, height: size, background: color, opacity, animationDuration: `${duration}s` }} />;
}

/** Outlined arch. */
export function Arch({ size = "160px", stroke = "currentColor", opacity = 1 }) {
  return (
    <svg className="arch" viewBox="0 0 100 130" style={{ width: size, color: stroke, opacity }} fill="none">
      <path className="draw" pathLength="1" d="M8 126 V52 A42 42 0 0 1 92 52 V126" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path className="draw late" pathLength="1" d="M24 126 V54 A26 26 0 0 1 76 54 V126" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Tilted outlined square that turns very slowly. */
export function Square({ size = "90px", stroke = "currentColor", opacity = 1 }) {
  return <div className="square" style={{ width: size, height: size, borderColor: stroke, opacity }} />;
}

/** A few floating dots. */
export function Dots({ color = "var(--lime)" }) {
  return (
    <div className="dots" style={{ color }}>
      <i style={{ "--d": "0s" }} />
      <i style={{ "--d": "-2s" }} />
      <i style={{ "--d": "-4s" }} />
    </div>
  );
}

/** Thin curved line that draws itself. */
export function Curve({ width = "420px", stroke = "currentColor", opacity = 0.6 }) {
  return (
    <svg className="curve" viewBox="0 0 400 120" style={{ width, color: stroke, opacity }} fill="none">
      <path className="draw" pathLength="1" d="M4 100 C70 10 130 10 200 60 S330 112 396 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Wavy edge placed at the top of a section; `fill` is that section's colour. Slides sideways slowly. */
export function Wave({ fill = "var(--paper)" }) {
  return (
    <div className="wave" aria-hidden="true">
      <svg viewBox="0 0 2880 90" preserveAspectRatio="none">
        <path
          d="M0,90 L0,46 C240,0 480,92 720,46 S1200,0 1440,46 C1680,0 1920,92 2160,46 S2640,0 2880,46 L2880,90 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
