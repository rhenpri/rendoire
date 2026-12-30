// The term picker (tabs): the AI glossary and the self-hosting concepts.
const $$ = <T extends Element>(root: ParentNode, sel: string) => [...root.querySelectorAll(sel)] as T[];

for (const gloss of $$<HTMLElement>(document, '[data-gloss]')) {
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
    // A video left playing in a hidden panel would carry on talking.
    panels.forEach((p, j) => { if (j !== i) $$<HTMLVideoElement>(p, 'video').forEach((v) => v.pause()); });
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
