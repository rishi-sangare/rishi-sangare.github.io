// What each scene looks like. A layout places the 9,000 blocks and says where its labels go.
// The model scenes use GPT-2's real attention weights; the project scenes use saved results from the repos.
import attention from "./data/attention.json";
import results from "./data/results.json";
import face from "./data/face.json";
import { hash, N, type Sheet } from "./blocks";
import type { Label } from "./stage";

export type Layout = { fit: [number, number]; rx: number; ry: number; labels: Label[] };
export type Draw = (s: Sheet, phone: boolean) => Layout;

const GH = "https://github.com/rishi-sangare/";
const show = (t: string) => t.trim().replace(/</g, "&lt;");

// ───────────── the model ─────────────
export const questions = attention.map((d) => d.q);
export const tokenIds = (q: number) => attention[q].id;
export const tokenCount = (q: number) => attention[q].t.length;
export const weight = (q: number, l: number, h: number, i: number, j: number) => {
  const T = attention[q].t.length; return attention[q].w[(l * 12 + h) * T * (T + 1) / 2 + i * (i + 1) / 2 + j] / 1000;
};
/** the last token is drawn in orange, so its numbers are stored negative (never exactly 0) */
const tone = (w: number, lastRow: boolean) => (Math.pow(w, .8) || 1e-3) * (lastRow ? -1 : 1);

/** Every attention number of one question, in the same block order for the first three scenes. */
function eachWeight(q: number, f: (n: number, l: number, h: number, i: number, j: number, w: number) => void) {
  const T = tokenCount(q); let n = 0;
  for (let l = 0; l < 12; l++) for (let h = 0; h < 12; h++) for (let i = 0; i < T; i++) for (let j = 0; j <= i; j++) f(n++, l, h, i, j, weight(q, l, h, i, j));
  return n;
}
export const tokens = (q: number): Draw => (s, phone) => {
  const T = tokenCount(q), cols = phone ? Math.ceil(T / 2) : T; // two rows on a phone
  const at = (i: number): [number, number] => { const r = Math.floor(i / cols), len = r ? T - cols : cols; return [(i % cols - (len - 1) / 2) * 1.22, phone ? .95 - r * 1.9 : 0]; };
  s.spare(eachWeight(q, (n, l, h, i, j, w) => { const z = .062 * (.5 + .5 * Math.sqrt(w)), [x, y] = at(i); s.set(n, x + (h - 5.5) * .076, y + (5.5 - l) * .076, -j * .17, z, z, .05, tone(w, i === T - 1), 0); }));
  return { fit: phone ? [cols * 1.24, 4.2] : [1.4 * T, 2.9], rx: .2, ry: phone ? .3 : .42, labels: attention[q].t.map((t, i) => { const [x, y] = at(i); return { html: `${show(t)}<br><small>${attention[q].id[i]}</small>`, p: [x, y - (phone ? .82 : .76), 0] }; }) };
};
export const layers = (q: number): Draw => (s) => {
  const T = tokenCount(q), c = (T - 1) / 2, a = 1.02 / T;
  s.spare(eachWeight(q, (n, l, h, i, j, w) => { const r = a * (.25 + .65 * Math.sqrt(w)); s.set(n, ((h % 4) - 1.5) * 1.16 + (j - c) * a, (1 - Math.floor(h / 4)) * 1.16 + (c - i) * a, (5.5 - l) * 1.25, r, r, .02 + .3 * w, tone(w, i === T - 1), l / 11); }));
  return { fit: [16.5, 10.2], rx: .3, ry: -.72, labels: [{ html: "layer 1", p: [-2.6, -2.25, 6.9] }, { html: "layer 12", p: [2.9, 2.35, -6.9] }] };
};
export const WALL = { dx: .4, dy: .372 };
export const wall = (q: number): Draw => (s, phone) => {
  const T = tokenCount(q), c = (T - 1) / 2, a = .335 / T, { dx, dy } = WALL, labels: Label[] = [];
  s.spare(eachWeight(q, (n, l, h, i, j, w) => { const r = a * (.3 + .62 * Math.sqrt(w)); s.set(n, (h - 5.5) * dx + (j - c) * a, (5.5 - l) * dy + (c - i) * a, 0, r, r, .01 + .1 * w, tone(w, i === T - 1), l / 11); }));
  for (let k = 0; k < 12; k++) labels.push({ html: `${k + 1}`, p: [-2.52, (5.5 - k) * dy, 0], cls: "s" }, { html: `${k + 1}`, p: [(k - 5.5) * dx, 2.36, 0], cls: "s" });
  labels.push({ html: "head", p: [-2.52, 2.36, 0], cls: "s" }); if (!phone) labels.push({ html: "layer", p: [-2.95, 2.05, 0], cls: "s" });
  return { fit: [5.9, 5], rx: 0, ry: 0, labels };
};
/** One head opened. Each number becomes a slab made of many blocks. */
export const head = (q: number, l: number, h: number): Draw => (s) => {
  const T = tokenCount(q), c = (T - 1) / 2, a = 3.7 / T, cells: [number, number][] = [], labels: Label[] = [];
  for (let i = 0; i < T; i++) for (let j = 0; j <= i; j++) cells.push([i, j]);
  const m = 6, per = m * m * Math.floor(N / cells.length / (m * m)), deep = per / (m * m), u = a * .9 / m; let n = 0;
  for (let g = 0; g < per; g++) for (const [i, j] of cells) {
    const w = weight(q, l, h, i, j), x = g % m, y = Math.floor(g / m) % m, z = Math.floor(g / (m * m)), d = .03 + .6 * w;
    s.set(n++, (j - c) * a + (x - (m - 1) / 2) * u, (c - i) * a + (y - (m - 1) / 2) * u, z * d / deep, u * .97, u * .97, d / deep, Math.max(.02, Math.pow(w, .8)) * (i === T - 1 ? -1 : 1), (i + j) / (2 * T));
  }
  s.spare(n);
  attention[q].t.forEach((t, i) => {
    labels.push({ html: show(t), p: [-1.97, (c - i) * a, 0], cls: "rt" }, { html: show(t), p: [(i - c) * a, -2.06, 0] });
    for (let j = 0; j <= i; j++) { const w = weight(q, l, h, i, j); if (w >= .005) labels.push({ html: w.toFixed(2), p: [(j - c) * a, (c - i) * a, .05 + .6 * w], cls: "v" + (w > .4 ? " dk" : "") }); }
  });
  return { fit: [5.4, 4.6], rx: -.12, ry: .16, labels };
};
/** What a head does, worked out from its numbers. */
export function describe(q: number, l: number, h: number): [string, string] {
  const T = tokenCount(q), pc = (x: number) => Math.round(x * 100) + "%"; let prev = 0, first = 0, self = 0;
  for (let i = 1; i < T; i++) { prev += weight(q, l, h, i, i - 1); self += weight(q, l, h, i, i); }
  for (let i = 2; i < T; i++) first += weight(q, l, h, i, 0);
  prev /= T - 1; self /= T - 1; first /= T - 2;
  if (prev >= first && prev >= self) return [prev > .9 ? "This head only looks one word back" : "This head leans on the word before", `Each later word puts ${pc(prev)} of its attention on the word just before it, on average.`];
  if (self >= first) return ["This head mostly reads itself", `Each word keeps ${pc(self)} of its attention on itself, on average.`];
  return ["This head rests on the first word", `${pc(first)} of its attention goes to the first word, on average.`];
}

