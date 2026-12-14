import { site } from '../config.js';
import { about } from '../data/about.js';
import { t, tr, onLangChange } from '../i18n/index.js';
import { esc } from '../utils/dom.js';
import { resolveSrc } from '../sheets/parts.js';

/**
 * Contact section: the email address (a link, plus a button that copies it),
 * LinkedIn, GitHub and the CV. Each one has a small label above it.
 * - LinkedIn / GitHub come from config.js (empty = hidden).
 * - The CV follows the About section's setting (about.showCV) and only shows once the PDF exists.
 */
const ICONS = {
  mail: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  copy: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" fill="none" stroke="var(--surface)" stroke-width="2" stroke-linecap="round"/></svg>',
  github: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  cv: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 4v11m0 0l-5-5m5 5l5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

/** "https://www.github.com/RamisLao/" → "github.com/RamisLao" */
const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export function initContact(root) {
  const list = root.querySelector('[data-contact-direct]');
  if (!list) return;
  let copiedTimer = 0;

  const item = (icon, label, body) => `
    <li class="contact-item">
      <span class="contact-icon">${ICONS[icon]}</span>
      <span class="contact-text">
        <span class="contact-label">${esc(label)}</span>
        ${body}
      </span>
    </li>`;
  const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;

  async function render() {
    list.innerHTML = [
      item(
        'mail',
        t('contact.emailLabel'),
        `<span class="contact-email-row">
          <a class="contact-email" href="mailto:${esc(site.email)}">${esc(site.email).replace('@', '@<wbr>')}</a>
          <button type="button" class="contact-copy" data-copy aria-label="${esc(t('contact.copy'))}" title="${esc(t('contact.copy'))}">${ICONS.copy}<span class="contact-copied" aria-live="polite"></span></button>
        </span>`
      ),
      site.linkedin ? item('linkedin', 'LinkedIn', link(site.linkedin, shortUrl(site.linkedin))) : '',
      site.github ? item('github', 'GitHub', link(site.github, shortUrl(site.github))) : '',
    ].join('');

    // The CV is added last, only when it's switched on and the PDF really exists
    const url = await cvUrl();
    if (url && !list.querySelector('[data-cv]')) {
      list.insertAdjacentHTML(
        'beforeend',
        item('cv', t('contact.cv'), `<a data-cv href="${esc(url)}" download="${esc(url.split('/').pop())}">${esc(t('contact.cvLink'))}</a>`)
      );
    }
  }
  render();
  onLangChange(render);

  list.addEventListener('click', async (e) => {
    const button = e.target.closest('[data-copy]');
    if (!button) return;
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // No clipboard access (old browser or not allowed): select the address so it can be copied by hand
      const range = document.createRange();
      range.selectNodeContents(list.querySelector('.contact-email'));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    }
    const note = button.querySelector('.contact-copied');
    note.textContent = t('contact.copied');
    button.classList.add('done');
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      note.textContent = '';
      button.classList.remove('done');
    }, 1800);
  });
}

/** The CV's address for the current language, or '' while it's hidden or the file is missing. */
const cvChecks = new Map();
async function cvUrl() {
  const file = tr(about.cv);
  if (!file || about.showCV === false) return '';
  const url = resolveSrc(file, '/files/');
  if (!cvChecks.has(url)) {
    cvChecks.set(
      url,
      fetch(url, { method: 'HEAD' })
        .then((r) => r.ok && !(r.headers.get('content-type') || '').includes('text/html'))
        .catch(() => false)
    );
  }
  return (await cvChecks.get(url)) ? url : '';
}
