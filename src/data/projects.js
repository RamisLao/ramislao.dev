/**
 * PROJECTS
 *
 * Each project lives in its own file:  src/data/projects/<id>.js
 *   - To edit a project, open its file.
 *   - Every file lists ALL fields. Optional ones you don't use are commented out (// …):
 *     remove the // to use them. Empty texts ('') are simply not shown.
 *   - To add one, copy projects/_template.js, rename it to the new id (e.g. my-game.js),
 *     change the id inside to match, and add it to `games` or `beyond` at the bottom of this file.
 *   - Files starting with "_" are ignored (handy for drafts).
 *
 * Every field a project file can have is listed here.
 * Every text field can be { en: '...', es: '...' }.
 *
 * ── All available fields ─────────────────────────────────────────────
 * id        unique, no spaces (also a good name for the image folder)
 * title     project name (the full one, shown in the side sheet)
 * cardTitle a shorter name for the card (optional), e.g. 'Shutterbug Skies'
 * type      a key from taxonomy.js → projectTypes
 * roles     keys from taxonomy.js → roles
 * start     first year
 * end       last year · null = ongoing ("Present") · leave out for a single year
 * palette   color set from config.js (used when there's no cover image)
 * engine    the engine or main technology, shown on the card next to the type (optional),
 *           e.g. 'Unity', 'Unreal Engine 5'
 *
 * MEDIA:  put files in this project's folder,  public/media/projects/<id>/
 *         then just write the filename, e.g. 'cover.jpg' or 'about_1.mp4'.
 *         (Full paths like '/media/projects/<id>/cover.jpg' also work.)
 *
 * cover     the card's main image (JPG, PNG, WebP or GIF), shown at 16:9
 *
 * shareImage  picture for shared links, /projects/<id>/ (optional; without it, the cover is used)
 *
 * media     the side sheet's gallery — as many items as you like, in order.
 *           The first one is shown big; the rest appear as thumbnails.
 *           All items are shown at the same height; the width follows each item's shape.
 *             '/media/projects/<id>/01.jpg'                 image (any shape, detected automatically)
 *             '/media/projects/<id>/gameplay.gif'           GIF   (any shape, detected automatically)
 *             '/media/projects/<id>/gameplay.mp4'           looping video — plays like a GIF but ~10× smaller (.mp4 / .webm)
 *             'https://www.youtube.com/watch?v=VIDEO_ID'     YouTube video        → 16:9  (youtu.be links too)
 *             'https://www.youtube.com/shorts/VIDEO_ID'      YouTube Short        → 9:16
 *             'https://www.instagram.com/p/POST_ID/'         Instagram post       → 4:5
 *             'https://www.instagram.com/reel/REEL_ID/'      Instagram reel       → 9:16
 *           In the project files each item is written as an object, with a caption:
 *             { src: 'screenshot_1.png', caption: { en: 'The main menu', es: 'El menú principal' } }
 *           caption = short text shown under the item (in the sheet and in fullscreen); empty = hidden.
 *           Optional extras in the same object:
 *             ratio: '1:1'                                   force a shape (e.g. a square Instagram post)
 *             alt: { en: '…', es: '…' }                      description for screen readers
 *           If media is empty, the sheet shows the cover (or the generated illustration).
 *
 * org         who / how you made it (optional). Shown on the card and as a badge in the sheet:
 *               'freelance'                                                → "Freelance"
 *               'independent'                                              → "Independent / Independiente"
 *               { name: 'Crafted Mayhem', url: '…', type: 'studio' }       → "Studio / Estudio: Crafted Mayhem"
 *             type (sets the word and the icon):
 *               studio      Studio / Estudio
 *               startup     Startup / Startup
 *               company     Company / Empresa
 *               collective  Collective / Colectivo
 *               (no type)   just the name
 *             label (optional): false → hide the word · { en: 'Agency', es: 'Agencia' } → your own word
 * client      who it was for (optional): 'Kambio'   or   { name: 'Kambio', url: 'https://…' }
 *             org + client together = client work: done at that org
 *             (e.g. Crafted Mayhem + Kambio), or as a freelancer ('freelance' + client).
 * steam       Steam store page link (optional) → "View on Steam" button
 * wishlist    true while the game isn't out yet (optional) → the button says "Wishlist on Steam"
 * itch        itch.io page link (optional)     → "View on itch.io" button
 * links       any other buttons: [{ label: { en, es }, url: 'https://...' }]
 * pitch       ONE sentence (≈25 words max) shown under the title: what the project is.
 *             No need to describe your role: the role chips right above already do.
 *             Many visitors only read this, so make it count.
 * facts       key facts as small tiles below the media (all optional, skip any you don't want).
 *             They must go INSIDE facts: { … } to show up:
 *               facts: { team: …, platform: …, format: …, status: …, impact: … }
 *             each value is text or { en, es }. "impact" (numbers, results) gets a full row.
 *             "format" also shows on the card, so all formats follow one rule: two parts,
 *             what it is · its key trait, each starting with a capital letter
 *             (e.g. 'Tower defense · Deck-building'). Don't repeat the type or the engine,
 *             which the card already shows, and keep it short enough for one line.
 *
 * whatIDid    list of things you did — things you built or made, but also things like
 *             "Managed a team of 5" (shown as "What I did / Lo que hice").
 *             Wrap keywords in **double asterisks** to make them bold:
 *               { en: 'The **Node.js backend**', es: 'El **backend en Node.js**' }
 *             One or two per point is enough.
 * tech        technologies / platforms used, shown as chips (optional):
 *               ['Unity', 'Blender', 'p5.js', 'Node.js']
 *
 * Longer texts (always visible in the sheet):
 * description paragraph(s) about the project; separate paragraphs with a blank line (\n\n).
 * highlights  "Highlights / Lo más destacado": the key moments of the project, as short points
 *             on a line. Each one has a type, which sets its label and marker:
 *               type: 'challenge'  "Challenge / Reto"              what was hard          (dark square, !)
 *               type: 'decision'   "Key decision / Decisión clave" a choice you made, and why (violet, fork)
 *               type: 'result'     "Result / Resultado"            what came out of it     (aqua, check)
 *               highlights: [
 *                 { type: 'challenge', title: { en: '…', es: '…' }, text: { en: '…', es: '…' } },
 *                 { type: 'decision',  title: { en: '…', es: '…' }, text: { en: '…', es: '…' } },
 *                 { type: 'result',    title: { en: '…', es: '…' }, text: { en: '…', es: '…' } },
 *               ]
 *             They show in the order you write them. title is optional (2–4 words works best);
 *             keep each text to one or two sentences.
 *
 * code        a short code example, shown as written in a monospace box after the description
 *             (optional; for tools and systems). A plain string, or { en, es } if the comments differ.
 *             Keep it under ~15 lines so it reads on a phone.
 *
 * Sheet order: … what I did → about the project → code example → highlights → tools & tech → credits
 * credits     people involved:
 *               [{ name: 'Ana López', role: { en: 'Composer', es: 'Composición' }, url: 'https://…' }]
 *               (url is optional; the name becomes a link)
 * ─────────────────────────────────────────────────────────────────────
 */

