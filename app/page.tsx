import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import Reveal from "@/components/reveal";
import { FridayPreview } from "@/components/friday-screens";
import { Morph } from "@/components/morph";
import { Facts, Fill, Words } from "@/components/words";
import { profile } from "@/lib/content/profile";
import { allContributionsHref, contributions, facts, skills, youtube } from "@/lib/content/about";
import { projects } from "@/lib/content/projects";

const reach = [
  { label: "GitHub", value: "ius-sharma", href: profile.github },
  { label: "LinkedIn", value: "Ayush Sharma", href: profile.linkedin },
  { label: "YouTube", value: "@ocnayush", href: youtube },
];

export default function Home() {
  return (
    <main className="deck">
      <section className="panel hero">
        <SiteNav />
        <span className="hero-word" aria-hidden="true">Portfolio</span>
        <Image className="hero-me" src="/me/hero.webp" alt="Ayush Sharma" width={1122} height={1402} sizes="(min-width: 700px) 60vw, 110vw" preload />
        <Image className="hero-me hero-rim" src="/me/hero-rim.webp" alt="" width={1122} height={1402} sizes="(min-width: 700px) 60vw, 110vw" loading="eager" />
        <h1 className="hero-title">
          <span className="sr-only">Ayush Sharma, developer</span>
          <span className="hero-name" aria-hidden="true">Ayush Sharma</span>
          <span className="hero-role" aria-hidden="true">
            <span><i>De</i><Fill text="ve" from={1} /></span>
            <span><b>Lo</b><Fill text="per" from={3} /></span>
          </span>
        </h1>
        <div className="hero-side">
          <p className="hero-fields">Web<br />Android<br />AI</p>
          <p className="hero-open"><span>Web, Android and AI. </span>Open to SDE internships for Summer 2027.</p>
          <div className="actions">
            <a className="btn" href={profile.resume.href} download={profile.resume.filename}>Download resume</a>
            <a className="btn btn-line hero-work" href="#work">See work</a>
          </div>
        </div>
      </section>

      <section id="about" className="panel about">
        <div className="about-me" data-r="" data-late="">
          <Image src="/me/avatar.webp" alt="Illustration of Ayush holding a laptop" width={680} height={1040} sizes="(min-width: 700px) 45vw, 80vw" />
          <Image className="about-rim" src="/me/avatar-rim.webp" alt="" width={680} height={1040} sizes="(min-width: 700px) 45vw, 80vw" loading="eager" />
        </div>
        <div className="about-text">
          <h2 data-r=""><Words text="Who am I?" /></h2>
          <p data-r=""><Words text="I’m a computer engineering student at Marwadi University, and I learn by shipping." /></p>
          <p data-r=""><Words text="In 100 days I built 101 browser tools. I also wrote a voice assistant that runs on my phone and my laptop, and I fix bugs in open source projects like Kestra and Apache ShenYu." /></p>
          <Facts items={facts} />
        </div>
        <Image className="prop prop-football" src="/props/football.webp" alt="" width={800} height={788} sizes="24vw" />
      </section>

      <section id="work" className="panel work">
        <h2 data-r=""><Words text="Things I’ve built" /></h2>
        <Image data-r="" className="prop prop-monitor" src="/props/monitor.webp" alt="" width={800} height={749} sizes="20vw" />
        <ul className="work-grid">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="card" transitionTypes={["open"]} data-r="">
                {project.shot ? (
                  <Morph part="shot" slug={project.slug}>
                    <div className="shot">
                      <div className="screen">
                        <Image src={project.shot.src} alt={project.shot.alt} width={project.shot.width} height={project.shot.height} sizes="(min-width: 700px) 55vw, 95vw" />
                      </div>
                    </div>
                  </Morph>
                ) : (
                  <FridayPreview />
                )}
                <h3 className="l"><Morph part="title" slug={project.slug}><span>{project.title}</span></Morph></h3>
                <p><Words text={project.summary} from={8} /></p>
                <p className="quiet"><Words text={project.note} from={16} /></p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="open-source" className="panel source">
        <h2 data-r=""><Words text="Merged into open source" /></h2>
        <Image className="prop prop-controller" src="/props/controller.webp" alt="" width={800} height={637} sizes="24vw" />
        <ul className="merges">
          {contributions.map((item) => (
            <li key={item.href} data-r="">
              <a href={item.href} target="_blank" rel="noreferrer">
                <span className="merge-project">{item.project}</span>
                <span><Words text={item.change} from={14} /></span>
                <span className="quiet">{item.date}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="text-link" href={allContributionsHref} target="_blank" rel="noreferrer">See every merged pull request</a>
        <div className="skills">
          <h3 data-r=""><Words text="What I work with" /></h3>
          <Facts items={skills} />
        </div>
        <Image className="prop prop-keyboard" src="/props/keyboard.webp" alt="" width={800} height={425} sizes="36vw" />
      </section>

      <section id="contact" className="panel contact">
        <div className="contact-text">
          <h2 data-r="">
            <span className="sr-only">Let’s work together</span>
            <span className="letters" aria-hidden="true"><Fill text="Let’s work together" /></span>
          </h2>
          <p className="contact-note" data-r=""><Words text="Hiring SDE interns for Summer 2027? Send me a note and I’ll reply within a day or two." /></p>
          <div className="actions">
            <a className="btn" href={`mailto:${profile.email}?subject=SDE%20internship`}>Email me</a>
            <a className="btn btn-line" href={profile.resume.href} download={profile.resume.filename}>Download resume</a>
          </div>
          <p className="contact-mail">{profile.email}</p>
          <ul className="reach">
            {reach.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer"><b>{item.label}</b><span className="quiet">{item.value}</span></a>
              </li>
            ))}
          </ul>
        </div>
        <div className="contact-me">
          <Image src="/me/contact.webp" alt="Ayush Sharma" width={1000} height={1000} sizes="(min-width: 700px) 45vw, 90vw" />
        </div>
      </section>
      <Reveal />
    </main>
  );
}
