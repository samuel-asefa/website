/**
 * Site entry: mobile menu, header, in-page scrolling, back-to-top, and page
 * transitions. Each feature module loads only on pages that use it.
 */
import { NARROW_MEDIA } from '../config/breakpoints';
import { initLinkRoll } from './drum';
import { initMoves } from './moves';
import { initNameRoll } from './name-roll';
import { initRocket } from './rocket';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Mobile menu ────────────────────────────────────────── */
const hamburger = document.querySelector<HTMLButtonElement>('.hamburger');
const navLinks = document.querySelector<HTMLElement>('.nav-links');
if (hamburger && navLinks) {
  const setOpen = (open: boolean) => {
    hamburger.classList.toggle('active', open);
    navLinks.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.classList.toggle('menu-open', open);
  };
  hamburger.addEventListener('click', () => setOpen(!navLinks.classList.contains('active')));
  navLinks.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      setOpen(false);
      hamburger.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && !(e.target as Element).closest('nav')) setOpen(false);
  });
}

/* ── Header shadow, Home/Explore highlight, back-to-top, and the name ── */
const header = document.getElementById('header');
const homeLink = document.querySelector<HTMLAnchorElement>('.nav-link[href="/"]');
const exploreLink = document.querySelector<HTMLAnchorElement>('.nav-link[href="/#explore"]');
const explore = document.getElementById('explore');
let ticking = false;
const onScroll = () => {
  ticking = false;
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 24);
  if (explore && homeLink && exploreLink) {
    const inExplore = y + 120 >= explore.offsetTop && y + 120 < explore.offsetTop + explore.offsetHeight;
    exploreLink.classList.toggle('active', inExplore);
    homeLink.classList.toggle('active', !inExplore);
  }
};
window.addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

const backToTop = document.querySelector<HTMLButtonElement>('.back-to-top');
if (backToTop) initRocket(backToTop, reduceMotion);
document.querySelectorAll<HTMLElement>('.logo .roll, .footer-name .roll').forEach((el) => initNameRoll(el, reduceMotion));
document.querySelectorAll<HTMLAnchorElement>('.footer-links a').forEach((a) => initLinkRoll(a, reduceMotion));

/* ── Smooth scrolling for same-page links ───────────────── */
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const url = new URL(a.href, location.href);
  const samePage = url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '');
  if (!samePage || !url.hash || url.hash === '#') return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  const top = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 80);
  window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  history.pushState(null, '', url.hash);
  if (target.tabIndex < 0 && !/^(A|BUTTON|INPUT)$/.test(target.tagName)) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

/* ── Project pictures carry over into the project page ─────
   With cross-page view transitions, the cutout on the clicked card and the one at the
   top of the project page share a name, so the browser moves one into the other. */
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="/projects/"]');
  if (!a || reduceMotion || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const art = a.closest('.panel, .project-card, .study, .lineup-item')?.querySelector<HTMLElement>('.cutout');
  art?.style.setProperty('view-transition-name', 'project-object');
});
window.addEventListener('pageshow', () => {
  document.querySelectorAll<HTMLElement>('.cutout[style*="view-transition-name"]').forEach((el) => el.style.removeProperty('view-transition-name'));
});

/* ── Small movements ─────────────────────────────────────── */
if (!reduceMotion) {
  initMoves();

  const roles = document.querySelector<HTMLElement>('.roles-list');
  if (roles && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.classList.add('is-grown');
      }
    }, { threshold: 0.6 });
    roles.classList.add('will-grow');
    roles.querySelectorAll('.roles-row').forEach((row) => io.observe(row));
  }

  const numbers = document.querySelectorAll<HTMLElement>('[data-reel]');
  if (numbers.length && 'IntersectionObserver' in window) void import('./numbers').then((m) => m.initNumbers([...numbers]));

  const hands = document.querySelectorAll<HTMLElement>('.wave-hand');
  if (hands.length && 'IntersectionObserver' in window) void import('./wave').then((m) => m.initWave([...hands]));
}

/* ── Feature modules ─────────────────────────────────────── */
const whenNear = (el: Element, load: () => void): void => {
  if (!('IntersectionObserver' in window)) return load();
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        load();
      }
    },
    { rootMargin: '600px 0px' },
  );
  io.observe(el);
};

const mentors = document.querySelectorAll<HTMLAnchorElement>('.mentor-name');
if (mentors.length) void import('./mentors').then((m) => m.initMentors([...mentors]));

const lineup = document.querySelector<HTMLElement>('[data-lineup]');
if (lineup) void import('./lineup').then((m) => m.initLineup(lineup));

/* ── Phone versions of screenshots ──────────────────────
   <picture> swaps the image on phones; keep the alt text matching the one on screen. */
const narrowImgs = document.querySelectorAll<HTMLImageElement>('img[data-narrow-alt]');
if (narrowImgs.length) {
  const narrowScreen = window.matchMedia(NARROW_MEDIA);
  const syncAlts = () =>
    narrowImgs.forEach((im) => {
      im.dataset.wideAlt ??= im.alt;
      im.alt = (narrowScreen.matches ? im.dataset.narrowAlt : im.dataset.wideAlt) ?? im.alt;
    });
  syncAlts();
  narrowScreen.addEventListener('change', syncAlts);
}

if (document.querySelector('[data-modal-open], [data-lightbox], [data-modal-src]')) {
  void import('./modal').then((m) => m.initModal());
}

if (document.querySelector('a[href^="/"][href$=".pdf"]')) {
  void import('./documents').then((m) => m.initDocuments(reduceMotion));
}

if (document.querySelector('[data-filter], [data-award-filter]')) {
  void import('./filters').then((m) => m.initFilters(reduceMotion));
}

const roleTable = document.querySelector<HTMLElement>('.roles-table');
if (roleTable) void import('./role-years').then((m) => m.initRoleYears(roleTable));

const tabs = document.querySelector<HTMLElement>('[role="tablist"]');
if (tabs) void import('./tabs').then((m) => m.initTabs(tabs));

const carousel = document.querySelector<HTMLElement>('.mySwiper');
if (carousel) void import('./carousel').then((m) => m.initCarousel(carousel, reduceMotion));

const facts = document.querySelector<HTMLElement>('.fact-chips');
if (facts) void import('./facts').then((m) => m.initFacts(facts));

document.querySelectorAll<HTMLElement>('[data-route-sketch]').forEach((el) => {
  whenNear(el, () => void import('./route-sketch').then((m) => m.initRouteSketch(el)));
});

const gh = document.querySelector<HTMLElement>('[data-github]');
if (gh) whenNear(gh, () => void import('./github').then((m) => m.initGitHub(gh)));

if (document.querySelector('[data-copy], [data-draft]')) {
  void import('./contact').then((m) => m.initContact());
}

/* Highlight the current section in a project page's contents bar. */
const toc = document.querySelector<HTMLElement>('.pd-toc');
if (toc && 'IntersectionObserver' in window) {
  const links = new Map(Array.from(toc.querySelectorAll<HTMLAnchorElement>('a')).map((a) => [a.hash.slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.remove('active'));
          links.get(e.target.id)?.classList.add('active');
        }
      }
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  links.forEach((_, id) => {
    const s = document.getElementById(id);
    if (s) spy.observe(s);
  });
}
