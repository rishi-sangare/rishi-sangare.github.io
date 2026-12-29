import type { FigureName } from "@/story/figure";

// One source of truth for every project. The project pages and the Work page read from here.
// Every number is real: from git history, production reconciliation reports or eval runs.

export type Num = { v: string; l: string };
export type Section = { h: string; body?: string; items?: string[] };
export type Project = {
  slug: string;
  title: string;
  org: string;
  role: string;
  when: string;
  line: string;            // one sentence, used on cards
  numbers: Num[];
  sections: Section[];
  stack: string[];
  links?: { href: string; label: string }[];
  figure?: { name: FigureName; alt: string };
};

export const projects: Project[] = [
  {
    slug: "matching",
    figure: { name: "recall", alt: "100 cubes. 68 lie flat in orange: the right answers the test had removed by mistake." },
    title: "LLM matching for a Japanese recruiting platform",
    org: "LD Technologies · for a large Japanese recruiting platform",
    role: "Built the matching workflow end to end (a teammate owned the CV parser)",
    when: "Oct 2025 – now",
    line: "Recruiters type a job description and get a ranked shortlist with reasons, in English and Japanese, fast enough to use live.",
    numbers: [
      { v: "0.57", l: "true recall@10. The faulty test set said 0.19" },
      { v: "85% → 0%", l: "broken clarifying questions" },
      { v: "16/16 → 0/16", l: "Japanese sessions with English answer options" },
      { v: "+12.9%", l: "recall@20 from a reranker, on unseen searches" },
    ],
    sections: [
      { h: "The problem", body: "A large Japanese recruiting database wanted recruiters to type a job description, or pick a candidate, and get a ranked shortlist with reasons. It had to work in English and Japanese and be fast enough to use live." },
      { h: "What I built", items: [
        "The first version: search on a vector database (AWS OpenSearch, hybrid retrieval) with a re-ranking model, which I later rebuilt into the current system.",
        "The whole matching workflow, in both directions: a recruiter starts from a job and gets candidates, or starts from a candidate and gets jobs.",
        "The service foundation: FastAPI, Docker, Caddy/TLS, GitHub Actions to GHCR to staging and production, with Slack alerts.",
        "Retrieval: Elasticsearch (kuromoji for Japanese) with wage/currency, language, age, experience and excluded-company filters, routed per tenant.",
        "Interactive pre-screening, in two flows: the LLM asks clarifying questions and a deal-breaker question, classifies the answers in parallel, then runs retrieval and parallel LLM evaluation in the background and calls back with an HMAC-signed webhook. Sessions are idempotent, with status guards and TTLs.",
        "Reliability: a primary and fallback LLM provider chain hardened against malformed JSON, which removed a whole class of \"all evaluations failed\" 500/503 errors. A 4-agent robustness audit found 8 issues; all were fixed.",
      ] },
      { h: "The measurement work", items: [
        "Request filters were silently deleting 68% of the \"ideal\" answers in the golden set. I rebuilt it to respect the filters. On the same outputs, the true recall@10 was 0.57, not 0.19.",
        "Clarifying questions were often degenerate: 85% → 0%. Visa over-triggering 90% → 0%. Options per question 3.3 → 5.9. Verified on 72 live scenarios.",
        "Elasticsearch boost tuning gained 6.8 points on train and under 1 on holdout. It didn't generalize, so I said so: retrieval depth was the real lever.",
        "An open-source reranker scored recall@20 0.153 against the paid one's 0.536, so I recommended not switching yet.",
      ] },
    ],
    stack: ["Python", "FastAPI", "Pydantic", "Elasticsearch 8/9", "Supabase", "Cerebras", "OpenRouter", "AWS Bedrock", "Docker", "Caddy", "GitHub Actions", "pytest"],
    links: [{ href: "https://github.com/rishi-sangare/case-studies/blob/main/llm-matching-evals.md", label: "Long-form write-up" }],
  },
  {
    slug: "evals",
    figure: { name: "gain", alt: "Two towers: a first result of +30%, and +12.9% on unseen searches." },
    title: "Checking my own numbers",
    org: "Across the matching service and RefineCV",
    role: "Designed and ran the evaluations",
    when: "2025 – 2026",
    line: "My first result said +30%. I didn't trust a number that good, found the artifact, and reported +12.9%.",
    numbers: [
      { v: "+12.9%", l: "recall@20 on unseen searches" },
      { v: "$2.31", l: "for about 48,000 LLM judgements" },
      { v: "3,162", l: "live turns to compare 24 models" },
      { v: "0.982 vs 0.907", l: "best model against the one in use" },
    ],
    sections: [
      { h: "The reranker trial", body: "I tested an LLM reranker on the candidate matcher: about 48,000 judgements for $2.31. My first read said +30%. A number that good made me suspicious; it turned out to be an artifact of how I'd split the data. The result on unseen searches was +12.9% recall@20. A bias audit over 540 probes found a maximum difference of 0.09. Cost: about $0.008 per search." },
      { h: "Choosing a model by measurement", body: "For RefineCV's CV-editing assistant I tested 24 models on 61 scenarios, 3,162 live turns in all, and recommended one. It scored 0.982. The model in use scored 0.907." },
      { h: "Why this matters", body: "Most LLM features fail quietly. The work I'm proudest of is building the test sets, judges and holdouts that make a number trustworthy, and reporting the smaller number when it's the true one." },
    ],
    stack: ["Test sets", "recall@k", "LLM-as-judge", "holdout splits", "bias probes", "Python"],
  },
  {
    slug: "refinecv",
    figure: { name: "refinecv", alt: "3,162 blocks, one for each live turn used to compare 24 models." },
    title: "RefineCV",
    org: "LD Technologies · in-house product",
    role: "Sole engineer, working with the founder: product and marketing site",
    when: "May – Sep 2026",
    line: "A B2B SaaS that turns any CV (PDF, DOCX, scans) into an agency-branded document, sold to recruitment agencies.",
    numbers: [
      { v: "3,162", l: "live turns to compare AI models" },
      { v: "24", l: "models compared for the AI assistant" },
      { v: "61", l: "test scenarios" },
      { v: "63", l: "call sites secured" },
    ],
    sections: [
      { h: "What it is", body: "RefineCV turns any candidate CV into an agency-branded document using LLM parsing, OCR and configurable templates, with teams, credits and billing." },
      { h: "Security", items: [
        "Fixed an authorization bug class where the API trusted a caller-supplied tenant ID at 63 call sites. The tenant is now derived on the server from membership.",
        "Revoked direct browser writes to billing tables, fixed owner-only RLS policies, hardened JWT, CORS and headers, and ran a pen-test style review with a numbered findings report.",
      ] },
      { h: "Reliability and quality", items: [
        "Intermittent production 500s turned out to be event-loop starvation from synchronous PDF rendering. I moved rendering to a serialized executor across all 5 call sites.",
        "An LLM-provider watchdog (/health/llm plus Slack) that discovered the production fallback model had been silently dead.",
        "A parsing scorecard on every deploy, for information only; Playwright end-to-end tests (12 staging and 10 production smoke flows), and a manual QA run system.",
      ] },
      { h: "Product", body: "On-canvas WYSIWYG editing with rich text, CV import, cover pages, an onboarding tour, OTP password reset, and credit and billing fixes. I also designed and built its marketing website." },
    ],
    stack: ["FastAPI", "WeasyPrint", "Jinja2", "React 19", "TypeScript", "Vite", "Zustand", "TanStack Query", "Tailwind", "Supabase", "Docker", "Caddy", "Cloudflare", "GitHub Actions", "Playwright", "pytest"],
    links: [{ href: "https://github.com/rishi-sangare/case-studies/blob/main/refinecv.md", label: "Long-form write-up" }],
  },
  {
    slug: "recruiter-copilot",
    figure: { name: "copilot", alt: "847 blocks, one for each automated test." },
    title: "Recruiter Copilot",
    org: "LD Technologies · in-house product",
    role: "Built version 1; owned releases 1.0.11 – 1.0.21",
    when: "2025 – 2026",
    line: "A Chrome extension that scores every LinkedIn profile 0–100 against a job description, with pros and cons.",
    numbers: [
      { v: "400+", l: "installs" },
      { v: "11", l: "Chrome Web Store releases" },
      { v: "847", l: "automated tests" },
    ],
    sections: [
      { h: "How it works", body: "A recruiter uploads a job description and browses LinkedIn. The extension pre-matches on the client, sends the profile to a Supabase Edge Function, and an LLM returns a 0–100 fit score with reasons." },
      { h: "What I'm proud of", items: [
        "Closed a cross-account data leak through Postgres SECURITY DEFINER functions that bypassed row-level security, and a payment round-trip that refunded the free allowance.",
        "Accounts and billing: required sign-up with email OTP, a one-time free-credit grant tied to verified usage, Dodo Payments webhooks.",
        "Telemetry: Slack error alerts with fingerprint dedup and spike thresholds, sign-up and install alerts, release-adoption alerts at 60% and 90%. One schema bug turned out to cause 32 of 75 weekly errors.",
        "LinkedIn quirks: lazy-loaded profile sections, re-scoring when content changes on scroll, a fast path for revisits.",
      ] },
    ],
    stack: ["JavaScript (MV3)", "Supabase (Postgres, RLS, Edge Functions)", "OpenRouter", "Dodo Payments", "Vitest", "Playwright"],
    links: [{ href: "https://github.com/rishi-sangare/case-studies/blob/main/recruiter-copilot.md", label: "Long-form write-up" }],
  },
  {
    slug: "crm-migration",
    figure: { name: "migration", alt: "2,535 blocks. Each one stands for 100 migrated activities." },
    title: "CRM migration",
    org: "LD Technologies · for a UK recruitment agency",
    role: "Sole engineer, from research to production run, repairs and handover",
    when: "Jun – Sep 2026",
    line: "Moved a UK agency's 18 GB legacy CRM, with no declared keys, into a SaaS CRM that could only be written through its REST API. The final check found 0 activities missing.",
    numbers: [
      { v: "253,541", l: "activities moved with original dates" },
      { v: "0", l: "activities missing in the final check" },
      { v: "99.97%", l: "content-exact, on the 49,725 repaired activities" },
      { v: "574", l: "source tables, no primary or foreign keys" },
    ],
    sections: [
      { h: "The problem", body: "A UK recruitment agency was leaving a legacy CRM. What they had was a SQL Server backup: about 18 GB restored, 574 tables, and no declared primary or foreign keys. The destination was a SaaS recruitment CRM that could only be written through its public REST API. The rule was simple and strict: represent everything exactly as in the source, and invent nothing." },
      { h: "What I built", items: [
        "A three-stage pipeline: extract (PowerShell + sqlcmd to JSON), transform (mapped entities with deterministic UUIDv5 ids), load (REST), then file associations, contact and action fixes, and a read-only reconciliation pass.",
        "Idempotent by design: ids salted per account, adopt-on-duplicate, checkpoints, and a refusal to run against the wrong account.",
        "Batch-split retry: when a batch hit a duplicate, isolate the single bad record and retry the rest. That's the difference between hours and days.",
        "Safety rails: 50-record canary gates, a drops ledger that fails the run, self-halting on anomalous duplicates, and a watchdog for unattended overnight runs.",
      ] },
      { h: "What I found on the way", items: [
        "A platform bug: concurrent POSTs created \"ghost\" rows (id reserved, record invisible). I diagnosed it, switched to sequential loading and re-salted the ids.",
        "Integrity without keys: I proved 71 inferred ID/FK columns across 12 tables with joins, and found 3 broken-reference cases (about 400 orphan rows) before they reached the client.",
        "Undocumented API limits: batch caps, which endpoints honour historical dates, and uniqueness rules that include trashed rows.",
      ] },
      { h: "Results on the live account", items: [
        "Companies 7,611 / 7,611 · People 36,661 / 36,661 · Activities 253,541 with original dates.",
        "Contact → company links 21,375 · File associations 170,834.",
        "Post-migration repair: 1,901 / 1,901 hiring managers re-linked with 0 failures; 49,725 activities restored, 99.97% content-exact, 0 duplicates.",
      ] },
    ],
    stack: ["Node.js (stdlib only)", "PowerShell 7", "SQL Server 2022", "sqlcmd", "Playwright"],
    links: [{ href: "https://github.com/rishi-sangare/case-studies/blob/main/crm-migration.md", label: "Long-form write-up" }],
  },
  {
    slug: "mitwa",
    figure: { name: "mitwa", alt: "Two piles of preference pairs, 6,000 and 18,000." },
    title: "Fine-tuning Mistral-7B with DPO",
    org: "Mitwa.ai",
    role: "Backend and ML engineer",
    when: "Dec 2023 – Apr 2024",
    line: "With three college friends I built the backend of an AI wellbeing companion, then fine-tuned Mistral-7B when the base model wasn't good enough.",
    numbers: [
      { v: "7B", l: "Mistral, DPO fine-tuned" },
      { v: "6k + 18k", l: "preference pairs" },
      { v: "4", l: "friends, one product" },
    ],
    sections: [
      { h: "What happened", body: "I built the backend, auth and OpenAI integration for an AI wellbeing companion. When the base model wasn't good enough, a friend and I fine-tuned Mistral-7B with DPO: for every prompt, a chosen answer and a rejected one, on datasets of 6k and 18k pairs." },
      { h: "Why it matters", body: "It's where I learned that a model is only as good as the data and the measurement around it, which is the thread through everything I've built since." },
    ],
    stack: ["Python", "Hugging Face TRL", "Mistral-7B", "OpenAI API"],
    links: [{ href: "https://huggingface.co/Rishi-19", label: "Models on Hugging Face" }],
  },
  {
    slug: "studio",
    title: "The Studio: an AI content engine",
    org: "My own content business",
    role: "Built it, run it",
    when: "Sep 2026 – now",
    line: "One engine runs several short-video channels: an AI agent drafts, local models render, and nothing goes out without my approval.",
    numbers: [
      { v: "7,400+", l: "views on the first 6 Shorts" },
      { v: "3", l: "channels warming up" },
      { v: "20", l: "clips made as versioned recipes" },
      { v: "7k", l: "lines of Python, plus a Remotion motion layer" },
    ],
    sections: [
      { h: "What it is", body: "A shared Studio core with one module per content stream: paid clip campaigns, a faceless AI-news channel, and an AI-presenter reel. Each stream plugs into the same database, job queue, renderer, scheduler and publisher." },
      { h: "The engine", items: [
        "Every clip is a versioned recipe: a timeline in JSON. A tweak edits the recipe, never pixels, and every version is kept.",
        "Rendering: recipe to video with ffmpeg and Remotion, with speech-to-text captions (Parakeet on MLX), scene detection, subject cut-outs and smart reframing.",
        "Local generative models on a Mac: image (Z-Image, FLUX.2-klein), video (LTX), voice (Qwen3-TTS) and upscaling (SeedVR2).",
        "A local dashboard and Telegram inbox: I approve clips, leave notes at exact moments, and answer one-tap questions from the agent.",
        "The agent runs the Studio through its own skills; YouTube analytics snapshots feed back into what gets made next.",
      ] },
      { h: "Rules I built in", items: [
        "Nothing is published without my approval. Agents write drafts only.",
        "Platform tokens live in the macOS Keychain and are read only by the publisher, never in prompts, the database or chat.",
        "No automating platforms whose terms forbid it, and only original characters and voices.",
      ] },
    ],
    stack: ["Python", "SQLite", "ffmpeg", "Remotion", "MLX", "Parakeet", "Qwen3-TTS", "LTX", "FLUX", "MediaPipe", "rembg"],
  },
];

