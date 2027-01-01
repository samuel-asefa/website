import { projects } from '../../content/projects';
import type { Category, Project } from '../../content/types';
import { CATEGORY_LABEL, cutout, heroPair, pageHero, projectCard } from '../components';
import { page } from '../layout';

/** Display order within each category (matches the original site, newest additions last). */
const ORDER = [
  'roboroute',
  'sciolytics',
  'mathify',
  'circuitspace',
  'studently',
  'amharicquest',
  'dexarm',
  'surroundscanner',
  'push-back-robot',
  'high-stakes-robot',
  'robot-tour',
  'ndvi-payload',
  'rocketry-airbrakes',
  'adaptive-sensor-fusion',
  'hybrid-flow-reconstruction',
  'cookstove-thermoelectric-regeneration',
  'life-expectancy-model',
  'global-trade-model',
];

const rank = (p: Project) => {
  const i = ORDER.indexOf(p.slug);
  return i === -1 ? ORDER.length : i;
};

const CATS: Category[] = ['software', 'hardware', 'research'];

export const renderProjects = (): string => {
  const sorted = [...projects].sort((a, b) => rank(a) - rank(b));
  const count = (c: Category) => projects.filter((p) => p.category === c).length;

  const main = `
${pageHero({
  title: 'My Projects',
  className: 'projects-hero',
  intro: '<p>These are the software, hardware, and research projects I’ve worked on, and you can click <strong>Details</strong> on any of them to read the whole story behind it.</p>',
  art: heroPair({
    className: 'hero-pair--making',
    photo: { src: '/images/projects/ndvi-payload/nasa-techrise-soldering.JPG', alt: 'Soldering a board for our NASA TechRise payload at the workbench, with the iron in hand and the tools laid out behind it' },
    object: `<a href="/projects/ndvi-payload.html" aria-label="The finished NDVI mapping payload">${cutout('/images/cutouts/cutout-payload.webp', '', { eager: true, sizes: '(min-width: 900px) 200px, 30vw' })}</a>`,
  }),
})}

<section class="section" aria-label="All projects">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Filter projects">
      <button type="button" class="filter-btn active" data-filter="all" aria-pressed="true">All Projects <span class="filter-count">${projects.length}</span></button>
      ${CATS.map(
        (c) =>
          `<button type="button" class="filter-btn" data-filter="${c}" aria-pressed="false">${CATEGORY_LABEL[c]} <span class="filter-count">${count(c)}</span></button>`,
      ).join('\n      ')}
    </div>
    <p class="visually-hidden" role="status" aria-live="polite" data-filter-status></p>
    ${CATS.map(
      (c) => `<section class="project-category" data-category="${c}" aria-labelledby="cat-${c}">
      <h2 id="cat-${c}">${CATEGORY_LABEL[c]} Projects</h2>
      <div class="projects-grid">
        ${sorted
          .filter((p) => p.category === c)
          .map((p) => projectCard(p))
          .join('\n        ')}
      </div>
    </section>`,
    ).join('\n    ')}
  </div>
</section>`;

  return page(
    {
      title: 'Projects',
      description:
        'Software, hardware, and research projects by Samuel Asefa, including RoboRoute, the NDVI mapping payload, and preprints on sensor fusion and flow prediction.',
      path: '/projects.html',
      image: '/images/projects/roboroute/roboroute-v4-planner.png',
      nav: 'projects',
      field: 'orange',
    },
    main,
  );
};
