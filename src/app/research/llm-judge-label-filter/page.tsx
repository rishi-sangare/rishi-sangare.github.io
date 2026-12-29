import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";

const title = "Filtering Noisy Labels with an LLM Judge Did Not Help: A Small Controlled Study";
const url = "https://rishi-sangare.github.io/research/llm-judge-label-filter/";
const pdf = "Sangare-2026-LLM-Judge-Label-Filter.pdf";
const doi = "10.5281/zenodo.25764308";

// The citation_ tags are what Google Scholar reads. The PDF must sit in the same folder as this page.
export const metadata: Metadata = {
  title: `${title} · Rishi Sangare`,
  description: "Technical report, December 2026. An LLM judge removed 92% of wrong training labels, but the fine-tuned model did not get better.",
  alternates: { canonical: url },
  other: {
    citation_title: title,
    citation_author: "Rishi Sangare",
    citation_publication_date: "2026/12/29",
    citation_doi: doi,
    citation_language: "en",
    citation_pdf_url: url + pdf,
  },
};

export default function Paper() {
  return (
    <>
      <SiteHeader current="/research/" />
      <main className="pg">
        <h1 className="cs-title paper">{title}</h1>
        <p className="cs-line">Rishi Sangare<br />Technical report, 29 December 2026</p>
        <div className="st-links left"><a href={pdf}>Read the PDF (4 pages)</a><a href="https://github.com/rishi-sangare/label-noise-lora">See the code and the results</a></div>
        <section className="cs-sec">
        <h2>Abstract</h2>
        <p>A common way to clean training data is to let a larger language model check each label and drop the examples it disagrees with. I tested this on a small, controlled case. I fine-tuned Qwen2.5-0.5B with LoRA on 2,000 news articles, with 0%, 20% or 40% of the labels made wrong on purpose, using three seeds per condition (18 runs). With 40% random noise the model scored 81.1%. A 3B judge then removed 92% of the wrong labels, but the model trained on the filtered data scored 79.3%, a difference within the noise of this experiment. The judge had also dropped 367 correct examples, and not evenly: it kept 361 Business articles and only 95 Sci/Tech articles. Recall on Sci/Tech fell in every seed. A clean set of the same size scored 87.5%, so having fewer examples does not explain the result. Before trusting a judge as a filter, check the class balance of what it keeps, and not only how many errors it removes.</p>
        </section>
        <section className="cs-sec">
        <h2>How to cite</h2>
        <p>Sangare, R. (2026). {title}. Technical report. Zenodo. <a href={`https://doi.org/${doi}`}>doi.org/{doi}</a></p>
        </section>
      </main>
    </>
  );
}
