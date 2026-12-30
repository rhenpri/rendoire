// Stepped flow diagrams. Without this, every diagram is shown whole.
const pad = (i: number) => String(i + 1).padStart(2, '0');
const $ = <T extends Element>(root: ParentNode, sel: string) => root.querySelector(sel) as T;
const $$ = <T extends Element>(root: ParentNode, sel: string) => [...root.querySelectorAll(sel)] as T[];

// Set a demo up only when it comes near the viewport, so the page's first
// paint does no work for diagrams far below. Each runs once.
export const lazy = (el: Element, init: () => void) => {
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
