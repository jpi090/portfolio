// Hand-drawn style line icons for each skill (24x24, stroke only so they can "draw" on hover).
const DB = [
  ["ellipse", { cx: 12, cy: 5, rx: 8, ry: 3 }],
  ["path", { d: "M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" }],
  ["path", { d: "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" }],
];

const ICONS = {
  "HTML / CSS": [["path", { d: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" }]],
  JavaScript: [
    ["path", { d: "M9 3C6 3 7 7 6 9s-2 2-3 3c1 1 2 1 3 3s0 6 3 6" }],
    ["path", { d: "M15 3c3 0 2 4 3 6s2 2 3 3c-1 1-2 1-3 3s0 6-3 6" }],
  ],
  React: [
    ["ellipse", { cx: 12, cy: 12, rx: 10, ry: 4 }],
    ["ellipse", { cx: 12, cy: 12, rx: 10, ry: 4, transform: "rotate(60 12 12)" }],
    ["ellipse", { cx: 12, cy: 12, rx: 10, ry: 4, transform: "rotate(120 12 12)" }],
    ["circle", { cx: 12, cy: 12, r: 1.4 }],
  ],
  "Next.js": [
    ["circle", { cx: 12, cy: 12, r: 10 }],
    ["path", { d: "M9 16V8l7 8V8" }],
  ],
  "Node & APIs": [["path", { d: "M12 2l9 5v10l-9 5-9-5V7zM8 12h8M12 8v8" }]],
  PHP: [
    ["ellipse", { cx: 12, cy: 12, rx: 10, ry: 6 }],
    ["path", { d: "M6 15V9h2.5a1.8 1.8 0 010 3.6H6M13 15V9h2.5a1.8 1.8 0 010 3.6H13" }],
  ],
  Laravel: [
    ["path", { d: "M12 3l8 4.5v9L12 21l-8-4.5v-9z" }],
    ["path", { d: "M10 9v6h4" }],
  ],
  MySQL: DB,
  PostgreSQL: [...DB, ["path", { d: "M8.5 15.5l2.5 2.5 4.5-5" }]],
  Claude: [["path", { d: "M12 2v20M2 12h20M5 5l14 14M19 5L5 19" }]],
  "Git & GitHub": [
    ["circle", { cx: 6, cy: 5, r: 2 }],
    ["circle", { cx: 6, cy: 19, r: 2 }],
    ["circle", { cx: 18, cy: 8, r: 2 }],
    ["path", { d: "M6 7v10M18 10c0 4-4 5-12 7" }],
  ],
  "VS Code": [
    ["rect", { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
    ["path", { d: "M7 9l3 3-3 3M13 15h4" }],
  ],
  Figma: [
    ["path", { d: "M9 3h3v6H9a3 3 0 010-6zM12 3h3a3 3 0 010 6h-3zM9 9h3v6H9a3 3 0 010-6zM9 15h3v3a3 3 0 11-3-3z" }],
    ["circle", { cx: 15, cy: 12, r: 3 }],
  ],
  Photoshop: [["path", { d: "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5" }]],
  Illustration: [["path", { d: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" }]],
  Sketching: [["path", { d: "M3 16c3-9 5 4 8-3s4 3 6-2 2 2 4 0M3 21h18" }]],
  "Visual design": [
    ["circle", { cx: 9, cy: 12, r: 6 }],
    ["circle", { cx: 15, cy: 12, r: 6 }],
  ],
};
const FALLBACK = [["path", { d: "M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z" }]];

export default function SkillIcon({ name }) {
  const parts = ICONS[name] || FALLBACK;
  return (
    <svg className="sk-ic" viewBox="0 0 24 24" aria-hidden="true">
      {parts.map(([Tag, attrs], i) => (
        <Tag key={i} pathLength="1" {...attrs} />
      ))}
    </svg>
  );
}
