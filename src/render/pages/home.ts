import { SITE, absoluteUrl } from '../../config/site';
import { awards } from '../../content/awards';
import { projectBySlug } from '../../content/projects';
import { skills } from '../../content/skills';
import { teaching } from '../../content/teaching';
import type { Field, Project } from '../../content/types';
import { awardId, button, cutout, factLine, linkButtons, mentorLine, projectArt, projectPageUrl, sectionHeader, thumb } from '../components';
import { esc, join } from '../html';
import { page } from '../layout';
import { img, mediaInfo, mediaUrl } from '../media';

/** The page's main picture, so search results show my real photo and not a cutout from the lineup. */
const pageJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: absoluteUrl('/'),
  name: SITE.name,
  primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(SITE.portrait), width: mediaInfo(SITE.portrait)!.w, height: mediaInfo(SITE.portrait)!.h },
  mainEntity: personJsonLd(),
});

/** What search results call the site, in place of "Vercel". */
const siteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: absoluteUrl('/'),
});

const personJsonLd = () => ({
  '@type': 'Person',
  name: SITE.name,
  alternateName: 'Sammy Asefa',
  url: absoluteUrl('/'),
  image: absoluteUrl(SITE.portrait),
  email: `mailto:${SITE.email}`,
  jobTitle: 'Student',
  affiliation: { '@type': 'EducationalOrganization', name: SITE.school },
  description: SITE.description,
  sameAs: [
    'https://www.linkedin.com/in/samuelasefa/',
    'https://github.com/samuel-asefa',
    'https://www.youtube.com/@samuel-asefa',
    'https://www.instagram.com/sammy.asefa/',
    'https://orcid.org/0009-0009-2279-3148',
    'https://scholar.google.com/citations?user=IPMvevIAAAAJ',
    'https://medium.com/@samuel-asefa',
  ],
});

/**
 * The group photo at the top of the page, left to right. Each thing links to its project and
 * shows its label on hover, focus, or a first tap (.lineup-label in home.css, scripts/lineup.ts).
 * `wide` items are left out on phones.
 */
const LINEUP: { id: string; src: string; href: string; name: string; text: string; wide?: boolean }[] = [
  { id: 'robot', src: '/images/cutouts/cutout-robot-push-back.webp', href: '/projects/push-back-robot.html', name: 'Push Back robot', text: 'VEX Team 750W, 2025-26' },
  { id: 'payload', src: '/images/cutouts/cutout-payload.webp', href: '/projects/ndvi-payload.html', name: 'NASA TechRise payload', text: 'Made for a high-altitude balloon', wide: true },
  { id: 'hand', src: '/images/cutouts/cutout-prosthetic-arm.webp', href: '/projects/dexarm.html', name: 'DexArm', text: 'Our low-cost prosthetic arm' },
  { id: 'me', src: '/images/cutouts/cutout-samuel-arc.webp', href: '/about.html', name: 'Me', text: 'Hi, I’m Sammy!' },
  { id: 'rocket', src: '/images/cutouts/cutout-rocket.webp', href: '/projects/rocketry-airbrakes.html', name: '2026-27 rocket', text: 'SBHS Aerospace Club' },
  { id: 'tour', src: '/images/cutouts/cutout-robot-tour-bot.webp', href: '/projects/robot-tour.html', name: 'Robot Tour bot', text: 'Our Science Olympiad robot', wide: true },
  { id: 'v2', src: '/images/cutouts/cutout-robot-v2.webp', href: '/projects/push-back-robot.html', name: 'Push Back V2', text: 'The second version of our robot' },
];

/** Big color panels, in page order. `size` picks the layout in home.css; `art` swaps in a different cutout from the project's own. */
const FEATURED: { slug: string; size: 'tall' | 'side' | 'wide' | 'half'; art?: { src: string; alt: string } }[] = [
  { slug: 'push-back-robot', size: 'tall', art: { src: '/images/cutouts/cutout-robot-v2.webp', alt: 'Version 2 of Team 750W’s Push Back robot' } },
  { slug: 'ndvi-payload', size: 'side' },
  { slug: 'rocketry-airbrakes', size: 'side' },
  { slug: 'roboroute', size: 'wide' },
  { slug: 'sciolytics', size: 'wide' },
  { slug: 'dexarm', size: 'half' },
  { slug: 'amharicquest', size: 'half', art: { src: '/images/projects/amharicquest/amharicquest-phone-landing.webp', alt: 'The AmharicQuest home page on a phone' } },
];

