// One small block picture: the blocks rise into place when it scrolls into view, then lean toward the pointer.
import * as L from "./layouts";
import { createStage } from "./stage";
import { damp } from "./runtime";

export type FigureName = "matching" | "noise" | "fixes" | "checker" | "gain" | "refinecv" | "copilot" | "migration" | "mitwa" | "frontdesk" | "collector";
const draws: Record<FigureName, L.Draw> = { matching: L.matching, noise: L.noise, fixes: L.fixes, checker: L.checker, gain: L.gain, refinecv: L.refinecv, copilot: L.copilot, migration: L.migration, mitwa: L.mitwa, frontdesk: L.frontdesk, collector: L.collector };

export function startFigure(root: HTMLElement, name: FigureName) {
  const draw = draws[name];
  const canvas = root.querySelector("canvas")!, stage = createStage(canvas, root.querySelector<HTMLElement>(".st-lab")!, 2), { blocks, world } = stage, U = blocks.U, off = new AbortController();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches; let plan!: L.Layout, phone = false, raf = 0, last = 0, t = reduced ? 1 : 0, px = 0, py = 0, on = 0, live = false;
  const build = () => {
    phone = root.clientWidth < 620; const flat = blocks.sheet(0), up = blocks.sheet(1); let n = 0;
    plan = draw({ set: (i, x, y, z, w, h, d, v, o) => { up.set(i, x, y, z, w, h, d, v, o); flat.set(i, x, y, 0, w * .5, h * .5, .004, .12, o); n = Math.max(n, i + 1); }, spare: (k) => { up.spare(k); flat.spare(k); } }, phone);
    stage.labels(1, plan.labels); blocks.commit();
  };
  const frame = (now: number) => {
    if (!live) return; const dt = Math.min(.05, (now - last) / 1000), k = damp(6, dt); last = now;
    t = Math.min(1, t + dt / 1.7); U.uS.value = t; on += ((px || py ? 1 : 0) - on) * k;
    world.scale.setScalar(Math.min(stage.viewW * .94 / plan.fit[0], stage.viewH * .84 / plan.fit[1])); world.position.y = stage.viewH * .03;
    const sway = reduced ? 0 : Math.sin(now / 4200) * .04; world.rotation.y += (plan.ry + px * .16 + sway - world.rotation.y) * k; world.rotation.x += (plan.rx - py * .1 - world.rotation.x) * k; world.updateMatrixWorld();
    U.uP.value.set(px, py, reduced ? 0 : on); stage.pin(1, Math.max(0, t * 3 - 2)); stage.draw(); raf = requestAnimationFrame(frame);
  };
  stage.size(); build(); world.rotation.set(plan.rx, plan.ry, 0);
  addEventListener("resize", () => { stage.size(); if (root.clientWidth < 620 !== phone) build(); }, { signal: off.signal });
  root.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = canvas.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1; py = 1 - (e.clientY - r.top) / r.height * 2; }, { signal: off.signal });
  root.addEventListener("pointerleave", () => { px = py = 0; }, { signal: off.signal });
  const io = new IntersectionObserver((es) => { const was = live; live = es[es.length - 1].isIntersecting; if (live && !was) { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); } }, { threshold: .15 }); io.observe(root);
  return () => { live = false; off.abort(); io.disconnect(); cancelAnimationFrame(raf); stage.dispose(); canvas.replaceWith(canvas.cloneNode()); }; // a canvas that let go of the GPU cannot be used again
}
