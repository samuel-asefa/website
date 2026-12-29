import type { Mentor } from './types';

/** The people who mentor my research. The photos and what they study come from their LinkedIn profiles. */
export const MENTORS = {
  irenov: {
    name: 'Irenov Joel',
    href: 'https://www.linkedin.com/in/irenovjoel',
    school: 'The University of Texas at Austin',
    logo: '/images/schools/ut-austin.png',
    line: 'Irenov studies aerospace engineering and robotics at UT Austin.',
    photo: '/images/mentors/irenov-joel.png',
    campus: '/images/mentors/irenov-joel-campus.jpg',
  },
  arav: {
    name: 'Arav Pyati',
    href: 'https://www.linkedin.com/in/aravpyati',
    school: 'Cornell University',
    logo: '/images/schools/cornell.png',
    line: 'Arav studies mathematics at Cornell.',
    photo: '/images/mentors/arav-pyati.png',
    campus: '/images/mentors/arav-pyati-campus.jpg',
  },
  rishabh: {
    name: 'Rishabh Jitender',
    href: 'https://www.linkedin.com/in/rishabh-jitender',
    school: 'Georgia Institute of Technology',
    logo: '/images/schools/georgia-tech.png',
    line: 'Rishabh studies chemical engineering at Georgia Tech.',
    photo: '/images/mentors/rishabh-jitender.png',
    campus: '/images/mentors/rishabh-jitender-campus.jpg',
  },
} satisfies Record<string, Mentor>;