// ───────────── the work ─────────────
/** 100 cubes, 68 of them removed from the test by its own filters. A picture of the total, not of client data. */
export const recall: Draw = (s, phone) => {
  const cols = phone ? 10 : 20, rows = 100 / cols, pt = .46, rank = [...Array(100).keys()].sort((a, b) => hash(a + 3.3) - hash(b + 3.3)); let n = 0;
  for (let c = 0; c < 100; c++) {
    const lost = rank.indexOf(c) < 68, x = (c % cols - (cols - 1) / 2) * pt, y = ((rows - 1) / 2 - Math.floor(c / cols)) * pt, d = lost ? .012 : .13;
    for (let g = 0; g < 90; g++) s.set(n++, x + (g % 5 - 2) * .074, y + (Math.floor(g / 5) % 6 - 2.5) * .0617, Math.floor(g / 30) * d, .072, .06, d, lost ? -.42 : .92, (c % cols) / cols * .7 + (lost ? .3 : 0));
  }
  s.spare(n);
  return { fit: phone ? [5.4, 5.2] : [10.4, 3.9], rx: -.62, ry: .12, labels: [{ html: "one cube is 1% of the right answers<br>orange was removed by mistake", p: [0, -(rows / 2) * pt - .45, .2] }] };
};
/** label-noise-lora: 6 kinds of training data, 3 runs each, 500 test answers a run. */
export const noise: Draw = (s, phone) => {
  const sets: [keyof typeof results.noise, string, string, string][] = [
    ["clean", "clean labels", "clean labels", "87.9%"], ["random20", "20% wrong", "20% wrong", "85.1%"], ["random40", "40% wrong", "40% wrong", "81.1%"],
    ["systematic20", "20% wrong,<br>one direction", "20%, one<br>direction", "81.7%"], ["random40_filtered", "40% wrong,<br>cleaned by AI", "40%, AI<br>cleaned", "79.3%"], ["clean_sizematched", "clean,<br>same size", "clean,<br>same size", "87.5%"]];
  const u = .052, labels: Label[] = []; let n = 0;
  sets.forEach(([key, name, short, acc], c) => {
    for (let r = 0; r < 3; r++) {
      const X = phone ? (r - 1) * 1.4 + .95 : (c - 2.5) * 1.5, Y = phone ? (2.5 - c) * 1.14 : (1 - r) * 1.16, run = results.noise[key][r];
      for (let i = 0; i < 500; i++) { const bad = run[i] === "1"; s.set(n++, X + (i % 25 - 12) * u, Y + (9.5 - Math.floor(i / 25)) * u, 0, u * .84, u * .84, bad ? .16 : .035, bad ? -.95 : .5, c / 6 + r * .04); }
    }
    if (phone) labels.push({ html: `${short}<br><b>${acc}</b>`, p: [-1.28, (2.5 - c) * 1.14, 0], cls: "rt" });
    else labels.push({ html: name, p: [(c - 2.5) * 1.5, 2.02, 0] }, { html: `<b>${acc}</b>`, p: [(c - 2.5) * 1.5, -1.95, 0] });
  });
  return { fit: phone ? [6.3, 7.2] : [9.4, 4.9], rx: -.2, ry: .1, labels };
};
/** codeant-fixbench: 28 planted holes, two models, one tower for each. */
export const fixes: Draw = (s, phone) => {
  const labels: Label[] = []; let n = 0;
  ([["local-llm-7b", "7B model, 22 of 28 attacks blocked"], ["local-llm-coder-1.5b", "1.5B model, 17 of 28 attacks blocked"]] as const).forEach(([key, name], m) => {
    const y = (m ? -1 : 1) * (phone ? 2.1 : 1.62);
    results.fix[key].forEach(([, grade, still], i) => {
      const fooled = grade === "FINDING_CLEARED_STILL_EXPLOITABLE", ok = !still && grade !== "BROKE_APP", X = (i % 14 - 6.5) * .5, Y = y + (Math.floor(i / 14) ? -.27 : .27), H = fooled ? 1.5 : ok ? .8 : .06;
      for (let g = 0; g < 160; g++) s.set(n++, X + (g % 4 - 1.5) * .092, Y + (Math.floor(g / 4) % 4 - 1.5) * .092, Math.floor(g / 16) * H / 10, .088, .088, H / 10 * .94, fooled ? -1 : ok ? .72 : .1, (i % 14) / 14 * .8 + m * .15);
    });
    labels.push({ html: name, p: [0, y - (phone ? 1 : .78), 0] });
  });
  s.spare(n); return { fit: phone ? [7.8, 7] : [8.2, 4.7], rx: -.88, ry: .1, labels };
};

