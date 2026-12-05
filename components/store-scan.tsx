"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; z: number; found?: boolean };

// A small shop front, sampled as surface points (metres). y is up.
function buildStore(): P[] {
  const pts: P[] = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const W = 6, D = 4, H = 4.4;
  const face = (n: number, f: (u: number, v: number) => P | null) => {
    for (let i = 0; i < n; i++) { const p = f(rnd(), rnd()); if (p) pts.push(p); }
  };
  const inRect = (x: number, y: number, x0: number, y0: number, x1: number, y1: number) => x > x0 && x < x1 && y > y0 && y < y1;

  // front wall with a door and a window (glass returns few points)
  face(5200, (u, v) => {
    const x = (u - 0.5) * W, y = v * H;
    const door = inRect(x, y, 1.1, 0, 2.2, 2.3);
    const win = inRect(x, y, -2.5, 0.8, 0.6, 2.3);
    if ((door || win) && rnd() > 0.08) return null;
    return { x, y, z: D / 2 };
  });
  // window frame and mullions
  face(500, (u) => { const t = u * 4; const k = Math.floor(t); const s = t - k;
    if (k === 0) return { x: -2.5 + s * 3.1, y: 0.8, z: D / 2 + 0.04 };
    if (k === 1) return { x: -2.5 + s * 3.1, y: 2.3, z: D / 2 + 0.04 };
    if (k === 2) return { x: -0.95, y: 0.8 + s * 1.5, z: D / 2 + 0.04 };
    return { x: -2.5, y: 0.8 + s * 1.5, z: D / 2 + 0.04 }; });
  // goods behind the glass: three shelves
  face(700, (u, v) => ({ x: -2.4 + u * 2.9, y: 1.0 + Math.floor(v * 3) * 0.45, z: D / 2 - 0.5 - rnd() * 0.3 }));
  // side and back walls
  face(2600, (u, v) => ({ x: (rnd() > 0.5 ? 1 : -1) * W / 2, y: v * H, z: (u - 0.5) * D }));
  face(1800, (u, v) => ({ x: (u - 0.5) * W, y: v * H, z: -D / 2 }));
  // flat roof with a parapet
  face(1700, (u, v) => ({ x: (u - 0.5) * W, y: H, z: (v - 0.5) * D }));
  face(700, (u, v) => { const e = Math.floor(u * 4); const s = rnd() - 0.5;
    const y = H + v * 0.35;
    if (e === 0) return { x: s * W, y, z: D / 2 }; if (e === 1) return { x: s * W, y, z: -D / 2 };
    if (e === 2) return { x: W / 2, y, z: s * D }; return { x: -W / 2, y, z: s * D }; });
  // sign board above the awning
  face(900, (u, v) => ({ x: (u - 0.5) * 4.6, y: 3.15 + v * 0.7, z: D / 2 + 0.12 }));
  // striped awning sloping out
  face(2200, (u, v) => { if (Math.floor(u * 12) % 2 === 1 && rnd() > 0.45) return null;
    return { x: (u - 0.5) * W * 0.96, y: 2.9 - v * 0.55, z: D / 2 + v * 1.1 }; });
  // planters by the door
  for (const px of [0.75, 2.6]) face(260, (u, v) => { const a = u * Math.PI * 2; const r = 0.28 * (0.6 + v * 0.4);
    return { x: px + Math.cos(a) * r, y: v * 0.9, z: D / 2 + 0.5 + Math.sin(a) * r }; });
  // pavement, falling off with distance
  face(4200, (u, v) => { const r = Math.sqrt(u) * 6.2, a = v * Math.PI * 2; const x = Math.cos(a) * r, z = Math.sin(a) * r + 0.8;
    if (Math.abs(x) < W / 2 && Math.abs(z) < D / 2) return null; if (rnd() < r / 9) return null; return { x, y: 0, z }; });
  // the pin above the roof: found
  face(900, (u, v) => { const t = u;
    if (t < 0.55) { const a = v * Math.PI * 2, b = Math.acos(2 * rnd() - 1); const r = 0.55;
      return { x: Math.sin(b) * Math.cos(a) * r, y: 6.3 + Math.cos(b) * r, z: Math.sin(b) * Math.sin(a) * r, found: true }; }
    const h = rnd(); const r = 0.5 * h; const a = v * Math.PI * 2;
    return { x: Math.cos(a) * r, y: 5.2 + h * 0.95, z: Math.sin(a) * r, found: true }; });
  return pts;
}

