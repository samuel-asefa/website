import type { Profile, ProfileGroup } from './types';

/** The links shown on the contact page. */
export const primaryProfiles: Profile[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samuelasefa/', handle: 'linkedin.com/in/samuelasefa' },
  { label: 'GitHub', href: 'https://github.com/samuel-asefa', handle: 'github.com/samuel-asefa' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=IPMvevIAAAAJ&hl=en', handle: 'Research profile' },
];

/** "Connect & Learn More" on the About page, grouped as on the original site. */
export const profileGroups: (ProfileGroup & { emoji: string })[] = [
  {
    title: 'General',
    emoji: '📁',
    profiles: [
      { label: 'Website', color: '#2f93e0', href: 'https://samuelasefa.vercel.app' },
      { label: 'LinkedIn', color: '#0a66c2', href: 'https://www.linkedin.com/in/samuelasefa' },
      { label: 'Linktree', color: '#43e660', href: 'https://linktr.ee/samuelasefa' },
      { label: 'Medium', color: '#191919', href: 'https://medium.com/@samuel-asefa' },
      { label: 'Gravatar', color: '#1d4fc4', href: 'https://gravatar.com/sammyasefa' },
    ],
  },
  {
    title: 'Programming',
    emoji: '💻',
    profiles: [
      { label: 'GitHub', color: '#24292f', href: 'https://github.com/samuel-asefa' },
      { label: 'Devpost', color: '#003e54', href: 'https://devpost.com/samuelasefa20' },
      { label: 'LeetCode', color: '#ffa116', href: 'https://leetcode.com/SamuelAsefa' },
      { label: 'Codewars', color: '#b1361e', href: 'https://www.codewars.com/users/samuel-asefa' },
      { label: 'Stack Overflow', color: '#f48024', href: 'https://stackoverflow.com/users/32101111/samuel-asefa' },
    ],
  },
  {
    title: 'Research',
    emoji: '🔍',
    profiles: [
      { label: 'ORCID', color: '#a6ce39', href: 'https://orcid.org/0009-0009-2279-3148' },
      { label: 'ResearchGate', color: '#00ccbb', href: 'https://www.researchgate.net/profile/Samuel-Asefa' },
      { label: 'Google Scholar', color: '#4285f4', href: 'https://scholar.google.com/citations?user=IPMvevIAAAAJ&hl=en' },
      { label: 'OpenReview', color: '#8c1b13', href: 'https://openreview.net/profile?id=~Samuel_Asefa1' },
      { label: 'Cambridge Open Engage', color: '#0072cf', href: 'https://www.cambridge.org/engage/coe/search-dashboard?authors=Samuel%20Asefa' },
    ],
  },
  {
    title: 'CAD & Making',
    emoji: '⚙️',
    profiles: [
      { label: 'GrabCAD', color: '#1f5fa8', href: 'https://grabcad.com/sammy.asefa-1' },
      { label: 'Autodesk Community', color: '#0a1a2f', href: 'https://forums.autodesk.com/t5/user/viewprofilepage/user-id/17644159' },
      { label: 'Tinkercad', color: '#1477d1', href: 'https://www.tinkercad.com/users/ajEB2PtjeKI' },
      { label: 'Printables', color: '#fa6831', href: 'https://www.printables.com/@SamuelAsefa_5640141' },
      { label: 'Thingiverse', color: '#248bfb', href: 'https://www.thingiverse.com/samuelasefa' },
      { label: 'Instructables', color: '#fabf15', href: 'https://www.instructables.com/member/samuelasefa' },
    ],
  },
  {
    title: 'Electronics & Simulation',
    emoji: '🔌',
    profiles: [
      { label: 'Hackster.io', color: '#2e9fe6', href: 'https://www.hackster.io/samuelasefa20/' },
      { label: 'Wokwi', color: '#19a974', href: 'https://wokwi.com/makers/samuelasefa' },
      { label: 'CircuitLab', color: '#2d6db5', href: 'https://www.circuitlab.com/user/SamuelAsefa/' },
      { label: 'MATLAB Central', color: '#e16737', href: 'https://www.mathworks.com/matlabcentral/profile/authors/39785054' },
      { label: 'SimScale', color: '#0a5fb4', href: 'https://www.simscale.com/projects/SamuelAsefa/' },
    ],
  },
  {
    title: 'Education',
    emoji: '📚',
    profiles: [
      { label: 'Schoolhouse', color: '#2b9f77', href: 'https://schoolhouse.world/u/sammy' },
      { label: 'Khan Academy', color: '#14bf96', href: 'https://www.khanacademy.org/profile/samuelasefa' },
      { label: 'Art of Problem Solving', color: '#1b5a8f', href: 'https://artofproblemsolving.com/community/user/samuelasefa' },
    ],
  },
  {
    title: 'Socials',
    emoji: '🎥',
    profiles: [
      { label: 'YouTube', color: '#e60000', href: 'https://www.youtube.com/@samuel-asefa' },
      { label: 'Instagram', color: '#f56040', href: 'https://www.instagram.com/sammy.asefa' },
      { label: 'TikTok', color: '#111111', href: 'https://www.tiktok.com/@sammy.asefa' },
      { label: 'X', color: '#0f1419', href: 'https://x.com/sammy_asefa' },
    ],
  },
  {
    title: 'Fun',
    emoji: '🎮',
    profiles: [
      { label: 'GeoGuessr', color: '#6cb928', href: 'https://www.geoguessr.com/user/681be3de1d2b3dd795b93347' },
      { label: 'JetPunk', color: '#1c5fa8', href: 'https://www.jetpunk.com/users/sammystudios' },
      { label: 'Sporcle', color: '#f2a900', href: 'https://www.sporcle.com/user/samuelasefa/' },
      { label: 'Monkeytype', color: '#e2b714', href: 'https://monkeytype.com/profile/SammyStudios' },
      { label: 'Letterboxd', color: '#ff8000', href: 'https://letterboxd.com/SamuelAsefa/' },
    ],
  },
];
