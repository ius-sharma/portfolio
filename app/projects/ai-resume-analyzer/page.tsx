import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import type { Metadata } from "next";
import { getProject } from "@/lib/content/projects";

const project = getProject("ai-resume-analyzer");

export const metadata: Metadata = {
  title: "AI Resume Analyzer Project",
  description:
    "Case study of AI Resume Analyzer: PDF parsing, resume scoring, skill-gap analysis, and AI-powered improvement suggestions.",
  alternates: {
    canonical: "/projects/ai-resume-analyzer",
  },
};

export default function AiResumeAnalyzerPage() {
  return (
    <>
      <SiteNav />
      <main className="sub container">
        <header className="sub__head">
          <Link className="back-link" href="/#work">Back to work</Link>
          <p className="sub__meta">Case study</p>
          <h1>AI Resume Analyzer</h1>
          <p className="lead">
            An AI-powered web application that analyzes uploaded resumes and returns structured, actionable feedback in seconds. The app scores resumes, detects missing skills, and suggests improvements so users can optimize their profile faster.
          </p>
          <div className="actions">
            <a className="btn" href={project.links.live!} target="_blank" rel="noreferrer">Open the live project</a>
            <a className="btn btn--line" href={project.links.code!} target="_blank" rel="noreferrer">GitHub repository</a>
            <a className="text-link" href="/contact?subject=Project%20Discussion%20-%20AI%20Resume%20Analyzer">Discuss this project</a>
          </div>
        </header>

        <div className="shots">
          {project.screenshots.map((shot) => (
            <figure key={shot.src}>
              <Image src={shot.src} alt={shot.alt} width={1400} height={900} />
              <figcaption>{shot.alt}</figcaption>
            </figure>
          ))}
        </div>

        <div className="rows">
          <section className="row">
            <h2>Problem</h2>
            <div className="row__body"><p>Many job seekers struggle to understand why their resume is not shortlisted. Manual feedback is slow and often generic.</p></div>
          </section>
          <section className="row">
            <h2>Solution</h2>
            <div className="row__body"><p>Built a full-stack resume analyzer that accepts PDF uploads, processes content, and uses LLM APIs to generate resume score, missing skills, and practical suggestions instantly.</p></div>
          </section>
          <section className="row">
            <h2>Core features</h2>
            <div className="row__body">
              <ul className="bullets bullets--two">
                <li>PDF resume upload and parsing</li>
                <li>AI-powered resume analysis</li>
                <li>Resume score out of 100</li>
                <li>Missing skills detection</li>
                <li>Improvement suggestions</li>
                <li>Responsive modern UI</li>
              </ul>
            </div>
          </section>
          <section className="row">
            <h2>Tech stack</h2>
            <div className="row__body"><p>React, Tailwind CSS, Node.js, Express, Groq LLaMA 3, pdf-parse, Vercel, Render</p></div>
          </section>
          <section className="row">
            <h2>Future improvements</h2>
            <div className="row__body">
              <ul className="bullets">
                <li>User authentication and profile dashboard</li>
                <li>Resume history with version comparison</li>
                <li>More explainable and granular AI scoring</li>
                <li>Enhanced drag-and-drop upload experience</li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
