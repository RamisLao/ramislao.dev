/**
 * The site's texts as plain HTML, for readers that don't run JavaScript: most AI tools, and
 * anyone who has it turned off. The site writes its texts with JavaScript, so without this
 * they would only get the titles.
 *
 * share-pages.mjs uses it on every build: projectText() goes in /projects/<id>/ and homeTexts()
 * in the home page. Everything comes from src/data, in English, so there's nothing to keep up to date.
 */
import { gameProjects, beyondProjects } from '../src/data/projects.js';
import { projectTypes, roleLabels } from '../src/data/taxonomy.js';
import { about } from '../src/data/about.js';
import { teaching } from '../src/data/teaching.js';
import { cv } from '../cv/data.js';
import { site } from '../src/config.js';
import { t, tr } from '../src/i18n/index.js';
import { esc, yearsLabel, orgOf, orgName, orgLabel, orgInfo } from '../src/utils/dom.js';

export { projects } from '../src/data/projects.js';

const SITE = 'https://ramislao.craftedmayhem.studio';

// ---------- Small pieces ----------

const link = (url, text) => `<a href="${esc(url)}">${esc(text)}</a>`;
const projectUrl = (id) => `${SITE}/projects/${id}/`;
const named = ({ name, url }) => (url ? link(url, name) : esc(name));
const roleNames = (p) => roleLabels(p.roles).map(tr).join(', ');

/** Blocks one after another, skipping the empty ones */
const join = (...blocks) => blocks.flat().filter(Boolean).join('\n');

/** A title and its content; nothing when there's no content */
const part = (tag, title, content) => (content ? `<${tag}>${esc(title)}</${tag}>\n${content}` : '');

const bullets = (items) => (items.length ? `<ul>\n${items.map((item) => `<li>${item}</li>`).join('\n')}\n</ul>` : '');

