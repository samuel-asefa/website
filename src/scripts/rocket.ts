/**
 * The back-to-top rocket, a cutout of our real 2026-27 one. It comes up from the bottom of the
 * screen after some scrolling, lights its motor on hover, and flies off the top when clicked,
 * leaving a column of smoke that drifts away while the page scrolls up.
 *
 * The flame and smoke are drawn on a canvas that only runs while there's something to draw.
 */

interface Puff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  born: number;
  life: number;
  from: number;
  to: number;
  turn: number;
  spin: number;
  sprite: number;
  alpha: number;
}

const SHOW_AFTER = 900;
/** Seconds on the pad with the motor lit, then the climb. */
const IGNITION = 0.38;
const CLIMB = 1.15;
const SPRITE = 128;

const between = (a: number, b: number): number => a + Math.random() * (b - a);

/** One soft clump of smoke, lit from the upper left so it shows up on white and on color. */
const smokeSprite = (): HTMLCanvasElement => {
  const c = document.createElement('canvas');
  c.width = c.height = SPRITE;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 16; i++) {
    const angle = Math.random() * Math.PI * 2;
    const far = Math.sqrt(Math.random()) * SPRITE * 0.24;
    const x = SPRITE / 2 + Math.cos(angle) * far;
    const y = SPRITE / 2 + Math.sin(angle) * far;
    const r = between(0.14, 0.25) * SPRITE;
    const blob = g.createRadialGradient(x, y, 0, x, y, r);
    blob.addColorStop(0, 'rgba(255,255,255,0.62)');
    blob.addColorStop(0.55, 'rgba(255,255,255,0.3)');
    blob.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = blob;
    g.fillRect(0, 0, SPRITE, SPRITE);
  }
  g.globalCompositeOperation = 'source-atop';
  const shade = g.createLinearGradient(SPRITE * 0.25, SPRITE * 0.2, SPRITE * 0.75, SPRITE * 0.85);
  shade.addColorStop(0, 'rgba(236,241,246,0.35)');
  shade.addColorStop(0.5, 'rgba(172,184,198,0.6)');
  shade.addColorStop(1, 'rgba(112,126,144,0.8)');
  g.fillStyle = shade;
  g.fillRect(0, 0, SPRITE, SPRITE);
  return c;
};

