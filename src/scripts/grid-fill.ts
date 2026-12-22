// Hairline card grids never end on a hole: the last visible card stretches
// across whatever is left of its row. Runs on load, on resize, and whenever a
// filter hides or shows cards (the blog topics, the self-hosting search).

const GRIDS = '.post-grid, .dir-grid, .keep-reading-grid';

const fill = (grid: HTMLElement) => {
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
  const cards = [...grid.children].filter((c): c is HTMLElement => c instanceof HTMLElement);
  for (const c of cards) {
    c.style.gridColumn = '';
    c.classList.remove('is-wide');
  }
  if (cols < 2) return;
  const shown = cards.filter((c) => !c.hidden && getComputedStyle(c).display !== 'none');
  const rest = shown.length % cols;
  if (!rest) return;
  const last = shown[shown.length - 1];
  last.style.gridColumn = `auto / span ${cols - rest + 1}`;
  last.classList.add('is-wide');
};

const grids = [...document.querySelectorAll<HTMLElement>(GRIDS)];
if (grids.length) {
  const all = () => grids.forEach(fill);
  all();
  let frame = 0;
  const later = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(all);
  };
  window.addEventListener('resize', later, { passive: true });
  const mo = new MutationObserver(later);
  grids.forEach((g) => mo.observe(g, { subtree: true, attributes: true, attributeFilter: ['hidden'] }));
}
