import { teaching } from '../data/teaching.js';
import { t, tr, onLangChange } from '../i18n/index.js';
import { esc, yearsLabel, teachColorOf } from '../utils/dom.js';
import { openSheet } from '../components/sheet.js';
import { teachingSheet } from '../sheets/teachingSheet.js';

/**
 * Teaching list: where (first column), then what, with the years under it.
 * The list keeps the order of data/teaching.js (most relevant first), so the
 * years stay a detail instead of a leading column that reads like a timeline.
 * Each row opens the side sheet.
 */
export function initTeaching(root) {
  const list = root.querySelector('[data-teaching]');

  // Two groups: game development & tech first, then everything else in a panel that starts closed
  const GROUPS = [
    ['tech', 'teaching.groupTech'],
    ['other', 'teaching.groupOther'],
  ];

  function render() {
    const wasOpen = list.querySelector('.teach-fold')?.open; // changing the language keeps the panel as it was
    list.innerHTML = GROUPS.map(([key, label]) => {
      const items = teaching.filter((item) => (item.group || 'other') === key);
      if (!items.length) return '';
      if (key === 'other') {
        return `<details class="about-fold teach-fold"${wasOpen ? ' open' : ''}><summary><h3 class="teach-group">${esc(t(label))}</h3><span class="fold-icon" aria-hidden="true"></span></summary><div class="about-fold-body"><ul class="teach-list">${rows(items)}</ul></div></details>`;
      }
      return `<h3 class="teach-group">${esc(t(label))}</h3><ul class="teach-list">${rows(items)}</ul>`;
    }).join('');
  }

  function rows(items) {
    return items
      .map(
        (item) => `
        <li>
          <button type="button" class="teach-row" data-teach="${esc(item.id)}" style="--entry:${teachColorOf(item)}">
            <span class="teach-inst">${esc(item.institution)}</span>
            <span class="teach-main">
              <span class="teach-subject">${esc(tr(item.subject))}</span>
              <span class="teach-years">${esc(yearsLabel(item.start, item.end))}</span>
            </span>
            <span class="teach-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </button>
        </li>`
      )
      .join('');
  }

  list.addEventListener('click', (e) => {
    const row = e.target.closest('[data-teach]');
    const item = row && teaching.find((x) => x.id === row.dataset.teach);
    if (item) openSheet(teachingSheet(item));
  });

  render();
  onLangChange(render);
}
