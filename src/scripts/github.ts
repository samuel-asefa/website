/**
 * GitHub Activity section (homepage), contribution calendar, languages, and counts.
 *
 * Data: the public GitHub REST API (60 unauthenticated requests per hour
 * per visitor IP) and a third-party contributions API
 * (github-contributions-api.jogruber.de). Responses are cached for 30 minutes
 * in sessionStorage. On failure or rate limiting the section says so; numbers are never estimated.
 */
interface User {
  login: string;
  location: string | null;
  public_repos: number;
  followers: number;
  created_at: string;
}
interface Repo {
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
}
interface Day {
  date: string;
  count: number;
  level: number;
}
interface Contributions {
  total?: { lastYear?: number };
  contributions: Day[];
}

const TTL = 30 * 60 * 1000;
/** GitHub's own language colors, with its pinks and purples swapped for colors from this site. */
const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26', CSS: '#0b7a53',
  'C++': '#0e3f7e', Java: '#b07219', 'C#': '#178600', Swift: '#F05138', Go: '#00ADD8', Svelte: '#ff3e00',
  Astro: '#ff5a03', C: '#555555', Rust: '#dea584', Kotlin: '#ffb526', Dart: '#00B4AB', Shell: '#89e051',
};

class LimitError extends Error {}

const cached = async <T>(key: string, url: string): Promise<T> => {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) {
      const { t, v } = JSON.parse(raw) as { t: number; v: T };
      if (Date.now() - t < TTL) return v;
    }
  } catch {
    /* storage unavailable */
  }
  const res = await fetch(url);
  if (res.status === 403 || res.status === 429) throw new LimitError('rate limited');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const v = (await res.json()) as T;
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v }));
  } catch {
    /* ignore */
  }
  return v;
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

const statsCards = (user: User, repos: Repo[], profile: string): string => {
  const own = repos.filter((r) => !r.fork);
  const stars = own.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const forks = own.reduce((s, r) => s + (r.forks_count || 0), 0);
  const counts = new Map<string, number>();
  own.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1));
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const total = top.reduce((s, [, c]) => s + c, 0) || 1;
  const since = new Date(user.created_at).getFullYear();
  const metrics: [number, string][] = [
    [user.public_repos, 'Repos'],
    [stars, 'Stars'],
    [user.followers, 'Followers'],
    [forks, 'Forks'],
  ];
  return `
<div class="gh-block">
  <h3>Languages by repository</h3>
  <div class="gh-lang-bar" aria-hidden="true">${top.map(([lang, n]) => `<span style="flex-grow:${n};background:${LANG_COLORS[lang] ?? '#64748b'}"></span>`).join('')}</div>
  <ul class="gh-langs">
    ${top.map(([lang, n]) => `<li><span class="gh-lang-dot" style="background:${LANG_COLORS[lang] ?? '#64748b'}"></span>${esc(lang)} <span>${Math.round((n / total) * 100)}%</span></li>`).join('')}
  </ul>
</div>
<div class="gh-block">
  <h3><a href="${profile}" target="_blank" rel="noopener">${esc(user.login)}</a></h3>
  <dl class="gh-metrics">
    ${metrics.map(([v, k]) => `<div><dt>${k}</dt><dd>${fmt(v)}</dd></div>`).join('')}
  </dl>
  <p class="gh-note">On GitHub since ${since}${user.location ? `, from ${esc(user.location)}` : ''}</p>
</div>`;
};

/** Calendar layout, in the units of its viewBox. Each day is a 10-unit square on a 14-unit grid. */
const STEP = 14;
const CELL = 10;
const LEFT = 30;
const TOP = 24;
const weekday = (d: Day): number => new Date(`${d.date}T00:00:00`).getDay();

