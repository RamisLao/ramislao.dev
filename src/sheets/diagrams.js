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
 *
 *   { diagram: 'table', head: [label, …], rows: [[cell, …], …], mono: true }
 *       A plain table. A cell can be a label, or { v: label, tone: 'keep' | 'add' | 'drop' } to color it.
 *       The first column labels each row (bold); mono: true shows it in the code font, for types or identifiers.
 *
 *   { diagram: 'grid', codes: true, grids: [{ label, rows: ['e0 s1 b4 …', …], from: 0 }, …], legend: [{ code, label }], note }
 *       Tile maps from a level spreadsheet. Each cell is a type letter and a height (b4 = type b, height 4);
 *       higher tiles are drawn darker. With `from`, cells equal to that grid fade out, so only the changes stand out.
 *       `codes` prints each cell's code; without it the codes are still in the page, just hidden from view.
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

const TONES = ['keep', 'add', 'drop'];

function cell(c, tag) {
  const toned = c && typeof c === 'object' && 'v' in c;
  const tone = toned && TONES.includes(c.tone) ? ` class="dgm-${c.tone}"` : '';
  return `<${tag}${tone}>${text(toned ? c.v : c)}</${tag}>`;
}

function table({ head = [], rows = [], mono = false }) {
  const thead = head.length ? `<thead><tr>${head.map((h) => cell(h, 'th')).join('')}</tr></thead>` : '';
  const tbody = `<tbody>${rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('')}</tbody>`;
  return `<div class="dgm-table-scroll"><table class="dgm-table${mono ? ' is-mono' : ''}">${thead}${tbody}</table></div>`;
}

function tile(code, same) {
  const m = /^([a-z])(\d)$/.exec(code ?? '');
  const type = m ? m[1] : 'e';
  const h = m ? Number(m[2]) : 0;
  return `<span class="dgm-tile dgm-t-${type}${same ? ' is-same' : ''}" style="--h:${h}">${esc(code ?? '')}</span>`;
}

function grid({ grids = [], legend = [], note, codes = false }) {
  const parsed = grids.map((g) => g.rows.map((r) => r.trim().split(/\s+/)));
  const maps = grids
    .map((g, i) => {
      const base = Number.isInteger(g.from) ? parsed[g.from] : null;
      const cols = Math.max(...parsed[i].map((r) => r.length));
      const cells = parsed[i].flatMap((row, r) => row.map((c, k) => tile(c, base && base[r]?.[k] === c))).join('');
      const map = `<figure class="dgm-map"><div class="dgm-tiles" style="--cols:${cols}">${cells}</div>${tr(g.label) ? `<figcaption>${text(g.label)}</figcaption>` : ''}</figure>`;
      return i ? `<div class="dgm-arrow" aria-hidden="true">→</div>${map}` : map;
    })
    .join('');
  const keys = legend.length
    ? `<ul class="dgm-tile-legend">${legend.map((l) => `<li><span class="dgm-tile dgm-t-${esc(l.code)}" style="--h:1">${esc(l.code)}</span>${text(l.label)}</li>`).join('')}</ul>`
    : '';
  const foot = tr(note) ? `<p class="dgm-note">${text(note)}</p>` : '';
  return `<div class="dgm-maps${codes ? ' show-codes' : ''}">${maps}</div>${keys}${foot}`;
}

const KINDS = { flow, sheet, sizes, table, grid };

export function diagramHTML(visual) {
  const draw = KINDS[visual?.diagram];
  return draw ? `<div class="dgm is-${visual.diagram}">${draw(visual)}</div>` : '';
}
