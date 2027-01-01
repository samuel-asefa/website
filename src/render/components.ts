import type { Category, Fact, LinkKind, Media, Project, Publication, Recognition, RecognitionScope, ResourceLink, Video } from '../content/types';
import { icon } from '../config/icons';
import { esc, isExternal, join, rich } from './html';
import { fig, img, mediaInfo, mediaUrl, originalUrl } from './media';

export const CATEGORY_LABEL: Record<Category, string> = {
  hardware: 'Hardware',
  software: 'Software',
  research: 'Research',
};

export const SCOPE_LABEL: Record<RecognitionScope, string> = {
  individual: 'Individual',
  team: 'Team',
};

/** Links that lead to the thing itself read as buttons on project pages; the rest are text links. */
const LINK_LABEL: Record<LinkKind, { text: string; primary: boolean }> = {
  demo: { text: 'Live Demo', primary: true },
  site: { text: 'Website', primary: true },
  paper: { text: 'Paper', primary: true },
  slides: { text: 'Slides', primary: true },
  video: { text: 'Video', primary: false },
  data: { text: 'Data', primary: false },
  code: { text: 'GitHub', primary: false },
};

/** External links open in a new tab, as on the original site. */
export const extAttrs = (href: string): string => (isExternal(href) ? ' target="_blank" rel="noopener"' : '');

/** Anchor for an award on awards.html, made from its title. */
export const awardId = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const projectPageUrl = (p: Project): string => `/projects/${p.slug}.html`;

/** Where a project's title links: its page if it has one, else its first link. */
export const projectHref = (p: Project): string =>
  p.depth === 'entry' ? (p.links?.[0]?.href ?? '/projects.html') : projectPageUrl(p);

/** Heading (and optional intro) that opens a section. */
export const sectionHeader = (o: { title: string; id?: string; intro?: string; after?: string }): string => `<div class="section-head">
  <h2${o.id ? ` id="${esc(o.id)}"` : ''}>${esc(o.title)}</h2>
  ${o.intro ? `<p class="section-intro">${rich(o.intro)}</p>` : ''}
  ${o.after ?? ''}
</div>`;

/** Colored top of every inner page: the title on the left, real objects or photos on the right. */
export const pageHero = (o: { title: string; intro?: string; art?: string; className?: string; extra?: string }): string => `
<section class="page-hero${o.className ? ` ${o.className}` : ''}">
  <div class="wrap page-hero-row">
    <div class="page-hero-text">
      <h1>${esc(o.title)}</h1>
      ${o.intro ? `<div class="page-hero-intro">${o.intro}</div>` : ''}
      ${o.extra ?? ''}
    </div>
    ${o.art ? `<div class="page-hero-art">${o.art}</div>` : ''}
  </div>
</section>`;

