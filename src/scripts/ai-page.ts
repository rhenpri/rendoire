// The AI page's interactive parts: stepped flow diagrams, the four demos, the
// sticky stage index and the glossary explorer. Plain DOM, no dependencies.
// Everything here is progressive: without it, every diagram is shown whole.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pad = (i: number) => String(i + 1).padStart(2, '0');
const $ = <T extends Element>(root: ParentNode, sel: string) => root.querySelector(sel) as T;
const $$ = <T extends Element>(root: ParentNode, sel: string) => [...root.querySelectorAll(sel)] as T[];
const SVG = 'http://www.w3.org/2000/svg';

// Set a demo up only when it comes near the viewport, so the page's first
// paint does no work for diagrams far below. Each runs once.
const lazy = (el: Element, init: () => void) => {
  if (!('IntersectionObserver' in window)) return init();
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      init();
    },
    { rootMargin: '400px 0px' },
  );
  io.observe(el);
};

/* ------------------------------------------------------------------ */
/*  Stepped flow diagrams                                              */
/* ------------------------------------------------------------------ */
type Step = { focus: string[]; caption: string };

const initFlow = (fig: HTMLElement) => {
  const steps = JSON.parse(fig.dataset.flow || '[]') as Step[];
  if (!steps.length) return;
  const nodes = $$<HTMLButtonElement>(fig, '.flow-node');
  const cols = $$<HTMLElement>(fig, '.flow-col');
  const dots = $$<HTMLButtonElement>(fig, '.flow-dot');
  const caption = $<HTMLElement>(fig, '.flow-caption');
  const prev = $<HTMLButtonElement>(fig, '[data-dir="-1"]');
  const next = $<HTMLButtonElement>(fig, '[data-dir="1"]');
  let at = 0;

  const show = (i: number) => {
    at = Math.max(0, Math.min(steps.length - 1, i));
    const focus = new Set(steps[at].focus);
    const past = new Set(steps.slice(0, at).flatMap((s) => s.focus));
    for (const n of nodes) {
      const id = n.dataset.node!;
      n.classList.toggle('is-focus', focus.has(id));
      n.classList.toggle('is-past', !focus.has(id) && past.has(id));
      n.classList.toggle('is-future', !focus.has(id) && !past.has(id));
    }
    for (const c of cols) {
      const lit = $$<HTMLElement>(c, '.flow-node').some((n) => !n.classList.contains('is-future'));
      c.classList.toggle('is-lit', lit);
    }
    dots.forEach((d, j) => {
      d.setAttribute('aria-pressed', String(j === at));
      d.classList.toggle('is-visited', j < at);
    });
    caption.innerHTML = '';
    const num = document.createElement('span');
    num.className = 'flow-caption-n';
    num.textContent = pad(at);
    caption.append(num, ' ', steps[at].caption);
    prev.disabled = at === 0;
    next.disabled = at === steps.length - 1;
  };

  fig.classList.add('is-live');
  prev.addEventListener('click', () => show(at - 1));
  next.addEventListener('click', () => show(at + 1));
  dots.forEach((d) => d.addEventListener('click', () => show(Number(d.dataset.goto))));
  for (const n of nodes) {
    const s = Number(n.dataset.step);
    if (s >= 0) n.addEventListener('click', () => show(s));
    else n.disabled = true;
  }
  fig.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1);
    else if (e.key === 'ArrowLeft') show(at - 1);
    else return;
    e.preventDefault();
  });
  show(0);
};
for (const fig of $$<HTMLElement>(document, '[data-flow]')) lazy(fig, () => initFlow(fig));

