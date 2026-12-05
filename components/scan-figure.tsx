"use client";

import { useCallback, useRef } from "react";
import StoreScan from "./store-scan";

export default function ScanFigure() {
  const line = useRef<SVGLineElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const onPin = useCallback((x: number, y: number) => {
    if (!line.current || !dot.current) return;
    line.current.setAttribute("x1", String(x * 100));
    line.current.setAttribute("y1", String(y * 100));
    dot.current.setAttribute("cx", String(x * 100));
    dot.current.setAttribute("cy", String(y * 100));
  }, []);

  return (
    <figure className="scan ticks" aria-label="A shop front drawn as a 3D point scan, with a location pin above it">
      <StoreScan onPin={onPin} />
      <svg className="scan__leader" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line ref={line} x1="50" y1="20" x2="80" y2="12" className="scan__lead" />
        <circle ref={dot} cx="50" cy="20" r="0.5" />
      </svg>
      <figcaption className="scan__note">
        <b>Your shop</b>
        where people search
      </figcaption>
    </figure>
  );
}
