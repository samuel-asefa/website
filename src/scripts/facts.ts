/** Floating facts: hover, keyboard focus, or tap, with one label open at a time. */
export const initFacts = (root: HTMLElement): void => {
  const chips = Array.from(root.querySelectorAll<HTMLElement>('.fact-chip'));
  let pinned: HTMLElement | null = null;
  let hovered: HTMLElement | null = null;
  let focused: HTMLElement | null = null;

  /** Slides a label sideways when centering it over its emoji would run it off the screen. */
  const fit = (chip: HTMLElement): void => {
    const label = chip.querySelector<HTMLElement>('.fact-label');
    if (!label) return;
    const box = chip.getBoundingClientRect();
    const left = box.left + box.width / 2 - label.offsetWidth / 2;
    const over = left + label.offsetWidth + 12 - document.documentElement.clientWidth;
    label.style.setProperty('--shift', `${left < 12 ? 12 - left : over > 0 ? -over : 0}px`);
  };

  const show = (active: HTMLElement | null): void => {
    if (active) fit(active);
    for (const chip of chips) {
      const open = chip === active;
      chip.toggleAttribute('data-open', open);
      chip.querySelector('button')?.setAttribute('aria-expanded', String(open));
    }
  };

  for (const chip of chips) {
    chip.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      hovered = chip;
      show(chip);
    });
    chip.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      hovered = null;
      show(pinned ?? focused);
    });
    chip.addEventListener('focusin', () => {
      focused = chip;
      show(chip);
    });
    chip.addEventListener('focusout', (event) => {
      if (chip.contains(event.relatedTarget as Node | null)) return;
      pinned = null;
      focused = null;
      show(hovered);
    });
    chip.querySelector('button')?.addEventListener('click', () => {
      pinned = pinned === chip ? null : chip;
      focused = pinned;
      show(pinned);
    });
  }

  document.addEventListener('pointerdown', (event) => {
    if (root.contains(event.target as Node)) return;
    pinned = null;
    hovered = null;
    focused = null;
    show(null);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    pinned = null;
    hovered = null;
    focused = null;
    show(null);
  });
  root.setAttribute('data-enhanced', '');
};