const calendar = (data: Contributions): string => {
  const days = data.contributions;
  const total = data.total?.lastYear ?? days.reduce((s, d) => s + d.count, 0);
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  let current = 0;
  let k = days.length - 1;
  if (k > 0 && days[k].count === 0) k--; // today may not have started yet
  while (k >= 0 && days[k].count > 0) {
    current++;
    k--;
  }

  const first = weekday(days[0]);
  const step = STEP;
  const ox = LEFT;
  const oy = TOP;
  const weeks = Math.ceil((days.length + first) / 7);
  const W = ox + weeks * step + 10;
  const H = oy + 7 * step + 4;
  const colors = ['#e6f1fb', '#a9d3f6', '#5fb0ec', '#2f93e0', '#0e3f7e'];
  const months: string[] = [];
  let lastMonth = -1;
  let lastCol = -3;
  const rects = days
    .map((d, i) => {
      const slot = i + first;
      const col = Math.floor(slot / 7);
      const row = slot % 7;
      const date = new Date(`${d.date}T00:00:00`);
      if (date.getMonth() !== lastMonth) {
        lastMonth = date.getMonth();
        if (col - lastCol >= 2) {
          months.push(`<text x="${ox + col * step}" y="14" fill="#44566c" font-size="10">${date.toLocaleString('en-US', { month: 'short' })}</text>`);
          lastCol = col;
        }
      }
      return `<rect class="gh-cell" style="--w:${col}" x="${ox + col * step}" y="${oy + row * step}" width="${CELL}" height="${CELL}" rx="2" fill="${colors[Math.min(d.level, 4)]}"/>`;
    })
    .join('');
  const dayLabels = ['Mon', 'Wed', 'Fri']
    .map((t, i) => `<text x="0" y="${oy + (1 + i * 2) * step + 8}" fill="#44566c" font-size="9">${t}</text>`)
    .join('');

  const streaks = [`My longest streak is ${longest} days`];
  if (current > 1) streaks.push(`I’m on a ${current}-day streak right now`);
  return `
<p class="gh-total"><strong>${total.toLocaleString()}</strong> contributions in the last year</p>
<div class="gh-calendar">
  <div class="gh-calendar-wrapper" tabindex="0" role="group" aria-label="Contribution calendar. Use the arrow keys to go through the days.">
    <svg class="gh-calendar-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${months.join('')}${dayLabels}${rects}
    </svg>
  </div>
  <p class="gh-tip" aria-hidden="true"></p>
  <p class="visually-hidden" role="status" data-day-status></p>
</div>
<div class="gh-graph-footer">
  <p>${streaks.join(', and ')}.</p>
  <p class="gh-legend"><span>Less</span>${colors.map((c) => `<span class="gh-legend-cell" style="background:${c}"></span>`).join('')}<span>More</span></p>
</div>
<p class="gh-note">Calendar data from github-contributions-api.jogruber.de</p>`;
};

