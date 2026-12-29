/**
 * A small card about a research mentor, shown while their name or their school's seal is hovered or
 * the name has keyboard focus. On touch screens the first tap shows it and the second one opens
 * their profile. The cards are written into the page by mentorName in src/render/components.ts and
 * sit in the browser's top layer, so nothing on the page can cut them off.
 */
const GAP = 12;
const EDGE = 12;

export const initMentors = (names: HTMLAnchorElement[]): void => {
  let open: HTMLElement | undefined;
  let openName: HTMLAnchorElement | undefined;
  let timer = 0;
  let touch = false;

  const hide = (): void => {
    window.clearTimeout(timer);
    if (!open) return;
    open.classList.remove('is-shown');
    open.hidePopover();
    open = undefined;
  };

  const place = (name: HTMLAnchorElement, card: HTMLElement): void => {
    // A name can wrap onto two lines, so the card goes with the line it starts on.
    const at = name.getClientRects()[0];
    const { offsetWidth: w, offsetHeight: h } = card;
    const above = at.top - h - GAP > (document.getElementById('header')?.offsetHeight ?? 0);
    const left = Math.min(Math.max(at.left + at.width / 2 - w / 2, EDGE), document.documentElement.clientWidth - w - EDGE);
    card.style.left = `${left}px`;
    card.style.top = `${above ? at.top - h - GAP : at.bottom + GAP}px`;
    card.style.setProperty('--from', `${at.left + at.width / 2 - left}px`);
    card.classList.toggle('is-below', !above);
  };

  const show = (name: HTMLAnchorElement, card: HTMLElement): void => {
    if (open === card) return;
    hide();
    card.showPopover();
    place(name, card);
    void card.offsetWidth;
    card.classList.add('is-shown');
    open = card;
    openName = name;
  };

  for (const name of names) {
    const card = name.nextElementSibling as HTMLElement | null;
    if (!card?.showPopover) continue;
    const later = (e: PointerEvent): void => {
      if (e.pointerType === 'touch') return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => show(name, card), 120);
    };
    const leave = (e: PointerEvent): void => {
      if (e.pointerType === 'touch') return;
      window.clearTimeout(timer);
      timer = window.setTimeout(hide, 80);
    };
    for (const el of [name, name.parentElement?.previousElementSibling as HTMLElement | null]) {
      el?.addEventListener('pointerenter', later);
      el?.addEventListener('pointerleave', leave);
    }
    name.addEventListener('focus', () => name.matches(':focus-visible') && show(name, card));
    name.addEventListener('blur', hide);
    name.addEventListener('click', (e) => {
      if (!touch || open === card) return;
      e.preventDefault();
      show(name, card);
    });
  }

  document.addEventListener('pointerdown', (e) => {
    touch = e.pointerType === 'touch';
    if (open && !(e.target as Element).closest('.mentor-name')) hide();
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && hide());
  // Tabbing to a name can scroll the page, so a card opened that way follows the name instead of closing.
  const onScroll = (): void => {
    if (!open || !openName) return;
    if (openName.matches(':focus-visible')) place(openName, open);
    else hide();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', hide);
};
