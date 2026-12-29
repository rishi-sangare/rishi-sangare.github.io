import type { Project } from "@/data/projects";
import { BlockFigure } from "./BlockFigure";

export function CaseStudy({ p }: { p: Project }) {
  return (
    <article>
      <h1 className="cs-title">{p.title}</h1>
      <p className="cs-line">{p.line}</p>
      {p.figure && <BlockFigure name={p.figure.name} alt={p.figure.alt} />}
      <dl className="cs-meta">
        <div><dt>For</dt><dd>{p.org}</dd></div><div><dt>My part</dt><dd>{p.role}</dd></div><div><dt>When</dt><dd>{p.when}</dd></div>
      </dl>
      <div className="cs-nums">{p.numbers.map((n) => <div key={n.l}><b>{n.v}</b><span>{n.l}</span></div>)}</div>
      {p.sections.map((s) => (
        <section className="cs-sec" key={s.h}>
          <h2>{s.h}</h2>
          {s.body && <p>{s.body}</p>}
          {s.items && <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>}
        </section>
      ))}
      <section className="cs-sec"><h2>Built with</h2><p>{p.stack.join(", ")}</p></section>
      {!!p.links?.length && <div className="st-links left">{p.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</div>}
    </article>
  );
}
