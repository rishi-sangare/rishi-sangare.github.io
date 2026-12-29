import type { Step } from "@/data/story";
import { EngineMount } from "./EngineMount";
import { SiteHeader } from "./SiteHeader";

/** A scroll story. Plain headings, text and pictures first; with WebGL2 the engine turns it into one moving scene. */
export function Story({ engine, steps, screens, current, questions }: { engine: "home" | "road"; steps: Step[]; screens: number; current?: string; questions?: string[] }) {
  return (
    <div className={`st st-${engine}`} data-engine={engine} style={{ "--steps": steps.length - 1, "--screens": screens } as React.CSSProperties}>
      <div className="st-stage">
        <canvas className="st-gl" aria-hidden="true" />
        <div className="st-lab" aria-hidden="true" />
        <SiteHeader current={current} sound />
        <nav className="st-nav live-only" aria-label="Steps">{steps.map((s) => <a key={s.id} href={`#${s.id}`} aria-label={s.nav}><span>{s.nav}</span></a>)}</nav>
        <div className="st-steps">
          {steps.map((s, i) => {
            const H = i ? "h2" : "h1";
            return (
              <section key={s.id} id={s.id} data-step className={i ? "st-step" : "st-step on"}>
                {s.still && <img className="st-still" src={s.still} alt="" width={1400} height={760} loading="lazy" />}
                <H data-h>{s.h}</H>
                <p data-p>{s.p}</p>
                {!!s.links?.length && <div className="st-links">{s.links.map((l) => <a key={l.href + l.t} href={l.href}>{l.t}</a>)}</div>}
                {!i && questions && <div className="st-qs live-only">{questions.map((q) => <button key={q} type="button" data-q aria-pressed="false">{q}</button>)}</div>}
              </section>
            );
          })}
        </div>
      </div>
      <EngineMount engine={engine} />
    </div>
  );
}
