/**
 * Builds the CV from cv/data.js.
 * You shouldn't need to edit this file: content lives in cv/data.js.
 * One column, real headings and plain text, so application systems read it in order.
 */
import { cv } from './data.js';
// Fixed-weight fonts on purpose: the site's variable ones end up as "Type 3" in the
// PDF, which some readers draw badly.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import '@fontsource/outfit/latin-800.css';

const params = new URLSearchParams(location.search);
const lang = params.get('lang') === 'es' ? 'es' : 'en';
const webCopy = params.has('web'); // ?web → the website copy: leaves out lines marked web: false
document.documentElement.lang = lang;
document.title = `${cv.name} — CV (${lang.toUpperCase()})`;
document.querySelectorAll('.toolbar [data-lang]').forEach((a) => a.classList.toggle('active', a.dataset.lang === lang));

/** Text in the current language ('' if missing). */
const T = (v) => (v == null ? '' : typeof v === 'object' ? (v[lang] ?? '') : String(v));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const X = (v) => esc(T(v));
/** Text where [words](https://…) become links. */
const rich = (v) => X(v).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
const link = (text, href) => (href ? `<a href="${esc(href)}">${text}</a>` : text);

// cv/private.js is optional (kept off GitHub): its lines fill the { private: 'name' } slots.
const privateLines = Object.values(import.meta.glob('./private.js', { eager: true, import: 'default' }))[0] || {};
const contact = cv.contact
  .map((c) => (c.private ? privateLines[c.private] : c))
  .filter((c) => c && T(c.text) && !(webCopy && c.web === false));

const MONTHS = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};
function fmtDate(d) {
  if (d === null) return T(cv.labels.present);
  const [y, m] = String(d).split('-');
  return m ? `${MONTHS[lang][Number(m) - 1]} ${y}` : y;
}
const range = (from, to) => (to === undefined || to === from ? fmtDate(from) : `${fmtDate(from)} – ${fmtDate(to)}`);

const points = (list) => (list?.length ? `<ul>${list.map((p) => `<li>${X(p)}</li>`).join('')}</ul>` : '');

// The site's flat shapes: one before each section title.
const shape = (kind, color) => `<span class="shape ${kind}" style="--c:var(--${color})" aria-hidden="true"></span>`;
const section = (label, html, kind, color) => `<section><h2>${shape(kind, color)}${X(label)}</h2>${html}</section>`;

const job = (j) => `
  <article class="job">
    <div class="row"><h3>${X(j.title)} <span class="org">· ${link(X(j.org), j.href)}</span></h3><span class="date">${esc(range(j.from, j.to))}${T(j.mode) ? ` · ${X(j.mode)}` : ''}</span></div>
    ${points(j.points)}
    ${(j.projects || []).map((p) => `
      <div class="project">
        <p><b>${link(rich(p.name), p.href)}</b> <span class="info">${rich(p.info)}</span></p>
        ${points(p.points)}
      </div>`).join('')}
  </article>`;

const shortJob = (j) => `
  <article class="job">
    <div class="row"><div><h3 class="inline">${X(j.title)} <span class="org">· ${rich(j.org)}</span></h3> <span class="info">${rich(j.info)}</span></div><span class="date">${esc(range(j.from, j.to))}</span></div>
  </article>`;

const line = (x) => `<div class="row line"><p><b>${rich(x.name)}.</b> ${rich(x.text)}</p><span class="date">${esc(range(x.from, x.to))}</span></div>`;

document.getElementById('cv').innerHTML = `
  <div class="page">
    <header>
      <h1>${esc(cv.name)}</h1>
      <p class="role">${X(cv.role)}</p>
      ${[0, 1].map((n) => `<p class="contact">${contact.filter((c) => (c.row || 0) === n).map((c) => link(X(c.text), c.href)).join(' · ')}</p>`).join('')}
    <p class="summary">${rich(cv.summary)}</p>
    </header>
    ${section(cv.labels.skills, cv.skills.map((s) => `<p class="skill"><b>${rich(s.name)}:</b> ${X(s.text)}</p>`).join(''), 'square', 'secondary')}
    ${section(cv.labels.work, [...cv.work.map(job), ...cv.shortWork.map(shortJob)].join(''), 'circle', 'accent')}
    ${section(cv.labels.studies, cv.studies.map(line).join(''), 'arch', 'primary')}
  </div>`;

// ── Warn (on screen only) if the page holds more than fits ─────────────
document.fonts.ready.then(() => {
  const page = document.querySelector('.page');
  const bottom = page.getBoundingClientRect().bottom - parseFloat(getComputedStyle(page).paddingBottom);
  const free = Math.round(bottom - page.querySelector('section:last-of-type').getBoundingClientRect().bottom);
  page.classList.toggle('overflowing', free < 0);
  const box = document.querySelector('.warnings');
  box.hidden = free >= 0;
  box.textContent = lang === 'es' ? 'La página no cabe: recorta un poco de texto en cv/data.js.' : 'The page is too full: trim some text in cv/data.js.';
  document.body.dataset.free = free; // px left at the bottom
  document.body.dataset.ready = 'true';
});