/** Shows how much I did on a day when it's hovered, tapped, or reached with the arrow keys. */
const initDays = (root: HTMLElement, days: Day[]): void => {
  const box = root.querySelector<HTMLElement>('.gh-calendar');
  const scroller = box?.querySelector<HTMLElement>('.gh-calendar-wrapper');
  const svg = box?.querySelector<SVGSVGElement>('svg');
  const tip = box?.querySelector<HTMLElement>('.gh-tip');
  const status = box?.querySelector<HTMLElement>('[data-day-status]');
  if (!box || !scroller || !svg || !tip || !status) return;
  const cells = svg.querySelectorAll<SVGRectElement>('.gh-cell');
  const first = weekday(days[0]);
  let at = -1;

  const show = (i: number): void => {
    if (i === at) return;
    cells[at]?.classList.remove('is-on');
    at = i;
    tip.classList.toggle('is-on', i >= 0);
    if (i < 0) return;
    const d = days[i];
    const cell = cells[i];
    cell.classList.add('is-on');
    const count = `${d.count === 0 ? 'No' : d.count.toLocaleString()} contribution${d.count === 1 ? '' : 's'}`;
    const date = new Date(`${d.date}T00:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    tip.innerHTML = `<strong>${count}</strong> ${date}`;
    const c = cell.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    const x = c.left + c.width / 2 - b.left;
    // Near either end the label stays inside the calendar and only its point moves.
    const left = Math.min(Math.max(x - tip.offsetWidth / 2, 0), b.width - tip.offsetWidth);
    tip.style.left = `${left}px`;
    tip.style.top = `${c.top - b.top}px`;
    tip.style.setProperty('--tip', `${x - left}px`);
  };

  /** The day under the pointer. The gaps count as part of the day before them, so nothing flickers. */
  const dayAt = (e: PointerEvent): number => {
    const r = svg.getBoundingClientRect();
    const scale = svg.viewBox.baseVal.width / r.width;
    const col = Math.floor(((e.clientX - r.left) * scale - LEFT + (STEP - CELL) / 2) / STEP);
    const row = Math.floor(((e.clientY - r.top) * scale - TOP + (STEP - CELL) / 2) / STEP);
    const i = col * 7 + row - first;
    return col >= 0 && row >= 0 && row < 7 && i >= 0 && i < days.length ? i : -1;
  };

  svg.addEventListener('pointermove', (e) => e.pointerType !== 'touch' && show(dayAt(e)));
  svg.addEventListener('pointerleave', (e) => e.pointerType !== 'touch' && show(-1));
  svg.addEventListener('click', (e) => show(dayAt(e as PointerEvent)));
  document.addEventListener('pointerdown', (e) => !svg.contains(e.target as Node) && show(-1));
  scroller.addEventListener('scroll', () => !scroller.matches(':focus-visible') && show(-1), { passive: true });
  scroller.addEventListener('blur', () => show(-1));
  scroller.addEventListener('keydown', (e) => {
    const move = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (e.key === 'Escape') show(-1);
    if (!move) return;
    e.preventDefault();
    const next = at < 0 ? days.length - 1 : Math.min(Math.max(at + move, 0), days.length - 1);
    const c = cells[next].getBoundingClientRect();
    const s = scroller.getBoundingClientRect();
    if (c.left < s.left + 24) scroller.scrollLeft -= s.left + 24 - c.left;
    if (c.right > s.right - 8) scroller.scrollLeft += c.right - s.right + 8;
    show(next);
    status.textContent = tip.textContent;
  });
};

export const initGitHub = async (root: HTMLElement): Promise<void> => {
  const user = root.dataset.github ?? 'samuel-asefa';
  const profile = `https://github.com/${user}`;
  const grid = root.querySelector<HTMLElement>('#github-stats-grid');
  const graph = root.querySelector<HTMLElement>('#github-graph');
  if (graph) graph.innerHTML = '<p class="gh-wait">Loading the contribution calendar.</p>';
  root.setAttribute('aria-busy', 'true');

  const [u, r, c] = await Promise.allSettled([
    cached<User>(`gh:user:${user}`, `https://api.github.com/users/${user}`),
    cached<Repo[]>(`gh:repos:${user}`, `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`),
    cached<Contributions>(`gh:contrib:${user}`, `https://github-contributions-api.jogruber.de/v4/${user}?y=last`),
  ]);

  if (grid) {
    if (u.status === 'fulfilled' && r.status === 'fulfilled') {
      grid.innerHTML = statsCards(u.value, r.value, profile);
    } else {
      const limited = [u, r].some((x) => x.status === 'rejected' && x.reason instanceof LimitError);
      grid.innerHTML = `<p>${
        limited
          ? 'GitHub’s hourly limit for live stats has been reached on your network, so try again a little later.'
          : 'GitHub stats couldn’t be loaded right now.'
      }</p>`;
    }
  }

  if (graph) {
    if (c.status === 'fulfilled' && c.value.contributions?.length) {
      // The calendar's days are in UTC, so in the evening it can already have tomorrow in it.
      const today = new Date().toLocaleDateString('en-CA');
      const data = { ...c.value, contributions: c.value.contributions.filter((d) => d.date <= today) };
      graph.innerHTML = calendar(data);
      initDays(graph, data.contributions);
    } else {
      graph.innerHTML = '<p>The contribution calendar couldn’t be loaded right now.</p>';
    }
  }
  // Without the numbers or the calendar there's nothing to hold the space for.
  root.classList.toggle('is-short', [u, r, c].some((x) => x.status === 'rejected'));
  root.removeAttribute('aria-busy');
};
