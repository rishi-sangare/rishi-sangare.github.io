# Forward Pass

My portfolio. A question goes through GPT-2, drawn as 9,000 blocks from its real attention weights. Then the same blocks
become my own test results, my projects and my portrait.

**Live:** https://rishi-sangare.github.io

- `src/story/blocks.ts`: the block shader. Every scene is a layout of the same blocks, kept in a texture
- `src/story/layouts.ts`: what each scene looks like, drawn from `src/story/data`
- `src/story/home.ts`, `road.ts`, `figure.ts`: the home page, the month-by-month road on the Work page, the small pictures
- `src/story/runtime.ts`: one scroll clock for blocks, camera, text and sound
- `src/story/sound.ts`: sound made in the browser, off by default
- `src/data`: the words and numbers. The CV page has its own list
- `public/stills`: pictures for devices without WebGL2, made by `scripts/stills.mjs`
- `scripts/export.py`: exports GPT-2 attention
- Stack: Next.js 16 (static export), three.js, GitHub Pages

What is real and what is only a picture: [how this site works](https://rishi-sangare.github.io/colophon/).

```bash
npm i && npm run dev        # http://localhost:3000
npm run build               # static site in out/
```
