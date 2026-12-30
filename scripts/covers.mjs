// Typographic post covers in the site's own style, so no cover depends on a
// photo whose licence we cannot show. Each cover is the post title over one of
// the MiniViz glyphs, rendered at 1600×900 and saved as cover.webp.
//
// Usage:
//   node scripts/covers.mjs                 # every post listed below
//   node scripts/covers.mjs <slug> [...]    # just these
//
// Then point the post's frontmatter at ../../assets/blog/<slug>/cover.webp.

import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// slug → glyph (a key in src/components/MiniViz.astro), kicker, and how many
// trailing words of the title to set in green.
const COVERS = {
  'some-apps-should-only-have-one-user': { glyph: 'agent', kicker: 'AI · Taking my devices back', accent: 2 },
  'the-safety-was-never-in-the-model': { glyph: 'hallucination', kicker: 'AI · Between the model and the real world', accent: 2 },
  'the-models-were-the-easy-part': { glyph: 'mcp', kicker: 'AI · Between the model and the real world', accent: 2 },
  'built-different-the-structural-shift-of-agentic-ai': { glyph: 'agent', kicker: 'AI · Between the model and the real world', accent: 1, title: 'Built Different' },
  'streaming-was-practice': { glyph: 'media', kicker: 'Culture · AI', accent: 1 },
  'the-best-technology-is-human': { glyph: 'graph', kicker: 'Culture', accent: 1, title: 'The Best Technology Is Human' },
  'think-different-the-dyslexic-advantage-in-systems-thinking': { glyph: 'transformer', kicker: 'Neurodiversity · Systems', accent: 2, title: 'The Dyslexic Advantage' },
  'grapheneos-review': { glyph: 'security', kicker: 'Privacy · Taking my devices back', accent: 1 },
  'read-before-you-write': { glyph: 'automation', kicker: 'AI · Between the model and the real world', accent: 1 },
  'nobody-budgets-for-evals': { glyph: 'ml', kicker: 'AI · Between the model and the real world', accent: 1 },
  'ai-on-call': { glyph: 'rag', kicker: 'AI · Between the model and the real world', accent: 2 },
  'the-token-bill': { glyph: 'token', kicker: 'AI · Between the model and the real world', accent: 1 },
  'the-prompt-whisperer': { glyph: 'embedding', kicker: 'AI · Neurodiversity', accent: 1 },
  'the-side-door': { glyph: 'train', kicker: 'Culture · Neurodiversity', accent: 1 },
  'collecting-is-not-learning': { glyph: 'context', kicker: 'Digital minimalism', accent: 1 },
  'the-system-is-not-the-work': { glyph: 'os', kicker: 'Digital minimalism', accent: 1 },
  'the-light-switch-wins': { glyph: 'cloud', kicker: 'Self-hosting', accent: 1 },
  'your-network-has-a-landlord': { glyph: 'nn', kicker: 'Self-hosting · Taking my devices back', accent: 1 },
  'the-pocket-terminal': { glyph: 'llm', kicker: 'AI · Taking my devices back', accent: 1 },
  'token-maxxing-pandemic': { glyph: 'token', kicker: 'AI · Between the model and the real world', accent: 1 },
  'attention-vs-intention-how-we-lost-the-plot': { glyph: 'embedding', kicker: 'Software · Culture', accent: 1, title: 'Attention vs. Intention' },
  'i-just-broke-my-kindle-and-it-got-way-better': { glyph: 'os', kicker: 'Self-hosting · Taking my devices back', accent: 3, title: 'I Just Broke My Kindle & It Got Way Better' },
  'i-used-a-dumb-phone-for-a-month-with-a-modern-twist': { glyph: 'context', kicker: 'Digital minimalism · Taking my devices back', accent: 2, title: 'I Used a Dumb Phone for a Month' },
  'reclaiming-your-digital-autonomy-practical-self-hosting-in-an-age-of-surveillance-and-gamification': { glyph: 'infra', kicker: 'Self-hosting · Taking my devices back', accent: 2, title: 'Reclaiming Your Digital Autonomy' },
};

