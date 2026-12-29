export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'new-project',                           // = this file's name, no spaces
  title: 'New project',
  // cardTitle: 'New project',               // shorter name for the card (optional); the sheet shows the full title
  type: 'videogame',                           // a key from taxonomy.js → projectTypes
  roles: ['programmer'],                       // keys from taxonomy.js → roles
  start: 2026,
  // end: 2027,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'pop',                              // colors from config.js, used when there's no cover
  // engine: 'Unity',                         // engine or main technology, shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  // cover: 'main.jpg',                        // card image, 16:9
  //   A 640 px copy named main-sm.jpg next to it is what phones download (without it, they get main.jpg).
  // preview: 'clip.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  //   After adding files, run `npm run thumbs`: it makes the small <name>-thumb.jpg shown in the thumbnail strip.
  media: [
    // { src: 'screenshot_1.png', caption: { en: '', es: '' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  // org: { name: '…', url: 'https://…', type: 'studio' }, // who/how you made it · type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    // { label: { en: '…', es: '…' }, url: 'https://…' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: '',
    es: '',
  },
  // summary: "My role" in 1–2 sentences, ~35 words, shown under the pitch. Many reviewers only read this,
  // so name your strongest work. **bold** works.
  summary: {
    en: '',
    es: '',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '', es: '' },
    platform: { en: '', es: '' },
    format: { en: '', es: '' },
    status: { en: '', es: '' },
    impact: { en: '', es: '' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: '',
    es: '',
  },
  // type: 'challenge' · 'decision' · 'result' (see parts.js)
  // Optional visual under a highlight's text, with an optional caption: { en, es }:
  //   visual: { src: 'clip.mp4' or 'shot.png', alt: { en, es } }
  //   visual: { shots: [{ src, alt, caption }], ratio: '5:3' }   images side by side, which open in full screen
  //   visual: { code: '…' }                       a short code excerpt
  //   visual: { diagram: 'flow' | 'sheet' | 'sizes', … }   see src/sheets/diagrams.js
  highlights: [
    { type: 'challenge', title: { en: '', es: '' }, text: { en: '', es: '' } },
    { type: 'decision', title: { en: '', es: '' }, text: { en: '', es: '' } },
    { type: 'result', title: { en: '', es: '' }, text: { en: '', es: '' } },
  ],
  whatIDid: [
    { en: '', es: '' },
  ],
  tech: [],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    // { name: '…', role: { en: '…', es: '…' }, url: 'https://…' },  (url is optional)
  ],
};
