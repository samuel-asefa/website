import { icon } from '../../config/icons';
import { SITE } from '../../config/site';
import { primaryProfiles } from '../../content/profiles';
import { cutout, heroPair, pageHero } from '../components';
import { esc } from '../html';
import { page } from '../layout';

const REASONS: { title: string; text: string }[] = [
  { title: 'Collaboration', text: 'If you have a software, hardware, or research project in mind, I’d love to hear about it and see if we can work on it together.' },
  { title: 'Questions', text: 'You can ask me about RoboRoute, my research, VEX, or anything else you saw on here.' },
  { title: 'Saying Hi', text: 'You don’t need a reason to write to me, so feel free to just say hi.' },
];

const PROFILE_ICON = { LinkedIn: 'linkedin', GitHub: 'github', 'Google Scholar': 'scholar' } as const;

export const renderContact = (): string => {
  const main = `
${pageHero({
  title: 'Get in Touch',
  className: 'contact-hero',
  intro: `<p>If you have a project idea or a question, or you just want to say hi, I’d love to hear from you, and email is the fastest way to reach me.</p>`,
  extra: `<p class="contact-email"><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      <button type="button" class="btn copy-email-btn" data-copy="${SITE.email}" hidden><span class="copy-icons">${icon('copy')}${icon('check')}</span><span data-copy-label>Copy email address</span></button>
      <span class="visually-hidden" role="status" aria-live="polite" data-copy-status></span>`,
  art: heroPair({
    className: 'hero-pair--hello',
    photo: { src: '/images/heroes/aerospace-friends.jpg', alt: 'Me and three friends from the Aerospace Club smiling in a sunny park with our arms around each other, next to a model rocket' },
    object: `<a class="contact-hand wave" href="/projects/dexarm.html" aria-label="DexArm, our prosthetic arm">${cutout('/images/cutouts/cutout-prosthetic-arm.webp', '', { eager: true, className: 'wave-hand', sizes: '(min-width: 900px) 240px, 36vw' })}</a>`,
  }),
})}

<section class="section contact" aria-label="Ways to reach me">
  <div class="wrap contact-row">
    <div class="contact-side">
      <dl class="contact-reasons">
        ${REASONS.map((r) => `<div><dt>${r.title}</dt><dd>${r.text}</dd></div>`).join('\n        ')}
      </dl>
      <ul class="contact-links">
        ${primaryProfiles
          .map(
            (p) =>
              `<li><a href="${esc(p.href)}" target="_blank" rel="noopener">${icon(PROFILE_ICON[p.label as keyof typeof PROFILE_ICON])}<span><strong>${esc(p.label)}</strong> ${esc(p.handle ?? '')}</span></a></li>`,
          )
          .join('\n        ')}
      </ul>
    </div>
    <form id="contactForm" class="contact-form field-mist" novalidate data-draft aria-labelledby="form-title">
      <h2 id="form-title">Send a Message</h2>
      <p>This opens a draft in your email app with everything filled in, so nothing gets sent until you press send there.</p>
      <div class="cform-group">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" required autocomplete="name">
      </div>
      <div class="cform-group">
        <label for="email">Email <span>(optional, so I can reply)</span></label>
        <input type="email" id="email" name="email" autocomplete="email">
      </div>
      <div class="cform-group">
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="6" required></textarea>
      </div>
      <p class="cform-error" role="alert" data-draft-error></p>
      <button type="submit" class="btn">Open in Email App</button>
      <noscript><p>This form needs JavaScript to open a draft, but you can email me directly at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p></noscript>
    </form>
  </div>
</section>`;

  return page(
    {
      title: 'Contact',
      description: `Get in touch with Samuel Asefa by email (${SITE.email}), LinkedIn, or GitHub.`,
      path: '/contact.html',
      image: '/images/projects/ndvi-payload/nasapayload.jpeg',
      nav: 'contact',
      field: 'yellow',
      noClosing: true,
    },
    main,
  );
};
