import { site, art } from "@/data/site";
import { getProjects } from "@/lib/github";
import Typewriter from "@/components/Typewriter";
import WorkGrid from "@/components/WorkGrid";
import ArtGallery from "@/components/ArtGallery";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import MaskText from "@/components/MaskText";
import Seal from "@/components/Seal";
import Skills from "@/components/Skills";
import CopyEmail from "@/components/CopyEmail";
import ContactForm from "@/components/ContactForm";
import { Shape, Ring, Blob, Arch, Square, Dots, Curve, Wave } from "@/components/Shapes";
import { PhoneIcon, GitHubIcon, InstagramIcon, DownloadIcon } from "@/components/Icons";

export const revalidate = 3600;

export default async function Home() {
  const projects = await getProjects();
  return (
    <main id="top">
      <section className="hero">
        {/* shape layer */}
        <Shape speed={-0.08} pm={14} className="s-hero-blob"><Blob size="clamp(280px, 40vw, 560px)" opacity={0.1} /></Shape>
        <Shape speed={0.06} pm={-18} className="s-hero-ring"><Ring size="clamp(300px, 46vw, 700px)" stroke="var(--paper)" opacity={0.2} width={2} /></Shape>
        <Shape speed={0.12} pm={22} className="s-hero-square hide-m"><Square size="clamp(54px, 7vw, 100px)" stroke="var(--lime)" opacity={0.6} /></Shape>
        <Shape speed={-0.1} pm={-12} className="s-hero-arch hide-m"><Arch size="clamp(90px, 12vw, 170px)" stroke="var(--lime)" opacity={0.5} /></Shape>
        <Shape speed={0.18} className="s-hero-dots"><Dots /></Shape>

        <Seal size={300} dim={0.28} className="hero-seal" />
        <p className="mono kicker rv" style={{ "--d": ".05s" }}>{site.tagline}</p>
        <h1 className="rv" style={{ "--d": ".15s" }}>
          I'm a <Typewriter words={site.roles} />
          <br />
          building for the web.
        </h1>
        <p className="lede rv" style={{ "--d": ".3s" }}>{site.intro}</p>
        <div className="cta rv" style={{ "--d": ".45s" }}>
          <a className="btn primary arrow-btn" href="#work">See the work <span className="arr">→</span></a>
          <a className="btn arrow-btn" href="#contact">Get in touch <span className="arr">→</span></a>
        </div>
      </section>

      <Section id="work" className="section">
        <Shape speed={0.05} pm={10} className="s-work-ring"><Ring size="clamp(220px, 34vw, 460px)" stroke="var(--lime)" opacity={0.5} /></Shape>
        <Shape speed={-0.06} className="s-work-curve hide-m"><Curve width="clamp(220px, 30vw, 420px)" stroke="var(--paper)" opacity={0.3} /></Shape>
        <div className="section-head"><span className="mono idx">01</span><MaskText as="h2">Work</MaskText></div>
        <WorkGrid projects={projects} />
      </Section>

      <Section id="art" className="section light">
        <Wave fill="var(--paper)" />
        <Shape speed={0.07} pm={-14} className="s-art-blob"><Blob size="clamp(220px, 30vw, 420px)" opacity={0.5} duration={13} /></Shape>
        <Shape speed={-0.05} className="s-art-arch hide-m"><Arch size="clamp(80px, 9vw, 130px)" stroke="var(--ink)" opacity={0.35} /></Shape>
        <div className="section-head"><span className="mono idx">02</span><MaskText as="h2">Art</MaskText></div>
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
      </Section>

      <Section id="about" className="section">
        <Wave fill="var(--ink)" />
        <Shape speed={0.06} pm={16} className="s-about-ring"><Ring size="clamp(260px, 38vw, 520px)" stroke="var(--paper)" opacity={0.14} spin={90} /></Shape>
        <Shape speed={-0.08} className="s-about-square hide-m"><Square size="clamp(50px, 6vw, 84px)" stroke="var(--lime)" opacity={0.5} /></Shape>
        <div className="section-head"><span className="mono idx">03</span><MaskText as="h2">About</MaskText></div>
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
      </Section>

      <Section id="contact" className="section light contact">
        <Wave fill="var(--paper)" />
        <Shape speed={0.08} pm={-16} className="s-contact-blob"><Blob size="clamp(260px, 36vw, 520px)" opacity={0.55} duration={12} /></Shape>
        <Shape speed={-0.05} pm={12} className="s-contact-ring"><Ring size="clamp(200px, 28vw, 380px)" stroke="var(--ink)" opacity={0.3} /></Shape>
        <div className="section-head"><span className="mono idx">04</span><MaskText as="h2">Contact</MaskText></div>
        <div className="contact-grid">
          <div className="contact-left">
            <h3 className="contact-title">Let's make something <em>imperfect</em>.</h3>
            <p className="lede dark">Got a project, an idea or a drawing in mind? I read every message.</p>
            <p className="mono avail"><i className="dot" aria-hidden="true" /> Open to freelance &amp; collabs · {site.location}</p>
            <CopyEmail email={site.email} />
            <ul className="socials mono">
              <li><a className="social" href={`tel:${site.phone.tel}`}><PhoneIcon /> {site.phone.display}</a></li>
              <li><a className="social" href={site.github.url} target="_blank" rel="noopener noreferrer"><GitHubIcon /> {site.github.handle}</a></li>
              <li><a className="social" href={site.instagram.url} target="_blank" rel="noopener noreferrer"><InstagramIcon /> {site.instagram.handle}</a></li>
            </ul>
            <ul className="socials mono docs">
              {site.docs.map((d) => (
                <li key={d.label}><a className="social" href={d.file} download><DownloadIcon /> {d.label} (PDF)</a></li>
              ))}
            </ul>
          </div>
          <ContactForm to={site.email} />
        </div>
      </Section>
    </main>
  );
}
