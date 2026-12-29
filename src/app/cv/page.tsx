import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { person } from "@/data/projects";

export const metadata: Metadata = {
  title: "CV · Rishi Sangare",
  description: "AI Engineer focused on LLM evaluation, benchmark design and automated graders for AI agents.",
};

const GH = "github.com/rishi-sangare/";
type Entry = { role: string; org: string; when: string; intro?: string; points?: string[] };

const jobs: Entry[] = [
  {
    role: "AI / Backend Engineer", org: "LD Technologies, Remote", when: "Feb 2025 - Present", intro: "Full-time. AI products for recruiting companies in Japan and the UK.",
    points: [
      "LLM candidate matching: built the service for a large Japanese recruiting platform. It reads a job description, asks clarifying questions, retrieves candidates and ranks them with parallel LLM judges, in English and Japanese.",
      "Retrieval evaluation: found search filters removing 68% of the correct answers from the evaluation set. Corrected recall@10 was 0.57, against a reported 0.19 on the same outputs.",
      "LLM reranking: evaluated a reranker with 48,000 LLM judgements and validated it on the real search setup, for a measured gain of 12.9% in recall@20.",
      "Bias testing: ran 540 counterfactual scores, changing only gender, age or nationality. The largest shift was 0.09 on a 0 to 1 scale.",
      "Document extraction (proof of concept): pipeline that maps CV text to a 28,600-code vocabulary and cuts LLM calls from 36 to about 6 per CV, with human review of LLM output.",
      "RefineCV, B2B SaaS: only engineer alongside the founder. Built LLM and OCR document parsing, and compared 24 LLMs on 61 multi-turn scenarios (3,162 live turns) for model selection.",
      "Recruiter Copilot, Chrome extension: built version 1 and shipped 11 releases to 400+ installs, with 847 automated tests.",
      "Data migration: sole engineer on a SQL Server ETL of 574 tables for a UK recruitment agency, with 0 missing records in the final check.",
    ],
  },
  { role: "LLM Evaluation Engineer (Independent Contractor)", org: "Freelance, Remote", when: "Jan 2026 - Present", points: ["Evaluate AI coding agents on paid projects. Task details are confidential."] },
  { role: "Backend Developer Intern", org: "Paragon Dynamics, Chennai, India", when: "May 2024 - Jul 2024", points: ["Developed a visitor-management system with Angular, Flask and PostgreSQL, and optimized slow database queries."] },
  { role: "Backend and Machine Learning Engineer", org: "Mitwa.ai, Hybrid", when: "Dec 2023 - Apr 2024", points: ["Built the Node.js and MongoDB backend for an AI wellbeing startup. With a teammate, fine-tuned Mistral-7B with DPO and published the models on Hugging Face."] },
  { role: "Cyber Security Intern", org: "Thane Police, Cyber Cell, Thane, India", when: "May 2022", points: ["Supported financial-fraud investigations with call-record analysis."] },
];

const projects: { name: string; what: string; repo?: string; points: string[] }[] = [
  { name: "codeant-fixbench", repo: "codeant-fixbench", what: "benchmark for AI security-fix agents (Python, Node.js, GitHub Actions)", points: ["Designed a benchmark of 28 seeded vulnerabilities in 16 categories. The grader replays a working exploit after every AI-generated fix.", "Validated the grader with a no-op control (0 of 28) and reference solutions (28 of 28). A 7B model blocked 22 of 28 exploits.", "Exposed 5 false passes that a scanner-only grader would have counted as fixed."] },
  { name: "desktop-agent-tasks", repo: "desktop-agent-tasks", what: "finance task and verifier for computer-use agents (Python, pytest)", points: ["Built an OSWorld-style travel-claim environment with spreadsheets, a card statement and emails, plus a deterministic verifier.", "Wrote 25 tests for the verifier: correct answers in other formats pass, and 14 near-miss answers fail with the exact reason."] },
  { name: "label-noise-lora", repo: "label-noise-lora", what: "LoRA fine-tuning study on label noise (Python, MLX, Qwen2.5)", points: ["Ran 18 LoRA fine-tunes across 6 data conditions and 3 seeds, with a size-matched control and 500 held-out examples.", "Measured accuracy falling from 87.9% to 81.1% at 40% label noise. An LLM judge filter caught 92% of wrong labels but gave no accuracy gain."] },
  { name: "mle-tasks", what: "machine learning engineering tasks for coding agents (Python, private)", points: ["Built six tasks, each with a hidden grader, a reference solution and planted wrong answers that the grader must reject."] },
  { name: "Front Desk Ledger", repo: "frontdesk-ledger", what: "voice AI agent with automated verification, demo (Python, Retell, n8n, PostgreSQL)", points: ["Built a verifier that compares what the agent told each caller with the database, then repairs the record or escalates to a person."] },
];