/* ------------------------------------------------------------------ */
/*  01: fit a line                                                     */
/* ------------------------------------------------------------------ */
const lf = document.querySelector<HTMLElement>('[data-linefit]');
if (lf) lazy(lf, () => {
  const pts = JSON.parse(lf.dataset.linefit!) as [number, number][];
  const X0 = 56, X1 = 616, Y0 = 312, Y1 = 28;
  const sx = (x: number) => X0 + (x / 10) * (X1 - X0);
  const sy = (y: number) => Y0 - (y / 10) * (Y0 - Y1);
  const line = $<SVGLineElement>(lf, '.lf-line');
  const resid = $<SVGGElement>(lf, '.lf-resid');
  const slope = $<HTMLInputElement>(lf, '.lf-slope');
  const inter = $<HTMLInputElement>(lf, '.lf-int');
  const outM = $<HTMLOutputElement>(lf, '.lf-m');
  const outB = $<HTMLOutputElement>(lf, '.lf-b');
  const err = $<HTMLElement>(lf, '.lf-err');
  const stepsOut = $<HTMLElement>(lf, '.lf-steps');
  const caption = $<HTMLElement>(lf, '.toy-caption');
  const auto = $<HTMLButtonElement>(lf, '.lf-auto');
  const n = pts.length;
  const xbar = pts.reduce((a, [x]) => a + x, 0) / n;
  let m = 0, b = 5, steps = 0, timer = 0;

  const loss = () => pts.reduce((a, [x, y]) => a + (y - (m * x + b)) ** 2, 0) / n;
  // Reuse the server-drawn error ticks.
  const lines = $$<SVGLineElement>(resid, 'line');
  const draw = () => {
    // Clip the line to the plot box.
    const ya = m * 0 + b, yb = m * 10 + b;
    line.setAttribute('x1', String(sx(0)));
    line.setAttribute('y1', String(sy(ya)));
    line.setAttribute('x2', String(sx(10)));
    line.setAttribute('y2', String(sy(yb)));
    pts.forEach(([x, y], i) => {
      lines[i].setAttribute('x1', String(sx(x)));
      lines[i].setAttribute('x2', String(sx(x)));
      lines[i].setAttribute('y1', String(sy(y)));
      lines[i].setAttribute('y2', String(sy(m * x + b)));
    });
    slope.value = String(m);
    inter.value = String(b);
    outM.value = m.toFixed(2);
    outB.value = b.toFixed(2);
    err.textContent = loss().toFixed(2);
    stepsOut.textContent = `${steps} ${steps === 1 ? 'step' : 'steps'}`;
  };
  // Gradient descent on mean squared error, with x centred so both settings
  // move at a similar pace. One call is one step downhill.
  const learn = () => {
    const c = b + m * xbar;
    let gm = 0, gc = 0;
    for (const [x, y] of pts) {
      const r = y - (m * (x - xbar) + c);
      gm += -2 * (x - xbar) * r;
      gc += -2 * r;
    }
    m -= 0.012 * (gm / n);
    const c2 = c - 0.12 * (gc / n);
    b = c2 - m * xbar;
    m = Math.max(-1, Math.min(2, m));
    b = Math.max(-2, Math.min(8, b));
    steps++;
  };
  const stop = () => {
    clearInterval(timer);
    timer = 0;
    auto.textContent = 'Learn for me';
  };
  const say = (before: number) => {
    const now = loss();
    caption.textContent =
      before - now < 0.0005
        ? `Settled at an error of ${now.toFixed(2)}. A straight line cannot get much closer to these points. That is training: small steps until the error stops falling.`
        : `Step ${steps}: error ${now.toFixed(2)}, down from ${before.toFixed(2)}. Each step nudges both settings in whichever direction lowers the error.`;
  };

  slope.addEventListener('input', () => { stop(); m = Number(slope.value); draw(); });
  inter.addEventListener('input', () => { stop(); b = Number(inter.value); draw(); });
  const onChange = () => { caption.textContent = `Error ${loss().toFixed(2)}. Lower is better: it is the average squared length of the grey ticks.`; };
  slope.addEventListener('change', onChange);
  inter.addEventListener('change', onChange);
  $<HTMLButtonElement>(lf, '.lf-step').addEventListener('click', () => {
    stop();
    const before = loss();
    learn();
    draw();
    say(before);
  });
  auto.addEventListener('click', () => {
    if (timer) return stop();
    if (reduceMotion.matches) {
      const start = loss();
      for (let i = 0; i < 60; i++) learn();
      draw();
      say(start);
      caption.textContent = `Settled at an error of ${loss().toFixed(2)} after ${steps} steps, down from ${start.toFixed(2)}.`;
      return;
    }
    auto.textContent = 'Pause';
    timer = window.setInterval(() => {
      const before = loss();
      learn();
      draw();
      say(before);
      if (before - loss() < 0.0005 || steps > 200) stop();
    }, 140);
  });
  $<HTMLButtonElement>(lf, '.lf-reset').addEventListener('click', () => {
    stop();
    m = 0; b = 5; steps = 0;
    draw();
    caption.textContent = 'Reset. Drag the sliders, or let gradient descent take a step.';
  });
  lf.classList.add('is-live');
  draw();
});

