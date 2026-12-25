"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

// What has already been seen since the site was opened: coming back to a page never replays it.
const seen = new Set<string>();

/**
 * Plays each [data-r] block once, when it scrolls into view. The HTML arrives visible, and only
 * blocks still below the screen are hidden here, so nothing depends on this script to be readable.
 */
export default function Reveal() {
  const path = usePathname();

  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const keys = new Map<Element, string>();
    const watch = (margin: number) => new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        (target as HTMLElement).dataset.r = "on";
        seen.add(keys.get(target)!);
        observer.unobserve(target);
      }
    }, { rootMargin: `0px 0px ${-margin}% 0px` });
    const soon = watch(12);
    const late = watch(48); // tall pictures: wait until enough of them is on screen

    document.querySelectorAll<HTMLElement>("[data-r]").forEach((block, i) => {
      const key = `${path}:${i}`;
      keys.set(block, key);
      if (seen.has(key)) return;
      if (block.getBoundingClientRect().top > innerHeight * 0.88) {
        block.dataset.r = "armed";
        ("late" in block.dataset ? late : soon).observe(block);
      } else seen.add(key);
    });
    return () => { soon.disconnect(); late.disconnect(); };
  }, [path]);

  return null;
}
