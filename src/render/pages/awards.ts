import { MARKS, type MarkName } from '../../config/marks';
import { awards, selectedHonors } from '../../content/awards';
import { projectBySlug } from '../../content/projects';
import type { Award, AwardLevel, AwardTopic, RecognitionScope } from '../../content/types';
import { SCOPE_LABEL, awardId, cutout, heroPair, pageHero, projectPageUrl, scopeBadge } from '../components';
import { esc, rich } from '../html';
import { page } from '../layout';
import { mediaInfo, mediaUrl, originalUrl } from '../media';

const mediaCard = (a: Award, m: NonNullable<Award['media']>[number]): string => {
  if (!m.src) return '';
  const info = mediaInfo(m.src);
  const imgTag = `<img src="${esc(info ? mediaUrl(m.src, 480) : m.src)}" alt="" loading="lazy" decoding="async"${info ? ` width="${info.w}" height="${info.h}"` : ''}>`;
  const label = `<span>${esc(m.title)}</span>`;
  if (m.href && /^https?:/.test(m.href)) {
    return `<a class="award-media" href="${esc(m.href)}" target="_blank" rel="noopener" aria-label="${esc(m.title)} (opens in a new tab)">${imgTag}${label}</a>`;
  }
  if (m.href?.endsWith('.pdf')) {
    return `<a class="award-media" href="${esc(m.href)}" data-title="${esc(m.name ?? m.title)}">${imgTag}${label}</a>`;
  }
  return `<button type="button" class="award-media" data-modal-src="${esc(info ? mediaUrl(m.src, 2400) : m.src)}" data-original="${esc(originalUrl(m.src))}" data-group="${esc(a.title)}" data-caption="${esc(`${a.title}: ${m.title}`)}" aria-label="View ${esc(m.title)}">${imgTag}${label}</button>`;
};

/** Widest reach first. Each level is shown as the place it covers. */
const LEVELS: { id: AwardLevel; name: string; mark: MarkName }[] = [
  { id: 'international', name: 'International', mark: 'world' },
  { id: 'national', name: 'National', mark: 'usa' },
  { id: 'state', name: 'State', mark: 'newJersey' },
  { id: 'school', name: 'School', mark: 'school' },
];

const TOPICS: Record<AwardTopic, string> = {
  academics: 'Academics',
  aerospace: 'Aerospace',
  assistive: 'Assistive Tech',
  computing: 'Computer Science',
  cybersecurity: 'Cybersecurity',
  engineering: 'Engineering',
  environment: 'Environment',
  geography: 'Geography',
  math: 'Math',
  physics: 'Physics',
  research: 'Research',
  robotics: 'Robotics',
  service: 'Volunteering',
};

/** Each picture is written into the page once, and every award points to it. */
const markShapes = `<svg class="mark-shapes" width="0" height="0" aria-hidden="true">${Object.entries(MARKS)
  .map(([id, m]) => `<symbol id="mark-${id}" viewBox="0 0 ${m.box.join(' ')}">${m.art}</symbol>`)
  .join('')}</svg>`;

const mark = (name: MarkName): string => {
  const [w, h] = MARKS[name].box;
  return `<svg class="mark mark--${name}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><use href="#mark-${name}"/></svg>`;
};

const levelsOf = (a: Award) => LEVELS.filter((l) => l.id === a.level || l.id === a.alsoLevel);

/** The rows at the top, with the same three things an application lists: the honor, its level, and my grade. */
const selectedRow = (h: (typeof selectedHonors)[number]): string => {
  const a = awards.find((x) => x.title === h.award);
  if (!a) throw new Error(`Awards: no award called "${h.award}"`);
  return `<li>
        <div class="selected-what"><h3><a href="#${awardId(a.title)}" data-award-jump>${esc(h.name ?? a.title)}</a></h3><p>${esc(h.line)}</p></div>
        <p class="selected-level">${levelsOf(a).map((l) => `<span>${mark(l.mark)}${l.name}</span>`).join('')}</p>
        <p class="selected-grade">${/,/.test(h.grades) ? 'Grades' : 'Grade'} ${esc(h.grades)}</p>
      </li>`;
};