/** A subject lifted out of a photo (public/images/cutouts). Leave `alt` empty when it only decorates. */
export const cutout = (src: string, alt = '', o: { sizes?: string; className?: string; eager?: boolean } = {}): string => {
  const info = mediaInfo(src);
  return `<img class="${join(['cutout', o.className], ' ')}" src="${esc(mediaUrl(src, 800))}"${
    info
      ? ` srcset="${info.widths.map((w) => `${info.base}-${w}.webp ${w}w`).join(', ')}" sizes="${o.sizes ?? '(min-width: 900px) 420px, 60vw'}" width="${info.w}" height="${info.h}"`
      : ''
  } alt="${esc(alt)}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};

/** "Samuel Asefa" that rolls over to other ways of writing it on hover (scripts/name-roll.ts). */
export const nameRoll = (): string => '<span class="roll"><span class="roll-face">Samuel Asefa</span></span>';

/** Black or white, whichever reads better on a color. */
export const inkOn = (hex: string): string => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? '#0a1a2f' : '#fff';
};

/** A solid button, or a plain underlined link when `primary` is false. */
export const button = (href: string, text: string, o: { primary?: boolean; className?: string } = {}): string =>
  `<a href="${esc(href)}" class="${join([o.primary === false ? 'text-link' : 'btn', o.className], ' ')}"${extAttrs(href)}>${esc(text)}${
    isExternal(href) ? icon('out') : ''
  }</a>`;

export const linkButtons = (links: ResourceLink[] | undefined, max = 4, solid = false): string =>
  (links ?? [])
    .slice(0, max)
    // With solid buttons in the row, those come first.
    .sort((a, b) => (solid ? Number(LINK_LABEL[b.kind].primary) - Number(LINK_LABEL[a.kind].primary) : 0))
    .map((l) => {
      const k = LINK_LABEL[l.kind];
      return button(l.href, l.kind === 'code' || l.kind === 'demo' || l.kind === 'site' ? k.text : l.label, { primary: solid && k.primary });
    })
    .join('');

export const scopeBadge = (scope: RecognitionScope): string => `<span class="scope">${SCOPE_LABEL[scope]}</span>`;

/** The project's leading number, with the condition that makes it true on hover. */
export const factLine = (f: Fact | undefined): string =>
  f ? `<p class="fact-line" title="${esc(f.condition ?? '')}"><strong>${esc(f.value)}</strong> ${esc(f.label)}</p>` : '';

export const statusLabel = (p: Project): string => {
  if (p.category !== 'research' || !p.publications?.length) return '';
  const pub = p.publications[0];
  const text =
    pub.status === 'preprint'
      ? 'Preprint'
      : pub.status === 'conference-talk-accepted'
        ? 'Accepted talk · computational study'
        : pub.status === 'peer-reviewed'
          ? 'Peer reviewed'
          : 'Conference talk · computational study';
  return `<span class="status-label">${esc(text)}</span>`;
};

export const techLine = (items: string[] | undefined): string => (items?.length ? `<p class="tech-line">${items.map(esc).join(', ')}</p>` : '');

/** Gallery list for the image modal: cover, viewer-only images, then every image on the project page. */
export const projectGallery = (p: Project): Media[] => {
  const out: Media[] = [...(p.cover ? [p.cover] : []), ...(p.gallery ?? [])];
  for (const s of Object.values(p.sections ?? {})) {
    for (const b of s?.blocks ?? []) {
      if (b.type === 'figure') out.push(b.media);
      if (b.type === 'figures') out.push(...b.media);
    }
  }
  return out.filter((m, i, a) => a.findIndex((x) => x.src === m.src) === i);
};

const galleryAttr = (items: Media[]): string =>
  items.length > 1
    ? ` data-gallery="${esc(
        JSON.stringify(
          items.map((m) => ({
            src: mediaUrl(m.src, 2400),
            alt: m.alt,
            caption: (m.caption ?? '').replace(/<[^>]+>/g, ''),
            original: originalUrl(m.src),
            narrow: m.narrow ? { src: mediaUrl(m.narrow.src, 2400), alt: m.narrow.alt, original: originalUrl(m.narrow.src) } : undefined,
          })),
        ),
      )}"`
    : '';

const schoolSeal = (p: Project): string =>
  p.mentor ? `<img class="school-seal" src="${esc(mediaUrl(p.mentor.logo, 160))}" alt="" width="40" height="40" loading="lazy" decoding="async">` : '';

const mentorName = (p: Project): string =>
  !p.mentor
    ? ''
    : `<a class="mentor-name" href="${esc(p.mentor.href)}" target="_blank" rel="noopener">${esc(p.mentor.name)}</a><span class="mentor-card" popover="manual" aria-hidden="true"><img class="mentor-campus" src="${esc(
        mediaUrl(p.mentor.campus, 800),
      )}" alt="" width="300" height="97" loading="lazy" decoding="async"><img class="mentor-photo" src="${esc(
        mediaUrl(p.mentor.photo, 480),
      )}" alt="" width="80" height="80" loading="lazy" decoding="async"><span class="mentor-who">${esc(p.mentor.name)}${icon('linkedin')}</span><span class="mentor-about">${esc(p.mentor.line)}</span></span>`;

