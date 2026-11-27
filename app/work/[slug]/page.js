import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects, getReadme } from "@/lib/github";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = (await getProjects()).find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const projects = await getProjects();
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const readme = await getReadme(p.repoName);

  return (
    <main className="section project">
      <Link href="/#work" className="mono back">← All work</Link>
      <h1>{p.title}</h1>
      <p className="mono tags">{p.tags.join(" · ")} · {p.year}</p>
      <div className="hero-thumb" style={{ background: p.gradient }}>
        <span className="thumb-letter" aria-hidden="true">{p.title[0]}</span>
      </div>
      <p className="lede">{p.description || p.summary}</p>
      <div className="cta">
        {p.link && <a className="btn primary" href={p.link} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
        {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">Source on GitHub ↗</a>}
      </div>
      {readme && (
        <details className="readme">
          <summary className="mono">README</summary>
          <div className="markdown-body" dangerouslySetInnerHTML={{ __html: readme }} />
        </details>
      )}
      {next && next.slug !== p.slug && (
        <Link href={`/work/${next.slug}`} className="mono next">Next: {next.title} →</Link>
      )}
    </main>
  );
}
