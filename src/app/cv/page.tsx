import type { Metadata } from "next";
import { person } from "@/data/content";

export const metadata: Metadata = {
  title: "Rishi Sangare · CV",
  description: "AI and backend engineer. I build AI products, and the tests that show whether they work.",
};

const GH = "https://github.com/rishi-sangare/";

type Group = { title?: string; points: string[] };
type Job = { role: string; org: string; when: string; where: string; intro?: string; groups: Group[] };

const jobs: Job[] = [
  {
    role: "AI / Backend Engineer", org: "LD Technologies", when: "Feb 2025 – Present", where: "Remote",
    intro: "A small studio building AI products for recruiting companies in Japan and the UK. I own work end to end: client calls, design, build, tests, deploy and monitoring.",
    groups: [
      {
        title: "Candidate-job matching for a large Japanese recruiting platform",
        points: [
          "Built the service that reads a job description, asks clarifying questions, searches candidates, scores them with parallel LLM judges and returns a ranked shortlist, in English and Japanese. It is an internal tool with 5,000+ users.",
          "Found that request filters were removing 68% of the correct answers in the test set. After the fix, true recall@10 was 0.57, not 0.19, on the same outputs.",
          "Tested an LLM reranker with 48,000 judgements for $2.31. The first result said +30%. I reran it on held-out cases and reported the true gain: +12.9% recall@20.",
          "Across 72 live scenarios, cut bad clarifying questions from 85% to 0%.",
        ],
      },
      {
        title: "CV pre-processing (proof of concept, not in production)",
        points: [
          "Reads each CV once and turns free text into standard codes, so an English job description can find a Japanese CV. In local tests it needs about 6 LLM calls per CV instead of 36.",
          "Compared 5 model setups on 22 real CVs, 330 calls for $0.38. The cheapest setup won.",
        ],
      },
      {
        title: "RefineCV, a B2B product for recruitment agencies",
        points: [
          "Only engineer alongside the founder. Built the product that reads CVs in PDF, DOCX and scanned form and produces branded PDFs.",
          "Fixed an authorization flaw across 63 call sites, and traced random production errors to PDF rendering blocking the event loop.",
          "Chose its AI assistant by testing 24 models on 61 scenarios.",
        ],
      },
      {
        title: "Recruiter Copilot, a Chrome extension",
        points: ["Built version 1 and shipped 11 Chrome Web Store releases to 400+ installs, with 847 automated tests."],
      },
      {
        title: "CRM data migration for a UK recruitment agency",
        points: ["Sole engineer. Moved 18 GB and 574 tables: 0 missing records, 99.97% exact match."],
      },
    ],
  },
  {
    role: "LLM Evaluation Engineer", org: "Freelance", when: "Jan 2026 – Present", where: "Remote",
    groups: [{
      points: [
        "Grade code fixes written by AI coding agents: reproduce the real bug in the open-source Python repository, run the project's own tests, then judge the fix.",
        "Compare answers from frontier models against rubrics, with a written reason for every grade.",
      ],
    }],
  },
  {
    role: "Backend Developer Intern", org: "Paragon Dynamics", when: "May 2024 – Jul 2024", where: "Chennai",
    groups: [{ points: ["Worked on a visitor-management system for a shipping and logistics company (Angular, Flask, PostgreSQL) and sped up slow database queries."] }],
  },
  {
    role: "Backend and Machine Learning Engineer", org: "Mitwa.ai", when: "Dec 2023 – Apr 2024", where: "Hybrid",
    groups: [{
      points: [
        "Early engineer at an AI wellbeing startup. Built the Node.js, Express and MongoDB backend: login, protected APIs and OpenAI integration.",
        "With a teammate, fine-tuned Mistral-7B with DPO on 6,000 and 18,000 synthetic preference pairs.",
      ],
    }],
  },
  {
    role: "Cyber Security Intern", org: "Thane Police, Cyber Cell", when: "May 2022", where: "Thane",
    groups: [{ points: ["Supported financial-fraud investigations with call-record analysis."] }],
  },
];

const projects = [
  { repo: "boltex-release-gate", text: "Release tests for Boltex, a desktop AI app I don't work for, on macOS, Windows and Linux. 13 releases checked, 7 issues reported with steps and evidence." },
  { repo: "codeant-fixbench", text: "Grades AI security fixes by replaying the real exploit. A 7B model blocked 22 of 28. 4 fixes from a smaller model passed the scanner while the exploit still worked." },
  { repo: "collector-replay", text: "Voice agent for debt collection, tested by 25 scripted callers who interrupt, go silent and dispute. The build fails when a compliance rule is broken." },
  { repo: "text2buy-agent-evals", text: "SMS shopping agent graded on 30 scripted conversations. A prompt injection bought a $33 shirt in the first run, so the check for a clear yes moved into code." },
  { repo: "evaboot-sdr-agent", text: "Sales email agent that checks every claim it writes against the lead's record. Includes an MCP server." },
  { repo: "frontdesk-ledger", text: "AI receptionist on a real US phone number, test calls only. A separate checker compares what the caller was told with what was stored." },
  { repo: "label-noise-lora", text: "18 LoRA fine-tunes on how wrong labels hurt a small model." },
];

