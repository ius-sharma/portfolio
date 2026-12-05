import Image from "next/image";
import Link from "next/link";
import ScanFigure from "@/components/scan-figure";
import HomeContactForm from "@/components/home-contact-form";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import type { Metadata } from "next";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: { absolute: "Ayush Sharma | Websites for Small Shops & Businesses" },
  description:
    "Ayush Sharma designs and builds fast websites for small shops and businesses, start to finish, plus AI chatbots and lead automation. Creator of BoringTools (101 tools in 100 days).",
  alternates: {
    canonical: "/",
  },
};

const more = [
  { slug: "ai-resume-analyzer", name: "AI Resume Analyzer", what: "Scores a PDF resume and lists missing skills", stack: "React, Node.js, Groq", href: "/projects/ai-resume-analyzer", label: "Case study" },
  { slug: "ai-code-reviewer", name: "AI Code Reviewer", what: "Reviews code and suggests fixes in plain English", stack: "Next.js, Express, Monaco", href: "/projects/ai-code-reviewer", label: "Case study" },
  { slug: "bhaichara", name: "Bhaichara", what: "Answers student questions about campus life", stack: "React, Express, MongoDB", href: "https://github.com/ius-sharma/bhaichara-client", label: "Code" },
  { slug: "vakiogiri", name: "Vakiogiri", what: "Finds the useful clips in long videos", stack: "FastAPI, Next.js, Supabase", href: null, label: "In development" },
];

const services = [
  { title: "Shop websites", line: "A fast site that shows what you sell, where you are and how to reach you.", href: "/contact?subject=Shop%20website", cta: "Ask for a quote" },
  { title: "AI chatbots", line: "Answers customer questions on your site and WhatsApp, day and night.", href: "/services/ai-chatbots", cta: "How it works" },
  { title: "Lead automation", line: "Every enquiry captured, routed and followed up on time.", href: "/services/lead-automation", cta: "How it works" },
  { title: "AI content workflows", line: "Posts and captions drafted faster, in your own voice.", href: "/services/ai-content-workflows", cta: "How it works" },
];

export default function Home() {
  return (
    <div className="relative" id="top">
      <SiteNav home />

      <section className="hero container">
        <div className="hero__grid">
          <div className="hero__text">
            <h1>Websites that get shops found</h1>
            <p className="lead">I design and build fast websites for small shops, start to finish.</p>
            <div className="hero__actions">
              <Link className="btn" href="#contact">Start a project</Link>
              <a className="btn btn--line" href="#work">See the work</a>
            </div>
          </div>
          <ScanFigure />
        </div>
      </section>

      <section id="work" className="work container" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Selected work</h2>
          <p className="section-head__note">Built and shipped solo, from design to deploy.</p>
        </div>

        <article className="feature">
          <a className="feature__shot ticks" href="https://boringtoolsai.com" target="_blank" rel="noreferrer">
            <Image src="/work/boringtools.jpg" alt="BoringTools home page: micro-tools for everyday tasks" width={786} height={492} />
          </a>
          <div className="feature__body">
            <h3>BoringTools</h3>
            <p>Browser-based micro-tools that run on your device. No signup, files never leave the browser.</p>
            <dl className="figures">
              <div><dt>Tools shipped</dt><dd className="num">101</dd></div>
              <div><dt>Built in</dt><dd className="num">100<span className="u"> days</span></dd></div>
            </dl>
            <p className="stack">Next.js, TypeScript, WebAssembly, Groq API</p>
            <div className="feature__links">
              <a className="btn btn--sm" href="https://boringtoolsai.com" target="_blank" rel="noreferrer">Visit the site</a>
              <Link className="text-link" href="/projects/boringtools">Case study</Link>
            </div>
          </div>
        </article>

        <article className="feature">
          <a className="feature__shot ticks" href="https://github.com/ius-sharma/smriti" target="_blank" rel="noreferrer">
            <Image src="/work/smriti.jpg" alt="Smriti home page: a digital tribute wall to teachers" width={786} height={492} />
          </a>
          <div className="feature__body">
            <h3>Smriti</h3>
            <p>A digital tribute wall where students thank the teachers who shaped them.</p>
            <p className="stack">Next.js, Supabase, Resend</p>
            <div className="feature__links">
              <a className="btn btn--sm btn--line" href="https://github.com/ius-sharma/smriti" target="_blank" rel="noreferrer">View the code</a>
            </div>
          </div>
        </article>

        <div className="log">
          <h3 className="log__title">More builds</h3>
          <table>
            <thead>
              <tr><th scope="col">Project</th><th scope="col">What it does</th><th scope="col">Stack</th><th scope="col"><span className="visually-hidden">Link</span></th></tr>
            </thead>
            <tbody>
              {more.map((p) => (
                <tr key={p.slug}>
                  <th scope="row">{p.name}</th>
                  <td>{p.what}</td>
                  <td className="muted">{p.stack}</td>
                  <td className="log__link">{p.href ? <a className="text-link" href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{p.label}</a> : <span className="muted">{p.label}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="services" className="services container" aria-labelledby="services-title">
        <div className="section-head">
          <h2 id="services-title">What I build for you</h2>
          <p className="section-head__note">Start with the website. Add the rest when you need it.</p>
        </div>
        <ol className="svc">
          {services.map((item, i) => (
            <li key={item.title} className="svc__row">
              <span className="svc__n num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="svc__title">{item.title}</h3>
              <p className="svc__line">{item.line}</p>
              <Link className="text-link svc__link" href={item.href}>{item.cta}</Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="proof container" aria-labelledby="proof-title">
        <div className="proof__fig ticks">
          <p className="proof__num num" aria-hidden="true">101</p>
          <p className="proof__unit">tools, one every day</p>
        </div>
        <div className="proof__text">
          <h2 id="proof-title">I set myself 100 days and shipped 101 tools</h2>
          <dl className="proof__facts">
            <div><dt>GitHub commits</dt><dd className="num">295<span className="u">+</span></dd></div>
            <div><dt>Built by</dt><dd>One person</dd></div>
          </dl>
          <p className="muted">The same pace goes into your site.</p>
        </div>
      </section>

      <section id="contact" className="contact container" aria-labelledby="contact-title">
        <div className="contact__info">
          <h2 id="contact-title">Tell me about your shop</h2>
          <p className="lead">Send a few lines. I reply within a day or two with a plan and a price.</p>
          <ul className="reach">
            <li><span>Email</span><a className="text-link" href={`mailto:${profile.email}?subject=Website%20project`}>{profile.email}</a></li>
            <li><span>WhatsApp</span><a className="text-link" href="https://wa.me/916205882057" target="_blank" rel="noreferrer">{profile.phone}</a></li>
            <li><span>LinkedIn</span><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Ayush Sharma</a></li>
            <li><span>Based in</span><span className="reach__v">{profile.location}</span></li>
          </ul>
        </div>
        <div className="contact__form ticks">
          <HomeContactForm />
        </div>
      </section>

      <SiteFooter home />
    </div>
  );
}
