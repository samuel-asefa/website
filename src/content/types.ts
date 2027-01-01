/**
 * Content model. Everything the site says lives in typed data under
 * src/content; templates in src/render turn it into HTML at build time.
 *
 * Rule of thumb: leave a field out rather than guessing. Every renderer
 * treats optional fields as optional and omits the matching UI.
 */

import type { CourseIcon } from '../config/course-icons';

/** Trusted, author-written HTML (inline tags such as <a>, <em>, <strong>). */
export type Html = string;

export type MediaKind = 'photo' | 'figure' | 'screenshot' | 'diagram' | 'render';

export interface Media {
  /** Path of the original under /public, e.g. "/images/projects/rocketry-airbrakes/arc.jpg". */
  src: string;
  alt: string;
  kind: MediaKind;
  /** Explains what the visitor is seeing and, where known, my role in it. */
  caption?: Html;
  /** Short credit or source line, e.g. "Figure 3 in the preprint". */
  source?: Html;
  /** CSS object-position used when the image is cropped. */
  focus?: string;
  /** Preferred display ratio when cropped (e.g. "4 / 5"). Figures are never cropped. */
  ratio?: string;
  /**
   * Phone version of the same screen. Phones see it instead of `src`, on the page and in
   * the image viewer; wider screens never load it. Write `caption` so it fits both versions.
   * `focus` is the CSS object-position for the short crop on project cards (default: top).
   */
  narrow?: { src: string; alt: string; focus?: string };
}

/**
 * Short clip shown with controls (never autoplayed). Provide an H.264 MP4
 * in public/media/video plus a poster frame; see README → "Media conventions".
 */
export interface Video {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Describes what happens in the clip, for screen readers and captions. */
  label: string;
  caption?: Html;
}

/** Flat backdrop colors, taken from the things photographed on them. Defined in src/styles/base.css. */
export type Field = 'sky' | 'yellow' | 'red' | 'green' | 'orange' | 'navy' | 'ink' | 'mist';

/** A subject lifted out of a photo or CAD view (public/images/cutouts), shown on a backdrop. */
export interface Cutout {
  src: string;
  alt: string;
  /** Height as a share of the card's picture area (default 0.86). */
  scale?: number;
  /** Keeps all of it inside the banner on the project's page instead of standing it on the bottom edge. */
  floats?: boolean;
}

export type Category = 'hardware' | 'software' | 'research';

export type LinkKind = 'code' | 'demo' | 'paper' | 'slides' | 'site' | 'video' | 'data';

export interface ResourceLink {
  label: string;
  href: string;
  kind: LinkKind;
  /** Optional qualifier shown after the label, e.g. "working paper". */
  note?: string;
}

/** A number is only shown with the condition that makes it true. */
export interface Fact {
  value: string;
  label: string;
  condition?: string;
}

export type RecognitionScope = 'individual' | 'team';

export interface Recognition {
  title: string;
  scope: RecognitionScope;
  detail?: string;
  date?: string;
}

export type PublicationStatus =
  | 'preprint'
  | 'peer-reviewed'
  | 'conference-talk-accepted'
  | 'conference-talk'
  | 'slides';

export interface Publication {
  title: string;
  status: PublicationStatus;
  /** Plain-language status line, e.g. "Working paper, version 2." */
  statusNote: string;
  venue: string;
  date: string;
  authors: string[];
  href: string;
  doi?: string;
}

export type Block =
  | { type: 'text'; html: Html }
  | { type: 'list'; items: Html[]; ordered?: boolean }
  | { type: 'figure'; media: Media; size?: 'wide' | 'full' | 'inline' }
  | { type: 'figures'; media: Media[]; caption?: Html }
  | { type: 'facts'; facts: Fact[] }
  | { type: 'steps'; steps: { label: string; date?: string; html: Html }[] }
  | { type: 'note'; title?: string; html: Html }
  | { type: 'diagram'; id: string; caption: Html }
  /** A clip, optionally shown beside a related image. */
  | { type: 'video'; video: Video; beside?: Media }
  /** Several clips side by side (stacked on phones). */
  | { type: 'videos'; videos: Video[] }
  | { type: 'demo'; id: 'route-sketch' };

export interface Section {
  /** Heading shown on the page. */
  title: string;
  blocks: Block[];
}

export type SectionKey = 'context' | 'design' | 'process' | 'evidence' | 'reflection';

/**
 * depth controls how much the site publishes:
 *  - 'case-study': full page with the supported sections.
 *  - 'overview':   short page (summary, a figure or two, resources).
 *  - 'entry':      index entry only; links go straight to the project itself.
 */
export type Depth = 'case-study' | 'overview' | 'entry';

