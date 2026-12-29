import type { SchoolYear } from './types';

export const school = {
  name: 'South Brunswick High School',
  place: 'Monmouth Junction, New Jersey',
  graduation: 'Class of 2027',
  classRank: { rank: '5–10', classSize: 670, top: 'Top 1%' },
  /** Official school logo, from the header of sbhs.sbschools.org. */
  logo: '/images/education/sbhs-logo.png',
  photo: '/images/heroes/sbhs-building.jpg',
};

/**
 * Coursework by year, newest first. AP scores appear only once reported.
 * Self-studied exams (selfStudy: true) go under the year I took the exam, after that year's
 * classes, and they're marked as self-studied on both tabs, or as
 * self-studying until there's a score.
 * GPAs are as recorded on my transcript for each completed year.
 * Each course has its own picture from src/config/course-icons.ts; an exam can override it.
 * AP-Weighted courses aren't AP classes but carry AP weight in the GPA (the four CS Academy
 * courses, Modern Physics, and Multivariable Calculus & Linear Algebra).
 */
export const schoolYears: SchoolYear[] = [
  {
    year: '2026–27',
    grade: 'Grade 12',
    courses: [
      { icon: 'book', name: 'AP English Literature and Composition', short: 'AP English Literature', level: 'AP', apScore: 'in-progress' },
      { icon: 'castle', name: 'AP European History', level: 'AP', apScore: 'in-progress' },
      { icon: 'bell-curve', name: 'AP Statistics', level: 'AP', apScore: 'in-progress' },
      { icon: 'arch', name: 'CS Capstone', level: 'AP-Weighted', csAcademy: true },
      { icon: 'tree', name: 'Data Structures', level: 'AP-Weighted', csAcademy: true },
      { icon: 'atom', name: 'Modern Physics', level: 'AP-Weighted' },
      { icon: 'surface', name: 'Multivariable Calculus & Linear Algebra', short: 'Multivariable Calc & Lin. Algebra', level: 'AP-Weighted' },
      { icon: 'dna', name: 'AP Biology', level: 'AP', apScore: 'in-progress', selfStudy: true },
      { icon: 'bank', name: 'AP Macroeconomics', level: 'AP', apScore: 'in-progress', selfStudy: true },
    ],
  },
  {
    year: '2025–26',
    grade: 'Grade 11',
    gpa: { unweighted: 3.96, weighted: 4.83 },
    courses: [
      { icon: 'pen', name: 'AP English Language and Composition', short: 'AP English Language', level: 'AP', apScore: 5 },
      { icon: 'globe', name: 'AP World History: Modern', level: 'AP', apScore: 5 },
      { icon: 'area', name: 'AP Calculus BC', level: 'AP', apScore: 5 },
      {
        icon: 'pulley',
        name: 'AP Physics C',
        level: 'AP',
        apExams: [
          { name: 'AP Physics C: Mechanics', short: 'Mech', apScore: 5 },
          { name: 'AP Physics C: Electricity and Magnetism', short: 'E&M', icon: 'magnet', apScore: 5 },
        ],
      },
      { icon: 'headset', name: 'Virtual Reality and Game Design', level: 'AP-Weighted', csAcademy: true },
      { icon: 'phone', name: 'Mobile App Development', level: 'AP-Weighted', csAcademy: true },
      { icon: 'microscope', name: 'Advanced Biology', level: 'Regular', summer: true },
      { icon: 'wallet', name: 'Personal Financial Management', level: 'Regular', summer: true },
    ],
  },
  {
    year: '2024–25',
    grade: 'Grade 10',
    gpa: { unweighted: 3.96, weighted: 4.65 },
    courses: [
      { icon: 'liberty-bell', name: 'AP US History', level: 'AP', apScore: 5 },
      // I took the BC exam (not AB) at the end of the AB class.
      { icon: 'tangent', name: 'AP Calculus AB', level: 'AP', apExams: [{ name: 'AP Calculus BC', short: 'BC exam', icon: 'area', apScore: 4 }] },
      { icon: 'cup', name: 'AP Computer Science A', level: 'AP', apScore: 4 },
      { icon: 'flask', name: 'AP Chemistry', level: 'AP', apScore: 5 },
      { icon: 'speech-two', name: 'Honors Spanish III', level: 'Honors' },
      { icon: 'unit-circle', name: 'Honors Precalculus with Calculus Enrichment', short: 'Precalc w/ Calc Enrichment', level: 'Honors', summer: true },
      { icon: 'books', name: 'Academic English II', level: 'Regular' },
    ],
  },
  {
    year: '2023–24',
    grade: 'Grade 9',
    gpa: { unweighted: 3.88, weighted: 4.13 },
    courses: [
      { icon: 'cradle', name: 'AP Physics 1', level: 'AP', apScore: 5 },
      { icon: 'prism', name: 'AP Physics 2', level: 'AP', apScore: 4, selfStudy: true },
      { icon: 'capitol', name: 'Honors American Government', level: 'Honors' },
      { icon: 'balance', name: 'Honors Algebra II', level: 'Honors' },
      { icon: 'molecule', name: 'Honors Chemistry', level: 'Honors', summer: true },
      { icon: 'notebook', name: 'Academic English I', level: 'Regular' },
      { icon: 'laptop', name: 'Computer Science in the 21st Century', short: 'CS in the 21st Century', level: 'Regular' },
      { icon: 'speech', name: 'Spanish II', level: 'Regular' },
      { icon: 'saxophone', name: 'Freshman Band', level: 'Regular' },
    ],
  },
];
