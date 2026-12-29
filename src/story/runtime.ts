// One scroll clock drives everything: blocks, camera, text and sound. The page works without this file; if WebGL2 is
// missing or anything throws, the caller removes the "gl" class and the plain page shows again.
import * as THREE from "three";
import { createSound } from "./sound";
import { createStage, type Stage } from "./stage";

export type Ctx = {
  stage: Stage; root: HTMLElement; steps: HTMLElement[]; reduced: boolean;
  pointer: { x: number; y: number; on: boolean };
  sound: ReturnType<typeof createSound>;
  go: (k: number) => void;
  /** change the text of one step */
  text: (k: number, h: string, p: string) => void;
};
export type Show = {
  /** (re)build every layout; called once and again when the phone layout switches */
  build: (phone: boolean) => void;
  /** draw one frame. s is the eased position between steps, free = where the picture may go, in pixels */
  frame: (f: { s: number; dt: number; now: number; free: { top: number; height: number }; phone: boolean }) => void;
  /** the reader arrived at step k */
  arrive?: (k: number) => void;
  /** token ids, for the pitch of the sound */
  ids: () => number[];
  dispose?: () => void;
};

const damp = (rate: number, dt: number) => 1 - Math.exp(-dt * rate);

export function start(root: HTMLElement, sheets: number, make: (c: Ctx) => Show) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const canvas = $<HTMLCanvasElement>(".st-gl"), steps = [...root.querySelectorAll<HTMLElement>("[data-step]")], K = steps.length;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, off = new AbortController(), on = { signal: off.signal };
  const stage = createStage(canvas, $(".st-lab"), sheets), sound = createSound(), pointer = { x: 9, y: 9, on: false };
  let phone = innerWidth < 760, prog = 0, shown = -1, raf = 0, last = performance.now(), top = 0, per = 1, off0 = 0, visible = true;

  const measure = () => { off0 = root.getBoundingClientRect().top + scrollY; per = Math.max(1, (root.offsetHeight - stage.H) / (K - 1)); };
  const target = () => THREE.MathUtils.clamp((scrollY - off0) / per, 0, K - 1);
  const go = (k: number, smooth = true) => scrollTo({ top: off0 + k * per, behavior: smooth && !reduced ? "smooth" : "instant" });
  const panelTop = () => (steps[Math.max(0, shown)]?.offsetTop ?? stage.H * .74);

  const text = (k: number, h: string, p: string) => { const e = steps[k]; e.querySelector("[data-h]")!.textContent = h; e.querySelector("[data-p]")!.textContent = p; };
  const ctx: Ctx = { stage, root, steps, reduced, pointer, sound, go, text };
  stage.size(); const show = make(ctx); show.build(phone); measure(); prog = target(); top = panelTop();

  // navigation: the side dots, links to a step anywhere on the page, and keyboard focus moving through the text
  const dots = [...root.querySelectorAll<HTMLAnchorElement>(".st-nav a")];
  const stepOf = (hash: string) => steps.findIndex((e) => "#" + e.id === hash);
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a"); if (!a || a.pathname !== location.pathname || !a.hash) return;
    const k = stepOf(a.hash); if (k >= 0) { e.preventDefault(); history.replaceState(null, "", a.hash); go(k); }
  }, on);
  root.addEventListener("focusin", (e) => { const k = steps.findIndex((s) => s.contains(e.target as Node)); if (k >= 0 && k !== shown) go(k, false); }, on);
  if (stepOf(location.hash) >= 0) { go(stepOf(location.hash), false); prog = target(); }

  addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect(); pointer.x = (e.clientX - r.left) / r.width * 2 - 1; pointer.y = 1 - (e.clientY - r.top) / r.height * 2; pointer.on = e.pointerType === "mouse" && Math.abs(pointer.y) <= 1;
  }, on);
  document.documentElement.addEventListener("pointerleave", () => { pointer.on = false; }, on);

  const sb = document.querySelector<HTMLButtonElement>("[data-sound]");
  sb?.addEventListener("click", async () => {
    const v = await sound.toggle(); sb.setAttribute("aria-pressed", String(v)); if (v) sound.tokens(show.ids());
  }, on);
  document.addEventListener("visibilitychange", () => sound.hidden(document.hidden), on);

  const arrive = (k: number) => {
    const first = shown < 0; shown = k; steps.forEach((e, i) => e.classList.toggle("on", i === k));
    dots.forEach((d, i) => i === k ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current"));
    if (!first) {
      sound.chapter(k, show.ids().map((_, i, a) => (i + 1) / a.length), show.ids()); if (k === K - 1) sound.lock(true);
      if (!reduced) [...steps[k].children].forEach((e, i) => { e.getAnimations().forEach((x) => x.cancel()); e.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: "cubic-bezier(.23,1,.32,1)", delay: i * 45, fill: "backwards" }); });
    }
    show.arrive?.(k);
  };
  const resize = () => { stage.size(); const p = innerWidth < 760; if (p !== phone) { phone = p; show.build(phone); } measure(); };
  addEventListener("resize", resize, on);
  const seen = new IntersectionObserver((es) => { const was = visible; visible = es[es.length - 1].isIntersecting; if (visible && !was) { last = performance.now(); raf = requestAnimationFrame(frame); } }); seen.observe(canvas);

  function frame(now: number) {
    if (!visible) return;
    const dt = Math.min(.05, (now - last) / 1000), was = prog, goal = target(); last = now;
    prog = reduced ? Math.round(goal) : prog + (goal - prog) * damp(9, dt); if (Math.abs(goal - prog) < 5e-4) prog = goal;
    sound.vel((prog - was) / Math.max(dt, 1e-3));
    const k = Math.round(prog); if (k !== shown) arrive(k);
    top += (panelTop() - top) * damp(6, dt);
    const i = Math.floor(prog), s = i + THREE.MathUtils.clamp((prog - i - .13) / .74, 0, 1), head = 62; // each step holds still for a moment
    const P = stage.blocks.U; P.uP.value.set(pointer.x, pointer.y, P.uP.value.z);
    show.frame({ s, dt, now, phone, free: { top: head, height: Math.max(80, top - 14 - head) } });
    stage.draw(); raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => { off.abort(); cancelAnimationFrame(raf); visible = false; seen.disconnect(); show.dispose?.(); sound.close(); stage.dispose(); };
}
export { damp };