const EXPLORE: { href: string; field: Field; art: string; title: string; text: string; cls: string }[] = [
  { href: '/about.html', field: 'green', cls: 'me', art: '/images/cutouts/cutout-samuel-arc.webp', title: 'About Me', text: 'A bit more about me and the teams and clubs I’m part of.' },
  { href: '/education.html', field: 'yellow', cls: 'school', art: '/images/education/sbhs-logo.png', title: 'Education', text: 'The classes I’ve taken each year, along with my AP scores and GPA.' },
  { href: '/experience.html', field: 'mist', cls: 'fincan', art: '/images/cutouts/cutout-fin-can.webp', title: 'Experience', text: 'What I’ve done with the clubs, teams, and nonprofits I help run.' },
  { href: '/projects.html', field: 'sky', cls: 'basket', art: '/images/cutouts/cutout-basketbot.webp', title: 'Projects', text: 'All of the robots, apps, and research I’ve worked on so far.' },
  { href: '/awards.html', field: 'navy', cls: 'medal', art: '/images/cutouts/cutout-medal.webp', title: 'Awards & Honors', text: 'What my teams and I have won, from robotics to research.' },
  { href: '/#skills', field: 'red', cls: 'board', art: '/images/cutouts/cutout-breadboard.webp', title: 'Skills & Technologies', text: 'The languages, frameworks, and tools I use in my projects.' },
];

/** Picked from the Awards page, which gives each one its level. */
const HIGHLIGHTS: { title: string; text: string; award?: string; href?: string }[] = [
  { title: 'NASA TechRise Winner', text: 'Our aerospace club won with a vegetation-mapping payload for a high-altitude balloon', award: 'NASA TechRise Student Challenge winner' },
  { title: 'AAAI 2027 Workshop Paper (accepted)', text: 'I’m one of eight authors on our aerospace club’s paper about AI and aerial images', award: 'AAAI 2027 workshop paper (accepted)' },
  { title: 'USACO Gold Division', text: 'I was promoted after getting a perfect score in Silver', award: 'USA Computing Olympiad, Gold division' },
  { title: 'Global Quantum Mechanics Challenge Final Round', text: 'I made it through the semifinals to the last round', award: 'Global Quantum Mechanics Challenge, final round qualifier' },
  { title: 'International Computer Science Competition Final Round', text: 'I moved on from the pre-final to the last of three rounds', award: 'International Computer Science Competition, final round qualifier' },
  { title: 'American Rocketry Challenge National Finalist', text: 'We qualified in the top 100 of 1,001 entries and placed 50th at the finals', award: 'American Rocketry Challenge 2025, national finalist' },
  { title: 'National Merit Commended', text: 'My PSAT score was in the top 3.8% of about 1.3 million students', award: 'National Merit Commended Student' },
  { title: 'MIT URTC Lightning Talk', text: 'I presented our study on cookstove pollution filters', award: 'MIT URTC lightning talk' },
  { title: 'VEX Excellence & Amaze Awards', text: 'I’ve won these with Team 750W, and we’ve also qualified for states three times', award: 'VEX Robotics awards' },
  { title: 'NJ Math League 11th Place', text: 'Our team was in the top 9% of the state and 2nd in Middlesex County', award: 'New Jersey Mathematics League, 11th place statewide' },
  { title: 'LaunchSB 1st Place', text: 'We won with DexArm, our prosthetic arm, out of 39 teams', award: 'LaunchSB, 1st place' },
  { title: '3 Research Preprints', text: 'I’ve worked on papers about sensor fusion, flow prediction, and cookstove filters', href: '/projects.html?category=research' },
];