const skills = [
  "Python, TypeScript, JavaScript, SQL",
  "LLM evaluation, AI agent evaluation, benchmark design, automated graders, verifiers, LLM-as-judge, rubric grading, experiment design, bias testing, failure analysis",
  "Large language models (LLM), AI agents, retrieval-augmented generation (RAG), embeddings, reranking, prompt engineering, tool calling, Model Context Protocol (MCP)",
  "Fine-tuning, LoRA, DPO, MLX, Hugging Face",
  "FastAPI, Node.js, React, REST APIs, PostgreSQL, pgvector, Elasticsearch, Supabase, AWS, Docker, CI/CD, GitHub Actions, pytest, Playwright",
];

export default function CV() {
  return (
    <>
      <SiteHeader current="/cv/" />
      <main className="pg cv">
        <h1 className="cs-title">{person.name}</h1>
        <p className="cs-line">AI / Backend Engineer. LLM evaluation, benchmarks and automated graders. Python, TypeScript.</p>
        <p className="cv-contact">
          <span>Mumbai, India (remote)</span><a href={`mailto:${person.email}`}>{person.email}</a><a href={person.github}>github.com/rishi-sangare</a><a href={person.linkedin}>linkedin.com/in/rishi-sangare</a><a href={person.huggingface}>huggingface.co/Rishi-19</a>
        </p>
        <h2>Summary</h2>
        <p>AI Engineer focused on LLM evaluation, benchmark design and automated graders for AI agents. Builds LLM applications end to end in Python and TypeScript: retrieval, reranking, LLM-as-judge scoring, tool calling and backend APIs with FastAPI and PostgreSQL. Hands-on with LoRA and DPO fine-tuning, controlled experiments and failure analysis. Works full-time on AI products, from system design to deployment and monitoring.</p>
        <h2>Skills</h2>
        {skills.map((s) => <p key={s} className="cv-skill">{s}</p>)}
        <h2>Experience</h2>
        {jobs.map((j) => (
          <article key={j.org}>
            <h3>{j.role}</h3><p className="cv-org"><span>{j.org}</span><span>{j.when}</span></p>
            {j.intro && <p>{j.intro}</p>}
            <ul>{j.points?.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
        <h2>Projects</h2>
        {projects.map((p) => (
          <article key={p.name}>
            <h3>{p.name}: <span>{p.what}</span></h3>
            {p.repo && <p className="cv-org"><a href={`https://${GH}${p.repo}`}>{GH}{p.repo}</a></p>}
            <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        ))}
        <h2>Open Source</h2>
        <p><a href="https://github.com/keras-team/keras/pull/22407">Keras, pull request #22407</a>, merged Mar 2026: implemented numpy.view for the OpenVINO backend and re-enabled 4 skipped tests.</p>
        <h2>Education</h2>
        <h3>MBA Tech, Computer Engineering (integrated 5-year degree)</h3>
        <p className="cv-org"><span>NMIMS, Mukesh Patel School of Technology Management and Engineering, Mumbai, India</span><span>2021 - 2026</span></p>
        <p>Certificate: Generative AI with Large Language Models, DeepLearning.AI, Jun 2024.</p>
      </main>
    </>
  );
}