export const initRocket = (button: HTMLButtonElement, still: boolean): void => {
  const rocket = button.querySelector<HTMLElement>('.rocket')!;
  let away = false;

  const update = (): void => {
    if (!away) button.classList.toggle('show', window.scrollY > SHOW_AFTER);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();

  if (still) {
    button.addEventListener('click', () => {
      document.querySelector<HTMLElement>('.logo')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    return;
  }

  let canvas: HTMLCanvasElement | undefined;
  let pen: CanvasRenderingContext2D;
  let sprites: HTMLCanvasElement[] = [];
  let puffs: Puff[] = [];
  let frame = 0;
  let last = 0;
  let clock = 0;
  let width = 0;
  let height = 0;
  let left = 0;
  /** 0 is off and 1 is full thrust; the flame eases toward `throttle`. */
  let thrust = 0;
  let throttle = 0;
  let launchedAt = -1;
  let tail = 0;
  let owed = 0;

  const fit = (): void => {
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'rocket-trail';
      canvas.setAttribute('aria-hidden', 'true');
      button.prepend(canvas);
      pen = canvas.getContext('2d')!;
      sprites = Array.from({ length: 6 }, smokeSprite);
    }
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.min(420, document.documentElement.clientWidth);
    height = window.innerHeight;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = width * scale;
    canvas.height = height * scale;
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    left = canvas.getBoundingClientRect().left;
  };

  const puff = (p: Partial<Puff> & { x: number; y: number }): void => {
    puffs.push({
      vx: 0,
      vy: 0,
      born: clock,
      life: 1.5,
      from: 8,
      to: 40,
      turn: Math.random() * 6.3,
      spin: between(-0.5, 0.5),
      sprite: Math.floor(Math.random() * sprites.length),
      alpha: 0.85,
      ...p,
    });
  };

  /** Smoke for this frame, spread along the distance the tail just covered so there are no gaps. */
  const exhaust = (x: number, y: number, w: number, dt: number): void => {
    if (launchedAt < 0) {
      // Hovering: a thin wisp off the motor.
      owed += dt * 13 * thrust;
      for (; owed >= 1; owed--) {
        puff({ x: x + between(-2, 2), y: y + w * 1.1, vx: between(-16, 16), vy: between(16, 40), life: between(0.6, 1), from: w * 0.4, to: w * 1.7, alpha: 0.5 });
      }
      return;
    }
    const since = clock - launchedAt;
    if (since < IGNITION + 0.22) {
      // On the pad, the exhaust hits the ground and rolls out both ways.
      owed += dt * 120;
      for (; owed >= 1; owed--) {
        const side = Math.random() < 0.5 ? -1 : 1;
        const speed = between(30, 250);
        puff({ x: x + side * between(0, w * 0.5), y: height - between(-6, 12), vx: side * speed, vy: between(-34, 4), life: between(1.1, 2.2), from: w * 0.7, to: between(2.6, 4.6) * w, alpha: 0.9 });
      }
    }
    const moved = Math.max(0, tail - y);
    const steps = Math.min(40, Math.floor(moved / 7));
    for (let i = 0; i < steps; i++) {
      const at = y + (moved * i) / steps + w * 1.6;
      puff({ x: x + between(-w, w) * 0.14, y: at, vx: between(-13, 13), vy: between(14, 60), life: between(1.1, 1.9), from: w * 0.55, to: between(1.7, 2.7) * w, alpha: 0.88 });
    }
  };

  const flame = (x: number, y: number, w: number): void => {
    // Two slow waves and a fast one make the length waver without jittering.
    const waver = 1 + Math.sin(clock * 31) * 0.07 + Math.sin(clock * 47 + 1) * 0.05;
    const long = w * (launchedAt < 0 ? 1.7 : 3.9) * thrust * waver;
    const layers: [number, number, string, string][] = [
      [0.46, 1, 'rgba(255,122,28,0.95)', 'rgba(232,62,20,0)'],
      [0.32, 0.74, 'rgba(255,196,60,1)', 'rgba(255,150,30,0)'],
      [0.18, 0.46, 'rgba(255,253,240,1)', 'rgba(255,226,140,0)'],
    ];
    for (const [wide, tall, start, end] of layers) {
      const half = (w * wide) / 2;
      const down = long * tall;
      const fill = pen.createLinearGradient(0, y, 0, y + down);
      fill.addColorStop(0, start);
      fill.addColorStop(0.45, start);
      fill.addColorStop(1, end);
      pen.fillStyle = fill;
      pen.beginPath();
      pen.moveTo(x - half * 0.7, y);
      pen.bezierCurveTo(x - half * 1.9, y + down * 0.32, x - half * 0.7, y + down * 0.72, x, y + down);
      pen.bezierCurveTo(x + half * 0.7, y + down * 0.72, x + half * 1.9, y + down * 0.32, x + half * 0.7, y);
      pen.fill();
    }
  };

  const draw = (now: number): void => {
    const dt = Math.min(0.034, (now - last) / 1000 || 0.016);
    last = now;
    clock += dt;
    thrust += (throttle - thrust) * Math.min(1, dt * 12);

    let climbing = false;
    if (launchedAt >= 0) {
      const t = (clock - launchedAt - IGNITION) / CLIMB;
      climbing = t < 1;
      // Constant acceleration, like the real thing, and far enough to clear the top.
      if (climbing && t > 0) rocket.style.transform = `translate3d(0, ${-(t * t) * (height + 420)}px, 0)`;
      if (!climbing) throttle = thrust = 0;
    }

    const box = rocket.getBoundingClientRect();
    const x = box.left + box.width / 2 - left;
    const y = box.bottom - 2;
    pen.clearRect(0, 0, width, height);
    if (thrust > 0.04) exhaust(x, y, box.width, dt);
    tail = y;

    puffs = puffs.filter((p) => clock - p.born < p.life);
    for (const p of puffs) {
      const drag = Math.exp(-dt * 1.9);
      p.vx *= drag;
      p.vy *= drag;
      p.x += (p.vx + Math.sin(p.turn * 3 + clock * 1.3) * 5) * dt;
      p.y += p.vy * dt;
      const age = (clock - p.born) / p.life;
      const size = p.from + (p.to - p.from) * (1 - (1 - age) ** 2.4);
      pen.save();
      pen.globalAlpha = p.alpha * Math.min(1, age * 14) * (1 - age) ** 1.35;
      pen.translate(p.x, p.y);
      pen.rotate(p.turn + p.spin * age);
      pen.drawImage(sprites[p.sprite], -size, -size, size * 2, size * 2);
      pen.restore();
    }
    if (thrust > 0.04 && y > -200) flame(x, y, box.width);

    if (puffs.length || thrust > 0.01 || throttle || (launchedAt >= 0 && climbing)) {
      frame = requestAnimationFrame(draw);
    } else {
      frame = 0;
      pen.clearRect(0, 0, width, height);
      button.classList.remove('has-smoke');
    }
  };

  const run = (): void => {
    if (frame) return;
    fit();
    tail = rocket.getBoundingClientRect().bottom;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };

  const light = (): void => {
    if (away || !button.classList.contains('show')) return;
    throttle = 0.9;
    run();
  };
  const cut = (): void => {
    if (!away) throttle = 0;
  };
  if (window.matchMedia('(hover: hover)').matches) {
    button.addEventListener('pointerenter', light);
    button.addEventListener('pointerleave', cut);
  }
  button.addEventListener('focus', () => button.matches(':focus-visible') && light());
  button.addEventListener('blur', cut);
  window.addEventListener('resize', () => frame && fit());

  /** Back below the screen, ready to come up again the next time it's needed. */
  const reset = (): void => {
    button.classList.remove('show', 'is-launching');
    launchedAt = -1;
    rocket.style.transform = '';
    // Still scrolling, or stopped partway: wait until the page has settled.
    let at = -1;
    const settle = window.setInterval(() => {
      if (window.scrollY !== at) {
        at = window.scrollY;
        return;
      }
      window.clearInterval(settle);
      away = false;
      update();
    }, 200);
  };

  button.addEventListener('click', () => {
    if (away) return;
    away = true;
    button.classList.add('is-launching', 'has-smoke');
    document.querySelector<HTMLElement>('.logo')?.focus({ preventScroll: true });
    throttle = 1;
    run();
    launchedAt = clock;
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), IGNITION * 1000);
    window.setTimeout(reset, (IGNITION + CLIMB) * 1000 + 60);
  });
};
