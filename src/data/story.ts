// The home page, scene by scene. The page is complete as plain text and pictures; the engine draws over it.
import { person } from "./projects";

export type Link = { t: string; href: string };
export type Step = { id: string; nav: string; h: string; p: string; links?: Link[]; still?: string };
const GH = person.github + "/";

const all: (Step | null)[] = [
  { id: "question", nav: "The question", h: "Who is Rishi Sangare?", p: "I'm an AI and backend engineer. I build AI products and the tests that check them. Scroll, and this question runs through GPT-2." },
  { id: "layers", nav: "Twelve layers", h: "The model reads it in twelve layers", p: "Each sheet is one layer. Each small triangle is one attention head, choosing which earlier words matter." },
  { id: "heads", nav: "144 heads", h: "4,032 numbers for one question", p: "These are GPT-2's real attention weights." },
  { id: "head", nav: "One head", h: "This head only looks one word back", p: "Layer 5, head 12. Each later word puts 100% of its attention on the word just before it, on average. But nothing here says if the final answer is right. Testing that is my work." },
  { id: "matching", nav: "Work", h: "At work, I build candidate search", p: "A recruiter types a job description and gets a ranked shortlist with reasons, in English and Japanese. I built the search, the ranking and the tests that measure them.", links: [{ t: "Read this project", href: "/work/matching/" }, { t: "See my journey", href: "/work/" }] },
  { id: "noise", nav: "Training on wrong answers", h: "What if it learns from wrong answers?", p: "18 training runs, 9,000 test answers. Orange is wrong. Letting an AI clean the bad labels did not help: it threw away most of the examples labelled science.", links: [{ t: "Read the report", href: "/research/llm-judge-label-filter/" }, { t: "See the code", href: GH + "label-noise-lora" }] },
  { id: "fixes", nav: "Security fixes", h: "Did the fix really work?", p: "28 planted security holes, two small models. After every fix I run the attack again. The five orange towers fooled the scanner, but the attack still worked.", links: [{ t: "Read the experiment", href: "/research/#security-fixes" }, { t: "See the code", href: GH + "codeant-fixbench" }] },
  { id: "more", nav: "More projects", h: "What else I have built", p: "One block is one real test, live turn or test caller. Pick a name to open the project.", links: [{ t: "RefineCV", href: "/work/refinecv/" }, { t: "Recruiter Copilot", href: "/work/recruiter-copilot/" }, { t: "Front Desk Ledger", href: GH + "frontdesk-ledger" }, { t: "Collector Replay", href: GH + "collector-replay" }, { t: "Travel claim task", href: "/research/#travel-claim" }] },
  { id: "rishi", nav: "Rishi", h: "Rishi Sangare", p: "I build AI products, and the tests that show where they fail.", links: [{ t: person.email, href: `mailto:${person.email}` }, { t: "Research", href: "/research/" }, { t: "My journey", href: "/work/" }, { t: "CV", href: "/cv/" }, { t: "LinkedIn", href: person.linkedin }] },
];
export const steps = all.filter((s): s is Step => !!s);
