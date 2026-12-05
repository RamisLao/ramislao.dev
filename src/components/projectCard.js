import { projectTypes, roleLabels, typeDot } from '../data/taxonomy.js';
import { t, tr } from '../i18n/index.js';
import { esc, yearsLabel, accentOf, orgName } from '../utils/dom.js';
import { artworkSVG } from './artwork.js';
import { projectFolder } from '../sheets/projectSheet.js';
import { resolveSrc } from '../sheets/parts.js';

/** Name shown on the card next to the years: the org (or "Freelance" / "Independent"). */
const cardOrg = (p) => orgName(p.org);

const VIDEO = /\.(mp4|webm)(\?.*)?$/i;

/**
 * The card image. A cover named main.jpg/png/webp also has a small copy, main-sm.jpg
 * (640 px wide, made with the image script), which phones and small cards download
 * instead. If the small copy is missing, the browser falls back to the full cover.
 */
function coverImg(p) {
  const src = resolveSrc(p.cover, projectFolder(p));
  const small = /\/main\.(jpe?g|png|webp)$/i.test(src) ? src.replace(/main\.\w+$/, 'main-sm.jpg') : '';
  if (!small) return `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`;
  const sizes = '(max-width: 700px) 300px, 400px';
  return `<img src="${esc(src)}" srcset="${esc(small)} 640w, ${esc(src)} 1600w" sizes="${sizes}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.removeAttribute('srcset')">`;
}

/** Hover preview for a card: `preview` if set, else the first looping video in `media`. */
export function previewOf(p) {
  const src = p.preview || (p.media || []).map((m) => (typeof m === 'string' ? m : m?.src || '')).find((s) => VIDEO.test(s));
  return src ? resolveSrc(src, projectFolder(p)) : '';
}

/** One project card (used by both parts of the Projects section). */
export function projectCard(p) {
  const preview = previewOf(p); // every card plays its clip on hover
  return `
    <article class="project-card" style="--entry:${accentOf(p.palette)}"${preview ? ` data-preview="${esc(preview)}"` : ''}>
      <div class="card-media">
        ${p.cover ? coverImg(p) : artworkSVG(p.id, p.palette)}
      </div>
      <div class="card-body">
        <p class="card-type">${typeDot(p.type)}${esc(tr(projectTypes[p.type]))}${p.engine ? `<span class="card-engine"> · ${esc(p.engine)}</span>` : ''}</p>
        <h3 class="card-title">
          <button type="button" class="card-button" data-project="${esc(p.id)}" aria-label="${esc(t('card.open', { title: p.title }))}">${esc(p.title)}</button>
        </h3>
        <p class="card-meta">${esc(yearsLabel(p.start, p.end))}${cardOrg(p) ? `<span class="card-studio"> · ${esc(cardOrg(p))}</span>` : ''}</p>
        <p class="card-roles">${roleLabels(p.roles).map((r) => esc(tr(r))).join(' · ')}</p>
      </div>
    </article>`;
}
