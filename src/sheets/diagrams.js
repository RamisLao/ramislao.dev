import { tr } from '../i18n/index.js';
import { esc } from '../utils/dom.js';

/**
 * Small diagrams drawn with HTML, for highlights that have no screenshot.
 * They are real text, so people and AI readers can both read them.
 * Every label can be a plain string or { en, es }.
 *
 *   { diagram: 'flow', steps: [{ title, text }, …] }
 *       Boxes joined by arrows (they stack on narrow screens).
 *
 *   { diagram: 'sheet', rows: [[…], […], …], rowLabels: [label, label, label], result: { title, text } }
 *       A small spreadsheet, an arrow, and what it becomes.
 *       rowLabels describe the first rows (e.g. "Field names", "Types", "One row per asset").
 *
 *   { diagram: 'sizes', screen: [1920, 1080], base: [240, 144], scales: [{ factor: 2, label }, …], screenLabel }
 *       Windows drawn to scale in the corner of a screen.
 */

const text = (value) => esc(tr(value) ?? '');

function flow({ steps = [] }) {
  return `<ol class="dgm-flow">${steps
    .map((s) => `<li class="dgm-step"><strong>${text(s.title)}</strong>${tr(s.text) ? `<span>${text(s.text)}</span>` : ''}</li>`)
    .join('')}</ol>`;
}

function sheet({ rows = [], rowLabels = [], result }) {
  const cols = Math.max(...rows.map((r) => r.length));
  const table = `<table class="dgm-sheet"><tbody>${rows
    .map(
      (row, i) =>
        `<tr${i < rowLabels.length ? ` class="dgm-row-${i}"` : ''}><th scope="row">${i + 1}</th>${Array.from({ length: cols }, (_, c) => `<td>${text(row[c] ?? '')}</td>`).join('')}</tr>`
    )
    .join('')}</tbody></table>`;
  const legend = rowLabels.length
    ? `<ul class="dgm-legend">${rowLabels.map((l, i) => `<li class="dgm-key-${i}"><span>${i + 1}${i === rowLabels.length - 1 ? '+' : ''}</span>${text(l)}</li>`).join('')}</ul>`
    : '';
  const out = result
    ? `<div class="dgm-out"><div class="dgm-arrow" aria-hidden="true">→</div><div class="dgm-result"><strong>${text(result.title)}</strong>${tr(result.text) ? `<span>${text(result.text)}</span>` : ''}</div></div>`
    : '';
  return `<div class="dgm-sheet-wrap"><div class="dgm-sheet-scroll">${table}</div>${out}</div>${legend}`;
}

function sizes({ screen = [1920, 1080], base, scales = [], screenLabel }) {
  const [sw, sh] = screen;
  // Biggest first, so smaller windows sit on top; all anchored to the bottom-right corner
  const boxes = [...scales]
    .sort((a, b) => b.factor - a.factor)
    .map((s, i) => {
      const w = base[0] * s.factor;
      const h = base[1] * s.factor;
      return `<div class="dgm-window dgm-window-${i}" style="width:${((w / sw) * 100).toFixed(2)}%;height:${((h / sh) * 100).toFixed(2)}%"><span>${text(s.label)}<small>×${s.factor} · ${w} × ${h}</small></span></div>`;
    })
    .join('');
  const label = screenLabel ? `<span class="dgm-screen-label">${text(screenLabel)} · ${sw} × ${sh}</span>` : '';
  return `<div class="dgm-screen" style="aspect-ratio:${sw}/${sh}">${label}${boxes}</div>`;
}

const KINDS = { flow, sheet, sizes };

export function diagramHTML(visual) {
  const draw = KINDS[visual?.diagram];
  return draw ? `<div class="dgm is-${visual.diagram}">${draw(visual)}</div>` : '';
}
