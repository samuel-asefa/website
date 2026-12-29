/**
 * Numbers marked data-reel turn up to their value the first time they come into view, one digit
 * wheel at a time. Afterwards they're plain text again.
 */
const build = (el: HTMLElement, text: string): HTMLElement[] => {
  const wheels: HTMLElement[] = [];
  el.textContent = '';
  const said = document.createElement('span');
  said.className = 'visually-hidden';
  said.textContent = text;
  const shown = document.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  for (const ch of text) {
    if (!/\d/.test(ch)) {
      shown.append(ch);
      continue;
    }
    const digit = Number(ch);
    const reel = document.createElement('span');
    reel.className = 'reel';
    // An unseen copy of the digit holds the space open.
    const space = document.createElement('span');
    space.style.visibility = 'hidden';
    space.textContent = ch;
    const wheel = document.createElement('span');
    wheel.className = 'reel-wheel';
    // Every wheel makes at least most of a turn, so a 0 or a 1 still moves.
    const run = digit < 5 ? [...Array(10 + digit + 1).keys()] : [...Array(digit + 1).keys()];
    wheel.innerHTML = run.map((n) => `<span>${n % 10}</span>`).join('');
    wheel.dataset.steps = String(run.length - 1);
    reel.append(space, wheel);
    shown.append(reel);
    wheels.push(wheel);
  }
  el.append(said, shown);
  return wheels;
};

export const initNumbers = (els: HTMLElement[]): void => {
  const wheels = new Map<Element, { text: string; parts: HTMLElement[] }>();
  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, order) => {
          io.unobserve(e.target);
          const w = wheels.get(e.target);
          if (!w) return;
          const spins = w.parts.map((wheel, i) =>
            wheel.animate([{ transform: 'none' }, { transform: `translateY(${(-100 * Number(wheel.dataset.steps)) / (Number(wheel.dataset.steps) + 1)}%)` }], {
              duration: 1100 + i * 220,
              delay: order * 90,
              easing: 'cubic-bezier(0.2, 0.75, 0.15, 1)',
              fill: 'both',
            }),
          );
          void Promise.all(spins.map((s) => s.finished)).then(() => (e.target.textContent = w.text));
        });
    },
    { threshold: 0.9 },
  );
  for (const el of els) {
    // Numbers already on the screen stay as they are.
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    const text = el.textContent ?? '';
    wheels.set(el, { text, parts: build(el, text) });
    io.observe(el);
  }
};
