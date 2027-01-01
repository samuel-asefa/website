import { icon } from '../config/icons';
import { SITE, absoluteUrl } from '../config/site';
import type { Field } from '../content/types';
import { cutout, nameRoll } from './components';
import { esc, join, plainDashes } from './html';
import { mediaInfo, mediaUrl, resetFigureNumbers, shareImageFor } from './media';

export type NavKey = 'home' | 'explore' | 'about' | 'experience' | 'education' | 'awards' | 'projects' | 'contact';

export interface PageMeta {
  /** Page title without the site name (omit on the homepage). */
  title?: string;
  description: string;
  /** Canonical path, e.g. "/about.html". */
  path: string;
  /** Original image path under /public/images; its share crop is used. */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile';
  jsonLd?: object[];
  noindex?: boolean;
  nav?: NavKey;
  /** Backdrop color behind the header and the top of the page. */
  field: Field;
  /** Leave out the "say hi" band above the footer (used on the contact page). */
  noClosing?: boolean;
  /** Extra tags for <head>. */
  head?: string;
}

const NAV: { key: NavKey; label: string; href: string }[] = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'explore', label: 'Explore', href: '/#explore' },
  { key: 'about', label: 'About', href: '/about.html' },
  { key: 'experience', label: 'Experience', href: '/experience.html' },
  { key: 'education', label: 'Education', href: '/education.html' },
  { key: 'awards', label: 'Awards', href: '/awards.html' },
  { key: 'projects', label: 'Projects', href: '/projects.html' },
  { key: 'contact', label: 'Contact', href: '/contact.html' },
];

const KEYWORDS =
  'Samuel Asefa, Samuel, Asefa, Sam, Sammy, Sammy Asefa, Sam Asefa, South Brunswick High School, SBHS, 750W, RoboRoute, RoboZone, Developer, Engineer, Robotics, Research';

const header = (current?: NavKey): string => `
<a class="skip-link" href="#main">Skip to content</a>
<header id="header" class="site-header">
  <div class="wrap header-row">
    <a href="/" class="logo" aria-label="Samuel Asefa, home">${nameRoll()}</a>
    <nav aria-label="Main navigation">
      <ul class="nav-links" id="nav-links">
        ${NAV.map(
          (n) =>
            `<li><a href="${n.href}" class="nav-link${n.key === current ? ' active' : ''}"${
              n.key === current && n.key !== 'explore' ? ' aria-current="page"' : ''
            }>${n.label}</a></li>`,
        ).join('\n        ')}
      </ul>
      <button class="hamburger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
        <span></span>
        <span></span>
      </button>
    </nav>
  </div>
</header>`;

const year = new Date().getFullYear();