// ───────────── piles: one block is one counted thing ─────────────
type Pile = { n: number; side: number; x: number; y: number; html: string; bright?: (g: number) => number; drop?: number };
const piles = (list: Pile[], fit: [number, number], pit = .1): Draw => (s) => {
  let n = 0;
  list.forEach(({ n: count, side, x, y, bright }, p) => {
    for (let g = 0; g < count; g++) s.set(n++, x + (g % side - (side - 1) / 2) * pit, y + (Math.floor(g / side) % side - (side - 1) / 2) * pit, Math.floor(g / (side * side)) * pit, pit * .84, pit * .84, pit * .84, bright ? bright(g) : .55 + .4 * hash(g + p), p / list.length * .8 + g / count * .2);
  });
  s.spare(n);
  return { fit, rx: -.95, ry: 0, labels: list.map(({ html, x, y, side, drop }) => ({ html, x, y, p: [x, y - (drop ?? side * pit / 2 + .55), 0] as [number, number, number] })) };
};
const link = (href: string, name: string, what: string) => `<a href="${href}" tabindex="-1">${name}</a><br><small>${what}</small>`;
export const others: Draw = (s, phone) => {
  const P: [string, string, number, number, string, number, number, number][] = [
    ["RefineCV", "3,162 live turns<br>to compare 24 models", 3162, 18, "/work/refinecv/", -3.45, -1.15, 2.2], ["Recruiter Copilot", "847 tests", 847, 11, "/work/recruiter-copilot/", -1, 1.35, 2.2],
    ["Front Desk Ledger", "157 tests", 157, 7, GH + "frontdesk-ledger", .85, -2, -1.9], ["Collector Replay", "25 test callers", 25, 5, GH + "collector-replay", 2.45, 0, -1.9], ["Travel claim task", "25 checker tests", 25, 5, "/research/#travel-claim", 4.05, 2, -1.9]];
  return piles(P.map(([name, what, n, side, href, x, px, py], i) => ({ n, side, x: phone ? px : x, y: phone ? py : 0, html: link(href, name, what), drop: phone ? (i < 2 ? 1.95 : 1.1) : 1.5 })), phone ? [6.2, 7.2] : [10.8, 3.9])(s, phone);
};
export const refinecv = piles([{ n: 3162, side: 18, x: 0, y: 0, html: "3,162 live turns, one block each" }], [4.6, 3.1]);
export const copilot = piles([{ n: 847, side: 11, x: 0, y: 0, html: "847 tests, one block each" }], [3.4, 2.2]);
export const migration = piles([{ n: 2535, side: 26, x: 0, y: 0, html: "one block is 100 of the 253,541 activities" }], [5.4, 3.5]);
export const mitwa = piles([{ n: 600, side: 12, x: -1.5, y: 0, html: "6,000 pairs", drop: 1.5 }, { n: 1800, side: 16, x: 1.2, y: 0, html: "18,000 pairs", drop: 1.5 }], [6, 3.1]);
export const frontdesk = piles([{ n: 139, side: 7, x: -.75, y: 0, html: "139 unit tests", drop: .85 }, { n: 18, side: 3, x: .75, y: 0, html: "18 live tests", drop: .85 }], [3.6, 2]);
export const collector = piles([{ n: 25, side: 5, x: 0, y: 0, html: "25 test callers, 14 on every build", bright: (g) => g < 14 ? .95 : .4 }], [2, 1.5], .16);
/** 25 tests on the travel-claim checker: 14 near-misses that must fail, 6 right answers that must pass, 5 basic checks. */
export const checker: Draw = (s, phone) => {
  let n = 0; const cols = phone ? 7 : 9;
  for (let t = 0; t < 25; t++) {
    const bad = t < 14, good = t >= 14 && t < 20, x = (t % cols - (cols - 1) / 2) * .5, y = (1 - Math.floor(t / cols)) * .5, H = bad ? .7 : good ? .4 : .1;
    for (let g = 0; g < 180; g++) s.set(n++, x + (g % 6 - 2.5) * .068, y + (Math.floor(g / 6) % 6 - 2.5) * .068, Math.floor(g / 36) * H / 5, .065, .065, H / 5 * .94, bad ? -.95 : good ? .95 : .25, t / 25);
  }
  s.spare(n);
  return { fit: phone ? [4.2, 3.9] : [5.2, 3.2], rx: -.75, ry: .12, labels: [{ html: "orange: 14 near-misses the checker must fail<br>white: 6 right answers it must pass", p: [0, phone ? -1.75 : -1.4, 0] }] };
};
/** The reranker result, first as it looked and then as it held up. One slab is one point of recall. */
export const gain: Draw = (s) => {
  let n = 0;
  ([[-1.05, 30, -.5], [1.05, 12.9, .92]] as const).forEach(([x, h, v], t) => {
    for (let r = 0; r < Math.ceil(h); r++) { const part = Math.min(1, h - r); for (let g = 0; g < 60; g++) s.set(n++, x + (g % 10 - 4.5) * .1, -1.6 + r * .11 + part * .05, (Math.floor(g / 10) - 3) * .1, .094, .1 * part, .094, v, t * .4 + r / 30 * .55); }
  });
  s.spare(n);
  return { fit: [5.4, 4.6], rx: .22, ry: -.32, labels: [{ html: "<b>+30%</b><br>first result", p: [-1.05, -2, 0] }, { html: "<b>+12.9%</b><br>on unseen searches", p: [1.05, -2, 0] }] };
};

// ───────────── Rishi ─────────────
export const portrait = (pose: number): Draw => (s) => {
  const { w: W, poses } = face, c = poses[pose], pw = 4.5 / W; let n = 0;
  for (let i = 0; i < c.length; i += 4) { const x = c[i], y = c[i + 1], z = c[i + 2], v = c[i + 3] / 100, a = pw * (.3 + .68 * Math.sqrt(v)); s.set(n++, (x / W - .5) * 4.5, (y / W - .5) * 4.5, (z / 100 - .5) * 1.1, a, a, a * (.6 + v), Math.min(1, .06 + 1.15 * Math.pow(v, .8)), (1 - y / W) * .8 + hash(n) * .2); }
  s.spare(n); return { fit: [4.4, 4.55], rx: 0, ry: 0, labels: [] };
};
