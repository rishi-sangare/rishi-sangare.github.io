"use client";
import { useEffect, useRef } from "react";
import type { FigureName } from "@/story/figure";

/** A small picture made of the same blocks as the home page. Falls back to a still image. */
export function BlockFigure({ name, alt }: { name: FigureName; alt: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!; let stop: (() => void) | undefined, alive = true, near = false; if (!document.documentElement.classList.contains("gl")) return;
    // load the engine only when the picture is close, and let go of the GPU when it is far away
    const io = new IntersectionObserver((es) => {
      near = es[es.length - 1].isIntersecting; if (!near) { stop?.(); stop = undefined; return; }
      if (!stop) import("@/story/figure").then((m) => { if (!alive || !near || stop) return; try { stop = m.startFigure(el, name); } catch { el.classList.add("still"); } }).catch(() => el.classList.add("still"));
    }, { rootMargin: "600px" });
    io.observe(el); return () => { alive = false; io.disconnect(); stop?.(); };
  }, [name]);
  return (
    <figure className="bf" ref={ref} role="img" aria-label={alt}>
      <img src={`/stills/${name}.webp`} alt="" width={1400} height={760} loading="lazy" />
      <canvas aria-hidden="true" /><div className="st-lab" aria-hidden="true" />
    </figure>
  );
}
