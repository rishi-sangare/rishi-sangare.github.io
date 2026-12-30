import Link from "next/link";
import type { Metadata } from "next";
import { BlockFigure } from "@/components/site/BlockFigure";
import { SiteHeader } from "@/components/site/SiteHeader";
import { papers } from "@/data/papers";
import { person } from "@/data/projects";
import type { FigureName } from "@/story/figure";

export const metadata: Metadata = {
  title: "Research · Rishi Sangare",
  description: "Experiments on where AI models fail and how to test for it: what I tested, what happened, and what it does not show.",
};

const GH = person.github + "/";
type Item = { id: string; title: string; figure: FigureName; alt: string; tested: string; result: string; limit: string; href?: string; paper?: string };

const items: Item[] = [
  {
    id: "travel-claim", title: "A finance task with a tested checker", figure: "checker", alt: "25 tests: 14 near-misses that must fail and 6 right answers that must pass, plus 5 basic checks.", href: GH + "desktop-agent-tasks",
    tested: "An agent must correct a travel claim using a card statement and four emails. A program scores the saved file. I then tested the program itself.",
    result: "25 tests. Right answers in other shapes must pass, and 14 near-misses with one mistake each must fail, with a reason that names the mistake.",
    limit: "One task, and not yet run through the desktop screen. Three Claude models solved it with plain file access, so the reasoning alone is not hard for them.",
  },
  {
    id: "label-noise", title: "Can an AI clean bad training labels?", figure: "noise", alt: "9,000 test answers from 18 training runs, with the wrong ones in orange.", href: GH + "label-noise-lora", paper: "/research/llm-judge-label-filter/",
    tested: "18 LoRA fine-tunes of a 0.5B model on news articles: six kinds of training data, three runs each, 500 test answers a run. Only the labels change.",
    result: "Clean labels gave 87.9%. With 40% wrong it was 81.1%. After a 3B model filtered the wrong ones out it was 79.3%, so the filter did not help. It caught 92% of the wrong labels but also dropped 367 right ones, and left very few science articles.",
    limit: "One small model and one easy task. Gaps under about 3 points are not reliable with three runs.",
  },
  {
    id: "security-fixes", title: "Did the security fix really work?", figure: "fixes", alt: "56 towers, one per fix. Five tall orange ones passed the scanner while the attack still worked.", href: GH + "codeant-fixbench",
    tested: "28 planted security holes in a small app, fixed by two small models. After every fix, the real attack runs again.",
    result: "The 7B model blocked 22 of 28 and the 1.5B model 17 of 28. Five fixes made the scanner warning go away while the attack still worked.",
    limit: "A small app built for this test, and one run per model. Blocked means this attack stopped working, not that the code is safe.",
  },
];

export default function Research() {
  return (
    <>
      <SiteHeader current="/research/" />
      <main className="pg">
        <h1 className="cs-title">I build graders, then try to break them</h1>
        <p className="cs-line">An AI gives an answer, and something has to decide if it is right. I study how that decision goes wrong. These are my own experiments. The newest ones are short technical reports with a plan fixed before the run.</p>
        <section className="rs">
          <h2>Technical reports</h2>
          <ul>
            {papers.map((p) => <li key={p.slug}><a href={`/research/${p.slug}/`}>{p.question}</a> {p.result}</li>)}
            <li><a href="/research/llm-judge-label-filter/">Does an AI judge fix wrong training labels?</a> In a small test it did not. It removed 92% of the wrong labels, and the trained model did not get better.</li>
          </ul>
          <p>Brackets hold 95% intervals.</p>
        </section>
        {items.map((it) => (
          <article key={it.id} id={it.id} className="rs">
            <h2>{it.title}</h2>
            <BlockFigure name={it.figure} alt={it.alt} />
            <dl>
              <div><dt>What I tested</dt><dd>{it.tested}</dd></div>
              <div><dt>What happened</dt><dd>{it.result}</dd></div>
              <div><dt>What it does not show</dt><dd>{it.limit}</dd></div>
            </dl>
            {it.href && <div className="st-links left">{it.paper && <a href={it.paper}>Read the report</a>}<a href={it.href}>See the code and the results</a></div>}
          </article>
        ))}
        <section className="rs">
          <h2>The same habit at work</h2>
          <ul>
            <li>My own reranker test showed a gain of 30%. That looked too good, so I checked it on unseen searches and reported 12.9%. <a href="/work/evals/">Read how I checked it</a></li>
          </ul>
        </section>
        <p className="rs-end">Questions, or a mistake to report: <a href={`mailto:${person.email}`}>{person.email}</a>. The pictures are explained in <Link href="/colophon/">how this site works</Link>.</p>
      </main>
    </>
  );
}