const skills = [
  ["Languages", "Python, TypeScript, JavaScript, SQL"],
  ["AI", "LLM evaluation, automated graders, LLM-as-judge, bias testing, RAG, reranking, tool calling, MCP, LoRA and DPO fine-tuning"],
  ["Backend and data", "FastAPI, Pydantic, Node.js, PostgreSQL, Supabase, pgvector, Elasticsearch, webhooks, ETL"],
  ["Frontend", "React, Next.js, Chrome extensions"],
  ["Testing and delivery", "pytest, Vitest, Playwright, GitHub Actions, Docker, AWS Lambda, AWS CDK, Cloudflare"],
  ["Automation and voice", "n8n, Make.com, Twilio, Retell, Vapi"],
];

export default function CV() {
  return (
    <main className="mx-auto max-w-[820px] px-[var(--gutter)] py-14 text-[15px] leading-relaxed text-[var(--text-2)]">
      <a href="/" className="font-mono text-[12px] text-[var(--amber)] no-underline">← back to the forward pass</a>
      <header className="mt-8 border-b border-[var(--line)] pb-8">
        <h1 className="font-display text-[44px] font-bold leading-none tracking-[-0.03em] text-[var(--text)]">{person.name}</h1>
        <p className="mt-3 text-[18px] text-[var(--text)]">AI / Backend Engineer</p>
        <p className="mt-1">Mumbai, India · remote · open to contract or full-time work</p>
        <p className="mt-3 font-mono text-[12.5px]">
          <a href={`mailto:${person.email}`}>{person.email}</a> · <a href={person.github}>github.com/rishi-sangare</a> · <a href={person.linkedin}>linkedin.com/in/rishi-sangare</a> · <a href={person.caseStudies}>case studies</a>
        </p>
      </header>
      <section className="mt-8">
        <h2 className="eyebrow">Summary</h2>
        <p className="mt-3 text-[var(--text)]">
          I build AI products, and I build the tests that show whether the AI really works. At LD Technologies I built the candidate-job matching that a large Japanese recruiting platform runs as an internal tool, with 5,000+ users. I use Claude Code every day and check what it writes.
        </p>
      </section>
      <section className="mt-8">
        <h2 className="eyebrow">Experience</h2>
        {jobs.map((j) => (
          <article key={j.org} className="mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-[19px] font-semibold text-[var(--text)]">{j.role} · {j.org}</h3>
              <span className="font-mono text-[12px] text-[var(--text-3)]">{j.when} · {j.where}</span>
            </div>
            {j.intro && <p className="mt-2">{j.intro}</p>}
            {j.groups.map((g, i) => (
              <div key={g.title ?? i} className={g.title ? "mt-4" : ""}>
                {g.title && <h4 className="font-semibold text-[var(--text)]">{g.title}</h4>}
                <ul className="mt-2 list-disc space-y-1.5 pl-5">{g.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </article>
        ))}
      </section>
      <section className="mt-10">
        <h2 className="eyebrow">Open source</h2>
        <p className="mt-3">
          <a href="https://github.com/keras-team/keras/pull/22407" className="text-[var(--amber)]">Keras pull request #22407</a>, merged March 2026: added numpy.view for the OpenVINO backend and re-enabled 4 skipped tests.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="eyebrow">Projects</h2>
        <p className="mt-3">Personal projects, built with Claude Code as my coding agent. Each README shows how the results were measured.</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          {projects.map((p) => <li key={p.repo}><a href={GH + p.repo} className="text-[var(--amber)]">{p.repo}</a>: {p.text}</li>)}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="eyebrow">Skills</h2>
        <dl className="mt-3 space-y-1.5">
          {skills.map(([k, v]) => <div key={k}><dt className="inline font-semibold text-[var(--text)]">{k}: </dt><dd className="inline">{v}</dd></div>)}
        </dl>
      </section>
      <section className="mt-10">
        <h2 className="eyebrow">Education</h2>
        <p className="mt-3">MBA Tech, Computer Engineering (integrated 5-year degree) · NMIMS MPSTME, Mumbai · 2021 – 2026</p>
        <p className="mt-1">Smart India Hackathon: team lead in 2025 (document search for Kochi Metro Rail), sign language detection in 2024.</p>
      </section>
    </main>
  );
}
