// Makes the still pictures in public/stills from the real scenes, for devices without WebGL2, the Work list and link previews.
// Needs playwright, esbuild and sharp, which are not dependencies of the site. Build and serve the site first, then:
//   SITE=http://127.0.0.1:8917 node scripts/stills.mjs
import { mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";
const need = (n) => import(process.env[`${n.toUpperCase()}_PATH`] ?? n).then((m) => m.default ?? m);
const [pw, esbuild, sharp] = await Promise.all(["playwright", "esbuild", "sharp"].map(need));
const SITE = process.env.SITE ?? "http://127.0.0.1:3000", OUT = "public/stills", W = 1400, H = 760;
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const browser = await pw.chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const save = (png, name, w = W, h = H) => sharp(png).resize(w, h).webp({ quality: 82 }).toFile(`${OUT}/${name}.webp`);

// the scenes of the home page and the road: hide the text, keep the picture
for (const [path, prefix] of [["/", "home"], ["/work/", "road"]]) {
  const p = await browser.newPage({ viewport: { width: W, height: 900 } }); await p.goto(SITE + path); await p.waitForTimeout(1200);
  await p.addStyleTag({ content: ".sh,.st-nav{visibility:hidden}.st-step{color:transparent!important}.st-step *{color:transparent!important;border-color:transparent!important}.st-stage::after{display:none}" });
  const ids = await p.$$eval("[data-step]", (e) => e.map((x) => x.id));
  for (const [k, id] of ids.entries()) {
    await p.evaluate((k) => { const r = document.querySelector(".st"), n = r.querySelectorAll("[data-step]").length - 1; scrollTo(0, k * (r.offsetHeight - document.querySelector(".st-gl").clientHeight) / n); }, k);
    await p.waitForTimeout(2600); if (prefix === "home") await save(await p.screenshot({ clip: { x: 0, y: 0, width: W, height: H } }), `${prefix}-${id}`);
  }
  if (prefix === "home") { // link preview: the portrait beside the name
    await p.setViewportSize({ width: 1200, height: 630 }); await p.waitForTimeout(400); await p.evaluate(() => scrollTo(0, 1e6)); await p.waitForTimeout(2600);
    await p.addStyleTag({ content: "#rishi h2{color:#ede7dc!important}#rishi p{color:#cdc5b8!important}#rishi .st-links{display:none}" }); await p.waitForTimeout(900);
    await sharp(await p.screenshot()).jpeg({ quality: 88 }).toFile(`${OUT}/share.jpg`);
  }
  await p.close();
}
// the small figures
const names = ["recall", "noise", "fixes", "checker", "gain", "refinecv", "copilot", "migration", "mitwa", "frontdesk", "collector"];
const { outputFiles: [js] } = await esbuild.build({ stdin: { contents: 'export { startFigure } from "./src/story/figure.ts"', resolveDir: resolve(".") }, bundle: true, write: false, format: "iife", globalName: "F", alias: { "@": resolve("src") } });
const p = await browser.newPage({ viewport: { width: W, height: H } }); await p.goto(SITE + "/colophon/"); await p.addScriptTag({ content: js.text });
for (const name of names) {
  await p.evaluate((name) => { window.stop?.(); document.documentElement.classList.add("gl"); document.body.innerHTML = '<figure class="bf" style="position:fixed;inset:0;margin:0;font-size:20px"><canvas></canvas><div class="st-lab"></div></figure>'; window.stop = window.F.startFigure(document.querySelector("figure"), name); }, name);
  await p.waitForTimeout(3600); await p.addStyleTag({ content: ".bf .st-l{font-size:20px}.bf .st-l b{font-size:23px}.bf .st-l small{font-size:17px}" }); await save(await p.screenshot(), name);
  await p.evaluate(() => { document.querySelector(".st-lab").style.visibility = "hidden"; }); await save(await p.screenshot(), `thumb-${name}`, 560, 304);
}
await browser.close();
