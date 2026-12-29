import { drum } from './drum';

/**
 * The name in the header and footer. Each hover rolls it over to the next version of me introducing
 * myself (my name in Amharic, a line of Python, and then what people call me), and leaving rolls it
 * on to the name itself. Every version has to read at a glance at header size.
 */
type Face = { look: string; html: string };

const FACES: Face[] = [
  { look: 'amharic', html: 'ሳሙኤል አሰፋ' },
  { look: 'code', html: 'print("Samuel")' },
  { look: 'plain', html: 'Hi, I’m Sammy' },
];

const KEY = 'name-roll';
let turn = -1;

const nextFace = (): HTMLElement => {
  // Remembered between pages, so the cycle keeps going instead of starting over.
  try {
    turn = Number(sessionStorage.getItem(KEY) ?? turn);
  } catch {
    /* Storage can be blocked; the cycle still works on this page. */
  }
  turn = (turn + 1) % FACES.length;
  try {
    sessionStorage.setItem(KEY, String(turn));
  } catch {
    /* Same as above. */
  }
  const { look, html } = FACES[turn];
  const el = document.createElement('span');
  el.className = `roll-face roll-${look}`;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = html;
  return el;
};

export const initNameRoll = (roll: HTMLElement, still: boolean): void => {
  const d = drum(roll, still, 620);
  if (!d) return;
  const trigger = roll.closest('a') ?? roll;
  const back = (): void => d.go(d.rest);

  trigger.addEventListener('pointerenter', (e) => {
    if ((e as PointerEvent).pointerType !== 'touch') d.go(nextFace());
  });
  trigger.addEventListener('pointerleave', back);
  trigger.addEventListener('focus', () => {
    if (trigger.matches(':focus-visible')) d.go(nextFace());
  });
  trigger.addEventListener('blur', back);
  // On touch screens a tap on the footer name shows the next one for a moment.
  if (trigger === roll) {
    roll.addEventListener('click', () => {
      if (window.matchMedia('(hover: hover)').matches) return;
      d.go(nextFace());
      window.setTimeout(back, 2200);
    });
  }
};
