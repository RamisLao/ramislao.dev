import { tr } from '../i18n/index.js';
import { esc, yearsLabel, teachColorOf } from '../utils/dom.js';
import { section, pitchBlock, summaryBlock, factsBlock, textBlock, listBlock, linksBlock, creditsBlock, galleryHTML, mountGallery } from './parts.js';

const TEACH_FACTS = ['students', 'format', 'level', 'where', 'impact'];

/**
 * Side-sheet content for a teaching entry, in the same order as a project sheet:
 * title → pitch → my role → gallery → key facts → links → about → what I taught → highlights → collaborators
 */
export function teachingSheet(item) {
  // Plain filenames in media are looked up in the entry's own folder
  const base = `/media/teaching/${item.id}/`;
  return {
    render: () => `
      <header class="sheet-header" style="--entry:${teachColorOf(item)}">
        <p class="sheet-kicker"><span class="dot"></span>${esc(yearsLabel(item.start, item.end))}</p>
        <h2 id="sheet-title">${esc(tr(item.subject))}</h2>
        <p class="sheet-subtitle">${esc(item.institution)}</p>
        ${pitchBlock(item.pitch)}
        ${summaryBlock(item.summary)}
      </header>
      ${galleryHTML(item.media, { base }) /* only shown when the entry has media */}
      ${factsBlock(item.facts, TEACH_FACTS)}
      ${linksBlock(item.links)}
      ${section('sheet.course', textBlock(item.description))}
      ${section('sheet.topics', listBlock(item.topics))}
      ${section('sheet.teachHighlights', listBlock(item.highlights))}
      ${section('sheet.collaborators', creditsBlock(item.collaborators))}
    `,
    mount: (el) => mountGallery(el, item.media, base),
  };
}
