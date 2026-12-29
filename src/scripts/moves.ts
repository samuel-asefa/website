/**
 * Small one-time movements for icons. The part that moves is marked data-move="name" (and
 * data-delay in ms if parts should follow each other) in config/icons.ts. It plays when its link
 * or button (or teaching card) is hovered or focused, and it always finishes, so moving away never makes it jump.
 */
const SOFT = 'cubic-bezier(0.35, 0, 0.25, 1)';
const UP = 'cubic-bezier(0.2, 0.7, 0.3, 1)';
const DOWN = 'cubic-bezier(0.6, 0, 0.8, 0.4)';

type Move = { frames: Keyframe[]; ms: number };


const MOVES: Record<string, Move> = {
  dot: { ms: 700, frames: [{ translate: '0 0', easing: UP }, { translate: '0 -95%', offset: 0.35, easing: DOWN }, { translate: '0 0', offset: 0.65, easing: UP }, { translate: '0 -22%', offset: 0.82, easing: DOWN }, { translate: '0 0' }] },
  hop: { ms: 640, frames: [{ translate: '0 0', easing: UP }, { translate: '0 -26%', offset: 0.4, easing: DOWN }, { translate: '0 0' }] },
  tilt: { ms: 900, frames: [{ rotate: '0deg', easing: SOFT }, { rotate: '-14deg', offset: 0.35 }, { rotate: '-14deg', offset: 0.55, easing: SOFT }, { rotate: '0deg' }] },
  play: { ms: 640, frames: [{ scale: '1', translate: '0 0', easing: SOFT }, { scale: '1.35', translate: '10% 0', offset: 0.4, easing: SOFT }, { scale: '1', translate: '0 0' }] },
  hat: { ms: 950, frames: [{ translate: '0 0', easing: UP }, { translate: '0 -30%', offset: 0.35 }, { translate: '0 -30%', offset: 0.55, easing: DOWN }, { translate: '0 0' }] },
  flap: { ms: 1000, frames: [{ transform: 'scaleY(1)', easing: SOFT }, { transform: 'scaleY(-0.8)', offset: 0.35 }, { transform: 'scaleY(-0.8)', offset: 0.6, easing: SOFT }, { transform: 'scaleY(1)' }] },
  nod: { ms: 900, frames: [{ rotate: '0deg', easing: SOFT }, { rotate: '-16deg', offset: 0.25, easing: SOFT }, { rotate: '14deg', offset: 0.6, easing: SOFT }, { rotate: '0deg' }] },
  strike: { ms: 760, frames: [{ rotate: '0deg', easing: UP }, { rotate: '-34deg', offset: 0.45, easing: DOWN }, { rotate: '10deg', offset: 0.68, easing: UP }, { rotate: '0deg' }] },
  zap: { ms: 620, frames: [{ translate: '0 0', scale: '1', easing: UP }, { translate: '0 -38%', scale: '1.12 0.92', offset: 0.4, easing: DOWN }, { translate: '0 6%', scale: '0.94 1.12', offset: 0.64, easing: UP }, { translate: '0 0', scale: '1' }] },
  bulb: { ms: 1100, frames: [{ filter: 'none' }, { filter: 'grayscale(1) brightness(0.72)', offset: 0.18 }, { filter: 'grayscale(1) brightness(0.72)', offset: 0.5, easing: UP }, { filter: 'brightness(1.12)', scale: '1.2', offset: 0.68, easing: SOFT }, { filter: 'none', scale: '1' }] },
  fly: { ms: 1050, frames: [{ translate: '0 0', easing: SOFT }, { translate: '-12% 12%', offset: 0.18, easing: DOWN }, { translate: '190% -190%', opacity: 1, offset: 0.5 }, { translate: '190% -190%', opacity: 0, offset: 0.51 }, { translate: '-70% 70%', opacity: 0, offset: 0.52, easing: UP }, { translate: '0 0', opacity: 1 }] },
  write: { ms: 1150, frames: [{ translate: '0 0', easing: SOFT }, { translate: '9% -9%', offset: 0.12, easing: SOFT }, { translate: '16% 2%', offset: 0.24, easing: SOFT }, { translate: '25% -8%', offset: 0.36, easing: SOFT }, { translate: '32% 2%', offset: 0.48, easing: SOFT }, { translate: '42% -4%', offset: 0.62, easing: SOFT }, { translate: '0 0' }] },
  arrow: { ms: 460, frames: [{ translate: '0 0', easing: DOWN }, { translate: '110% -110%', offset: 0.45 }, { translate: '-110% 110%', offset: 0.46, easing: UP }, { translate: '0 0' }] },
};

/** The globe turns once around by passing through its three emoji. */
const TURNS = ['🌍', '🌏', '🌎', '🌍', '🌏', '🌎', '🌍'];
const spun = new WeakSet<Element>();
const globe = (el: Element): void => {
  if (spun.has(el)) return;
  spun.add(el);
  TURNS.forEach((face, i) => {
    window.setTimeout(() => {
      el.textContent = face;
      if (i === TURNS.length - 1) spun.delete(el);
    }, i * 130);
  });
};

const move = (el: Element, name: string, delay = 0): void => {
  if (name === 'globe') {
    globe(el);
    return;
  }
  const m = MOVES[name];
  if (!m || el.getAnimations().some((a) => a.id === 'move')) return;
  el.animate(m.frames, { duration: m.ms, delay, id: 'move' });
};

const play = (target: EventTarget | null, cameFrom: EventTarget | null): void => {
  const trigger = (target as Element).closest('.impact-card') ?? (target as Element).closest('a, button');
  if (!trigger || (cameFrom instanceof Node && trigger.contains(cameFrom))) return;
  for (const part of trigger.querySelectorAll('[data-move]')) {
    move(part, part.getAttribute('data-move') ?? '', Number(part.getAttribute('data-delay') ?? 0));
  }
};

export const initMoves = (): void => {
  document.addEventListener('pointerover', (e) => play(e.target, e.relatedTarget));
  document.addEventListener('focusin', (e) => {
    if ((e.target as Element).matches(':focus-visible')) play(e.target, null);
  });
};