/** **words** → bold · [text](?project=id) and [text](#section) → links */
const rich = (text) =>
  esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(\?project=([\w-]+)\)/g, (_, label, id) => `<a href="${projectUrl(id)}">${label}</a>`)
    .replace(/\[([^\]]+)\]\((#[\w-]+)\)/g, `<a href="${SITE}/$2">$1</a>`);

const paragraphs = (field) =>
  tr(field)
    .split(/\n\s*\n/)
    .filter((text) => text.trim())
    .map((text) => `<p>${rich(text)}</p>`)
    .join('\n');

const richList = (items = []) => bullets(items.map(tr).filter(Boolean).map(rich));

const codeText = (code) => (tr(code) ? `<pre><code>${esc(tr(code).replace(/^\n+|\s+$/g, ''))}</code></pre>` : '');

const factList = (facts = {}) =>
  bullets(
    Object.keys(facts)
      .filter((key) => tr(facts[key]))
      .map((key) => `<strong>${esc(t(`facts.${key}`))}:</strong> ${esc(tr(facts[key]))}`)
  );

const people = (list = []) =>
  bullets(list.filter((c) => c?.name).map((c) => `${named(c)}${tr(c.role) ? `: ${esc(tr(c.role))}` : ''}`));

/** Pictures and videos as links with their caption and description (never <img>, so nothing downloads) */
const pictures = (media = [], folder) =>
  bullets(
    media
      .filter((m) => tr(m?.caption) || tr(m?.alt))
      .map((m) => {
        const src = /^https?:/.test(m.src) ? m.src : SITE + (m.src.startsWith('/') ? m.src : `${folder}${m.src}`);
        const [caption, alt] = [tr(m.caption), tr(m.alt)];
        return `${link(src, caption || alt)}${caption && alt ? ` (${esc(alt)})` : ''}`;
      })
  );

// ---------- Diagrams (src/sheets/diagrams.js) ----------

const cell = (c) => esc(tr(c && typeof c === 'object' && 'v' in c ? c.v : c));
const table = (rows, head = []) =>
  `<table>\n${head.length ? `<tr>${head.map((h) => `<th>${cell(h)}</th>`).join('')}</tr>\n` : ''}${rows
    .map((row) => `<tr>${row.map((c) => `<td>${cell(c)}</td>`).join('')}</tr>`)
    .join('\n')}\n</table>`;
const pair = (title, text) => [tr(title), tr(text)].filter(Boolean).map(esc).join(': ');

const DIAGRAMS = {
  flow: ({ steps }) => `<ol>\n${steps.map((s) => `<li>${pair(s.title, s.text)}</li>`).join('\n')}\n</ol>`,
  // Each row starts with its label (the last label is for all the rows left)
  sheet: ({ rows, rowLabels = [], result }) =>
    join(
      table(rows.map((row, i) => [rowLabels[Math.min(i, rowLabels.length - 1)] ?? i + 1, ...row])),
      result && `<p>→ ${pair(result.title, result.text)}</p>`
    ),
  sizes: ({ screen: [w, h], base, scales, screenLabel }) =>
    bullets([
      `${esc(tr(screenLabel))} · ${w} × ${h}`,
      ...scales.map((s) => `${esc(tr(s.label))} ×${s.factor} · ${base[0] * s.factor} × ${base[1] * s.factor}`),
    ]),
  table: ({ head, rows }) => table(rows, head),
  grid: ({ grids, legend = [], note }) =>
    join(
      grids.map((g) => join(tr(g.label) && `<p>${esc(tr(g.label))}</p>`, `<pre>${esc(g.rows.map((r) => r.trim()).join('\n'))}</pre>`)),
      bullets(legend.map((l) => pair(l.code, l.label))),
      tr(note) && `<p>${esc(tr(note))}</p>`
    ),
};

/** What goes under a highlight: a diagram, code, or pictures */
function visual(v, folder) {
  if (!v) return '';
  if (v.src) return pictures([v], folder);
  const content = v.diagram ? DIAGRAMS[v.diagram]?.(v) : v.code ? codeText(v.code) : pictures(v.shots, folder);
  return join(content, tr(v.caption) && `<p>${esc(tr(v.caption))}</p>`);
}

// ---------- Pages ----------

/** Everything in a project's side sheet, in the same order. The captions of its gallery go last. */
export function projectText(p) {
  const folder = `/media/projects/${p.id}/`;
  const org = orgName(p.org);
  const client = orgInfo(p.client);
  return join(
    `<p>${link(`${SITE}/`, t('meta.title'))}</p>`,
    `<h1>${esc(p.title)}</h1>`,
    `<p>${esc([tr(projectTypes[p.type]), p.engine, yearsLabel(p.start, p.end)].filter(Boolean).join(' · '))}</p>`,
    org && `<p>${orgLabel(p.org) ? `${esc(orgLabel(p.org))}: ` : ''}${named({ name: org, url: orgOf(p.org).url })}</p>`,
    client.name && `<p>${esc(t('sheet.client'))}: ${named(client)}</p>`,
    paragraphs(p.pitch),
    part('h2', t('sheet.summary'), join(`<p>${esc(roleNames(p))}</p>`, paragraphs(p.summary))),
    factList(p.facts),
    bullets([
      ...(p.steam ? [link(p.steam, t(p.wishlist ? 'store.steamWishlist' : 'store.steam'))] : []),
      ...(p.itch ? [link(p.itch, t('store.itch'))] : []),
      ...(p.links || []).map((l) => link(l.url, tr(l.label))),
    ]),
    part('h2', t('sheet.whatIDid'), richList(p.whatIDid)),
    part(
      'h2',
      t('sheet.highlights'),
      join(
        (p.highlights || [])
          .filter((h) => tr(h.title) || tr(h.text))
          .map((h) => join(`<h3>${pair(t(`highlight.${h.type || 'decision'}`), h.title)}</h3>`, paragraphs(h.text), visual(h.visual, folder)))
      )
    ),
    part('h2', t('sheet.code'), codeText(p.code)),
    part('h2', t('sheet.description'), paragraphs(p.description)),
    part('h2', t('sheet.tech'), p.tech?.length ? `<p>${esc(p.tech.map(tr).join(', '))}</p>` : ''),
    part('h2', t('sheet.credits'), people(p.credits)),
    part('h2', 'Gallery', pictures(p.media, folder))
  );
}

/**
 * The home page's texts, by the place in index.html each one goes in: the empty elements that the site
 * fills with JavaScript. Projects have a short version here, with a link to their full text.
 */
export function homeTexts() {
  const line = (text) => `<span class="plain-text">${esc(text)}</span>`;
  const items = (...list) => list.map((item) => `<li class="plain-text">${item}</li>`).join('\n');
  const block = (...content) => `<div class="plain-text">\n${join(...content)}\n</div>`;

  const project = (p) =>
    join(
      `<h3>${link(projectUrl(p.id), p.title)}</h3>`,
      `<p>${esc([tr(projectTypes[p.type]), p.engine, tr(p.facts?.format), yearsLabel(p.start, p.end), orgName(p.org)].filter(Boolean).join(' · '))}</p>`,
      paragraphs(p.pitch),
      `<p>${esc(t('sheet.summary'))} (${esc(roleNames(p))}): ${rich(tr(p.summary))}</p>`
    );

  // Same studies and order as in About (src/sections/about.js)
  const studies = [...(cv.education || []), ...(cv.courses || [])]
    .filter((s) => s.site)
    .sort((a, b) => !!b.siteFirst - !!a.siteFirst || parseInt(tr(b.years)) - parseInt(tr(a.years)));
  const study = (s) =>
    [
      `<strong>${esc(tr(s.name))}</strong>`,
      ...[tr(s.where), tr(s.years), tr(s.note), s.grade && `${tr(cv.labels.grade)}: ${tr(s.grade)}`, ...[].concat(s.badge || []).map(tr)].filter(Boolean).map(esc),
    ].join(' · ');

  const course = (c) =>
    join(
      `<h4>${esc(c.institution)}: ${esc(tr(c.subject))} (${esc(yearsLabel(c.start, c.end))})</h4>`,
      paragraphs(c.pitch),
      tr(c.summary) && `<p>${esc(t('sheet.summary'))}: ${rich(tr(c.summary))}</p>`,
      factList(c.facts),
      pictures(c.media, `/media/teaching/${c.id}/`),
      paragraphs(c.description),
      part('h5', t('sheet.topics'), richList(c.topics)),
      part('h5', t('sheet.teachHighlights'), richList(c.highlights)),
      part('h5', t('sheet.collaborators'), people(c.collaborators)),
      bullets((c.links || []).filter((l) => l.url || l.project).map((l) => link(l.url || projectUrl(l.project), tr(l.label))))
    );
  const taught = (group) => teaching.filter((c) => (c.group || 'other') === group);

  return {
    'data-hero-roles': line(t('hero.roles').join(' · ')),
    'data-i18n="projects.gamesIntro"': line(t('projects.gamesIntro')),
    'data-grid="games"': block(gameProjects.map(project)),
    'data-i18n="projects.beyondIntro"': line(t('projects.beyondIntro')),
    'data-grid="beyond"': block(beyondProjects.map(project)),

    'data-about-bio': block(paragraphs(about.bio)),
    'data-skills': items(...about.skills.map((s) => `<strong>${esc(tr(s.name))}:</strong> ${esc(tr(s.line))}`)),
    'data-software-core': items(esc(about.core.map(tr).join(', '))),
    'data-software': block(bullets(about.software.map((g) => `<strong>${esc(tr(g.group))}:</strong> ${esc(g.items.map(tr).join(', '))}`))),
    'data-background': block(bullets(studies.map(study))),

    'data-i18n="teaching.intro"': line(t('teaching.intro')),
    // "Other teaching" starts closed on the site, so here each one is a single line
    'data-teaching': block(
      part('h3', t('teaching.groupTech'), join(taught('tech').map(course))),
      part('h3', t('teaching.groupOther'), bullets(taught('other').map((c) => `${esc(c.institution)}: ${esc(tr(c.subject))} (${esc(yearsLabel(c.start, c.end))}). ${rich(tr(c.pitch))}`)))
    ),

    'data-i18n="contact.intro"': line(t('contact.intro')),
    'data-i18n="contact.availability"': line(t('contact.availability')),
    'data-contact-direct': items(
      // Written with [at] so the programs that collect addresses for spam don't find it
      `${esc(t('contact.emailLabel'))}: ${esc(site.email.replace('@', ' [at] '))}`,
      ...(site.linkedin ? [link(site.linkedin, 'LinkedIn')] : []),
      ...(site.github ? [link(site.github, 'GitHub')] : []),
      ...(about.showCV === false ? [] : [link(`${SITE}/files/${tr(about.cv)}`, t('contact.cv'))])
    ),
  };
}

// ---------- Check ----------

// Fields that aren't texts people read, or that are written in another way (a year, a file, a link…)
const NOT_TEXT = ['id', 'type', 'roles', 'palette', 'cardTitle', 'cover', 'preview', 'shareImage', 'steam', 'itch', 'src', 'url', 'ratio', 'diagram', 'tone'];

/** Texts in a project's file that its plain page doesn't have, so a new kind of field can't be forgotten */
export function missingTexts(p, html) {
  const bare = (text) => text.replace(/\*\*|\s+/g, '');
  const page = bare(html.replace(/<[^>]+>/g, '')); // both sides are escaped, so they can be compared as they are
  const missing = [];
  const look = (value, key) => {
    if (value == null || NOT_TEXT.includes(key)) return;
    if (typeof value === 'string' || (typeof value === 'object' && 'en' in value)) {
      if (!page.includes(bare(esc(tr(value))))) missing.push(tr(value));
    } else if (typeof value === 'object') {
      Object.entries(value).forEach(([k, v]) => look(v, Array.isArray(value) ? key : k));
    }
  };
  look(p);
  return missing;
}
