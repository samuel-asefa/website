/**
 * Filters on the Projects page (by category, as on the original site) and
 * the Awards page (by level, or by individual/team). Buttons expose aria-pressed,
 * results are announced, and the choice is kept in the URL
 * (?category=research, ?level=national, ?type=team) so filtered views can be linked.
 */
const setParam = (key: string, value: string) => {
  const url = new URL(location.href);
  if (value === 'all') url.searchParams.delete(key);
  else url.searchParams.set(key, value);
  history.replaceState(null, '', url);
};

/** Cards glide to their new places when the filter changes, where the browser can do that. */
const glide = (selector: string, still: boolean, update: () => void): void => {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
  if (still || document.hidden || !doc.startViewTransition) return update();
  const cards = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const name = (): void =>
    cards.forEach((c, i) => {
      const box = c.getBoundingClientRect();
      const seen = box.height > 0 && box.bottom > 0 && box.top < window.innerHeight;
      c.style.setProperty('view-transition-name', seen ? `card-${i}` : 'none');
    });
  name();
  document.documentElement.classList.add('is-filtering');
  const done = (): void => {
    cards.forEach((c) => c.style.removeProperty('view-transition-name'));
    document.documentElement.classList.remove('is-filtering');
  };
  const change = doc.startViewTransition(() => {
    update();
    name();
  });
  change.ready.catch(() => undefined); // the browser may skip the animation, but the filter still applies
  void change.finished.then(done, done);
};

export const initFilters = (still: boolean): void => {
  /* Projects: show/hide whole category blocks (original behaviour). */
  const projectBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  if (projectBtns.length) {
    const cats = Array.from(document.querySelectorAll<HTMLElement>('.project-category'));
    const status = document.querySelector<HTMLElement>('[data-filter-status]');
    const apply = (f: string, announce: boolean) => {
      projectBtns.forEach((b) => {
        const on = b.dataset.filter === f;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      let shown = 0;
      cats.forEach((c) => {
        const match = f === 'all' || c.dataset.category === f;
        c.classList.toggle('hidden', !match);
        c.toggleAttribute('inert', !match);
        if (match) shown += c.querySelectorAll('.project-card').length;
      });
      if (announce && status) status.textContent = `Showing ${shown} ${f === 'all' ? '' : `${f} `}projects.`;
    };
    projectBtns.forEach((b) =>
      b.addEventListener('click', () => {
        const f = b.dataset.filter ?? 'all';
        setParam('category', f);
        glide('.project-card', still, () => apply(f, true));
      }),
    );
    const initial = new URLSearchParams(location.search).get('category');
    if (initial && projectBtns.some((b) => b.dataset.filter === initial)) apply(initial, false);
  }

  /* Awards: show/hide individual cards. */
  const awardBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-award-filter]'));
  if (awardBtns.length) {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.award-card'));
    const status = document.querySelector<HTMLElement>('[data-award-status]');
    const apply = (f: string, announce: boolean) => {
      awardBtns.forEach((b) => {
        const on = b.dataset.awardFilter === f;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      let shown = 0;
      cards.forEach((c) => {
        const match = f === 'all' || c.dataset.scope === f || (c.dataset.level ?? '').split(' ').includes(f);
        c.hidden = !match;
        if (match) shown++;
      });
      document.querySelectorAll<HTMLElement>('[data-award-year]').forEach((y) => {
        y.hidden = !y.querySelector('.award-card:not([hidden])');
      });
      if (announce && status) status.textContent = `Showing ${shown} ${f === 'all' ? '' : `${f} `}award${shown === 1 ? '' : 's'}.`;
    };
    const choose = (f: string): void => {
      const isScope = f === 'individual' || f === 'team';
      setParam('type', isScope ? f : 'all');
      setParam('level', isScope ? 'all' : f);
      glide('.award-card', still, () => apply(f, true));
    };
    awardBtns.forEach((b) => b.addEventListener('click', () => choose(b.dataset.awardFilter ?? 'all')));

    // The counts at the top of the page show that level's awards.
    document.querySelectorAll<HTMLAnchorElement>('[data-award-show]').forEach((a) =>
      a.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const f = a.dataset.awardShow ?? 'all';
        setParam('type', 'all');
        setParam('level', f);
        apply(f, true);
        awardBtns.find((b) => b.dataset.awardFilter === f)?.focus({ preventScroll: true });
        document.getElementById('all-awards')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
      }),
    );

    // The selected honors scroll to their full entry, which a filter could be hiding, and mark it.
    document.querySelectorAll<HTMLAnchorElement>('[data-award-jump]').forEach((a) =>
      a.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const card = cards.find((c) => `#${c.id}` === a.hash);
        if (!card) return;
        e.preventDefault();
        setParam('type', 'all');
        setParam('level', 'all');
        apply('all', false);
        cards.forEach((c) => c.classList.toggle('is-chosen', c === card));
        history.pushState(null, '', a.hash);
        card.tabIndex = -1;
        card.focus({ preventScroll: true });
        card.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
      }),
    );

    const params = new URLSearchParams(location.search);
    const initial = params.get('level') ?? params.get('type');
    if (initial && awardBtns.some((b) => b.dataset.awardFilter === initial)) apply(initial, false);
  }
};
