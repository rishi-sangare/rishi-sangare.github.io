import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";

export const metadata: Metadata = {
  title: "How this site works · Rishi Sangare",
  description: "What the blocks mean, where the numbers come from, and what is only a picture.",
};

const rows: [string, string][] = [
  ["The blocks", "9,000 of them, drawn on your graphics card. Every scene is a new arrangement of the same blocks, and each block travels in its own turn. Your scroll drives the story."],
  ["The model", "Attention weights from GPT-2 small, worked out ahead of time for the four questions on the home page. GPT-2 does not run in your browser. Block size and brightness follow the real weight."],
  ["The experiments", "The training and security scenes are drawn answer by answer from saved results. The code and the results are on GitHub."],
  ["Work for clients", "The candidate search scene shows one published total, 68 of 100. Which cubes fall is random, and no client data is used."],
  ["Counted piles", "Project pictures count something real: tests, live turns, test callers or records. The caption says what one block stands for."],
  ["The road", "One step is one month, from January 2021 to December 2026. A wall covers the months of a job or project. Its height means nothing."],
  ["The portrait", "Made from two photos: depth was estimated by a model, then each spot became a block. The photos are not on the site."],
  ["The sound", "Made live in your browser, and off until you turn it on. Each word plays a note from its token number, and scroll speed moves the air."],
  ["Without 3D", "If your device cannot run the 3D, or you ask for less motion, you get the same story with still pictures or without the travel."],
];

export default function Colophon() {
  return (
    <>
      <SiteHeader />
      <main className="pg">
        <h1 className="cs-title">How this site works</h1>
        <p className="cs-line">What the blocks mean, where the numbers come from, and what is only a picture.</p>
        <dl className="cs-meta wide">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </main>
    </>
  );
}
