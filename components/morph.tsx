import { ViewTransition } from "react";

/**
 * Elements that carry over between pages. The home card and the project page share "shot" and
 * "title"; the "Next project" link shares "next" with the title of the page it opens.
 * Each child must be a single element.
 */
export function Morph({ part, slug, children }: { part: "shot" | "title" | "next"; slug: string; children: React.ReactNode }) {
  return (
    <ViewTransition
      name={`${part}-${slug}`}
      share={part === "shot" ? "morph-shot" : "morph-title"}
      enter={part === "shot" ? { next: "rise", default: "none" } : "none"}
      exit="none"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/** Comes up from below when a project page opens. */
export function Rise({ children }: { children: React.ReactNode }) {
  return <ViewTransition enter={{ open: "rise", next: "rise", default: "none" }} exit="none" default="none">{children}</ViewTransition>;
}