export interface Project {
  slug: string;
  title: string;
  /** One line for index entries. */
  line: string;
  category: Category;
  /** Finer labels shown next to the category, e.g. ["Robotics", "CAD"]. */
  tags?: string[];
  depth: Depth;
  /** Display string for dates, e.g. "Dec 2024 – May 2026". */
  dates: string;
  /** Sortable start, "YYYY-MM". */
  start: string;
  status?: string;
  /** What it is and why it matters. Required for projects with their own page. */
  summary?: Html;
  role?: string;
  team?: string;
  /** Research mentor, shown with their school's logo on the card and project page. */
  mentor?: Mentor;
  /** Time commitment, e.g. "2–4 hours a week". */
  commitment?: string;
  collaborators?: string[];
  /** Backdrop color for the card and the top of the project page (default: mist). */
  field?: Field;
  /** Shown on the backdrop instead of the cover. The cover still leads the image viewer. */
  cutout?: Cutout;
  cover?: Media;
  /** More images that appear only in the image viewer, right after the cover (e.g. an early prototype). */
  gallery?: Media[];
  facts?: Fact[];
  recognition?: Recognition[];
  publications?: Publication[];
  sections?: Partial<Record<SectionKey, Section>>;
  technologies?: string[];
  links?: ResourceLink[];
  related?: string[];
}

export interface Role {
  title: string;
  years?: string;
}

export interface ExperienceItem {
  org: string;
  /** Square organization logo (public/images/experience/), shown beside the name. */
  icon?: string;
  role: string;
  dates: string;
  kind: 'leadership' | 'community';
  commitment?: string;
  roles?: Role[];
  points: Html[];
  href?: string;
  /** Slugs of related projects on this site. */
  projects?: string[];
}

/** How far a competition or program reaches. */
export type AwardLevel = 'international' | 'national' | 'state' | 'school';

/** What an award is for. The names are in src/render/pages/awards.ts. */
export type AwardTopic =
  | 'academics'
  | 'aerospace'
  | 'assistive'
  | 'computing'
  | 'cybersecurity'
  | 'engineering'
  | 'environment'
  | 'geography'
  | 'math'
  | 'physics'
  | 'research'
  | 'robotics'
  | 'service';

export interface Award {
  title: string;
  level: AwardLevel;
  /** A second level, for awards won at more than one. */
  alsoLevel?: AwardLevel;
  topic: AwardTopic;
  issuer: string;
  date?: string;
  scope: RecognitionScope;
  /** One paragraph, or a list when there's more than one. */
  description: Html[];
  /** Lines before and after the list. */
  listIntro?: Html;
  listEnd?: Html;
  /** `name` is the title of a PDF in the document viewer, when it's different from the link. */
  media?: { title: string; src?: string; href?: string; name?: string }[];
  project?: string;
}

/** One of the honors at the top of the Awards page. Its level comes from the award itself. */
export interface SelectedHonor {
  /** Title of the award in the full list, which the row links to. */
  award: string;
  /** What the row is called, when it's different from the award's title. */
  name?: string;
  line: string;
  grades: string;
}

/** A research mentor. Hovering their name shows a small card with these (src/scripts/mentors.ts). */
export interface Mentor {
  name: string;
  /** Their LinkedIn profile. */
  href: string;
  school: string;
  logo: string;
  /** One sentence about them, from their own profile. */
  line: string;
  photo: string;
  /** Picture of their campus along the top of the card. */
  campus: string;
}

export interface Course {
  /** The picture beside the name, from src/config/course-icons.ts (hidden from screen readers). */
  icon: CourseIcon;
  name: string;
  /** Shorter name for the course card when the card is too narrow for the full one. */
  short?: string;
  /**
   * Level as recorded by the school schedule. 'AP-Weighted' is not an AP class, but the
   * school weights it like AP because it is taught at a college level (CS Academy, post-AP math and physics).
   */
  level: 'AP' | 'AP-Weighted' | 'Honors' | 'Regular';
  /** Advanced CS Academy course (school designation). */
  csAcademy?: boolean;
  summer?: boolean;
  /** Self-studied AP exam, not a class on my schedule. Marked as self-studied on both tabs. */
  selfStudy?: boolean;
  apScore?: ApScore;
  /**
   * The AP exam(s) actually taken for this class, when that isn't simply the class's
   * own exam: two exams (AP Physics C: Mechanics and E&M), or a different exam (the BC
   * exam taken in the AB class). The AP Scores tab lists each exam; the course list
   * keeps one card with a labelled badge per exam. `icon` overrides the course's on the
   * AP Scores tab.
   */
  apExams?: { name: string; short: string; icon?: CourseIcon; apScore: ApScore }[];
}

export type ApScore = 1 | 2 | 3 | 4 | 5 | 'in-progress';

export interface SchoolYear {
  year: string;
  grade: string;
  courses: Course[];
  gpa?: { unweighted: number; weighted: number };
}

export interface Profile {
  label: string;
  href: string;
  handle?: string;
  /** The site's own color, shown behind the link on hover. */
  color?: string;
}

export interface ProfileGroup {
  title: string;
  profiles: Profile[];
}
