/**
 * A page per project to share on LinkedIn, Slack, WhatsApp…:  /projects/<id>/
 *
 * Those sites read a page's tags without running it, so a ?project=<id> link always looks like
 * the home page to them (and LinkedIn even links to the home page instead). Each of these small
 * pages has the project's own title, text and picture, and opens its side sheet right away.
 *
 * Most AI tools don't run the page either, so each one also has the project's full text, and the
 * home page has a plain version of its own (plain-text.mjs). Visitors never see these: with JavaScript,
 * the text is hidden before anything is drawn.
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

function page(p, fullText) {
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
    <style>
      html { background: #fbf4ee; }
      body { max-width: 44rem; margin: 2rem auto; padding: 0 1.25rem; font: 1rem/1.6 system-ui, sans-serif; color: #2a1122; }
      .js body { display: none; }
      pre, table { display: block; overflow-x: auto; }
      th, td { padding: 0 1rem 0 0; text-align: left; vertical-align: top; }
    </style>
    <script>
      // Hidden while the project opens; if that takes long, the text is there to read meanwhile
      document.documentElement.classList.add('js');
      setTimeout(() => document.documentElement.classList.remove('js'), 3000);
      location.replace('../../?project=${p.id}');
    </script>
  </head>
  <body>
    <main>
${fullText}
    </main>
  </body>
</html>
`;
}

/** Where the home page's plain text goes (index.html) */
const HOME_SPOT = '<!-- plain text -->';

export function sharePages() {
  let loaded;
  const plainText = async () => (await (loaded ??= runnerImport('./scripts/plain-text.mjs'))).module;

  return {
    name: 'share-pages',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { path }) {
        if (path !== '/index.html') return html;
        if (!html.includes(HOME_SPOT)) throw new Error(`index.html is missing ${HOME_SPOT}`);
        const text = (await plainText()).homeText();
        // Hidden from the start so it's never drawn, then removed so the page is the same as without it
        return html.replace(
          HOME_SPOT,
          () => `<style>.js .plain-text { display: none; } .plain-text > * { margin-block: 1rem; }</style>
<script>document.documentElement.classList.add('js');</script>
<article class="plain-text container">
${text}
</article>
<script>document.querySelector('.plain-text').remove();</script>`
        );
      },
    },
    async generateBundle() {
      const { projects, projectText, missingTexts } = await plainText();
      for (const p of projects) {
        const text = projectText(p);
        for (const missing of missingTexts(p, text)) this.warn(`projects/${p.id}: not in its plain page (scripts/plain-text.mjs): "${missing.slice(0, 80)}"`);
        this.emitFile({ type: 'asset', fileName: `projects/${p.id}/index.html`, source: page(p, text) });
      }
    },
  };
}
