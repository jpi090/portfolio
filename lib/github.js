import { site, projects as fallback, projectImages } from "@/data/site";

const USER = site.github.handle;
const HOUR = 3600;

// Repos that never show up (profile repo is skipped automatically).
const EXCLUDE = new Set(["protfolio", "444"]);

function headers(accept = "application/vnd.github+json") {
  const h = { Accept: accept };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

// "Ready" = real project: not a fork/archive/empty, and has a real description or a live site.
function isReady(r) {
  if (r.fork || r.archived || r.size === 0) return false;
  if (r.name.toLowerCase() === USER.toLowerCase()) return false;
  if (EXCLUDE.has(r.name.toLowerCase())) return false;
  const hasDesc = (r.description || "").trim().length >= 12;
  const hasSite = !!(r.homepage || "").trim();
  return hasDesc || hasSite;
}

const pretty = (name) =>
  name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().replace(/^./, (c) => c.toUpperCase());

function gradientFor(name) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `linear-gradient(135deg, hsl(${h} 70% 62%), #0E0E10 120%)`;
}

// Ordered list of images to try for a card; the first that loads wins, else the gradient shows.
function imagesFor(r, link) {
  const list = [];
  if (projectImages[r.name.toLowerCase()]) list.push(projectImages[r.name.toLowerCase()]);
  const raw = `https://raw.githubusercontent.com/${USER}/${r.name}/${r.default_branch || "main"}`;
  for (const ext of ["png", "jpg", "webp"]) list.push(`${raw}/preview.${ext}`);
  if (link) list.push(`https://image.thum.io/get/width/1000/crop/625/${link}`);
  return list;
}

function toProject(r) {
  const home = (r.homepage || "").trim();
  const link = home ? (home.startsWith("http") ? home : `https://${home}`) : "";
  return {
    images: imagesFor(r, link),
    slug: r.name.toLowerCase(),
    repoName: r.name,
    title: pretty(r.name),
    summary: (r.description || "").trim() || (home ? "Live project. Open it to see it in action." : "A project on GitHub."),
    tags: [r.language, ...(r.topics || [])].filter(Boolean).slice(0, 3),
    year: new Date(r.pushed_at).getFullYear().toString(),
    link,
    repo: r.html_url,
    gradient: gradientFor(r.name),
  };
}

export async function getProjects() {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, {
      headers: headers(),
      next: { revalidate: HOUR },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const repos = await res.json();
    const list = repos.filter(isReady).map(toProject);
    return list.length ? list : fallback;
  } catch {
    return fallback; // GitHub unreachable or rate-limited: keep the site working
  }
}

// Rendered README (GitHub-sanitised HTML) for a project page, or null.
export async function getReadme(repoName) {
  if (!repoName) return null;
  try {
    const res = await fetch(`https://api.github.com/repos/${USER}/${repoName}/readme`, {
      headers: headers("application/vnd.github.html+json"),
      next: { revalidate: HOUR },
    });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}
