/**
 * Document viewer: shows a PDF as pages in a window that matches the page it opens from,
 * in place of the browser's own PDF viewer. The page images and links come from
 * `npm run documents` (scripts/documents.mjs).
 *
 * Any link to a PDF listed in src/content/documents.json opens here. Without JavaScript,
 * or with a modifier key held down, the same link opens the PDF itself.
 */
import { icon } from '../config/icons';
import documents from '../content/documents.json';

interface PageLink {
  /** Share of the page from its top left corner: left, top, width, height. */
  box: number[];
  href?: string;
  page?: number;
}
interface Doc {
  base: string;
  bytes: number;
  pages: { ratio: number; links: PageLink[] }[];
}

const DOCS = documents as unknown as Record<string, Doc>;
const ZOOMED = 1.5;

const docFor = (a: HTMLAnchorElement): Doc | undefined =>
  a.origin === location.origin && !a.hasAttribute('download') ? DOCS[decodeURIComponent(a.pathname)] : undefined;

const size = (bytes: number): string => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`);
const pct = (n: number): string => `${(n * 100).toFixed(2)}%`;

export const initDocuments = (still: boolean): void => {
  const dialog = document.createElement('dialog');
  dialog.className = 'doc';
  dialog.setAttribute('aria-labelledby', 'doc-title');
  dialog.innerHTML = `
    <header class="doc-bar">
      <h2 id="doc-title"></h2>
      <p class="doc-count" aria-live="polite">Page <strong></strong> of <span></span></p>
      <div class="doc-tools">
        <button type="button" class="doc-prev" aria-label="Previous page">${icon('prev')}</button>
        <button type="button" class="doc-next" aria-label="Next page">${icon('next')}</button>
        <button type="button" class="doc-zoom" aria-label="Zoom in" aria-pressed="false">${icon('zoomIn')}${icon('zoomOut')}</button>
        <a class="doc-download" download>${icon('download')}<span></span></a>
        <button type="button" class="doc-close" aria-label="Close">${icon('close')}</button>
      </div>
    </header>
    <div class="doc-body">
      <nav class="doc-rail" aria-label="Pages"></nav>
      <div class="doc-pages" tabindex="0" autofocus role="region" aria-label="Document pages"></div>
    </div>`;
  document.body.append(dialog);

  const $ = <T extends HTMLElement>(s: string): T => dialog.querySelector<T>(s)!;
  const title = $('h2');
  const count = $('.doc-count');
  const [now, total] = [$('.doc-count strong'), $('.doc-count span')];
  const [prev, next, zoom, close] = ['.doc-prev', '.doc-next', '.doc-zoom', '.doc-close'].map((s) => $<HTMLButtonElement>(s));
  const download = $<HTMLAnchorElement>('.doc-download');
  const rail = $('.doc-rail');
  const scroller = $('.doc-pages');

  let pages: HTMLElement[] = [];
  let thumbs: HTMLButtonElement[] = [];
  let current = 1;
  let opener: HTMLAnchorElement | null = null;
  let watch: IntersectionObserver | undefined;
  /** The page being scrolled to, so the count doesn't run through every page on the way. */
  let heading = 0;

  const mark = (n: number): void => {
    current = n;
    now.textContent = String(n);
    // A button that has nowhere left to go hands its focus to the pages.
    if (document.activeElement === (n === 1 ? prev : n === pages.length ? next : null)) scroller.focus({ preventScroll: true });
    prev.disabled = n === 1;
    next.disabled = n === pages.length;
    thumbs.forEach((t, i) => t.setAttribute('aria-current', String(i === n - 1)));
    const t = thumbs[n - 1];
    if (t) rail.scrollTo({ top: t.offsetTop - (rail.clientHeight - t.offsetHeight) / 2, behavior: still ? 'auto' : 'smooth' });
  };

  const go = (n: number): void => {
    const to = Math.min(pages.length, Math.max(1, n));
    heading = to;
    const page = pages[to - 1];
    scroller.scrollTo({ top: page.offsetTop - Math.max(16, (scroller.clientHeight - page.offsetHeight) / 2), behavior: still ? 'auto' : 'smooth' });
    mark(to);
  };

  const zoomed = (): boolean => zoom.getAttribute('aria-pressed') === 'true';

  /** Which glide is running, if any. Changing it stops the one that is. */
  let coast = 0;

  const setZoom = (on: boolean): void => {
    const page = pages[current - 1];
    const into = page ? (scroller.scrollTop + scroller.clientHeight / 2 - page.offsetTop) / page.offsetHeight : 0;
    scroller.style.setProperty('--zoom', String(on ? ZOOMED : 1));
    zoom.setAttribute('aria-pressed', String(on));
    scroller.classList.toggle('is-zoomed', on);
    coast = 0;
    zoom.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
    // Keep the same part of the page in the middle.
    if (page) scroller.scrollTop = page.offsetTop + into * page.offsetHeight - scroller.clientHeight / 2;
    // Start at the left margin of a written page, so lines can be read from their first word.
    const portrait = page && page.offsetWidth < page.offsetHeight;
    scroller.scrollLeft = Math.min((scroller.scrollWidth - scroller.clientWidth) / 2, portrait ? page.offsetWidth * 0.09 : 0);
  };

  const linkBox = (l: PageLink): string => {
    const [left, top, width, height] = l.box;
    const at = `style="left:${pct(left)};top:${pct(top)};width:${pct(width)};height:${pct(height)}"`;
    return l.page
      ? `<button type="button" class="doc-link" data-page="${l.page}" aria-label="Go to page ${l.page}" ${at}></button>`
      : `<a class="doc-link" href="${encodeURI(decodeURI(l.href ?? ''))}" target="_blank" rel="noopener" aria-label="${new URL(l.href ?? '').hostname.replace(/^www\./, '')} (opens in a new tab)" ${at}></a>`;
  };

  const fill = (doc: Doc, name: string, href: string): void => {
    const many = doc.pages.length > 1;
    title.textContent = name;
    total.textContent = String(doc.pages.length);
    count.hidden = prev.hidden = next.hidden = rail.hidden = !many;
    download.href = href;
    download.querySelector('span')!.textContent = `Download PDF (${size(doc.bytes)})`;
    scroller.style.setProperty('--ratio', String(doc.pages[0].ratio));
    scroller.classList.toggle('is-single', !many);
    scroller.innerHTML = doc.pages
      .map((p, i) => {
        const src = `${doc.base}/${i + 1}`;
        return `<div class="doc-page" style="aspect-ratio:${p.ratio}">
          <img src="${src}-1000.webp" srcset="${src}-1000.webp 1000w, ${src}-1800.webp 1800w" sizes="(max-width: 700px) 160vw, 960px" alt="Page ${i + 1}"${i > 1 ? ' loading="lazy"' : ''} decoding="async">
          ${p.links.map(linkBox).join('')}
        </div>`;
      })
      .join('');
    rail.innerHTML = many
      ? doc.pages
          .map((p, i) => `<button type="button" aria-label="Page ${i + 1}"><img src="${doc.base}/${i + 1}-240.webp" alt="" style="aspect-ratio:${p.ratio}" loading="lazy" decoding="async"><span aria-hidden="true">${i + 1}</span></button>`)
          .join('')
      : '';
    pages = Array.from(scroller.querySelectorAll<HTMLElement>('.doc-page'));
    thumbs = Array.from(rail.querySelectorAll('button'));

    watch?.disconnect();
    const seen = new Map<Element, number>();
    watch = new IntersectionObserver(
      (entries) => {
        // How much of the window each page takes up, since a zoomed page never fits whole.
        entries.forEach((e) => seen.set(e.target, e.intersectionRect.height));
        let best = current;
        let most = 0;
        pages.forEach((p, i) => {
          const h = seen.get(p) ?? 0;
          if (h > most + 1) [most, best] = [h, i + 1];
        });
        if (heading && best !== heading) return;
        heading = 0;
        if (most && best !== current) mark(best);
      },
      { root: scroller, threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
    );
    pages.forEach((p) => watch?.observe(p));
  };

  const root = document.documentElement;
  /** The picture on the page that stands for this document, which grows into its first page. */
  const cover = (): HTMLElement | null => (opener?.querySelector<HTMLElement>('img') ?? null);

  const morph = async (way: 'open' | 'close', from: HTMLElement | null, to: () => HTMLElement | null, change: () => void): Promise<void> => {
    if (still || !from || !document.startViewTransition || document.hidden) return change();
    from.style.setProperty('view-transition-name', 'document');
    root.classList.add('is-moving-doc', `is-moving-doc--${way}`);
    let end: HTMLElement | null = null;
    const move = document.startViewTransition(() => {
      from.style.removeProperty('view-transition-name');
      change();
      end = to();
      end?.style.setProperty('view-transition-name', 'document');
    });
    await move.finished.catch(() => undefined);
    (end as HTMLElement | null)?.style.removeProperty('view-transition-name');
    root.classList.remove('is-moving-doc', `is-moving-doc--${way}`);
  };

  const open = async (a: HTMLAnchorElement, doc: Doc): Promise<void> => {
    opener = a;
    fill(doc, a.dataset.title ?? a.textContent?.trim() ?? 'Document', a.href);
    const first = pages[0].querySelector('img')!;
    // The first page should be there when the window opens, but never hold it up for long.
    await Promise.race([first.decode().catch(() => undefined), new Promise((r) => setTimeout(r, 500))]);
    await morph('open', cover(), () => first, () => {
      root.classList.add('doc-open');
      dialog.showModal();
      setZoom(false);
      scroller.scrollTop = 0;
      heading = 0;
      mark(1);
    });
  };

  const shut = (): void => {
    const page = pages[0]?.querySelector('img') ?? null;
    void morph('close', current === 1 && !zoomed() ? page : null, cover, () => dialog.close());
  };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href$=".pdf"]');
    const doc = a && !dialog.contains(a) ? docFor(a) : undefined;
    if (!a || !doc) return;
    e.preventDefault();
    void open(a, doc);
  });

  dialog.addEventListener('close', () => {
    root.classList.remove('doc-open');
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    shut();
  });
  close.addEventListener('click', shut);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) shut();
    const to = (e.target as Element).closest<HTMLElement>('[data-page]');
    if (to) go(Number(to.dataset.page));
  });
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  zoom.addEventListener('click', () => setZoom(!zoomed()));
  rail.addEventListener('click', (e) => {
    const i = thumbs.indexOf((e.target as Element).closest('button') as HTMLButtonElement);
    if (i >= 0) go(i + 1);
  });
  // A scroll of the reader's own always wins over one that's still on its way.
  for (const type of ['wheel', 'touchmove'] as const) scroller.addEventListener(type, () => (heading = coast = 0), { passive: true });

  /* Dragging a zoomed page moves it around, and letting go mid-drag lets it glide to a stop.
     Touch screens already do this on their own. */
  let grip: { id: number; x: number; y: number; left: number; top: number; moved: boolean } | null = null;
  let trail: { x: number; y: number; t: number }[] = [];

  const glide = (vx: number, vy: number): void => {
    const mine = (coast = performance.now());
    let [last, x, y] = [mine, scroller.scrollLeft, scroller.scrollTop];
    const step = (t: number): void => {
      if (coast !== mine) return;
      const dt = Math.min(34, Math.max(0, t - last));
      last = t;
      x -= vx * dt;
      y -= vy * dt;
      scroller.scrollTo(x, y);
      vx *= Math.exp(-dt / 260);
      vy *= Math.exp(-dt / 260);
      if (Math.hypot(vx, vy) > 0.02) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  scroller.addEventListener('pointerdown', (e) => {
    coast = 0;
    // The scrollbars keep working as usual.
    const box = scroller.getBoundingClientRect();
    const onBar = e.clientX - box.left > scroller.clientWidth || e.clientY - box.top > scroller.clientHeight;
    if (!zoomed() || e.button !== 0 || e.pointerType === 'touch' || onBar) return;
    grip = { id: e.pointerId, x: e.clientX, y: e.clientY, left: scroller.scrollLeft, top: scroller.scrollTop, moved: false };
    trail = [];
  });
  scroller.addEventListener('pointermove', (e) => {
    if (!grip || e.pointerId !== grip.id) return;
    const [dx, dy] = [e.clientX - grip.x, e.clientY - grip.y];
    if (!grip.moved) {
      // A few pixels of slack, so a click on a link is still a click.
      if (Math.hypot(dx, dy) < 4) return;
      grip.moved = true;
      heading = 0;
      scroller.setPointerCapture(e.pointerId);
      scroller.classList.add('is-panning');
    }
    scroller.scrollTo(grip.left - dx, grip.top - dy);
    trail = [...trail.filter((p) => e.timeStamp - p.t < 90), { x: e.clientX, y: e.clientY, t: e.timeStamp }];
  });
  const letGo = (e: PointerEvent): void => {
    if (!grip || e.pointerId !== grip.id) return;
    const { moved } = grip;
    grip = null;
    scroller.classList.remove('is-panning');
    if (!moved) return;
    // The click that ends a drag shouldn't open whatever is under the pointer.
    const swallow = (c: Event): void => {
      c.preventDefault();
      c.stopPropagation();
    };
    scroller.addEventListener('click', swallow, { capture: true, once: true });
    window.setTimeout(() => scroller.removeEventListener('click', swallow, { capture: true }));
    const from = trail.find((p) => e.timeStamp - p.t < 90);
    const span = from ? e.timeStamp - from.t : 0;
    if (from && span > 12 && !still && e.type === 'pointerup') glide((e.clientX - from.x) / span, (e.clientY - from.y) / span);
  };
  scroller.addEventListener('pointerup', letGo);
  scroller.addEventListener('pointercancel', letGo);
  scroller.addEventListener('dragstart', (e) => e.preventDefault());

  dialog.addEventListener('keydown', (e) => {
    coast = 0;
    // Left and right move around a zoomed page, the same as dragging it.
    if (zoomed() && document.activeElement === scroller && /^Arrow(Left|Right)$/.test(e.key)) return;
    const step = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (step) go(current + step);
    else if (e.key === 'Home') go(1);
    else if (e.key === 'End') go(pages.length);
    else return;
    e.preventDefault();
  });
};
