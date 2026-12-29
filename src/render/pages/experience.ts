import { experience } from '../../content/experience';
import { projectBySlug } from '../../content/projects';
import type { ExperienceItem } from '../../content/types';
import { cutout, heroPair, pageHero, projectPageUrl, sectionHeader } from '../components';
import { icon } from '../../config/icons';
import { esc, rich } from '../html';
import { page } from '../layout';
import { mediaUrl } from '../media';

/** 9th grade began in fall 2023; each column of the table is one school year. */
const FIRST_FALL = 2023;
const YEARS = [9, 10, 11, 12].map((g, i) => ({ grade: `${g}th grade`, label: `${FIRST_FALL + i}-${String(FIRST_FALL + i + 1).slice(2)}` }));
const LAST = YEARS.length - 1;

const orgId = (item: ExperienceItem): string => item.org.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** "2025–27" covers the school years 2025-26 and 2026-27. */
const fromYears = (years: string): [number, number] => {
  const [a, b] = years.split(/[–-]/);
  return [Number(a) - FIRST_FALL, 2000 + Number(b) - 1 - FIRST_FALL];
};

/** "Oct 2024 – present": a school year runs from July to June. */
const fromDates = (dates: string): [number, number] => {
  const start = new Date(`1 ${dates.split(/\s*–\s*/)[0]}`);
  const fall = start.getMonth() >= 6 ? start.getFullYear() : start.getFullYear() - 1;
  return [Math.max(0, fall - FIRST_FALL), LAST];
};

const chartRow = (item: ExperienceItem): string => {
  const roles = item.roles?.length
    ? item.roles.map((r) => ({ title: r.title, years: r.years ?? '', span: r.years ? fromYears(r.years) : fromDates(item.dates) }))
    : [{ title: item.role, years: item.dates, span: fromDates(item.dates) }];
  return `<li class="roles-row">
      <a class="roles-org" href="#${orgId(item)}">${item.icon ? `<img src="${esc(mediaUrl(item.icon, 160))}" alt="" width="32" height="32" loading="lazy" decoding="async">` : ''}<span>${esc(item.org.replace(', VEX Team 750W', ''))}</span></a>
      <ul class="roles-bars">
        ${roles
          .map(
            (r) =>
              `<li class="role-bar${r.span[1] >= LAST ? ' role-bar--now' : ''}" data-from="${r.span[0]}" data-to="${Math.min(r.span[1], LAST)}" style="grid-column:${r.span[0] + 1} / ${Math.min(r.span[1], LAST) + 2};--count:${Math.min(r.span[1], LAST) - r.span[0] + 1}"><span class="role-name">${esc(r.title)}</span><span class="visually-hidden">, ${esc(r.years)}</span><span class="role-on" aria-hidden="true"><span class="role-name">${esc(r.title)}</span></span></li>`,
          )
          .join('\n        ')}
      </ul>
    </li>`;
};

const entry = (item: ExperienceItem): string => {
  const related = (item.projects ?? []).map(projectBySlug).filter((p) => p && p.depth !== 'entry');
  return `<article class="xp" id="${orgId(item)}">
  <div class="xp-head">
    ${item.icon ? `<img class="xp-logo" src="${esc(mediaUrl(item.icon, 160))}" alt="" width="72" height="72" loading="lazy" decoding="async">` : ''}
    <h3>${item.href ? `<a href="${esc(item.href)}" target="_blank" rel="noopener">${esc(item.org)}${icon('out')}</a>` : esc(item.org)}</h3>
    <p class="xp-role">${esc(item.role)}</p>
    <p class="xp-meta">${esc(item.dates)}${item.commitment ? `<br>${esc(item.commitment)}` : ''}</p>
  </div>
  <div class="xp-body">
    <ul class="xp-points">
      ${item.points.map((pt) => `<li>${rich(pt)}</li>`).join('\n      ')}
    </ul>
    ${
      item.roles?.length
        ? `<p class="xp-extra"><strong>Roles:</strong> ${item.roles.map((r) => `${esc(r.title)}${r.years ? ` (${esc(r.years)})` : ''}`).join(', ')}</p>`
        : ''
    }
    ${
      related.length
        ? `<p class="xp-extra"><strong>Related work:</strong> ${related.map((p) => `<a href="${projectPageUrl(p!)}">${esc(p!.title)}</a>`).join(', ')}</p>`
        : ''
    }
  </div>
</article>`;
};

export const renderExperience = (): string => {
  const leadership = experience.filter((e) => e.kind === 'leadership');
  const community = experience.filter((e) => e.kind === 'community');

  const main = `
${pageHero({
  title: 'Experience',
  intro: '<p>I’ve spent most of high school building robots and rockets, running clubs, and teaching other students, and this is everything I’ve done with each group so far.</p>',
  art: heroPair({
    className: 'hero-pair--teaching',
    photo: { src: '/images/heroes/robozone-teaching.jpg', alt: 'Me at a RoboZone workshop, leaning over a table to help a student with the code on his laptop while other mentors help students behind us' },
    object: cutout('/images/cutouts/cutout-robot-v2.webp', 'Version 2 of Team 750W’s Push Back robot', { eager: true, sizes: '(min-width: 900px) 320px, 46vw' }),
  }),
})}

<section class="section roles" aria-labelledby="roles-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Roles by School Year', id: 'roles-title' })}
    <div class="roles-table">
      <div class="roles-row roles-years"><span></span><div class="roles-bars" role="group" aria-label="Highlight the roles I had in one school year">${YEARS.map((y) => `<button type="button" class="roles-year" aria-pressed="false"><strong>${y.grade}</strong> ${y.label}</button>`).join('')}</div></div>
      <ul class="roles-list">
    ${[...leadership, ...community].map(chartRow).join('\n    ')}
      </ul>
      <p class="visually-hidden" role="status" data-roles-status></p>
    </div>
  </div>
</section>

<section class="section xp-section" aria-labelledby="leadership-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Clubs, Teams & Work', id: 'leadership-title' })}
    ${leadership.map(entry).join('\n    ')}
  </div>
</section>

<section class="section field-mist" aria-labelledby="community-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Community Engagement', id: 'community-title' })}
    ${community.map(entry).join('\n    ')}
  </div>
</section>`;

  return page(
    {
      title: 'Experience',
      description:
        'Samuel Asefa’s experience: VEX Team 750W Build Lead, Aerospace Club, Science Olympiad, Computer Science Club, XSTEM, VividSense, RoboZone, TurboTutors, and tutoring.',
      path: '/experience.html',
      image: '/images/projects/push-back-robot/push-back-robot.jpeg',
      nav: 'experience',
      field: 'red',
    },
    main,
  );
};
