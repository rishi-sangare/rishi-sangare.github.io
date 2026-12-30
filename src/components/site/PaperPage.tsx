import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { papers } from "@/data/papers";

const base = "https://rishi-sangare.github.io/research/";
const get = (slug: string) => papers.find((p) => p.slug === slug)!;

// The citation_ tags are what Google Scholar reads. The PDF must sit in the same folder as the page.
export function paperMeta(slug: string): Metadata {
  const p = get(slug), url = `${base}${slug}/`;
  return {
    title: `${p.title} · Rishi Sangare`,
    description: `Technical report, December 2026. ${p.result}`,
    alternates: { canonical: url },
    other: {
      citation_title: p.title,
      citation_author: "Rishi Sangare",
      citation_publication_date: p.date.replaceAll("-", "/"),
      citation_language: "en",
      citation_pdf_url: url + p.pdf,
    },
  };
}

export function PaperPage({ slug }: { slug: string }) {
  const p = get(slug);
  return (
    <>
      <SiteHeader current="/research/" />
      <main className="pg">
        <h1 className="cs-title paper">{p.title}</h1>
        <p className="cs-line">Rishi Sangare<br />Technical report, {p.dateLong}</p>
        <div className="st-links left"><a href={p.pdf}>Read the PDF ({p.pages} pages)</a><a href={p.code}>See the plan, the code and the raw records</a></div>
        <section className="cs-sec">
          <h2>Abstract</h2>
          <p>{p.abstract}</p>
        </section>
        <section className="cs-sec">
          <h2>How this was made</h2>
          <p>Claude, an AI assistant, did much of the work: it helped plan the study, wrote most of the code, ran the checks and wrote the first draft. The report says so in full. It has not been peer reviewed.</p>
        </section>
        <section className="cs-sec">
          <h2>How to cite</h2>
          <p>Sangare, R. (2026). {p.title}. Technical report. <a href={`${base}${slug}/`}>{`rishi-sangare.github.io/research/${slug}/`}</a></p>
        </section>
      </main>
    </>
  );
}
