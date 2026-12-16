import { about } from '../data/about.js';
import { t, tr, onLangChange } from '../i18n/index.js';
import { esc } from '../utils/dom.js';
import { artworkSVG } from '../components/artwork.js';
import { resolveSrc } from '../sheets/parts.js';
// Studies come from the CV's data, so they're written once (cv/data.js → site: true)
import { cv as cvData } from '../../cv/data.js';

/** About: photo, bio, playful skill cards, software list, and education. */
export function initAbout(root) {
  const photo = root.querySelector('[data-about-photo]');
  const bio = root.querySelector('[data-about-bio]');
  const skills = root.querySelector('[data-skills]');
  const software = root.querySelector('[data-software]');
  const softwareCore = root.querySelector('[data-software-core]');
  const cv = root.querySelector('[data-about-cv]');
  const background = root.querySelector('[data-background]');

  // Studies marked site: true in cv/data.js: siteFirst ones on top, then newest first
  const studies = [...(cvData.education || []), ...(cvData.courses || [])]
    .filter((s) => s.site)
    .sort((a, b) => !!b.siteFirst - !!a.siteFirst || parseInt(tr(b.years)) - parseInt(tr(a.years)));
  const COLORS = ['var(--accent)', 'var(--secondary)', 'var(--pop)', 'var(--primary)'];
  // badge can be one award or a list of them
  const badgesOf = (s) => [].concat(s.badge || []).map(tr).filter(Boolean);

  // Only show the button for a file that really exists (a missing file would download the web page).
  const cvExists = new Map();
  const checkFile = (url) => {
    if (!cvExists.has(url)) {
      cvExists.set(
        url,
        fetch(url, { method: 'HEAD' })
          .then((r) => r.ok && !(r.headers.get('content-type') || '').includes('text/html'))
          .catch(() => false)
      );
    }
    return cvExists.get(url);
  };

  async function renderCV() {
    const file = tr(about.cv);
    cv.innerHTML = '';
    if (!file || about.showCV === false) return;
    const url = resolveSrc(file, '/files/');
    if (!(await checkFile(url)) || tr(about.cv) !== file) return;
    const name = url.split('/').pop();
    cv.innerHTML = `
      <a class="btn" href="${esc(url)}" download="${esc(name)}">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v11m0 0l-5-5m5 5l5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        ${esc(t('about.cv'))}<span class="cv-note">${esc(t('about.cvNote'))}</span>
      </a>`;
  }

  function render() {
    renderCV();
    photo.innerHTML = about.photo
      ? `<img src="${esc(resolveSrc(about.photo))}" alt="${esc(t('about.photoAlt'))}" loading="lazy" decoding="async">`
      : artworkSVG('about-photo', 'sky');

    bio.innerHTML = tr(about.bio)
      .split(/\n\s*\n/)
      // **words** become highlighted keywords
      // [text](#section) becomes a link to that part of the page
      .map(
        (p) =>
          `<p>${esc(p)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[([^\]]+)\]\((#[\w-]+)\)/g, '<a href="$2">$1</a>')
            .replace(/\[([^\]]+)\]\(\?project=([\w-]+)\)/g, '<a href="?project=$2" data-open-project="$2">$1</a>')}</p>`
      )
      .join('');

    skills.innerHTML = about.skills
      .map(
        (s, i) => `
        <li class="skill" style="--c:${esc(s.color)}; --i:${i}">
          <span class="skill-shape shape-${esc(s.shape)}" aria-hidden="true"></span>
          <span class="skill-name">${esc(tr(s.name))}</span>
          <span class="skill-line">${esc(tr(s.line))}</span>
        </li>`
      )
      .join('');

    softwareCore.innerHTML = about.core.map((item) => `<li>${esc(tr(item))}</li>`).join('');

    software.innerHTML = about.software
      .map(
        (g) => `
        <div class="software-group">
          <h4>${esc(tr(g.group))}</h4>
          <ul class="tag-list">${g.items.map((item) => `<li>${esc(tr(item))}</li>`).join('')}</ul>
        </div>`
      )
      .join('');

    background.innerHTML = `
      ${studies.length ? `
      <ul class="studies">${studies
          .map(
            (s, i) => `
            <li class="study" style="--c:${COLORS[i % COLORS.length]}">
              <span class="study-years">${esc(tr(s.years))}</span>
              <span class="study-name">${esc(tr(s.name))}</span>
              ${tr(s.where) ? `<span class="study-where">${esc(tr(s.where))}</span>` : ''}
              ${tr(s.note) ? `<span class="study-note">${esc(tr(s.note))}</span>` : ''}
              ${s.grade ? `<span class="study-grade">${esc(tr(cvData.labels.grade))}: <strong>${esc(tr(s.grade))}</strong></span>` : ''}
              ${badgesOf(s).length ? `<span class="study-badges">${badgesOf(s).map((b) => `<span class="study-badge">${esc(b)}</span>`).join('')}</span>` : ''}
            </li>`
          )
          .join('')}</ul>` : ''}`;
  }

  render();
  onLangChange(render);
}