const awardCard = (a: Award): string => {
  const proj = a.project ? projectBySlug(a.project) : undefined;
  return `<article class="award-card" id="${awardId(a.title)}" data-scope="${a.scope}" data-level="${levelsOf(a).map((l) => l.id).join(' ')}">
  <h3>${esc(a.title)}</h3>
  <ul class="award-marks" aria-label="Level and subject">
    ${levelsOf(a).map((l) => `<li>${mark(l.mark)}<strong>${l.name}</strong></li>`).join('')}
    <li>${mark(a.topic)}${TOPICS[a.topic]}</li>
  </ul>
  <p class="award-meta">${scopeBadge(a.scope)}<span aria-hidden="true"> · </span>${esc(a.issuer)}${a.date ? `, ${esc(a.date)}` : ''}</p>
  ${a.description.length === 1 ? `<p>${rich(a.description[0])}</p>` : `${a.listIntro ? `<p>${rich(a.listIntro)}</p>` : ''}<ul>${a.description.map((d) => `<li>${rich(d)}</li>`).join('')}</ul>${a.listEnd ? `<p>${rich(a.listEnd)}</p>` : ''}`}
  ${proj && proj.depth !== 'entry' ? `<p class="award-project">Related project: <a href="${projectPageUrl(proj)}">${esc(proj.title)}</a></p>` : ''}
  ${a.media?.length ? `<div class="award-media-row">${a.media.map((m) => mediaCard(a, m)).join('')}</div>` : ''}
</article>`;
};

const yearOf = (a: Award): string => a.date?.slice(-4) ?? 'Several years';
const YEARS = [...new Set(awards.map(yearOf))];

export const renderAwards = (): string => {
  const scopes: RecognitionScope[] = ['individual', 'team'];
  const atLevel = (id: AwardLevel) => awards.filter((a) => a.level === id || a.alsoLevel === id).length;
  const filter = (id: string, name: string, n: number): string =>
    `<button type="button" class="filter-btn${id === 'all' ? ' active' : ''}" data-award-filter="${id}" aria-pressed="${id === 'all'}">${name} <span class="filter-count">${n}</span></button>`;
  const main = `
${markShapes}
${pageHero({
  title: 'Honors & Awards',
  intro: '<p>These are the awards I’ve earned on my own and with my teams in robotics, aerospace, programming, research, and service.</p>',
  extra: `<ul class="level-counts" aria-label="Awards by level">
        ${LEVELS.map((l) => `<li><a href="#all-awards" data-award-show="${l.id}">${mark(l.mark)}<strong>${atLevel(l.id)}</strong> <span class="level-name">${l.name}</span></a></li>`).join('\n        ')}
      </ul>`,
  art: heroPair({
    className: 'hero-pair--awards',
    photo: { src: '/images/heroes/arc-finals-launch-pad.jpg', alt: 'Our aerospace team standing behind the American Rocketry Challenge banner at the 2025 national finals, with our rocket ready on the launch rail' },
    object: cutout('/images/cutouts/cutout-medal.webp', 'Presidential Volunteer Service Award gold medal', { eager: true, sizes: '(min-width: 900px) 300px, 44vw' }),
  }),
})}

<section class="section selected" aria-labelledby="selected-title">
  <div class="wrap">
    <h2 id="selected-title">Selected honors</h2>
    <ul class="selected-list">
      ${selectedHonors.map(selectedRow).join('\n      ')}
    </ul>
  </div>
</section>

<section class="section awards" id="all-awards" aria-label="All awards">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Filter awards">
      ${[
        filter('all', 'All', awards.length),
        ...LEVELS.map((l) => filter(l.id, l.name, atLevel(l.id))),
        '<span class="filter-gap" aria-hidden="true"></span>',
        ...scopes.map((s) => filter(s, SCOPE_LABEL[s], awards.filter((a) => a.scope === s).length)),
      ].join('\n      ')}
    </div>
    <p class="visually-hidden" role="status" aria-live="polite" data-award-status></p>
    ${YEARS.map(
      (y) => `<section class="award-year${/^\d/.test(y) ? '' : ' award-year--several'}" data-award-year aria-labelledby="awards-${y.toLowerCase().replace(/ /g, '-')}">
      <h2 id="awards-${y.toLowerCase().replace(/ /g, '-')}">${y}</h2>
      <div class="award-list">
        ${awards.filter((a) => yearOf(a) === y).map(awardCard).join('\n        ')}
      </div>
    </section>`,
    ).join('\n    ')}
  </div>
</section>`;

  return page(
    {
      title: 'Awards & Honors',
      description:
        'Awards and honors earned by Samuel Asefa in robotics, research, programming, science, and service, each marked as an individual or team award.',
      path: '/awards.html',
      image: '/images/awards/pvsamedals.jpeg',
      nav: 'awards',
      field: 'navy',
    },
    main,
  );
};
