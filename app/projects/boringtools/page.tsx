import Link from "next/link";
import type { Metadata } from "next";
import { getProject } from "@/lib/content/projects";
import { boringToolsSamples } from "@/lib/content/boringtools";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";

const project = getProject("boringtools");

export const metadata: Metadata = {
  title: "BoringTools – 101 Browser Micro-Utilities",
  description:
    "Case study of BoringTools: 101 browser-based web tools shipped in 100 days using Next.js, TypeScript, Tailwind CSS, WebAssembly, and Groq API.",
  alternates: {
    canonical: "/projects/boringtools",
  },
};

export default function BoringToolsPage() {
  return (
    <>
      <SiteNav />
      <main className="sub container">
        <header className="sub__head">
          <Link className="back-link" href="/#work">Back to work</Link>
          <p className="sub__meta">Case study, solo project</p>
          <h1>BoringTools</h1>
          <p className="lead">{project.summary}</p>
          <div className="actions">
            <a className="btn" href={project.links.live!} target="_blank" rel="noreferrer">Open boringtoolsai.com</a>
            <a className="btn btn--line" href={project.links.code!} target="_blank" rel="noreferrer">GitHub repository</a>
            <a className="text-link" href="/contact?subject=Project%20Discussion%20-%20BoringTools">Discuss this project</a>
          </div>
        </header>

        <div className="rows">
          <section className="row">
            <h2>The 100-day challenge</h2>
            <div className="row__body">
              <dl className="figures">
                <div><dt>Tools shipped</dt><dd className="num">101</dd></div>
                <div><dt>Days</dt><dd className="num">100</dd></div>
                <div><dt>GitHub commits</dt><dd className="num">295<span className="u">+</span></dd></div>
              </dl>
              <p>Shipped 101 functional utilities in 100 consecutive days with 295+ GitHub commits, establishing a unified design system and keyboard accessibility.</p>
            </div>
          </section>

          <section className="row">
            <h2>Highlights and architecture</h2>
            <div className="row__body">
              <ul className="bullets">
                <li><strong>101 privacy-first tools:</strong> core utilities process data locally; selected AI features use external APIs.</li>
                <li><strong>WebAssembly integration:</strong> LibreOffice WASM for in-browser DOC-to-PDF conversion with custom COOP/COEP headers.</li>
                <li><strong>AI-powered tools:</strong> Groq API for real-time prompt generation and Playlist IQ.</li>
                <li><strong>Performance and SEO:</strong> dynamic imports, route-based code splitting, and search metadata.</li>
              </ul>
            </div>
          </section>

          <section className="row">
            <h2>Tech stack</h2>
            <div className="row__body"><p>{project.stack.join(", ")}</p></div>
          </section>

          <section className="row">
            <h2>Sample utilities</h2>
            <div className="row__body samples">
              {boringToolsSamples.slice(0, 8).map((tool) => (
                <article key={tool.day} className="sample">
                  <h3><span>{tool.day}</span> {tool.title}</h3>
                  <p>{tool.features.join(", ")}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="row">
            <h2>UI, UX and accessibility</h2>
            <div className="row__body">
              <ul className="bullets">
                <li>Unified responsive design system across all 101 tools</li>
                <li>Keyboard navigation across the tool interface</li>
                <li>Dark and light theme support</li>
              </ul>
            </div>
          </section>

          <section className="row">
            <h2>Product philosophy</h2>
            <div className="row__body">
              <p className="quote">Boring problems. Ultra-fast, privacy-first solutions</p>
              <p>Browser-based utilities for everyday tasks, with API-powered features where AI processing is needed.</p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
