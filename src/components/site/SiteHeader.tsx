import { person } from "@/data/projects";

const pages = [["Research", "/research/"], ["Work", "/work/"], ["CV", "/cv/"]] as const;

export function SiteHeader({ current, sound = false }: { current?: string; sound?: boolean }) {
  return (
    <header className="sh">
      <a className="sh-me" href="/">{person.name}</a>
      <nav aria-label="Site">
        {pages.map(([t, href]) => <a key={href} href={href} aria-current={current === href ? "page" : undefined}>{t}</a>)}
        <a className="sh-gh" href={person.github}>GitHub</a>
        {sound && <button type="button" data-sound aria-pressed="false" className="sh-sound live-only"><span>Sound</span><b aria-hidden="true"><i /><i /><i /><i /></b></button>}
      </nav>
    </header>
  );
}
