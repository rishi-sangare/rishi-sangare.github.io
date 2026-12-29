"use client";
import { useEffect } from "react";

/** Starts the 3D engine. If it cannot start, the "gl" class goes away and the plain page shows. */
export function EngineMount({ engine }: { engine: "home" | "road" }) {
  useEffect(() => {
    let stop: (() => void) | undefined, alive = true; const html = document.documentElement;
    const plain = () => html.classList.remove("gl", "live");
    // old links opened a project on the home page
    const old = location.hash.slice(1); if (engine === "home" && ["crm-migration", "matching", "evals", "refinecv", "recruiter-copilot", "mitwa", "studio"].includes(old)) { location.replace(`/work/${old}/`); return; }
    if (!html.classList.contains("gl")) return;
    const root = document.querySelector<HTMLElement>(`[data-engine="${engine}"]`)!;
    (engine === "home" ? import("@/story/home").then((m) => m.startHome) : import("@/story/road").then((m) => m.startRoad))
      .then(async (start) => { await document.fonts?.ready; if (!alive) return; html.classList.add("gl"); stop = start(root); html.classList.add("live"); })
      .catch((e) => { console.error(e); plain(); });
    const lost = () => plain(), canvas = root.querySelector("canvas")!; canvas.addEventListener("webglcontextlost", lost);
    return () => { alive = false; canvas.removeEventListener("webglcontextlost", lost); stop?.(); };
  }, [engine]);
  return null;
}