/**
 * The Projects section has two parts, each shown in the order written here:
 *   games   "Games & Tools": games, game tools, and interactive work made with game engines
 *   beyond  "Beyond Games": everything else
 * A project that isn't in either list is not shown.
 */
export const games = [
  'party-demon',
  'shutterbug-skies',
  'hyperbeard',
  'luna',
  'noys-save',
  'noys-comms',
  'extraction',
  'gummy-clash',
  'buriti',
  'kambio',
  'marakana-sports',
  'catalyst',
];

export const beyond = [
  'the-room-holds-time',
  'yanga-casting',
  // Hidden to keep the focus on games (remove the // to bring them back):
  // 'nectoma-community', // its best parts are in Teaching → Nectoma
  // 'simplifai',
  // 'nectoma-branding',
];

// ── Loading (no need to edit below) ──────────────────────────────────
const files = import.meta.glob(['./projects/*.js', '!./projects/_*.js'], { eager: true, import: 'default' });
const byId = Object.fromEntries(Object.values(files).map((p) => [p.id, p]));

const pick = (ids, list) =>
  ids
    .map((id) => {
      if (!byId[id]) console.warn(`projects.js → ${list}: no project file with id "${id}"`);
      return byId[id];
    })
    .filter(Boolean);

export const gameProjects = pick(games, 'games');
export const beyondProjects = pick(beyond, 'beyond');
export const projects = [...gameProjects, ...beyondProjects];
