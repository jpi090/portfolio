import { site, art } from "@/data/site";
import { getProjects } from "@/lib/github";
import Typewriter from "@/components/Typewriter";
import WorkGrid from "@/components/WorkGrid";
import ArtGallery from "@/components/ArtGallery";
import Reveal from "@/components/Reveal";
import Seal from "@/components/Seal";
import Skills from "@/components/Skills";
import CopyEmail from "@/components/CopyEmail";
import { PhoneIcon, GitHubIcon, InstagramIcon } from "@/components/Icons";

export const revalidate = 3600;

export default async function Home() {
  const projects = await getProjects();
  return (
    <main id="top">
      <section className="hero">
        <Seal size={220} className="hero-seal" />
        <p className="mono kicker">{site.tagline}</p>
        <h1>
          I'm a <Typewriter words={site.roles} />
          <br />
          building for the web.
        </h1>
        <p className="lede">{site.intro}</p>
        <div className="cta">
          <a className="btn primary" href="#work">See the work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </section>

      <section id="work" className="section">
        <div className="section-head"><span className="mono idx">01</span><h2>Work</h2></div>
        <WorkGrid projects={projects} />
      </section>

      <section id="art" className="section light">
        <div className="section-head"><span className="mono idx">02</span><h2>Art</h2></div>
        <div className="art-wrap">
          <div className="art-under" aria-hidden="true" inert>
            <ArtGallery art={art} />
          </div>
          <div className="tape tape-a" aria-hidden="true"><span>COMING SOON · COMING SOON · COMING SOON · COMING SOON · COMING SOON · COMING SOON · COMING SOON ·</span></div>
          <div className="tape tape-b" aria-hidden="true"><span>COMING SOON · COMING SOON · COMING SOON · COMING SOON · COMING SOON · COMING SOON · COMING SOON ·</span></div>
          <div className="art-card">
            <h3>Coming soon</h3>
            <p>The sketchbook is still being filled. Feel free to check my Instagram in the meantime.</p>
            <a className="btn primary with-icon" href={site.instagram.url} target="_blank" rel="noopener noreferrer"><InstagramIcon /> {site.instagram.handle}</a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-head"><span className="mono idx">03</span><h2>About</h2></div>
        <Reveal>
          <blockquote className="quote">
            <p>“Visual <em>imperfection</em> is reality’s perfection.”</p>
            <footer className="mono">— jpi444</footer>
          </blockquote>
        </Reveal>
        <Reveal className="about">
          <div className="about-copy">
            {site.about.map((t) => <p key={t}>{t}</p>)}
            <dl className="now mono">
              {site.now.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
          <Skills groups={site.skills} />
        </Reveal>
      </section>

      <section id="contact" className="section light">
        <div className="section-head"><span className="mono idx">04</span><h2>Contact</h2></div>
        <h3 className="contact-title">Let's make something <em>imperfect</em>.</h3>
        <p className="lede dark">Got a project, an idea or a drawing in mind? I read every message.</p>
        <p className="mono avail"><i className="dot" aria-hidden="true" /> Open to freelance &amp; collabs</p>
        <CopyEmail email={site.email} />
        <ul className="socials mono">
          <li><a className="social" href={`tel:${site.phone.tel}`}><PhoneIcon /> {site.phone.display}</a></li>
          <li><a className="social" href={site.github.url} target="_blank" rel="noopener noreferrer"><GitHubIcon /> {site.github.handle}</a></li>
          <li><a className="social" href={site.instagram.url} target="_blank" rel="noopener noreferrer"><InstagramIcon /> {site.instagram.handle}</a></li>
        </ul>
      </section>
    </main>
  );
}