export const bySlug = (s: string) => projects.find((p) => p.slug === s);

export const person = {
  name: "Rishi Sangare",
  role: "AI and backend engineer",
  location: "Mumbai, India",
  email: "sangarerishi@gmail.com",
  github: "https://github.com/rishi-sangare",
  linkedin: "https://www.linkedin.com/in/rishi-sangare",
  huggingface: "https://huggingface.co/Rishi-19",
  cv: "/cv/",
};

/** Personal projects. The research ones open on the Research page, the others on GitHub. */
export const own = [
  { href: "/research/#label-noise", title: "Wrong training labels", line: "18 fine-tunes of a small model, to see how much wrong labels hurt and if an AI can clean them.", v: "9,000", l: "test answers checked", img: "noise" },
  { href: "/research/#security-fixes", title: "Fixes that only look right", line: "Runs the real attack again after every AI-written security fix.", v: "5", l: "fixes fooled the scanner", img: "fixes" },
  { href: "/research/#travel-claim", title: "Travel claim task", line: "A finance task for AI agents, and the tests that check its checker.", v: "14", l: "near-misses it must reject", img: "checker" },
  { href: "https://github.com/rishi-sangare/frontdesk-ledger", title: "Front Desk Ledger", line: "An AI receptionist demo. A second program compares what the caller was told with what was stored.", v: "157", l: "tests, 18 of them live", img: "frontdesk" },
  { href: "https://github.com/rishi-sangare/collector-replay", title: "Collector Replay", line: "A voice agent for debt collection, tested by scripted callers who interrupt, go silent and dispute.", v: "25", l: "test callers", img: "collector" },
];
export const alsoOnGitHub = [
  { repo: "boltex-release-gate", name: "Boltex release gate", what: "release checks for a desktop AI app I don't work for" },
  { repo: "text2buy-agent-evals", name: "text2buy", what: "a shopping agent graded on 30 scripted conversations" },
  { repo: "evaboot-sdr-agent", name: "Evaboot SDR agent", what: "a sales email agent that checks its own claims" },
];