const highlight = (h: (typeof HIGHLIGHTS)[number]): string => {
  const level = awards.find((a) => a.title === h.award)?.level;
  return `<li><a href="${h.href ?? `/awards.html#${awardId(h.award ?? '')}`}">${esc(h.title)}</a><span>${
    level ? `<strong>${level[0].toUpperCase()}${level.slice(1)}</strong><span aria-hidden="true"> · </span>` : ''
  }${esc(h.text)}</span></li>`;
};

const must = (slug: string): Project => {
  const p = projectBySlug(slug);
  if (!p) throw new Error(`Homepage: no project called "${slug}"`);
  return p;
};

const panel = ({ slug, size, art }: (typeof FEATURED)[number]): string => {
  const project = must(slug);
  const p = art ? { ...project, cutout: { ...project.cutout, ...art } } : project;
  const href = projectPageUrl(p);
  const sizes = size === 'wide' ? '(min-width: 900px) 760px, 92vw' : size === 'tall' ? '(min-width: 900px) 640px, 92vw' : '(min-width: 900px) 460px, 92vw';
  return `<article class="panel panel--${size} panel--${slug} field-${p.field ?? 'mist'}">
  <a class="panel-art" href="${href}" tabindex="-1" aria-hidden="true">${projectArt(p, { sizes })}</a>
  <div class="panel-text">
    <h3><a class="panel-link" href="${href}">${esc(p.title)}</a></h3>
    <p>${esc(p.line)}</p>
    ${factLine(p.facts?.[0])}
    ${p.links?.length ? `<div class="project-links">${linkButtons(p.links, 1)}</div>` : ''}
  </div>
</article>`;
};

/** `scene` fills the picture side with the project's cover in place of its cutout. */
const study = (slug: string, sizes: string, cls = '', scene = false): string => {
  const p = must(slug);
  const href = projectPageUrl(p);
  return `<article class="study ${cls}">
  <a class="study-art${cls ? '' : ` field-${p.field ?? 'mist'}`}" href="${href}" tabindex="-1" aria-hidden="true">${p.cutout && !scene ? cutout(p.cutout.src, '', { sizes }) : p.cover ? img({ ...p.cover, alt: '' }, { sizes, crop: false }) : ''}</a>
  <div class="study-text">
    <h3><a href="${href}">${esc(p.title)}</a></h3>
    <p>${esc(p.line)}</p>
    ${mentorLine(p)}
    <p class="project-meta">${join([p.role ? esc(p.role) : '', esc(p.status ?? '')], ' · ')}</p>
  </div>
</article>`;
};

export const renderHome = (): string => {
  const main = `
<section id="home" class="hero">
  <div class="wrap hero-copy">
    <h1>Samuel <span>Asefa</span></h1>
    <p class="hero-lead">Developer &amp; Engineer</p>
    <p class="hero-desc">I’m a senior at South Brunswick High School (Class of 2027), and I love robotics, electrical engineering, and computer science. I’m the Build Lead for VEX Team 750W and a co-founder of RoboZone, where we teach students robotics through hands-on workshops, and I also write software like RoboRoute and do simulation-based research.</p>
    <div class="actions">
      <a href="/projects.html" class="btn">View Projects</a>
      <a href="/about.html" class="btn btn--light">About Me</a>
    </div>
  </div>
  <div class="lineup" data-lineup role="group" aria-label="Me and some of the things I’ve worked on">
    ${LINEUP.map(
      (o, i) =>
        `<div class="lineup-${o.id}${o.wide ? ' wide-only' : ''}" style="--i:${i}"><a href="${o.href}" class="lineup-item" aria-label="${o.name}, ${o.text}">${cutout(o.src, '', {
          eager: true,
          sizes: o.id === 'rocket' ? '110px' : '(min-width: 900px) 420px, 240px',
        })}</a><p class="lineup-label" aria-hidden="true"><strong>${o.name}</strong> ${o.text}</p></div>`,
    ).join('\n    ')}
  </div>
</section>

<section id="featured" class="section" aria-labelledby="featured-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Featured Projects', id: 'featured-title', after: button('/projects.html', 'View All Projects', { primary: false }) })}
    <div class="panels">
      ${FEATURED.map(panel).join('\n      ')}
    </div>
  </div>
</section>

<figure class="wide-photo">
  <div class="wide-photo-frame">${img(
    {
      src: '/images/projects/rocketry-airbrakes/aerospace-team-2026.jpg',
      alt: 'Members of the SBHS Aerospace Club standing in a park behind a table with a tall red rocket and two white model rockets, several of them giving a thumbs up.',
      kind: 'photo',
    },
    { sizes: '110vw' },
  )}</div>
  <figcaption class="wrap">The SBHS Aerospace Club with the rocket we built for this season.</figcaption>
</figure>

<section id="research" class="section" aria-labelledby="research-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Research', id: 'research-title', after: button('/projects.html?category=research', 'All Research', { primary: false }) })}
    <div class="studies">
      ${study('cookstove-thermoelectric-regeneration', '(min-width: 900px) 900px, 130vw', 'study--lead study--scene field-ink', true)}
      ${study('hybrid-flow-reconstruction', '(min-width: 900px) 600px, 92vw')}
      ${study('adaptive-sensor-fusion', '(min-width: 900px) 600px, 92vw')}
    </div>
  </div>
