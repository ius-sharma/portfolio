import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import type { Metadata } from "next";
import { getProject } from "@/lib/content/projects";

const project = getProject("ai-code-reviewer");

export const metadata: Metadata = {
  title: "AI Code Reviewer Project",
  description:
    "Case study of AI Code Reviewer: real-time LLM-based code quality scoring, bug detection, explanations, and code improvement suggestions.",
  alternates: {
    canonical: "/projects/ai-code-reviewer",
  },
};

export default function AiCodeReviewerPage() {
  const features = [
    "Monaco Editor with syntax highlighting",
    "Language selection for JavaScript, TypeScript, Python, Java, C, and C++",
    "File upload for source code analysis",
    "AI code analysis with structured feedback",
    "Code quality score out of 100",
    "AI suggestions for bugs, performance, and best practices",
    "Plain-English explanation of submitted code",
    "AI suggested fixed code with one-click apply",
    "Collapsible sidebar and dark/light mode",
  ];

  const frontendStack = [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Monaco Editor",
  ];

  const backendStack = ["Node.js", "Express", "Groq SDK"];

  return (
    <>
      <SiteNav />
      <main className="sub container">
        <header className="sub__head">
          <Link className="back-link" href="/#work">Back to work</Link>
          <p className="sub__meta">Case study, practice project</p>
          <h1>AI Code Reviewer</h1>
          <p className="lead">
            An AI-powered developer assistant that analyzes source code and returns quality score, actionable suggestions, easy explanations, and improved code fixes using Groq LLM.
          </p>
          <div className="actions">
            <a className="btn" href={project.links.code!} target="_blank" rel="noreferrer">GitHub repository</a>
            <a className="btn btn--line" href="https://github.com/ius-sharma" target="_blank" rel="noreferrer">More projects</a>
            <a className="text-link" href="/contact?subject=Project%20Discussion%20-%20AI%20Code%20Reviewer">Discuss this project</a>
          </div>
        </header>

        <div className="rows">
          <section className="row">
            <h2>Problem</h2>
            <div className="row__body"><p>Developers spend significant time in manual code reviews. Feedback can be inconsistent, and beginners often struggle to understand why code quality is low.</p></div>
          </section>
          <section className="row">
            <h2>Solution</h2>
            <div className="row__body"><p>This project provides instant AI feedback through a clean coding interface. Users can paste or upload code and receive analysis, score, explanation, and improved code in one workflow.</p></div>
          </section>
          <section className="row">
            <h2>Key features</h2>
            <div className="row__body">
              <ul className="bullets">{features.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </section>
          <section className="row">
            <h2>Stack</h2>
            <div className="row__body">
              <p><strong className="ink">Frontend:</strong> {frontendStack.join(", ")}</p>
              <p><strong className="ink">Backend:</strong> {backendStack.join(", ")}</p>
            </div>
          </section>
          <section className="row">
            <h2>Architecture flow</h2>
            <div className="row__body">
              <ol className="steps">
                <li>User enters or uploads source code in Monaco Editor</li>
                <li>Frontend sends code and selected language to backend endpoints</li>
                <li>Backend calls Groq LLM for analysis and explanation generation</li>
                <li>Response returns score, suggestions, explanation, and fixed code</li>
                <li>User reviews output and can apply the AI-suggested fix instantly</li>
              </ol>
            </div>
          </section>
          <section className="row">
            <h2>API endpoints</h2>
            <div className="row__body">
              <p><code>POST /api/analyze-code</code> returns score, suggestions, and fixed code</p>
              <p><code>POST /api/explain-code</code> returns a plain-English explanation of code</p>
              <pre className="code">{`{
  "code": "function sum(a, b) { return a + b; }",
  "language": "javascript"
}`}</pre>
            </div>
          </section>
          <section className="row">
            <h2>Run locally</h2>
            <div className="row__body">
              <pre className="code">{`cd backend
npm install
npm run start

cd frontend
npm install
npm run dev`}</pre>
            </div>
          </section>
          <section className="row">
            <h2>Future improvements</h2>
            <div className="row__body">
              <ul className="bullets">
                <li>Add authentication and project history</li>
                <li>Save previous analyses and compare results</li>
                <li>Improve model prompts for richer feedback</li>
                <li>Add collaborative review mode for teams</li>
              </ul>
              <p className="muted">One of my practice projects, built to strengthen real-world full-stack and AI integration skills.</p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
