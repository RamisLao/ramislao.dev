/**
 * A page per project to share on LinkedIn, Slack, WhatsApp…:  /projects/<id>/
 *
 * Those sites read a page's tags without running it, so a ?project=<id> link always looks like
 * the home page to them (and LinkedIn even links to the home page instead). Each of these small
 * pages has the project's own title, text and picture, and opens its side sheet right away.
 *
 * Made on every build, for the projects listed in src/data/projects.js. The picture is the
 * project's `shareImage`, or its cover.
 */
import { runnerImport } from 'vite';

const SITE = 'https://ramislao.craftedmayhem.studio';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Plain text, cut at a whole word */
function brief(text, max = 200) {
  const plain = text.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  return plain.length <= max ? plain : `${plain.slice(0, max).replace(/[\s,;:]+\S*$/, '')}…`;
}

function page(p) {
  const text = (v) => (typeof v === 'string' ? v : v?.en || '');
  const file = p.shareImage || p.cover;
  const image = SITE + (file.startsWith('/') ? file : `/media/projects/${p.id}/${file}`);
  const title = esc(`${text(p.title)} · Ramis Lao`);
  const description = esc(brief(text(p.summary)));
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="noindex" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Ramis Lao" />
    <meta property="og:url" content="${SITE}/projects/${p.id}/" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script>location.replace('../../?project=${p.id}');</script>
  </head>
  <body>
    <a href="../../?project=${p.id}">${title}</a>
  </body>
</html>
`;
}

export function sharePages() {
  return {
    name: 'share-pages',
    apply: 'build',
    async generateBundle() {
      const { module } = await runnerImport('./src/data/projects.js');
      for (const p of module.projects) {
        this.emitFile({ type: 'asset', fileName: `projects/${p.id}/index.html`, source: page(p) });
      }
    },
  };
}
