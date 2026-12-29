interface TeachingPicture {
  src: string;
  alt: string;
}

/** Teaching and community work, shown in full on the About page. */
export interface Teaching {
  emoji: string;
  /** How the emoji moves when its card is hovered (src/scripts/moves.ts). */
  move: string;
  num: string;
  unit: string;
  title: string;
  href: string;
  text: string;
  /** Also shown on the homepage, with two pictures. Hovering moves from the first to the second. */
  home?: [TeachingPicture, TeachingPicture];
}

export const teaching: Teaching[] = [
  {
    emoji: '🤖',
    move: 'nod',
    num: '90+',
    unit: 'students',
    title: 'RoboZone',
    home: [
      { src: '/images/teaching/robozone-plant-project.jpg', alt: 'A RoboZone student holding up the plant watering project he built, with me and four other mentors standing around him.' },
      { src: '/images/teaching/robozone-workshop-table.jpg', alt: 'Me and three other RoboZone mentors leaning over a long table to help students who are wiring and programming Arduinos on their laptops.' },
    ],
    href: 'https://robozone.world/',
    text: 'I co-founded RoboZone, developed our 8-\u2060week Arduino, CAD, and C++ curriculum, and lead the 15+ mentors who’ve taught it with me over 160 workshop hours.',
  },
  {
    emoji: '🛠️',
    move: 'strike',
    num: '26',
    unit: 'builders',
    title: 'SBHS Robotics Workshops',
    home: [
      { src: '/images/teaching/workshop-gearbox-slide.jpg', alt: 'My workshop slide for a CAD project where students build a gearbox, with a render of the finished gearbox.' },
      { src: '/images/teaching/workshop-gear-ratios-slide.jpg', alt: 'My workshop slide explaining gear ratios, with a drawing of how gears trade speed for torque.' },
    ],
    href: 'https://sbrobotics.vercel.app/',
    text: 'As Workshop Lead, I teach builders from all six of our school’s robotics teams with 130+ slides and 10 hands-on CAD projects, and I made a 7-part CAD series on YouTube too.',
  },
  {
    emoji: '⚡',
    move: 'zap',
    num: '65',
    unit: 'students',
    title: 'C++ Circuits Series',
    href: 'https://github.com/samuel-asefa/Circuits-and-Electronics',
    text: 'I developed and taught this ten-session circuits and electronics workshop series for our Computer Science Club.',
  },
  {
    emoji: '💡',
    move: 'bulb',
    num: '275+',
    unit: 'students',
    title: 'XSTEM',
    href: 'https://x-stem.github.io/',
    text: 'As Co-President, I lead our entrepreneurship programming, which has brought in 6 industry speakers, and I mentored 3 Blue Ocean Competition teams that placed in the top 350.',
  },
  {
    emoji: '📚',
    move: 'hop',
    num: '500+',
    unit: 'sessions',
    title: 'TurboTutors',
    home: [
      { src: '/images/teaching/turbotutors-founders.jpg', alt: 'The five of us who founded TurboTutors, dressed up in shirts and ties, with me on the left.' },
      { src: '/images/teaching/turbotutors-gravitation-slide.jpg', alt: 'A TurboTutors physics slide on universal gravitation, from a session I taught.' },
    ],
    href: 'https://turbotutors.org',
    text: 'I co-founded TurboTutors and made the 1,200+ slides and 2,500+ practice problems we use to tutor 100+ students in CS, math, and physics.',
  },
  {
    emoji: '🌍',
    move: 'globe',
    num: '75+',
    unit: 'students',
    title: 'Schoolhouse.world',
    home: [
      { src: '/images/teaching/schoolhouse-lenzs-law-session.png', alt: 'Me on video with two students in an AP Physics session, with a simulation of a magnet inside a coil that I’ve written on to explain Lenz’s law.' },
      { src: '/images/teaching/schoolhouse-electric-field-work-session.png', alt: 'Me on video with a student in an AP Physics session, with a 3D graph of voltage that I’ve written on to explain why the work done by an electric field doesn’t depend on the path.' },
    ],
    href: 'https://schoolhouse.world/portfolio/5778efb9-9143-470d-81be-37338da57a25',
    text: 'I’m a Silver-Level Tutor for students from 15+ countries in computer science, math, science, and history, and they’ve given me 85+ “Super Helpful” ratings.',
  },
  {
    emoji: '🚀',
    move: 'fly',
    num: '20+',
    unit: 'students',
    title: 'Aerospace Workshops',
    href: 'https://sbaerospace.vercel.app/',
    text: 'Our Aerospace Club runs workshops at the South Brunswick Public Library, and we’ve taught more than 20 students there so far.',
  },
  {
    emoji: '✍️',
    move: 'write',
    num: '10K+',
    unit: 'views',
    title: 'Robotics Writing',
    href: 'https://medium.com/@samuel-asefa',
    text: 'I’ve written 20+ articles on Medium about robotics, control systems, and AI, which adds up to more than 25,000 words, and people have read them more than 2,200 times.',
  },
];