const font = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(join(root, 'node_modules', pkg, 'files', file)).toString('base64')}`;

// Pull the glyph SVG bodies straight out of the component, so covers match the site.
// One green per cover: the emphasis words. Glyph parts, green or lavender on
// the site, are drawn grey here.
const miniviz = readFileSync(join(root, 'src/components/MiniViz.astro'), 'utf8');
const glyph = (key) => {
  const m = new RegExp(`^\\s+${key}: \`([\\s\\S]*?)\`,$`, 'm').exec(miniviz);
  if (!m) throw new Error(`no MiniViz glyph "${key}"`);
  return m[1].replaceAll('var(--purple)', '#8f8f8f').replaceAll('var(--green)', '#b0b0b0').replaceAll('var(--red)', '#8f8f8f');
};

const titleOf = (slug) => {
  const raw = readFileSync(join(root, 'src/content/blog', `${slug}.md`), 'utf8');
  return /^title:\s*"?(.*?)"?\s*$/m.exec(raw)[1];
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// v2 "editorial broadcast": flat black, one green focal point (the last words
// of the title), a grey glyph in a hairline panel. No small print: covers are
// shown at card size, where anything under the title would be unreadable.
const page = ({ title, kicker, glyphSvg, accent }) => {
  const words = title.split(' ');
  const head = esc(words.slice(0, words.length - accent).join(' '));
  const tail = esc(words.slice(words.length - accent).join(' '));
  const size = title.length > 34 ? 100 : title.length > 22 ? 118 : 136;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: F; src: url(${font('@fontsource-variable/fraunces', 'fraunces-latin-full-normal.woff2')}); font-weight: 100 900; }
@font-face { font-family: M; src: url(${font('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff2')}); }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1600px; height: 900px; }
body {
  --green: #3ecf8e;
  position: relative;
  display: grid; grid-template-columns: 1fr 500px; align-items: center; gap: 64px;
  padding: 0 100px;
  background: #0a0a0a;
  color: #ececec;
}
.kicker { font: 500 22px M; letter-spacing: 0.14em; text-transform: uppercase; color: #8f8f8f; }
.kicker b { font-weight: 500; color: var(--green); margin-right: 14px; }
h1 {
  font: 500 ${size}px/1.02 F;
  font-optical-sizing: auto;
  font-variation-settings: 'SOFT' 50, 'WONK' 0;
  letter-spacing: -0.008em;
  text-wrap: balance;
}
h1 em { font-style: normal; color: var(--green); }
.foot {
  position: absolute; left: 100px; right: 100px; bottom: 64px;
  display: flex; justify-content: space-between;
  padding-top: 22px; border-top: 1px solid rgba(255,255,255,0.14);
  font: 500 20px M; letter-spacing: 0.12em; text-transform: uppercase; color: #8f8f8f;
}
.panel { height: 500px; border: 1px solid rgba(255,255,255,0.14); border-radius: 6px; background: #101010; display: grid; place-items: center; }
.panel svg { width: 400px; height: auto; }
</style></head><body>
<div><h1>${head} <em>${tail}</em></h1></div>
<div class="panel"><svg viewBox="0 0 120 80" fill="none">${glyphSvg}</svg></div>
</body></html>`;
};

// With no arguments, every listed post that still exists.
const slugs = process.argv.slice(2).length
  ? process.argv.slice(2)
  : Object.keys(COVERS).filter((slug) => existsSync(join(root, 'src/content/blog', `${slug}.md`)));
// Uses Playwright's Chromium; set CHROME_PATH to use another build.
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const tab = await browser.newPage({ viewport: { width: 1600, height: 900 } });
for (const slug of slugs) {
  const c = COVERS[slug];
  if (!c) throw new Error(`no cover settings for ${slug}`);
  await tab.setContent(page({ title: c.title ?? titleOf(slug), kicker: c.kicker, glyphSvg: glyph(c.glyph), accent: c.accent }));
  await tab.evaluate(() => document.fonts.ready);
  const png = await tab.screenshot();
  const out = join(root, 'src/assets/blog', slug, 'cover.webp');
  mkdirSync(dirname(out), { recursive: true });
  await sharp(png).webp({ quality: 86 }).toFile(out);
  console.log(`  ✓ ${slug}`);
}
await browser.close();