const SOCIAL: { name: string; label: string; href: string; icon: Parameters<typeof icon>[0]; lit: string }[] = [
  { name: 'LinkedIn', label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/samuelasefa/', icon: 'linkedin', lit: '#4aa8ff' },
  { name: 'GitHub', label: 'GitHub profile', href: 'https://github.com/samuel-asefa', icon: 'github', lit: '#fff' },
  { name: 'YouTube', label: 'YouTube channel', href: 'https://www.youtube.com/@samuel-asefa', icon: 'youtube', lit: '#ff4d45' },
  { name: 'Medium', label: 'Medium articles', href: 'https://medium.com/@samuel-asefa', icon: 'medium', lit: '#fff' },
];

/** Each page's color, light enough to read on the dark footer. */
const LIT: Record<NavKey, string> = {
  home: '#5fb6f7',
  explore: '#5fb6f7',
  about: '#46cf98',
  experience: '#ff7d6f',
  education: '#ffb526',
  awards: '#9cc3ff',
  projects: '#ff9a55',
  contact: '#ffb526',
};

/** Fixed-size decorative cutout. */
const decor = (src: string, className: string, max = 480): string => {
  const info = mediaInfo(src);
  return `<img class="${className}" src="${esc(mediaUrl(src, max))}" alt="" width="${info?.w ?? 100}" height="${info?.h ?? 100}" loading="lazy" decoding="async">`;
};

/** Goodbye band: DexArm waving hello. */
const closing = (): string => `
<section class="closing field-yellow" aria-labelledby="closing-title">
  <div class="wrap closing-row">
    <div class="closing-text">
      <h2 id="closing-title">Come say hi</h2>
      <p>If you want to work on something together or you have a question about anything on here, I’d love to hear from you.</p>
      <div class="actions">
        <a class="btn" href="/contact.html">Get in Touch</a>
        <a class="text-link" href="mailto:${SITE.email}">${SITE.email}</a>
      </div>
    </div>
    <a class="closing-hand wave" href="/projects/dexarm.html" aria-label="DexArm, our prosthetic arm">${decor('/images/cutouts/cutout-prosthetic-arm.webp', 'wave-hand')}</a>
  </div>
</section>`;

const roll = (text: string): string => `<span class="roll"><span class="roll-face">${text}</span></span>`;

const footer = (): string => `
<footer class="site-footer field-ink">
  <div class="wrap footer-row">
    <div class="footer-me">
      <p class="footer-name">${nameRoll()}</p>
      <p>I’m a senior at South Brunswick High School in New Jersey (Class of 2027).</p>
    </div>
    <nav class="footer-links" aria-label="Footer">
      ${[NAV.slice(0, 4), NAV.slice(4)]
        .map((col) => `<ul>${col.map((n) => `<li><a href="${n.href}" style="--lit:${LIT[n.key]}">${roll(n.label)}</a></li>`).join('')}</ul>`)
        .join('\n      ')}
      <ul class="footer-social" aria-label="Where to find me">${SOCIAL.map((x) => `<li><a href="${x.href}" rel="me noopener" target="_blank" aria-label="${x.label}" style="--lit:${x.lit}">${icon(x.icon)}${roll(x.name)}</a></li>`).join('')}</ul>
    </nav>
  </div>
  <div class="wrap">
    <p class="footer-legal">&copy; ${year} Samuel Asefa. All Rights Reserved.</p>
  </div>
</footer>

<button class="back-to-top" type="button" aria-label="Back to top">
  ${cutout('/images/cutouts/cutout-rocket.webp', '', { className: 'rocket', sizes: '24px' })}
</button>`;

/** Browser toolbar color, matching the backdrops in src/styles/base.css. */
const THEME: Record<Field, string> = {
  sky: '#2f93e0',
  yellow: '#ffb526',
  red: '#cf2a1e',
  green: '#0b7a53',
  orange: '#ff8433',
  navy: '#0e3f7e',
  ink: '#0a1a2f',
  mist: '#e6f1fb',
};

/** Wrap page content in the full HTML document. */
export const page = (meta: PageMeta, main: string): string => {
  const fullTitle = meta.title ? `Samuel Asefa - ${meta.title}` : 'Samuel Asefa';
  const canonical = absoluteUrl(meta.path);
  // My portrait is shared whole, since the wide crop would cut off the top of my head.
  const portrait = !meta.image || meta.image === SITE.portrait;
  const share = absoluteUrl(portrait ? SITE.portrait : shareImageFor(meta.image!));
  const size = portrait ? mediaInfo(SITE.portrait)! : { w: 1200, h: 630 };
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<title>${esc(fullTitle)}</title>
<meta name="google-site-verification" content="${SITE.googleSiteVerification}" />
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="${esc(meta.description)}">
<meta name="keywords" content="${KEYWORDS}">
<meta name="author" content="${SITE.name}">
<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'max-image-preview:large'}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:image" content="${esc(share)}">
<meta property="og:image:width" content="${size.w}">
<meta property="og:image:height" content="${size.h}">
${meta.imageAlt ? `<meta property="og:image:alt" content="${esc(meta.imageAlt)}">` : ''}
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:type" content="${meta.type ?? 'website'}">
<meta name="twitter:card" content="${portrait ? 'summary' : 'summary_large_image'}">
<meta name="theme-color" content="${THEME[meta.field]}">
<link rel="canonical" href="${esc(canonical)}">
<link rel="icon" type="image/png" href="/favicon.png">

<link rel="preload" href="/fonts/hubot-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/mona-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }</style>
<link rel="stylesheet" href="/src/styles/main.css">
${join((meta.jsonLd ?? []).map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`), '\n')}
${meta.head ?? ''}
<script type="module" src="/src/scripts/site.ts"></script>
</head>

<body class="field-page field-${meta.field}">
${header(meta.nav)}

<main id="main" tabindex="-1">
${main}
</main>
${meta.noClosing ? '' : closing()}
${footer()}
</body>
</html>
`;
  resetFigureNumbers();
  return plainDashes(html).replace(/\n{3,}/g, '\n\n');
};
