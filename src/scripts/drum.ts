/**
 * Text that rolls over to another way of writing it, like the side of a drum. It always turns the
 * same way and finishes a turn before starting another, so quick hovers never leave it halfway.
 * The name (name-roll.ts) and the footer links use it; the .roll rules are in motion.css.
 */
export interface Drum {
  /** The text it always goes back to. */
  rest: HTMLElement;
  go: (face: HTMLElement) => void;
}

export const drum = (roll: HTMLElement, still: boolean, ms: number): Drum | undefined => {
  const rest = roll.querySelector<HTMLElement>('.roll-face');
  if (!rest) return undefined;
  let showing = rest;
  let wanted = rest;
  let rolling = false;

  const run = async (): Promise<void> => {
    if (rolling || wanted === showing) return;
    rolling = true;
    const from = showing;
    const to = wanted;
    if (to === rest) rest.classList.remove('is-away');
    else roll.append(to);
    const timing: KeyframeAnimationOptions = { duration: still ? 0 : ms, easing: 'cubic-bezier(0.45, 0.05, 0.15, 1)', fill: 'both' };
    const at = (deg: number): Keyframe => ({ transform: `perspective(24em) rotateX(${deg}deg)` });
    const turns = [from.animate([at(0), at(-90)], timing), to.animate([at(90), at(0)], timing)];
    await Promise.all(turns.map((t) => t.finished));
    if (from === rest) rest.classList.add('is-away');
    else from.remove();
    turns.forEach((t) => t.cancel());
    showing = to;
    rolling = false;
    void run();
  };

  return {
    rest,
    go: (face) => {
      wanted = face;
      void run();
    },
  };
};

/** Footer links roll over to the color of the page they lead to. */
export const initLinkRoll = (link: HTMLAnchorElement, still: boolean): void => {
  const roll = link.querySelector<HTMLElement>('.roll');
  const d = roll && drum(roll, still, 420);
  if (!d) return;
  const over = (): void => {
    const face = d.rest.cloneNode(true) as HTMLElement;
    face.className = 'roll-face roll-lit';
    face.setAttribute('aria-hidden', 'true');
    d.go(face);
  };
  const out = (): void => d.go(d.rest);
  link.addEventListener('pointerenter', (e) => e.pointerType !== 'touch' && over());
  link.addEventListener('pointerleave', out);
  link.addEventListener('focus', () => link.matches(':focus-visible') && over());
  link.addEventListener('blur', out);
};