/** Mentor credit with the school's seal. The name links to their profile and shows a card about them on hover. */
export const mentorCredit = (p: Project): string =>
  p.mentor ? `${schoolSeal(p)}<span>${mentorName(p)}, ${esc(p.mentor.school)}</span>` : '';

/** "Mentored by …" line for project cards: the seal leads, the text wraps beside it. */
export const mentorLine = (p: Project, className = 'project-mentor'): string =>
  p.mentor
    ? `<p class="${className}">${schoolSeal(p)}<span><span class="mentor-label">Mentored by</span> ${mentorName(p)}, ${esc(p.mentor.school)}</span></p>`
    : '';

/** What sits on a project's backdrop: a cutout, a screenshot running off the edge, a figure, or a full-bleed photo. */
export const projectArt = (p: Project, o: { sizes?: string; eager?: boolean } = {}): string => {
  const sizes = o.sizes ?? '(min-width: 1100px) 400px, (min-width: 700px) 45vw, 92vw';
  if (p.cutout) {
    return `<span class="art art--cutout${p.cutout.floats ? ' art--floats' : ''}" style="--art-scale:${p.cutout.scale ?? 0.86}">${cutout(p.cutout.src, p.cutout.alt, { sizes, eager: o.eager })}</span>`;
  }
  const picture = p.cover;
  if (!picture) return '';
  return `<span class="art art--${picture.kind}">${img(picture, { sizes, eager: o.eager, crop: false })}</span>`;
};

/** Project card. The picture opens the image viewer; the title and Details link go to the project page. */
export const projectCard = (p: Project): string => {
  const gallery = projectGallery(p);
  const href = projectHref(p);
  const many = gallery.length > 1;
  const dot = '<span aria-hidden="true"> · </span>';
  return `<article class="project-card" data-category="${p.category}">
  ${
    p.cover
      ? `<div class="project-img field-${p.field ?? 'mist'}"${galleryAttr(gallery)}>
    <button type="button" class="project-img-btn" data-modal-open aria-label="View ${many ? `${gallery.length} images` : 'image'} for ${esc(p.title)}">
      ${projectArt(p)}
      ${many ? `<span class="img-count" aria-hidden="true">${icon('photos')}${gallery.length}</span>` : ''}
    </button>
  </div>`
      : ''
  }
  <div class="project-content">
    <h3><a class="project-title-link" href="${esc(href)}"${extAttrs(href)}>${esc(p.title)}</a></h3>
    <p class="project-line">${esc(p.line)}</p>
    ${factLine(p.facts?.[0])}
    ${mentorLine(p)}
    <p class="project-meta">${join([statusLabel(p), esc(p.dates), p.role ? esc(p.role) : p.team === 'Solo' ? 'Solo project' : ''], dot)}</p>
    ${techLine(p.technologies)}
    <div class="project-links">
      ${p.depth !== 'entry' ? button(projectPageUrl(p), 'Details') : ''}
      ${linkButtons(p.links, p.depth === 'entry' ? 3 : 2)}
    </div>
  </div>
</article>`;
};

/** Facts as cards with their conditions. */
export const factCards = (list: Fact[] | undefined): string =>
  list?.length
    ? `<dl class="pd-facts">${list
        .map(
          (f) => `<div class="pd-fact">
  <dd class="pd-fact-value">${esc(f.value)}</dd>
  <dt class="pd-fact-label">${esc(f.label)}</dt>
  ${f.condition ? `<dd class="pd-fact-cond">${esc(f.condition)}</dd>` : ''}
</div>`,
        )
        .join('')}</dl>`
    : '';