/* ------------------------------------------------------------------ */
/*  03: attention                                                      */
/* ------------------------------------------------------------------ */
const att = document.querySelector<HTMLElement>('[data-attention]');
if (att) lazy(att, () => {
  const words = JSON.parse(att.dataset.attention!) as string[];
  const buttons = $$<HTMLButtonElement>(att, '.att-word');
  const ends = $$<HTMLButtonElement>(att, '.att-end');
  const caption = $<HTMLElement>(att, '.toy-caption');
  const last = words.length - 1;
  let end: 'tired' | 'wide' = 'tired';
  let sel = 7;

  // Hand-set weights for the words that carry the example; a simple local
  // pattern for the rest. Keys are word positions.
  const special: Record<string, Record<number, number>> = {
    'tired:7': { 1: 0.56, 7: 0.14, 10: 0.12, 5: 0.05, 0: 0.03 },
    'wide:7': { 5: 0.54, 7: 0.14, 10: 0.12, 1: 0.06, 4: 0.04 },
    'tired:10': { 1: 0.34, 7: 0.28, 10: 0.18, 9: 0.08 },
    'wide:10': { 5: 0.34, 7: 0.26, 10: 0.18, 9: 0.08 },
    'tired:1': { 0: 0.3, 1: 0.36, 3: 0.12, 7: 0.1 },
    'wide:1': { 0: 0.32, 1: 0.38, 3: 0.14 },
    'tired:5': { 4: 0.3, 5: 0.36, 3: 0.18 },
    'wide:5': { 4: 0.26, 5: 0.32, 3: 0.14, 7: 0.12 },
    'tired:3': { 1: 0.28, 3: 0.3, 5: 0.24, 2: 0.08 },
    'wide:3': { 1: 0.28, 3: 0.3, 5: 0.24, 2: 0.08 },
  };
  const weights = (i: number) => {
    const w = new Array(words.length).fill(0.012);
    const set = special[`${end}:${i}`];
    if (set) for (const [k, v] of Object.entries(set)) w[Number(k)] = v;
    else {
      w[i] = 0.4;
      if (i > 0) w[i - 1] = 0.2;
      if (i < last) w[i + 1] = 0.2;
    }
    const sum = w.reduce((a, v) => a + v, 0);
    return w.map((v) => v / sum);
  };
  const render = () => {
    buttons[last].querySelector('.att-w')!.textContent = end;
    const w = weights(sel);
    const max = Math.max(...w);
    let top = -1;
    w.forEach((v, j) => { if (j !== sel && (top < 0 || v > w[top])) top = j; });
    buttons.forEach((btn, j) => {
      btn.setAttribute('aria-pressed', String(j === sel));
      btn.classList.toggle('is-top', j === top);
      (btn.querySelector('.att-bar i') as HTMLElement).style.transform = `scaleY(${(w[j] / max).toFixed(3)})`;
      btn.querySelector('.att-pct')!.textContent = `${Math.round(w[j] * 100)}%`;
      btn.setAttribute('aria-label', `${j2w(j)}: ${Math.round(w[j] * 100)}%`);
    });
    const word = j2w(sel);
    let text = `“${word}” draws most on “${j2w(top)}” (${Math.round(w[top] * 100)}%).`;
    if (sel === 7) text += end === 'tired' ? ' Tired describes an animal, so “it” is the animal.' : ' Wide describes a street, so “it” is the street. One word changed, and attention followed the meaning.';
    caption.textContent = text;
  };
  const j2w = (j: number) => (j === last ? end : words[j]);
  buttons.forEach((btn, j) => btn.addEventListener('click', () => { sel = j; render(); }));
  ends.forEach((btn) =>
    btn.addEventListener('click', () => {
      end = btn.dataset.end as 'tired' | 'wide';
      ends.forEach((e) => e.setAttribute('aria-pressed', String(e === btn)));
      render();
    }),
  );
  att.classList.add('is-live');
  render();
});

