import Link from "next/link";
import type { Metadata } from "next";
import { Story } from "@/components/site/Story";
import { alsoOnGitHub, bySlug, own, person } from "@/data/projects";
import { stops } from "@/data/road";

export const metadata: Metadata = {
  title: "Work · Rishi Sangare",
  description: "My journey month by month, and every project: candidate matching, evals, RefineCV, Recruiter Copilot, a data migration and my own experiments.",
};

type Row = { href: string; title: string; line: string; v: string; l: string; img?: string };
const fromProject = (slug: string): Row => { const p = bySlug(slug)!; return { href: `/work/${slug}/`, title: p.title, line: p.line, v: p.numbers[0].v, l: p.numbers[0].l, img: p.figure?.name }; };
const groups: [string, Row[]][] = [
  ["At LD Technologies", ["matching", "evals", "refinecv", "recruiter-copilot", "crm-migration"].map(fromProject)],
  ["My own projects", own],
  ["Before and beside", ["mitwa", "studio"].map(fromProject)],
];

export default function Work() {
  return (
    <main>
      <Story engine="road" steps={stops.map(({ wall: _wall, ...s }) => s)} screens={95} current="/work/" />
      <section id="projects" className="pl" aria-label="All projects">
        {groups.map(([title, rows]) => (
          <div key={title} className="pl-group">
            <h2>{title}</h2>
            <ul>
              {rows.map((r) => (
                <li key={r.href}><a href={r.href}>
                  {r.img ? <img src={`/stills/thumb-${r.img}.webp`} alt="" width={560} height={304} loading="lazy" /> : <span className="pl-blank" aria-hidden="true" />}
                  <span className="pl-t"><b>{r.title}</b><span>{r.line}</span></span>
                  <span className="pl-n"><b>{r.v}</b><span>{r.l}</span></span>
                </a></li>
              ))}
            </ul>
          </div>
        ))}
        <p className="pl-also">Also on GitHub: {alsoOnGitHub.map((x, i) => <span key={x.repo}>{i ? "; " : ""}<a href={`${person.github}/${x.repo}`}>{x.name}</a>, {x.what}</span>)}. The pictures are explained in <Link href="/colophon/">how this site works</Link>.</p>
      </section>
    </main>
  );
}
