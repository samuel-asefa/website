import { absoluteUrl } from '../../config/site';
import { projectBySlug, projectsWithPages } from '../../content/projects';
import type { Block, Project, SectionKey } from '../../content/types';
import {
  CATEGORY_LABEL,
  extAttrs,
  factCards,
  figure,
  linkButtons,
  mentorCredit,
  projectArt,
  projectCard,
  projectPageUrl,
  publicationCards,
  recognitionList,
  statusLabel,
  techLine,
  videoFigure,
} from '../components';
import { icon } from '../../config/icons';
import { diagrams } from '../diagrams';
import { esc, rich, summarize } from '../html';
import { page } from '../layout';
import { lightboxOnly } from '../media';
import { routeSketch } from '../route-sketch';

const ORDER: SectionKey[] = ['context', 'design', 'process', 'evidence', 'reflection'];

const block = (b: Block, group: string): string => {
  switch (b.type) {
    case 'text':
      return `<p>${rich(b.html)}</p>`;
    case 'list': {
      const tag = b.ordered ? 'ol' : 'ul';
      return `<${tag} class="pd-list">${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</${tag}>`;
    }
    case 'figure':
      return `<div class="pd-figure-wrap">${figure(b.media, { sizes: '(min-width: 1100px) 1000px, 92vw', group })}</div>`;
    case 'figures':
      return `<div class="pd-figures">${b.media
        .map((m) =>
          figure(m, {
            sizes: '(min-width: 1100px) 500px, 92vw',
            group,
            // Photos share 4:3. A screenshot is cropped only when it sets its own `ratio`.
            crop: m.kind === 'photo' || (m.kind === 'screenshot' && Boolean(m.ratio)),
            ratio: m.kind === 'photo' ? '4 / 3' : undefined,
          }),
        )
        .join('')}</div>`;
    case 'facts':
      return factCards(b.facts);
    case 'steps':
      return `<ol class="pd-steps">${b.steps
        .map(
          (s) => `<li class="pd-step">
  <p class="pd-step-head"><span class="pd-step-label">${esc(s.label)}</span>${s.date ? ` <span class="pd-step-date">${esc(s.date)}</span>` : ''}</p>
  <p>${rich(s.html)}</p>
</li>`,
        )
        .join('')}</ol>`;
    case 'note':
      return `<aside class="pd-note">${b.title ? `<p class="pd-note-title">${esc(b.title)}</p>` : ''}<p>${rich(b.html)}</p></aside>`;
    case 'video':
      return b.beside
        ? `<div class="pd-media-row">${videoFigure(b.video)}${figure(b.beside, { sizes: '(min-width: 900px) 460px, 92vw', group })}</div>`
        : `<div class="pd-video-wrap">${videoFigure(b.video)}</div>`;
    case 'videos':
      return `<div class="pd-video-row">${b.videos.map(videoFigure).join('')}</div>`;
    case 'diagram':
      return `<figure class="fig fig--diagram">${diagrams[b.id] ?? ''}<figcaption><span class="fig-label">Diagram</span> ${rich(b.caption)}</figcaption></figure>`;
    case 'demo':
      return `<div class="demo-card">
  <p class="demo-note">This is a simplified version of RoboRoute that works out the distance, heading, and turn between waypoints on a 144-inch field and writes them in RoboRoute’s export format. The headings here follow each segment, and it doesn’t simulate a robot. <a href="https://samuel-asefa.github.io/RoboRoute/src/" target="_blank" rel="noopener">Open the full tool</a>.</p>
  ${routeSketch()}
</div>`;
  }
};

const jsonLd = (p: Project) => {
  const out: object[] = [];
  for (const pub of p.publications ?? []) {
    if (pub.status !== 'preprint' && pub.status !== 'peer-reviewed') continue;
    out.push({
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline: pub.title,
      author: pub.authors.map((name) => ({ '@type': 'Person', name })),
      datePublished: pub.date,
      url: pub.href,
      ...(pub.doi ? { identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: pub.doi } } : {}),
      creativeWorkStatus: pub.status === 'preprint' ? 'Preprint' : 'Published',
      publisher: { '@type': 'Organization', name: pub.venue },
    });
  }
  out.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Projects', item: absoluteUrl('/projects.html') },
      { '@type': 'ListItem', position: 2, name: p.title, item: absoluteUrl(projectPageUrl(p)) },
    ],
  });
  return out;
};