export const recognitionList = (items: Recognition[] | undefined): string =>
  items?.length
    ? `<ul class="pd-recognition">${items
        .map(
          (r) => `<li>${scopeBadge(r.scope)} <span class="pd-rec-title">${esc(r.title)}</span>${
            r.detail ? `<span class="pd-rec-detail">${esc(r.detail)}${r.date ? ` · ${esc(r.date)}` : ''}</span>` : r.date ? `<span class="pd-rec-detail">${esc(r.date)}</span>` : ''
          }</li>`,
        )
        .join('')}</ul>`
    : '';

const PUB_STATUS: Record<Publication['status'], string> = {
  preprint: 'Preprint',
  'peer-reviewed': 'Peer reviewed',
  'conference-talk-accepted': 'Accepted talk',
  'conference-talk': 'Conference talk',
  slides: 'Slides',
};

export const publicationCards = (pubs: Publication[] | undefined): string =>
  pubs?.length
    ? `<div class="pub-list">${pubs
        .map(
          (p) => `<div class="pub-card">
  <p class="pub-status"><strong>${PUB_STATUS[p.status]}.</strong> ${esc(p.statusNote)}</p>
  <p class="pub-title"><a href="${esc(p.href)}"${extAttrs(p.href)}>${esc(p.title)}</a></p>
  <p class="pub-authors">${p.authors.map((a) => (a === 'Samuel Asefa' ? `<strong>${esc(a)}</strong>` : esc(a))).join(', ')}</p>
  <p class="pub-venue">${esc(p.venue)} · ${esc(p.date)}${p.doi ? ` · DOI ${esc(p.doi)}` : ''}</p>
</div>`,
        )
        .join('')}</div>`
    : '';

/** Dark-theme figure (caption explains what's shown). */
export const figure = (m: Media, o: { sizes: string; group?: string; crop?: boolean; ratio?: string; eager?: boolean }): string =>
  fig(m, { sizes: o.sizes, group: o.group, crop: o.crop, ratio: o.ratio, eager: o.eager, numbered: true });

/** The two pictures at the top of a page: a photo, and an object that stands in front of it. */
export const heroPair = (o: { photo: { src: string; alt: string }; object: string; className: string }): string => {
  const info = mediaInfo(o.photo.src);
  return `<div class="hero-pair ${o.className}">
      <img class="hero-photo" src="${esc(mediaUrl(o.photo.src, 1200))}"${
        info ? ` srcset="${info.widths.map((w) => `${info.base}-${w}.webp ${w}w`).join(', ')}" sizes="(min-width: 900px) 640px, 92vw" width="${info.w}" height="${info.h}"` : ''
      } alt="${esc(o.photo.alt)}" fetchpriority="high">
      ${o.object}
    </div>`;
};

/** Responsive <img> for small fixed-size spots (bento, award thumbnails). */
export const thumb = (src: string, alt: string, max = 800, style?: string): string => {
  const info = mediaInfo(src);
  return `<img src="${esc(info ? mediaUrl(src, max) : src)}"${
    info ? ` srcset="${info.widths.filter((w) => w <= max * 2).map((w) => `${info.base}-${w}.webp ${w}w`).join(', ')}" sizes="(min-width: 900px) 33vw, 92vw" width="${info.w}" height="${info.h}"` : ''
  } alt="${esc(alt)}" loading="lazy" decoding="async"${style ? ` style="${style}"` : ''}>`;
};

/** A short clip with controls; never autoplays. Loads nothing until played. */
export const videoFigure = (v: Video): string =>
  `<figure class="fig fig--video">
  <video class="media media--video" controls playsinline preload="none" poster="${esc(v.poster)}" width="${v.width}" height="${v.height}" aria-label="${esc(v.label)}">
    <source src="${esc(v.src)}" type="video/mp4">
    <a href="${esc(v.src)}">Download the video</a>
  </video>
  ${v.caption ? `<figcaption><span class="fig-label">Video</span> ${rich(v.caption)}</figcaption>` : ''}
</figure>`;
