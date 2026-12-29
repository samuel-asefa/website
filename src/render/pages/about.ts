import { SITE, absoluteUrl } from '../../config/site';
import { profileGroups } from '../../content/profiles';
import { teaching } from '../../content/teaching';
import { icon } from '../../config/icons';
import { cutout, inkOn, pageHero, sectionHeader, thumb } from '../components';
import { esc } from '../html';
import { page } from '../layout';
import { mediaUrl } from '../media';

/** Emoji facts; each label appears on hover, focus, or tap (scripts/facts.ts). */
const FACTS: { emoji: string; label: string }[] = [
  { emoji: '🇪🇹', label: 'Ethiopian-American' },
  { emoji: '📍', label: 'From New Jersey' },
  { emoji: '🤖', label: 'Robotics' },
  { emoji: '🔬', label: 'Research' },
  { emoji: '💻', label: 'Programming' },
  { emoji: '🚀', label: 'Aerospace' },
  { emoji: '🌍', label: 'Geography' },
  { emoji: '✏️', label: 'Writing' },
];

/** The photo stack. Every card is 4:3, and photos taken upright share a card in pairs so nothing gets cut off. */
const SLIDES: { src: string; alt: string }[][] = [
  [{ src: '/images/projects/rocketry-airbrakes/arc.jpg', alt: 'The SBHS aerospace team at the American Rocketry Challenge national finals in 2025' }],
  [
    { src: '/images/projects/push-back-robot/push-back-robot.jpeg', alt: 'Team 750W’s Push Back competition robot' },
    { src: '/images/projects/ndvi-payload/nasapayload.jpeg', alt: 'The NDVI mapping payload in its clear enclosure' },
  ],
  [{ src: '/images/projects/ndvi-payload/techrise.webp', alt: 'The NASA TechRise team with the winner’s certificate' }],
  [{ src: '/images/projects/push-back-robot/V2PushBack.png', alt: 'Version 2 of Team 750W’s Push Back robot, with red and blue blocks on the floor around it' }],
  [{ src: '/images/projects/rocketry-airbrakes/aerospace-team-2026.jpg', alt: 'This year’s SBHS Aerospace Club members with the club’s new red rocket and two model rockets in a park' }],
  [
    { src: '/images/projects/rocketry-airbrakes/LastYearRocketUpClose.png', alt: 'The 2025-26 competition rocket leaving the launch rail over a snowy field' },
    { src: '/images/projects/rocketry-airbrakes/ThisYearRocket.png', alt: 'This year’s red competition rocket after we put it together' },
  ],
  [{ src: '/images/awards/pvsamedals.jpeg', alt: 'Two Presidential Volunteer Service Award gold medals' }],
];

/** The intro, one paragraph per picture. `lead` opens the paragraph in bold. */
const PARTS: { art: string; field: string; cls: string; lead: string; html: string }[] = [
  {
    art: '/images/cutouts/cutout-robot-v2.webp',
    field: 'yellow',
    cls: 'robot',
    lead: 'At school,',
    html: `I’m the Build Lead for Team <a href="https://750w.github.io/" target="_blank" rel="noopener">750W</a> in the <a href="https://sbrobotics.vercel.app/" target="_blank" rel="noopener">SBHS Robotics Club</a>, Co-Vice President of the <a href="https://sbaerospace.vercel.app/" target="_blank" rel="noopener">Aerospace Club</a>, Captain of Build Events for <a href="https://sbscioly.github.io/" target="_blank" rel="noopener">Science Olympiad</a>, Co-President of <a href="https://x-stem.github.io/" target="_blank" rel="noopener">XSTEM</a>, and President of the <a href="https://sbcsclub.vercel.app/" target="_blank" rel="noopener">Computer Science Club</a>.`,
  },
  {
    art: '/images/cutouts/cutout-prosthetic-arm.webp',
    field: 'red',
    cls: 'arm',
    lead: 'Outside of school,',
    html: `I’m a Co-Founder and Co-President of <a href="https://robozone.world/" target="_blank" rel="noopener">RoboZone</a>, where we teach students computer science, electronics, and robotics in hands-on workshops. I also co-founded <a href="https://turbotutors.org" target="_blank" rel="noopener">TurboTutors</a> and lead engineering at <a href="https://www.vividsenselabs.com/" target="_blank" rel="noopener">VividSense</a>, where we build low-cost assistive devices like <a href="/projects/dexarm.html">DexArm</a> and <a href="/projects/surroundscanner.html">SurroundScanner</a>.`,
  },
  {
    art: '/images/cutouts/cutout-cookstove-setup.webp',
    field: 'ink',
    cls: 'thermal',
    lead: 'As for research,',
    html: `I work on computational studies with mentors from Cornell, Georgia Tech, and UT Austin. I’m first author of a preprint on <a href="/projects/adaptive-sensor-fusion.html">adaptive sensor fusion for low-cost robots</a> and a co-author of one on <a href="/projects/hybrid-flow-reconstruction.html">flow-field prediction</a>, and my study on <a href="/projects/cookstove-thermoelectric-regeneration.html">thermoelectric filter regeneration</a> was accepted as a lightning talk at MIT URTC.`,
  },
  {
    art: '',
    field: 'green',
    cls: 'fidel',
    lead: 'Away from engineering,',
    html: `I’m really into geography and history. I won first place in Geographeud at the 2022 International Geography Bee, I like playing JetPunk and Sporcle quizzes, and I built <a href="/projects/amharicquest.html">AmharicQuest</a> to help people learn Amharic and its Fidel script.`,
  },
];

