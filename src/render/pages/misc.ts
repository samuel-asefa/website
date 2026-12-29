import { cutout, pageHero } from '../components';
import { page } from '../layout';

export const renderNotFound = (): string =>
  page(
    {
      title: 'Page Not Found',
      description: 'This page doesn’t exist.',
      path: '/404.html',
      noindex: true,
      field: 'orange',
      noClosing: true,
    },
    pageHero({
      title: 'Page Not Found',
      className: 'notfound',
      intro: '<p>This page doesn’t exist or might have moved, and even our Robot Tour bot couldn’t find it.</p>',
      extra: `<div class="actions">
        <a href="/" class="btn">Home</a>
        <a href="/projects.html" class="text-link">Projects</a>
        <a href="/contact.html" class="text-link">Contact</a>
      </div>`,
      art: `<div class="hero-object hero-object--bot">${cutout('/images/cutouts/cutout-robot-tour-bot.webp', 'Round Pololu robot from our Robot Tour event, seen from above', { eager: true })}</div>`,
    }),
  );