/* ------------------------------------------------------------------ */
/*  04: tokens                                                         */
/* ------------------------------------------------------------------ */
const tok = document.getElementById('toy-tokens');
if (tok) lazy(tok, () => {
  const input = $<HTMLTextAreaElement>(tok, '.tok-input');
  const out = $<HTMLElement>(tok, '.tok-out');
  const nEl = $<HTMLElement>(tok, '.tok-n');
  const cEl = $<HTMLElement>(tok, '.tok-c');
  const rEl = $<HTMLElement>(tok, '.tok-r');
  // Words common enough to be one token in most English vocabularies.
  const COMMON = new Set(
    'the of and to a in is it you that he was for on are with as i his they be at one have this from or had by not word but what some we can out other were all there when up use your how said an each she which do their time if will way about many then them write would like so these her long make thing see him two has look more day could go come did number sound no most people my over know water than call first who may down side been now find any new work part take get place made live where after back little only round man year came show every good me give our under name very through just form sentence great think say help low line differ turn cause much mean before move right boy old too same tell does set three want air well also play small end put home read hand port large spell add even land here must big high such follow act why ask men change went light kind off need house picture try us again animal point mother world near build self earth father magic model data common text pieces mostly'.split(' '),
  );
  const PREFIX = ['un', 're', 'dis', 'over', 'pre'];
  const SUFFIX = ['isation', 'ization', 'ation', 'tion', 'ably', 'ness', 'ment', 'able', 'ing', 'ise', 'ize', 'ly', 'ed', 'er', 'est', 's'];
  const splitWord = (w: string): string[] => {
    const lower = w.toLowerCase();
    if (w.length <= 4 || COMMON.has(lower)) return [w];
    const head: string[] = [];
    const tail: string[] = [];
    let core = w;
    const pre = PREFIX.find((p) => lower.startsWith(p) && w.length - p.length >= 5);
    if (pre) { head.push(core.slice(0, pre.length)); core = core.slice(pre.length); }
    for (let guard = 0; guard < 3; guard++) {
      const lc = core.toLowerCase();
      const suf = SUFFIX.find((s) => lc.endsWith(s) && core.length - s.length >= 3);
      if (!suf || COMMON.has(lc)) break;
      tail.unshift(core.slice(core.length - suf.length));
      core = core.slice(0, core.length - suf.length);
    }
    const mid: string[] = [];
    if (COMMON.has(core.toLowerCase()) || core.length <= 5) mid.push(core);
    else for (let i = 0; i < core.length; i += 4) mid.push(core.slice(i, i + 4));
    return [...head, ...mid, ...tail];
  };
  const tokenise = (text: string) => {
    const pieces: string[] = [];
    const re = /( ?[A-Za-z]+)|( ?\d{1,3})|(['’][a-z]{1,2}\b)|( ?[^\sA-Za-z\d])|(\s+)/g;
    for (const m of text.matchAll(re)) {
      const t = m[0];
      if (m[1]) {
        const space = t.startsWith(' ');
        const parts = splitWord(space ? t.slice(1) : t);
        if (space) parts[0] = ' ' + parts[0];
        pieces.push(...parts);
      } else pieces.push(t);
    }
    return pieces;
  };
  const render = () => {
    const text = input.value.slice(0, 1200);
    const pieces = tokenise(text);
    out.replaceChildren(
      ...pieces.slice(0, 400).map((p, i) => {
        const s = document.createElement('span');
        s.className = `tok tok-${i % 3}`;
        if (p.startsWith(' ')) {
          const dot = document.createElement('b');
          dot.textContent = '·';
          s.append(dot, p.slice(1));
        } else if (/^\s+$/.test(p)) s.textContent = '↵';
        else s.textContent = p;
        return s;
      }),
    );
    nEl.textContent = String(pieces.length);
    cEl.textContent = String(text.length);
    rEl.textContent = pieces.length ? (text.length / pieces.length).toFixed(1) : '0';
  };
  input.addEventListener('input', render);
  tok.classList.add('is-live');
  render();
});

/* ------------------------------------------------------------------ */
/*  04: embedding map                                                  */
/* ------------------------------------------------------------------ */
const emb = document.querySelector<HTMLElement>('[data-embed]');
if (emb) lazy(emb, () => {
  const words = JSON.parse(emb.dataset.embed!) as { w: string; x: number; y: number; g: string }[];
  const pts = $$<SVGGElement>(emb, '.emb-pt');
  const links = $<SVGGElement>(emb, '.emb-links');
  const caption = $<HTMLElement>(emb, '.toy-caption');
  const X = (x: number) => 24 + x * 5.9;
  const Y = (y: number) => 16 + y * 3.4;
  const notes: Record<string, string> = {
    jaguar: ' It sits between the animals and the cars: one spelling, two meanings. Real models read the surrounding sentence to tell them apart.',
    apple: ' The fruit sits with food.',
    Apple: ' The company sits with tech firms. Same letters, different meaning.',
  };
  const pick = (i: number) => {
    const me = words[i];
    const near = words
      .map((d, j) => ({ j, d: Math.hypot(d.x - me.x, d.y - me.y) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3);
    const nearSet = new Set(near.map((o) => o.j));
    pts.forEach((p, j) => {
      p.classList.toggle('is-sel', j === i);
      p.classList.toggle('is-near', nearSet.has(j));
      p.classList.toggle('is-far', j !== i && !nearSet.has(j));
      p.setAttribute('aria-pressed', String(j === i));
    });
    links.replaceChildren(
      ...near.flatMap(({ j }) => {
        const l = document.createElementNS(SVG, 'line');
        l.setAttribute('x1', String(X(me.x)));
        l.setAttribute('y1', String(Y(me.y)));
        l.setAttribute('x2', String(X(words[j].x)));
        l.setAttribute('y2', String(Y(words[j].y)));
        return [l];
      }),
    );
    caption.textContent = `Nearest to “${me.w}”: ${near.map(({ j }) => `“${words[j].w}”`).join(', ')}.${notes[me.w] ?? ''}`;
  };
  // One tab stop for the whole map: arrow keys move between words (roving
  // tabindex) and pick each one as they go; Enter or Space picks too.
  const focusPt = (i: number) => {
    pts.forEach((p, j) => p.setAttribute('tabindex', j === i ? '0' : '-1'));
    pts[i].focus();
    pick(i);
  };
  pts.forEach((p, i) => {
    p.addEventListener('click', () => { pts.forEach((q, j) => q.setAttribute('tabindex', j === i ? '0' : '-1')); pick(i); });
    p.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'Enter' || k === ' ') pick(i);
      else if (k === 'ArrowRight' || k === 'ArrowDown') focusPt((i + 1) % pts.length);
      else if (k === 'ArrowLeft' || k === 'ArrowUp') focusPt((i - 1 + pts.length) % pts.length);
      else if (k === 'Home') focusPt(0);
      else if (k === 'End') focusPt(pts.length - 1);
      else return;
      e.preventDefault();
    });
  });
  emb.classList.add('is-live');
});

/* ------------------------------------------------------------------ */
/*  Sticky stage index                                                 */
/* ------------------------------------------------------------------ */
const stageEls = $$<HTMLElement>(document, '[data-stage]');
const fill = document.querySelector<HTMLElement>('.journey-progress i');
if (stageEls.length) {
  const linkFor = (id: string) => document.querySelector<HTMLAnchorElement>(`[data-stage-link="${id}"]`);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const i = stageEls.indexOf(e.target as HTMLElement);
        stageEls.forEach((s, j) => {
          const a = linkFor(s.id);
          if (!a) return;
          if (j === i) a.setAttribute('aria-current', 'step');
          else a.removeAttribute('aria-current');
          a.classList.toggle('is-done', j < i);
        });
        if (fill) fill.style.transform = `scaleY(${(i + 1) / stageEls.length})`;
      }
    },
    { rootMargin: '-35% 0px -60% 0px' },
  );
  stageEls.forEach((s) => io.observe(s));
}

/* ------------------------------------------------------------------ */
/*  Glossary explorer (tabs)                                           */
/* ------------------------------------------------------------------ */
const gloss = document.querySelector<HTMLElement>('[data-gloss]');
if (gloss) {
  const tabs = $$<HTMLButtonElement>(gloss, '[role="tab"]');
  const panels = $$<HTMLElement>(gloss, '[role="tabpanel"]');
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(j === i));
      t.tabIndex = j === i ? 0 : -1;
    });
    panels.forEach((p, j) => {
      if (j === i) p.setAttribute('data-active', '');
      else p.removeAttribute('data-active');
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      let j = -1;
      if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % tabs.length;
      else if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      else if (k === 'Home') j = 0;
      else if (k === 'End') j = tabs.length - 1;
      if (j < 0) return;
      e.preventDefault();
      select(j, true);
    });
  });
  // A link from elsewhere straight to a term opens it.
  const fromHash = () => {
    const i = panels.findIndex((p) => `#${p.id}` === location.hash);
    if (i >= 0) select(i);
  };
  window.addEventListener('hashchange', fromHash);
  gloss.classList.add('is-live');
  fromHash();
}
