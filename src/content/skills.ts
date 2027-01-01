/** Skills grid on the homepage. Icons live in public/images. */
export interface Skill {
  name: string;
  icon: string;
  /** Wide wordmark (like LaTeX): gets a wider slot so it isn't shrunk to fit a square. */
  wide?: boolean;
  /** Evens out how large the logo looks, since some are short and wide or have empty space around them. */
  scale?: number;
  /** What a short name stands for. */
  full?: string;
}

export const skills: { title: string; items: Skill[] }[] = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'HTML', icon: '/images/skills/html.png' },
      { name: 'CSS', icon: '/images/skills/css.png' },
      { name: 'JavaScript', icon: '/images/skills/javascript.png', scale: 0.92 },
      { name: 'TypeScript', icon: '/images/skills/typescript.svg', scale: 0.92 },
      { name: 'Python', icon: '/images/skills/python.png', scale: 0.95 },
      { name: 'Java', icon: '/images/skills/java.png' },
      { name: 'C++', icon: '/images/skills/cpp.png', scale: 1.18 },
      { name: 'C#', icon: '/images/skills/csharp.png', scale: 1.06 },
      { name: 'Swift', icon: '/images/skills/swift.png', scale: 0.94 },
      { name: 'Go', icon: '/images/skills/go.png', scale: 1.3 },
      { name: 'LaTeX', icon: '/images/skills/latex.png', wide: true },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      { name: 'React', icon: '/images/skills/react.png', scale: 1.08 },
      { name: 'Node.js', icon: '/images/skills/node.png', scale: 1.02 },
      { name: 'Tailwind', icon: '/images/skills/tailwind.png', scale: 1.18 },
      { name: 'Three.js', icon: '/images/skills/threejs.svg', scale: 1.04 },
      { name: 'Astro', icon: '/images/skills/astro.svg', scale: 1.02 },
      { name: 'Flask', icon: '/images/skills/flask.png', scale: 1.06 },
      { name: 'PyTorch', icon: '/images/skills/pytorch.svg', scale: 1.04 },
      { name: 'Pandas', icon: '/images/skills/pandas.png', scale: 1.1 },
      { name: 'Flutter', icon: '/images/skills/flutter.png' },
      { name: 'Unity', icon: '/images/skills/unity.png' },
      { name: 'PROS', icon: '/images/skills/pros.svg', scale: 1.06 },
    ],
  },
  {
    title: 'Tools & Technologies',
    items: [
      { name: 'Firebase', icon: '/images/skills/firebase.png' },
      { name: 'Arduino', icon: '/images/skills/arduino.png', scale: 1.28 },
      { name: 'VEX V5', icon: '/images/skills/vexicon.png', scale: 1.42 },
      { name: 'Android Studio', icon: '/images/skills/androidstudio.png', scale: 1.32 },
      { name: 'Fusion 360', icon: '/images/skills/fusion.png', scale: 0.94 },
      { name: 'Inventor', icon: '/images/skills/inventor.png', scale: 0.94 },
      { name: 'Onshape', icon: '/images/skills/onshape.png' },
      { name: 'KiCad', icon: '/images/skills/kicad.svg', scale: 0.94 },
      { name: 'OpenRocket', icon: '/images/skills/openrocket.svg', scale: 1.08 },
      { name: 'Blender', icon: '/images/skills/blender.png', scale: 1.1 },
      { name: 'COMSOL', icon: '/images/skills/comsol.png', scale: 1.18 },
      { name: 'FEA', icon: '/images/skills/fea.svg', scale: 1.06, full: 'Finite Element Analysis' },
      { name: 'CFD', icon: '/images/skills/cfd.svg', scale: 1.14, full: 'Computational Fluid Dynamics' },
      { name: '3D Printing', icon: '/images/skills/3d-printing.svg', scale: 1.08 },
    ],
  },
];
