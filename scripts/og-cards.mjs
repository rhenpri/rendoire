// Render the 1200×630 social cards for the site's section pages into public/.
// Posts get their card from their cover image; these are for everything else.
//
// Usage: node scripts/og-cards.mjs
// Needs Playwright's Chromium (npx playwright-core install chromium).

import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Inlined as data URLs: a page loaded with setContent cannot fetch file:// fonts.
const font = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(join(root, 'node_modules', pkg, 'files', file)).toString('base64')}`;

// `file` is relative to public/. Keep `title` short: it is set very large.
const cards = [
  {
    file: 'og-image.png',
    kicker: 'rendoire.com',
    title: 'rendoire',
    dot: true,
    line: 'Essays on putting AI to work in the real world, and a guide to self-hosting.',
  },
  { file: 'og/blog.png', kicker: 'Writing', title: 'The journal', line: 'Essays on AI in real organisations, and on owning your own technology.' },
  { file: 'og/self-hosting.png', kicker: 'Self-hosting', title: 'Own your data', line: 'An opinionated list of tools: private cloud, local AI, privacy apps and the hardware to run them.' },
  { file: 'og/ai.png', kicker: 'AI knowledge', title: 'From zero to agents', line: 'A learning path from the fundamentals to agents, with the books that actually teach.' },
  { file: 'og/savings.png', kicker: 'Calculator', title: 'Renting vs owning', line: 'What your subscriptions add up to over the years, against running the same things yourself.' },
  { file: 'og/about.png', kicker: 'About', title: 'Ryan Henderson', line: 'Technology manager in Derry. Live services, AI, and owning your own technology.' },
];

// v2 "editorial broadcast": flat black, hairline structure, one green accent.
// Lavender only on the italic half of the wordmark, as on the site.
const page = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: F; src: url(${font('@fontsource-variable/fraunces', 'fraunces-latin-full-normal.woff2')}); font-weight: 100 900; }
@font-face { font-family: F; font-style: italic; src: url(${font('@fontsource-variable/fraunces', 'fraunces-latin-full-italic.woff2')}); font-weight: 100 900; }
@font-face { font-family: G; src: url(${font('@fontsource-variable/geist', 'geist-latin-wght-normal.woff2')}); font-weight: 100 900; }
@font-face { font-family: M; src: url(${font('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff2')}); }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; background: #0a0a0a; color: #ececec; }
body { position: relative; padding: 104px 80px 0; }
.kicker { font: 500 20px M; color: #8f8f8f; letter-spacing: 0.14em; text-transform: uppercase; }
.kicker b { font-weight: 500; color: #3ecf8e; margin-right: 12px; }
h1 {
  font-family: F; font-weight: 500; line-height: 1;
  font-optical-sizing: auto; font-variation-settings: 'SOFT' 50, 'WONK' 0;
  letter-spacing: -0.01em; margin: 36px 0 30px;
}
h1 em { font-style: italic; font-weight: 400; color: #c4b5fd; font-variation-settings: 'SOFT' 100, 'WONK' 1; }
h1 .cursor { display: inline-block; width: 0.3em; height: 0.6em; background: #3ecf8e; margin-left: 0.1em; vertical-align: 0; }
p { font: 400 32px/1.38 G; color: #b0b0b0; max-width: 940px; }
.foot {
  position: absolute; left: 80px; right: 80px; bottom: 56px;
  display: flex; justify-content: space-between;
  padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.14);
  font: 500 18px M; letter-spacing: 0.12em; text-transform: uppercase; color: #8f8f8f;
}
</style></head><body>
<div class="kicker"><b>//</b>${c.kicker}</div>
<h1 style="font-size:${c.title.length > 14 ? 100 : 128}px">${c.dot ? 'ren<em>doire</em><span class="cursor"></span>' : c.title}</h1>
<p>${c.line.replace(/-/g, '\u2011')}</p>
<div class="foot"><span>rendoire.com</span><span>${c.dot ? 'Essays · Self-hosting · AI' : c.kicker}</span></div>
</body></html>`;

// Uses Playwright's Chromium; set CHROME_PATH to use another build.
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  const out = join(root, 'public', c.file);
  mkdirSync(dirname(out), { recursive: true });
  await tab.setContent(page(c), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: out });
  console.log(`  ✓ public/${c.file}`);
}
await browser.close();
