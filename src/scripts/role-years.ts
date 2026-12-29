/**
 * Roles by School Year (Experience page): pointing at a school year turns that year's part of each
 * bar red, brings the role's name over to it, and fades the roles that hadn't started or had already
 * ended. It works from anywhere in
 * the year's column, from the keyboard by focusing a year, and by tapping on a touch screen, where
 * the year stays on until it's tapped again.
 */
export const initRoleYears = (table: HTMLElement): void => {
  const buttons = [...table.querySelectorAll<HTMLButtonElement>('.roles-year')];
  const rows = [...table.querySelectorAll<HTMLElement>('.roles-list > .roles-row')].map((row) => ({
    row,
    org: row.querySelector('.roles-org')?.textContent?.trim() ?? '',
    bars: [...row.querySelectorAll<HTMLElement>('.role-bar')].map((bar) => ({
      bar,
      name: bar.querySelector<HTMLElement>('.role-name')!,
      from: Number(bar.dataset.from),
      to: Number(bar.dataset.to),
    })),
  }));
  type Bar = (typeof rows)[number]['bars'][number];
  const bars: Bar[] = rows.flatMap((r) => r.bars);
  const gap = parseFloat(getComputedStyle(table.querySelector('.roles-list .roles-bars')!).columnGap) || 0;
  const status = table.querySelector<HTMLElement>('[data-roles-status]');
  let shown: number | null = null;
  let hovered: number | null = null;
  let focused: number | null = null;
  let pinned: number | null = null;
  let wait = 0;

  /** How far along the bar the name goes: to the start of the year, or as close as it fits. */
  const place = ({ bar, name, from, to }: Bar, year: number): void => {
    const text = document.createRange();
    text.selectNodeContents(name);
    const room = bar.offsetWidth - text.getBoundingClientRect().width - 18;
    const start = (year - from) * ((bar.offsetWidth + gap) / (to - from + 1));
    bar.style.setProperty('--at', String(year - from));
    bar.style.setProperty('--shift', `${Math.max(0, Math.min(start, room)).toFixed(1)}px`);
  };

  const show = (year: number | null): void => {
    if (year === shown) return;
    shown = year;
    const on = (b: Bar): boolean => year !== null && b.from <= year && year <= b.to;
    // Roles that weren't red yet get their place first, so they fade in there and only the ones
    // that stay red slide along. Everywhere else, the name goes back to the start of its bar.
    if (year !== null) for (const b of bars) if (on(b)) place(b, year);
    void table.offsetWidth;
    table.classList.toggle('has-year', year !== null);
    buttons.forEach((b, i) => b.classList.toggle('is-on', i === year));
    for (const { row, bars: own } of rows) {
      for (const b of own) {
        b.bar.classList.toggle('is-on', on(b));
        if (!on(b)) b.bar.style.setProperty('--shift', '0px');
      }
      row.classList.toggle('is-on', own.some(on));
    }
  };

  const update = (): void => show(hovered ?? focused ?? pinned);

  const announce = (year: number | null): void => {
    if (!status) return;
    const names = year === null ? [] : rows.flatMap((r) => r.bars.filter((b) => b.from <= year && year <= b.to).map((b) => `${b.name.textContent} (${r.org})`));
    status.textContent = year === null ? '' : `${buttons[year].textContent?.trim()}: ${names.join(', ')}`;
  };

  const yearAt = (x: number): number | null => {
    const at = buttons.map((b) => b.getBoundingClientRect());
    if (x < at[0].left - 8) return null;
    const i = at.findIndex((r) => x < r.right + 4);
    return i < 0 ? buttons.length - 1 : i;
  };

  const pin = (year: number | null): void => {
    pinned = year;
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === year)));
    announce(year);
    update();
  };

  table.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    hovered = yearAt(e.clientX);
    window.clearTimeout(wait);
    // A short wait, so the chart stays still when the pointer is only passing over it.
    if (shown === null && hovered !== null) wait = window.setTimeout(update, 90);
    else update();
  });
  table.addEventListener('pointerleave', () => {
    window.clearTimeout(wait);
    hovered = null;
    update();
  });

  buttons.forEach((b, i) => {
    b.addEventListener('focus', () => {
      if (!b.matches(':focus-visible')) return;
      focused = i;
      announce(i);
      update();
    });
    b.addEventListener('blur', () => {
      focused = null;
      update();
    });
  });

  table.addEventListener('click', (e) => {
    const target = e.target as Element;
    if (target.closest('a')) return;
    const onYear = buttons.indexOf(target.closest('.roles-year') as HTMLButtonElement);
    const touch = (e as PointerEvent).pointerType === 'touch';
    const year = onYear >= 0 ? onYear : touch ? yearAt(e.clientX) : null;
    if (year === null) return;
    pin(pinned === year ? null : year);
  });
  window.addEventListener('resize', () => {
    if (shown === null) return;
    const year = shown;
    for (const b of bars) if (b.from <= year && year <= b.to) place(b, year);
  });
  document.addEventListener('click', (e) => {
    if (pinned !== null && !table.contains(e.target as Node)) pin(null);
  });
  table.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    focused = null;
    pin(null);
  });
};