const photos = `<div class="about-photos">
      <div class="swiper mySwiper" aria-roledescription="carousel" aria-label="Photos">
        <div class="swiper-wrapper">
          ${SLIDES.map((s, i) => `<div class="swiper-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}">${s.map((p) => thumb(p.src, p.alt, s.length > 1 ? 480 : 800)).join('')}</div>`).join('\n          ')}
        </div>
      </div>
      ${cutout('/images/cutouts/cutout-samuel-mit.webp', 'Me smiling and holding up three fingers, with a name tag that says Sammy', { eager: true, className: 'about-me', sizes: '(min-width: 900px) 260px, 40vw' })}
      <p class="carousel-hint">Swipe or drag the photos, or use your arrow keys, to see more of them.</p>
    </div>`;

const facts = `<ul class="fact-chips" aria-label="A little about me">
        ${FACTS.map(
          (f, i) => `<li class="fact-chip">
          <button class="fact-trigger" type="button" aria-label="${esc(f.label)}" aria-expanded="false" aria-controls="about-fact-${i}"><span class="fact-emoji" aria-hidden="true">${f.emoji}</span></button>
          <span class="fact-label" id="about-fact-${i}">${esc(f.label)}</span>
        </li>`,
        ).join('\n        ')}
      </ul>`;

export const renderAbout = (): string => {
  const main = `
${pageHero({
  title: 'About Me',
  className: 'about-hero',
  intro: `<p>Hey, I’m Sammy! I’m a senior at South Brunswick High School, and I’m really into computer science, robotics, and electrical engineering.</p>`,
  extra: facts,
  art: photos,
})}

<section class="section" aria-label="What I do">
  <div class="wrap about-parts">
    ${PARTS.map(
      (p) => `<div class="about-part">
      <div class="about-art about-art--${p.cls} field-${p.field}" aria-hidden="true">${
        p.art ? cutout(p.art, '', { sizes: '(min-width: 900px) 300px, 40vw' }) : '<span lang="am">ሰላም</span>'
      }</div>
      <p><strong>${p.lead}</strong> ${p.html}</p>
    </div>`,
    ).join('\n    ')}
  </div>
</section>

<section class="section field-sky" aria-labelledby="teaching-title">
  <div class="wrap">
    ${sectionHeader({ title: 'Teaching & Community', id: 'teaching-title' })}
    <div class="impact-grid">
      ${teaching
        .map(
          (c) => `<article class="impact-card">
        <p class="impact-emoji" aria-hidden="true"><span data-move="${c.move}">${c.emoji}</span></p>
        <p class="impact-num"><span data-reel>${esc(c.num)}</span> <span class="unit">${esc(c.unit)}</span></p>
        <h3><a href="${c.href}" target="_blank" rel="noopener">${esc(c.title)}</a></h3>
        <p>${esc(c.text)}</p>
      </article>`,
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="profiles">
  <div class="wrap">
    ${sectionHeader({ title: 'Connect & Learn More', id: 'profiles' })}
    <div class="socials-grid">
      ${profileGroups
        .map(
          (g) => `<div class="social-category">
        <h3><span aria-hidden="true">${g.emoji}</span> ${esc(g.title)}</h3>
        <ul class="social-links-list">
          ${g.profiles.map((p) => `<li><a href="${esc(p.href)}" target="_blank" rel="noopener" style="--site:${p.color ?? '#0a1a2f'};--on-site:${inkOn(p.color ?? '#0a1a2f')}">${esc(p.label)}${icon('out')}</a></li>`).join('\n          ')}
        </ul>
      </div>`,
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;

  return page(
    {
      title: 'About',
      description:
        'Samuel Asefa is a senior at South Brunswick High School who does robotics, aerospace, Science Olympiad, and computer science. He co-founded RoboZone and TurboTutors.',
      path: '/about.html',
      image: '/images/projects/rocketry-airbrakes/arc.jpg',
      type: 'profile',
      nav: 'about',
      field: 'green',
      head: '<link rel="stylesheet" href="/src/styles/carousel.css">',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: absoluteUrl('/about.html'),
          mainEntity: {
            '@type': 'Person',
            name: SITE.name,
            alternateName: 'Sammy Asefa',
            url: absoluteUrl('/'),
            image: absoluteUrl(mediaUrl('/images/site/samuel-asefa.jpg', 480)),
            affiliation: { '@type': 'EducationalOrganization', name: SITE.school },
          },
        },
      ],
    },
    main,
  );
};
