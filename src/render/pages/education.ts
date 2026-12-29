import { courseIcon } from '../../config/course-icons';
import { icon } from '../../config/icons';
import { school, schoolYears } from '../../content/education';
import type { Course } from '../../content/types';
import { cutout, heroPair, pageHero } from '../components';
import { esc } from '../html';
import { page } from '../layout';

const SCALE: Record<number, string> = {
  5: 'Extremely Well Qualified',
  4: 'Well Qualified',
  3: 'Qualified',
  2: 'Possibly Qualified',
  1: 'No Recommendation',
};

export const renderEducation = (): string => {
  const withGpa = schoolYears.filter((y) => y.gpa);
  const avg = (k: 'unweighted' | 'weighted') => withGpa.reduce((s, y) => s + (y.gpa?.[k] ?? 0), 0) / (withGpa.length || 1);
  // One entry per AP exam taken: Physics C becomes two exams, and the AB class lists
  // the BC exam I took in it (noted on the card as "taken in AP Calculus AB").
  const allAp = schoolYears.flatMap((y) =>
    y.courses.flatMap((c) => {
      const base = { ...c, grade: y.grade, year: y.year, takenIn: undefined as string | undefined };
      if (c.apExams)
        return c.apExams.map((e) => ({
          ...base,
          name: e.name,
          icon: e.icon ?? c.icon,
          apScore: e.apScore,
          takenIn: c.apExams?.length === 1 && e.name !== c.name ? c.name : undefined,
        }));
      return c.apScore === undefined ? [] : [base];
    }),
  );
  // Within a year, A–Z keeps related exams together (Calculus AB/BC, Physics 1/2/C).
  const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, 'en', { numeric: true });
  const done = allAp.filter((c) => typeof c.apScore === 'number');
  const inProgress = allAp.filter((c) => c.apScore === 'in-progress').sort(byName);
  // Completed exams grouped by year, newest first (schoolYears order).
  const doneByYear = schoolYears
    .map((y) => ({ y, items: done.filter((c) => c.year === y.year).sort(byName) }))
    .filter((g) => g.items.length);
  // Share of completed exams scored 4 or 5 (rounded down, so it only reads 100% when every one is).
  const pct4plus = Math.floor((done.filter((c) => (c.apScore as number) >= 4).length / (done.length || 1)) * 100);
  const gradeNums = withGpa.map((y) => Number(y.grade.replace(/\D/g, ''))).sort((x, y) => x - y);
  const gradesWithGpa = gradeNums.length > 1 ? `${gradeNums[0]}–${gradeNums[gradeNums.length - 1]}` : String(gradeNums[0] ?? '');

  const score = (n: number | 'in-progress', label = 'AP exam score'): string =>
    n === 'in-progress' ? '<span class="score score--next">In progress</span>' : `<span class="score score--${n}" role="img" aria-label="${esc(label)}: ${n}">${n}</span>`;

  const scores = (c: Course): string =>
    c.apExams
      ? c.apExams.map((e) => `<span class="score-named"><span aria-hidden="true">${esc(e.short)}</span>${score(e.apScore, `${e.name} score`)}</span>`).join('')
      : c.apScore === undefined
        ? ''
        : score(c.apScore);

  const LEVEL: Record<Course['level'], string> = { AP: 'ap', 'AP-Weighted': 'ap', Honors: 'honors', Regular: 'regular' };
  /** How a class counted, and anything different about how I took it. */
  const labels = (c: Course, level = true, extra = ''): string => {
    const items = [
      level ? `<li class="label--${LEVEL[c.level]}">${c.level}</li>` : '',
      extra ? `<li>${esc(extra)}</li>` : '',
      c.csAcademy ? `<li>${icon('code')}CS Academy</li>` : '',
      c.summer ? `<li>${icon('sun')}Summer</li>` : '',
      c.selfStudy ? `<li>${icon('selfStudy')}${c.apScore === 'in-progress' ? 'Self-studying' : 'Self-studied'}</li>` : '',
    ].join('');
    return items && `<ul class="course-labels">${items}</ul>`;
  };

  // Long names switch to `short` on narrow cards, so every row is one height.
  const courseCard = (c: Course) => `<li class="course">
  ${courseIcon(c.icon)}
  <div class="course-body">
    <h3 class="course-name"${c.short ? ` title="${esc(c.name)}"` : ''}><span class="course-name-full">${esc(c.name)}</span>${
      c.short ? `<span class="course-name-short">${esc(c.short)}</span>` : ''
    }</h3>
    ${labels(c)}
  </div>
  ${scores(c) ? `<div class="course-scores">${scores(c)}</div>` : ''}
</li>`;

  const apCard = (c: (typeof allAp)[number]) => `<li class="course">
  ${courseIcon(c.icon)}
  <div class="course-body">
    <h3 class="course-name">${esc(c.name)}</h3>
    ${labels(c, false, c.takenIn ? `Taken in ${c.takenIn}` : '')}
  </div>
  <div class="course-scores">${score(c.apScore as number | 'in-progress')}</div>
</li>`;

  /** The top of a year: which one it is on the left, and how it went on the right. */
  const yearHead = (grade: string, year: string, side: string): string =>
    `<div class="year-head"><h2>${esc(grade)} <span>${esc(year)}</span></h2>${side}</div>`;

  const gpa = (y: (typeof schoolYears)[number]): string =>
    y.gpa
      ? `<dl class="year-gpa"><div><dt>Unweighted GPA</dt><dd>${y.gpa.unweighted.toFixed(2)}</dd></div><div><dt>Weighted GPA</dt><dd>${y.gpa.weighted.toFixed(2)}</dd></div></dl>`
      : '<p class="year-side">In progress</p>';
  const exams = (n: number): string => `<p class="year-side">${n} exam${n === 1 ? '' : 's'}</p>`;

  const stat = (value: string, label: string, note = '') =>
    `<div class="edu-stat"><dt>${label}${note ? `<span>${note}</span>` : ''}</dt><dd>${value}</dd></div>`;

  const main = `
${pageHero({
  title: 'Education',
  className: 'edu-hero',
  intro: `<p class="school-name">${esc(school.name)}</p>
      <p>${esc(school.place)}<br>${esc(school.graduation)}</p>`,
  extra: school.classRank
    ? `<p class="school-rank">Class rank ${esc(school.classRank.rank)} of ${school.classRank.classSize} (${esc(school.classRank.top.toLowerCase())})</p>`
    : '',
  art: heroPair({
    className: 'hero-pair--school',
    photo: { src: school.photo, alt: 'The front of South Brunswick High School, a long red brick building under a clear blue sky' },
    object: cutout(school.logo, 'South Brunswick High School Vikings logo', { eager: true, sizes: '(min-width: 900px) 320px, 46vw' }),
  }),
})}

<section class="section edu" aria-label="Coursework and exams">
  <div class="wrap">
    <div class="edu-tabs" role="tablist" aria-label="Education details">
      <button class="edu-tab-btn active" type="button" role="tab" id="tab-courses" aria-controls="edu-panel-courses" aria-selected="true" data-tab="courses">Courses</button>
      <button class="edu-tab-btn" type="button" role="tab" id="tab-ap-scores" aria-controls="edu-panel-ap-scores" aria-selected="false" tabindex="-1" data-tab="ap-scores">AP Scores</button>
    </div>

    <div class="edu-panel" id="edu-panel-courses" role="tabpanel" aria-labelledby="tab-courses" tabindex="0">
      ${
        withGpa.length
          ? `<dl class="edu-stats">
        ${stat(avg('unweighted').toFixed(2), 'Unweighted GPA', `Average of grades ${gradesWithGpa}`)}
        ${stat(avg('weighted').toFixed(2), 'Weighted GPA', `Average of grades ${gradesWithGpa}`)}
      </dl>`
          : ''
      }
      <p class="edu-note">The <strong class="label--ap">AP-Weighted</strong> classes aren’t AP classes, but my school weights them the same as AP because they’re taught at a college level. The exams marked <strong>Self-studied</strong> weren’t classes on my schedule, so I studied for them on my own, and I’m doing the same for the two marked <strong>Self-studying</strong> this year.</p>
      ${schoolYears
        .map(
          (y) => `<section class="year" aria-label="${esc(y.grade)}">
        ${yearHead(y.grade, y.year, gpa(y))}
        <ul class="course-list">
          ${[...y.courses.filter((c) => !c.selfStudy), ...y.courses.filter((c) => c.selfStudy)].map(courseCard).join('\n          ')}
        </ul>
      </section>`,
        )
        .join('\n      ')}
    </div>

    <div class="edu-panel hidden" id="edu-panel-ap-scores" role="tabpanel" aria-labelledby="tab-ap-scores" tabindex="0">
      <dl class="edu-stats">
        ${stat(String(allAp.length), 'Total AP Exams')}
        ${stat(String(done.length), 'Exams Completed')}
        ${stat(`${pct4plus}%`, 'Scored 4 or 5')}
        ${stat(String(done.filter((c) => c.apScore === 5).length), 'Scores of 5')}
      </dl>
      <ul class="ap-scale" aria-label="AP score scale">
        ${[5, 4, 3, 2, 1].map((s) => `<li><span class="score score--${s}">${s}</span> ${SCALE[s]}</li>`).join('\n        ')}
      </ul>
      <p class="edu-note">The exams marked <strong>Self-studied</strong> weren’t classes on my schedule, so I studied for them on my own, and I’m doing the same for the two marked <strong>Self-studying</strong> this year.</p>
      ${doneByYear
        .map(
          (g) => `<section class="year" aria-label="Exams completed in ${esc(g.y.grade)}">
        ${yearHead(g.y.grade, g.y.year, exams(g.items.length))}
        <ul class="course-list">${g.items.map(apCard).join('')}</ul>
      </section>`,
        )
        .join('\n      ')}
      ${
        inProgress.length
          ? `<section class="year" aria-label="Exams in progress">
        ${yearHead('In Progress', inProgress[0].year, exams(inProgress.length))}
        <ul class="course-list">${inProgress.map(apCard).join('')}</ul>
      </section>`
          : ''
      }
    </div>
  </div>
</section>`;

  return page(
    {
      title: 'Education',
      description: 'Samuel Asefa’s coursework at South Brunswick High School by year, AP exam scores, and GPA.',
      path: '/education.html',
      image: '/images/projects/ndvi-payload/techrise.webp',
      nav: 'education',
      field: 'yellow',
    },
    main,
  );
};