export const renderProject = (p: Project): string => {
  const all = projectsWithPages();
  const idx = all.findIndex((x) => x.slug === p.slug);
  const prev = all[(idx - 1 + all.length) % all.length];
  const next = all[(idx + 1) % all.length];
  const present = ORDER.filter((key) => p.sections?.[key]);
  const related = (p.related ?? []).map(projectBySlug).filter((r): r is Project => Boolean(r));

  // [label, value HTML]
  const meta: [string, string][] = [];
  if (p.role) meta.push(['Role', esc(p.role)]);
  if (p.team) meta.push(['Team', esc(p.team === 'Solo' ? 'Solo project' : p.team)]);
  if (p.mentor) meta.push(['Mentor', `<span class="pd-mentor">${mentorCredit(p)}</span>`]);
  meta.push(['When', esc(p.dates)]);
  if (p.commitment) meta.push(['Time', esc(p.commitment)]);
  if (p.status) meta.push(['Status', esc(p.status)]);
  if (p.technologies?.length) meta.push(['Made with', techLine(p.technologies)]);

  // Projects with a cutout stand it in the header and show the photo below; the rest lead with their picture.
  const cover = p.cover
    ? `<div class="pd-cover pd-cover--${p.cover.kind}">${figure(p.cover, {
        sizes: p.cutout ? '(min-width: 1100px) 860px, 92vw' : '(min-width: 1100px) 680px, 92vw',
        group: p.slug,
        eager: true,
      })}${(p.gallery ?? []).map((m) => lightboxOnly(m, p.slug)).join('')}</div>`
    : '';
  const toc = [
    ['overview', 'Overview'],
    ...present.map((key) => [key, esc(p.sections![key]!.title)]),
    ...(p.links?.length ? [['resources', 'Links &amp; Source']] : []),
  ];

  const main = `
<section class="page-hero pd-hero${p.cutout ? ' pd-hero--cutout' : ''}${p.title.length > 60 ? ' pd-hero--long' : ''}">
  <div class="wrap page-hero-row">
    <div class="page-hero-text">
      <nav class="pd-breadcrumb" aria-label="Breadcrumb"><a href="/projects.html">All Projects</a> <span aria-hidden="true">/</span> <a href="/projects.html?category=${p.category}">${CATEGORY_LABEL[p.category]}</a></nav>
      <h1>${esc(p.title)}</h1>
      <p class="pd-line">${esc(p.line)}</p>
      ${statusLabel(p) ? `<p class="pd-status">${statusLabel(p)}</p>` : ''}
      ${p.links?.length ? `<div class="project-links">${linkButtons(p.links, 6, true)}</div>` : ''}
    </div>
    <div class="page-hero-art">${p.cutout ? projectArt(p, { eager: true, sizes: '(min-width: 900px) 520px, 70vw' }) : cover}</div>
  </div>
</section>

<div class="wrap pd-body">
  <aside class="pd-side" aria-label="Project details">
    <dl class="pd-meta">
      ${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n      ')}
    </dl>
    ${present.length >= 3 ? `<nav class="pd-toc" aria-label="On this page">${toc.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>` : ''}
  </aside>

  <div class="pd-main">
    <section class="pd-section" id="overview" aria-labelledby="h-overview">
      <h2 id="h-overview">Overview</h2>
      <p class="pd-summary">${rich(p.summary ?? p.line)}</p>
      ${factCards(p.facts)}
      ${p.cutout ? cover : ''}
      ${p.publications?.length ? `<h3>Publications</h3>${publicationCards(p.publications)}` : ''}
      ${p.recognition?.length ? `<h3>Recognition</h3>${recognitionList(p.recognition)}` : ''}
    </section>

    ${present
      .map((key) => {
        const s = p.sections![key]!;
        return `<section class="pd-section" id="${key}" aria-labelledby="h-${key}">
      <h2 id="h-${key}">${esc(s.title)}</h2>
      <div class="pd-prose">${s.blocks.map((b) => block(b, p.slug)).join('\n')}</div>
    </section>`;
      })
      .join('\n    ')}

    ${
      p.links?.length
        ? `<section class="pd-section" id="resources" aria-labelledby="h-resources">
      <h2 id="h-resources">Links &amp; Source</h2>
      <ul class="pd-resources">${p.links
        .map(
          (l) => `<li><a href="${esc(l.href)}"${extAttrs(l.href)}>${esc(l.label)}${/^https?:/.test(l.href) ? icon('out') : ''}</a>${
            l.note ? ` <span class="pd-res-note">${esc(l.note)}</span>` : ''
          }</li>`,
        )
        .join('')}</ul>
    </section>`
        : ''
    }
  </div>
</div>

${
  related.length
    ? `<section class="section pd-related" aria-labelledby="related-title">
  <div class="wrap">
    <h2 id="related-title">Related Projects</h2>
    <div class="projects-grid">${related.map((r) => projectCard(r)).join('')}</div>
  </div>
</section>`
    : ''
}

<nav class="pd-pager" aria-label="More projects">
  ${[
    { q: prev, dir: 'Previous', cls: 'prev' },
    { q: next, dir: 'Next', cls: 'next' },
  ]
    .map(
      ({ q, dir, cls }) => `<a class="pd-pager-link pd-pager-link--${cls} field-${q.field ?? 'mist'}" href="${projectPageUrl(q)}">
    <span class="pd-pager-text"><span class="pd-pager-dir">${cls === 'prev' ? icon('left') : ''}${dir}${cls === 'next' ? icon('right') : ''}</span><span class="pd-pager-title">${esc(q.title)}</span></span>
  </a>`,
    )
    .join('\n  ')}
</nav>`;

  return page(
    {
      title: p.title,
      description: summarize(p.summary ?? p.line),
      path: projectPageUrl(p),
      image: p.cover?.src,
      imageAlt: p.cover?.alt,
      type: 'article',
      nav: 'projects',
      field: p.field ?? 'mist',
      jsonLd: jsonLd(p),
    },
    main,
  );
};