function resolveColor(probe: HTMLElement, css: string) {
  probe.style.color = css;
  return getComputedStyle(probe).color;
}

export default function StoreScan({ onPin }: { onPin?: (x: number, y: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const pts = buildStore();
    const root = getComputedStyle(document.documentElement);
    const lo = root.getPropertyValue("--point-lo").trim();
    const hi = root.getPropertyValue("--point-hi").trim();
    const lime = root.getPropertyValue("--color-accent").trim();
    const probe = document.createElement("span");
    probe.style.display = "none";
    document.body.appendChild(probe);
    const N = 14;
    const ramp = Array.from({ length: N }, (_, i) => resolveColor(probe, `color-mix(in oklab, ${hi} ${Math.round((i / (N - 1)) * 100)}%, ${lo})`));
    const lit = resolveColor(probe, hi);
    const found = resolveColor(probe, lime);
    probe.remove();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let tiltX = 0, tiltY = 0, tx = 0, ty = 0;
    const start = performance.now();

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(canvas);

    const buckets: number[][] = Array.from({ length: N + 2 }, () => []);
    const frame = (now: number) => {
      const t = reduce ? 9000 : now - start;
      tiltX += (tx - tiltX) * 0.05; tiltY += (ty - tiltY) * 0.05;
      const yaw = -0.6 + (t / 70000) * Math.PI * 2 + tiltY * 0.08;
      const pitch = 0.32 + tiltX * 0.06;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const sweepPhase = ((t % 7000) / 7000);
      const ease = sweepPhase < 0.5 ? 2 * sweepPhase * sweepPhase : 1 - Math.pow(-2 * sweepPhase + 2, 2) / 2;
      const sweepY = -0.5 + ease * 8;
      const scale = Math.min(w, h) / 12.5;
      const ox = w * 0.5, oy = h * 0.74;
      for (const b of buckets) b.length = 0;
      const proj = new Float32Array(pts.length * 3);
      let pinX = 0, pinY = 0;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const x1 = p.x * cy - p.z * sy, z1 = p.x * sy + p.z * cy;
        const y2 = p.y * cp - z1 * sp, z2 = p.y * sp + z1 * cp;
        const persp = 14 / (14 - z2);
        const sx = ox + x1 * scale * persp, syy = oy - y2 * scale * persp;
        const ex = (sx - ox) / (w * 0.5), ey = (syy - h * 0.55) / (h * 0.5);
        const edge = ex * ex + ey * ey;
        if (!p.found && edge > 0.62 && ((i * 2654435761) % 1000) / 1000 < (edge - 0.62) * 3) continue;
        proj[i * 3] = sx; proj[i * 3 + 1] = syy; proj[i * 3 + 2] = persp;
        if (p.found) { buckets[N + 1].push(i); if (p.y > 6.2 && p.y < 6.4) { pinX = sx; pinY = syy; } continue; }
        if (Math.abs(p.y - sweepY) < 0.12) { buckets[N].push(i); continue; }
        const k = Math.max(0, Math.min(N - 1, Math.floor((p.y / 4.8) * (N - 1))));
        buckets[k].push(i);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (let b = 0; b < buckets.length; b++) {
        ctx.fillStyle = b === N + 1 ? found : b === N ? lit : ramp[b];
        ctx.globalAlpha = b >= N ? 1 : 0.85;
        for (const i of buckets[b]) {
          const s = 1.35 * proj[i * 3 + 2] * proj[i * 3 + 2];
          ctx.fillRect(proj[i * 3] - s / 2, proj[i * 3 + 1] - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
      onPin?.(pinX / w, pinY / h);
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = ((e.clientY - r.top) / r.height - 0.5) * 2;
      ty = ((e.clientX - r.left) / r.width - 0.5) * 2;
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); };
  }, [onPin]);

  return <canvas ref={ref} aria-hidden="true" />;
}
