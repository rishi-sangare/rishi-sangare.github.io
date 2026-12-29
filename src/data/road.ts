// The Work page: one step on the road is one month, January 2021 to December 2026.
import { person } from "./projects";
import type { Step } from "./story";

export const FIRST_YEAR = 2021, MONTHS = 72;
/** month index on the road, counted from January 2021 */
const m = (year: number, month: number) => (year - FIRST_YEAR) * 12 + month - 1;
const NOW = m(2026, 12);

/** A wall on the road: which months it covers, and how far from the middle it stands. */
export type Wall = { from: number; to: number; lane: number; name: string };
export type Stop = Step & { wall?: Wall };

export const stops: Stop[] = [
  { id: "start", nav: "2021", h: "My journey, month by month", p: "Each step on this road is one month. It starts in 2021 with a five-year MBA Tech in Computer Engineering at NMIMS, Mumbai.", links: [{ t: "Skip to all projects", href: "#projects" }] },
  { id: "cyber-cell", nav: "Police Cyber Cell", h: "One month with the police Cyber Cell", p: "Thane Police, May 2022. As an intern I supported financial-fraud investigations with call-record analysis.", wall: { from: m(2022, 5), to: m(2022, 5), lane: 0, name: "Cyber Cell" } },
  { id: "mitwa", nav: "Mitwa.ai", h: "My first fine-tuned model", p: "Mitwa.ai, December 2023 to April 2024. I built the backend for an AI wellbeing startup. With a teammate, I fine-tuned Mistral-7B with DPO.", links: [{ t: "Read this project", href: "/work/mitwa/" }], wall: { from: m(2023, 12), to: m(2024, 4), lane: 0, name: "Mitwa.ai" } },
  { id: "paragon", nav: "Paragon Dynamics", h: "A summer of backend work", p: "Paragon Dynamics, Chennai, May to July 2024. I built a visitor-management system for a shipping company and sped up slow database queries.", wall: { from: m(2024, 5), to: m(2024, 7), lane: 0, name: "Paragon" } },
  { id: "ld", nav: "LD Technologies", h: "Full-time at LD Technologies", p: "Since February 2025. AI products for recruiting companies in Japan and the UK. The next walls on the right were all built here.", wall: { from: m(2025, 2), to: NOW, lane: 0, name: "LD Technologies" } },
  { id: "matching", nav: "Candidate matching", h: "Search that explains its choices", p: "Since October 2025. Recruiters give a job description and get a ranked shortlist with reasons, in English and Japanese.", links: [{ t: "Read this project", href: "/work/matching/" }, { t: "How I tested it", href: "/work/evals/" }], wall: { from: m(2025, 10), to: NOW, lane: 1, name: "Matching" } },
  { id: "recruiter-copilot", nav: "Recruiter Copilot", h: "A Chrome extension with 400+ installs", p: "Recruiter Copilot scores a LinkedIn profile against a job description. I built the first version and shipped 11 releases.", links: [{ t: "Read this project", href: "/work/recruiter-copilot/" }], wall: { from: m(2025, 12), to: m(2026, 11), lane: 2, name: "Recruiter Copilot" } },
  { id: "evaluator", nav: "LLM evaluation", h: "Paid to check AI coding agents", p: "Since January 2026, as an independent contractor beside my job. The task details are confidential.", wall: { from: m(2026, 1), to: NOW, lane: -1, name: "LLM evaluation" } },
  { id: "keras", nav: "Keras", h: "A change merged into Keras", p: "March 2026. I added numpy.view for the OpenVINO backend and re-enabled 4 skipped tests.", links: [{ t: "See the pull request", href: "https://github.com/keras-team/keras/pull/22407" }], wall: { from: m(2026, 3), to: m(2026, 3), lane: -2, name: "Keras" } },
  { id: "refinecv", nav: "RefineCV", h: "A product built with the founder", p: "RefineCV, May to September 2026. It turns any CV into an agency-branded document. I was the only engineer beside the founder.", links: [{ t: "Read this project", href: "/work/refinecv/" }], wall: { from: m(2026, 5), to: m(2026, 9), lane: 3, name: "RefineCV" } },
  { id: "migration", nav: "Data migration", h: "574 tables and no keys", p: "June to September 2026. I moved a UK recruitment agency's records into a new system. The final check found 0 missing.", links: [{ t: "Read this project", href: "/work/crm-migration/" }], wall: { from: m(2026, 6), to: m(2026, 9), lane: 4, name: "Data migration" } },
  { id: "research", nav: "Research", h: "Now I study why AI gets things wrong", p: "Since November 2026, my own experiments: bad training labels, fixes that only look right, and graders that can be fooled.", links: [{ t: "Read the research", href: "/research/" }], wall: { from: m(2026, 11), to: NOW, lane: -2, name: "Research" } },
  { id: "next", nav: "Next", h: "The next month is open", p: "This is the whole road so far. If you have a hard problem in AI evaluation, write to me.", links: [{ t: person.email, href: `mailto:${person.email}` }, { t: "All projects", href: "#projects" }, { t: "CV", href: "/cv/" }] },
];