</section>

<section id="teaching" class="section field-green" aria-labelledby="teaching-title">
  <div class="wrap">
    ${sectionHeader({
      title: 'Teaching',
      id: 'teaching-title',
      intro: 'I co-founded RoboZone and TurboTutors, I run workshops for our school’s robotics teams, and I tutor students online through Schoolhouse.world.',
      after: button('/about.html#teaching-title', 'All Teaching & Community', { primary: false }),
    })}
    <div class="teach-grid">
      ${teaching
        .filter((t) => t.home)
        .map(
          (t) => `<article class="teach">
        <div class="teach-pics">${(t.home ?? []).map((p) => thumb(p.src, p.alt, 640)).join('')}</div>
        <p class="teach-num"><span data-reel>${esc(t.num)}</span> <span class="unit">${esc(t.unit)}</span></p>
        <h3><a href="${t.href}" target="_blank" rel="noopener">${esc(t.title)}</a></h3>
        <p>${esc(t.text)}</p>
      </article>`,
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section id="highlights" class="section highlights field-navy" aria-labelledby="highlights-title">
  <div class="wrap highlights-row">
    <div class="highlights-medal" aria-hidden="true">${cutout('/images/cutouts/cutout-medal.webp', '', { sizes: '(min-width: 900px) 380px, 50vw' })}</div>
    <div>
      ${sectionHeader({ title: 'Highlights', id: 'highlights-title', after: button('/awards.html', 'All Awards', { primary: false }) })}
      <ul class="highlight-list">
        ${HIGHLIGHTS.map(highlight).join('\n        ')}
      </ul>
    </div>
  </div>
</section>

<section id="explore" class="section" aria-labelledby="explore-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Explore', id: 'explore-title' })}
    <div class="tiles">
      ${EXPLORE.map(
        (t) => `<a href="${t.href}" class="tile tile--${t.cls} field-${t.field}">
        <span class="tile-text"><span class="tile-title">${esc(t.title)}</span><span>${esc(t.text)}</span></span>
        <span class="tile-art" aria-hidden="true">${cutout(t.art, '', { sizes: '(min-width: 900px) 320px, 50vw' })}</span>
      </a>`,
      ).join('\n      ')}
    </div>
  </div>
</section>

<section id="skills" class="section field-ink" aria-labelledby="skills-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Skills & Technologies', id: 'skills-title' })}
    <div class="skills">
      ${skills
        .map(
          (c) => `<div class="skills-category">
        <h3>${esc(c.title)} <span>${c.items.length}</span></h3>
        <ul class="skills-grid">
          ${c.items
            .map(
              (s) =>
                `<li class="skill${s.wide ? ' skill--wide' : ''}"><img src="${esc(mediaUrl(s.icon, 160))}"${s.scale ? ` style="--size:${s.scale}"` : ''} alt="" width="${s.wide ? 60 : 40}" height="40" loading="lazy" decoding="async"><span>${s.full ? `<abbr title="${esc(s.full)}">${esc(s.name)}</abbr>` : esc(s.name)}</span></li>`,
            )
            .join('\n          ')}
        </ul>
      </div>`,
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section id="github" class="section" aria-labelledby="github-title">
  <div class="wrap">
    ${sectionHeader({ title: 'GitHub Activity', id: 'github-title', after: button('https://github.com/samuel-asefa', 'View on GitHub', { primary: false }) })}
    <div class="github-content" data-github="samuel-asefa">
      <div class="github-graph" id="github-graph"></div>
      <div class="github-stats-grid" id="github-stats-grid"></div>
      <noscript><p><a href="https://github.com/samuel-asefa" target="_blank" rel="noopener">See my repositories on GitHub</a></p></noscript>
    </div>
  </div>
</section>`;

  return page(
    {
      description:
        'Samuel Asefa is a senior at South Brunswick High School who builds VEX robots and software like RoboRoute, does simulation-based research, and teaches robotics through RoboZone.',
      path: '/',
      image: SITE.portrait,
      imageAlt: 'Samuel Asefa',
      type: 'profile',
      jsonLd: [siteJsonLd(), pageJsonLd()],
      nav: 'home',
      field: 'sky',
    },
    main,
  );
};
