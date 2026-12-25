import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteNav from "@/components/site-nav";
import Reveal from "@/components/reveal";
import { Morph } from "@/components/morph";
import { Words } from "@/components/words";
import { FridayScreens } from "@/components/friday-screens";
import { getProject, projects } from "@/lib/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${project.title} by Ayush Sharma`, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main className="deck">
      <article className={`panel case ${project.shot ? "case-wide" : "case-phone"}`}>
        <SiteNav />
        {/* Longer names get smaller type so every title fills the same line. */}
        <h1 className={project.title.length > 12 ? "long" : undefined}>
          <Morph part="title" slug={project.slug}>
            <span><Morph part="next" slug={project.slug}><span>{project.title}</span></Morph></span>
          </Morph>
        </h1>
        <div className="case-text">
          <p className="case-lead"><Words text={project.lead} /></p>
          <dl className="facts">
            {project.meta.map((item) => (
              <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
            ))}
          </dl>
          {project.links.length > 0 && (
            <div className="actions">
              {project.links.map((link, i) => (
                <a key={link.href} className={i ? "btn btn-line" : "btn"} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
              ))}
            </div>
          )}
        </div>
        {project.shot ? (
          <Morph part="shot" slug={project.slug}>
            <div className="shot case-shot">
              <Image src={project.shot.src} alt={project.shot.alt} width={project.shot.width} height={project.shot.height} sizes="(min-width: 700px) 60vw, 95vw" preload />
            </div>
          </Morph>
        ) : (
          <FridayScreens />
        )}
        <ul className="points">
          {project.points.map((point) => (
            <li key={point.title} data-r=""><h2><Words text={point.title} /></h2><p><Words text={point.text} from={5} /></p></li>
          ))}
        </ul>
      </article>
      <Link href={`/projects/${next.slug}`} className="next" transitionTypes={["next"]}>
        <span className="quiet">Next project</span>
        <Morph part="next" slug={next.slug}><span className="next-title">{next.title}</span></Morph>
      </Link>
      <Reveal />
    </main>
  );
}
