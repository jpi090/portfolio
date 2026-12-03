export const site = {
  name: "jpi444",
  fullName: "Joseph P. Ibrahim",
  roles: ["full stack developer", "front-end specialist", "artist"],
  tagline: "Web developer & artist",
  email: "ibrahimjoseph485@gmail.com",
  phone: { display: "+234 812 629 5489", tel: "+2348126295489" },
  location: "Abuja, Nigeria",
  docs: [
    { label: "Resume", file: "/joseph-p-ibrahim-resume.pdf", note: "2 pages" },
    { label: "CV", file: "/joseph-p-ibrahim-cv.pdf", note: "4 pages" },
  ],
  github: { handle: "jpi090", url: "https://github.com/jpi090" },
  instagram: { handle: "@jpi444", url: "https://instagram.com/jpi444" },
  intro:
    "Hi, I'm Joseph P. Ibrahim. I'm a full stack developer who specialises in front end: fast, careful interfaces, plus hand-made art on the side.",
  quote: "Visual imperfection is reality's perfection.",
  about: [
    "I'm Joseph P. Ibrahim: a full stack developer who lives on the front end, and an artist who never fully lets go of the pencil.",
    "Code taught me precision. Drawing taught me that the wobble is the point. That's why my logo is a circle that doesn't quite close.",
    "I build interfaces that feel fast, look sharp and work for everyone, then I make them feel a little more human.",
  ],
  now: [
    ["building", "fast, human front ends"],
    ["drawing", "sketches that don't close"],
    ["open to", "freelance & collabs"],
  ],
  skills: [
    {
      group: "Code",
      items: [
        ["HTML / CSS", "the foundation, written by hand"],
        ["JavaScript", "where the interface comes alive"],
        ["React", "components for everything, this site included"],
        ["Next.js", "fast pages, dynamic routes"],
        ["Node & APIs", "the back end behind the screen"],
        ["PHP", "server-side, battle-tested"],
        ["Laravel", "elegant back ends, built fast"],
        ["MySQL", "relational data, well structured"],
        ["PostgreSQL", "when the data needs to be rock solid"],
      ],
    },
    {
      group: "Tools",
      items: [
        ["Claude", "my AI pair programmer"],
        ["Git & GitHub", "every change, remembered"],
        ["VS Code", "where the code gets written"],
        ["Figma", "layouts before pixels"],
        ["Photoshop", "for the art that needs layers"],
      ],
    },
    {
      group: "Art",
      items: [
        ["Illustration", "drawing things that don't quite close"],
        ["Sketching", "pencil first, always"],
        ["Visual design", "type, colour and the space between"],
      ],
    },
  ],

};

// Optional: force a specific image for a repo. Put the file in /public/work/ and map the
// lowercase repo name to it, e.g. { alongride: "/work/alongride.png" }.
// Otherwise the site looks for preview.png/.jpg/.webp in the repo root, then screenshots the live site.
export const projectImages = {};

// Add, remove or edit projects here. Each one gets its own page at /work/<slug>.
export const projects = [
  {
    slug: "project-one",
    title: "Project One",
    summary: "A short line about what it is and what you did. Replace this text.",
    description:
      "Longer write-up goes here: the problem, your approach, what you built and the result. Replace this text with the real story.",
    tags: ["Front end", "React"],
    year: "2026",
    link: "",
    repo: "",
    gradient: "linear-gradient(135deg, #C8F031, #6f8a12)",
  },
  {
    slug: "project-two",
    title: "Project Two",
    summary: "A short line about what it is and what you did. Replace this text.",
    description:
      "Longer write-up goes here: the problem, your approach, what you built and the result. Replace this text with the real story.",
    tags: ["Full stack", "Node"],
    year: "2026",
    link: "",
    repo: "",
    gradient: "linear-gradient(135deg, #F4F1EA, #8a877f)",
  },
  {
    slug: "project-three",
    title: "Project Three",
    summary: "A short line about what it is and what you did. Replace this text.",
    description:
      "Longer write-up goes here: the problem, your approach, what you built and the result. Replace this text with the real story.",
    tags: ["Design", "Front end"],
    year: "2025",
    link: "",
    repo: "",
    gradient: "repeating-linear-gradient(45deg, #1a1a1d 0 14px, #232327 14px 28px)",
  },
];

// Add real images by putting files in /public/art and setting `image: "/art/file.jpg"`.
export const art = [
  { id: 1, title: "Untitled 01", category: "Illustration", description: "Placeholder. Replace with your own artwork and write a line about it.", image: "", bg: "#C8F031" },
  { id: 2, title: "Untitled 02", category: "Sketch", description: "Placeholder. Replace with your own artwork and write a line about it.", image: "", bg: "repeating-linear-gradient(0deg, #0E0E10 0 2px, transparent 2px 12px), #F4F1EA" },
  { id: 3, title: "Untitled 03", category: "Portrait", description: "Placeholder. Replace with your own artwork and write a line about it.", image: "", bg: "radial-gradient(circle at 30% 30%, #C8F031, #0E0E10 70%)" },
  { id: 4, title: "Untitled 04", category: "Illustration", description: "Placeholder. Replace with your own artwork and write a line about it.", image: "", bg: "conic-gradient(from 90deg, #0E0E10, #3b3b42, #C8F031, #0E0E10)" },
];
