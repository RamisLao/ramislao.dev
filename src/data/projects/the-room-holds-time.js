export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'the-room-holds-time',                   // = this file's name, no spaces
  title: 'The Room Holds Time',
  type: 'other',                               // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'graphicDesigner'],           // keys from taxonomy.js → roles
  start: 2025,
  // end: 2026,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'secondary',                          // colors from config.js, used when there's no cover

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg', // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'live.mp4', caption: { en: 'Catchpenny Ensemble playing from the video score at Splendor Amsterdam', es: 'Catchpenny Ensemble tocando con la partitura en video en Splendor Ámsterdam' } },
    { src: 'notes.mp4', caption: { en: 'Notes turn orange as they cross the playing line, one row each for flute, clarinet and double bass', es: 'Las notas se vuelven naranjas al cruzar la línea de ejecución, una fila para flauta, clarinete y contrabajo' } },
    { src: 'eyes_open.mp4', caption: { en: 'The baby wakes up: a white ellipse opens like eyes over the starry sky of a nap', es: 'El bebé despierta: una elipse blanca se abre como unos ojos sobre el cielo estrellado de la siesta' } },
    { src: 'free_section.mp4', caption: { en: 'A nappy change begins: the textured background marks a free section, played without a strict score', es: 'Empieza un cambio de pañal: el fondo texturizado marca una sección libre, que se toca sin una partitura estricta' } },
    { src: 'sleep.mp4', caption: { en: 'Sleep: long, slow notes over a starry sky', es: 'El sueño: notas largas y lentas sobre un cielo estrellado' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://www.craftedmayhem.studio/', type: 'studio' },                           // or { name, url, type: studio · startup · company · collective }
  client: 'Jimena Maldonado',                  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'Watch the full performance', es: 'Ver la interpretación completa' }, url: 'https://youtu.be/mbVAtLoXAUk' },
    { label: { en: 'The piece on Jimena’s website', es: 'La pieza en el sitio de Jimena' }, url: 'https://www.jimenamaldonado.com/works/the-room-holds-time/' },
    { label: { en: 'How Jimena composed it', es: 'Cómo la compuso Jimena' }, url: 'https://www.jimenamaldonado.com/research/the-room-holds-time/' },
    { label: { en: 'View the code on GitHub', es: 'Ver el código en GitHub' }, url: 'https://github.com/RamisLao/The_Room_Holds_Time' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A video score for a piece of music about caring for a baby: notes fly across the screen like in a rhythm game, cueing the musicians as they play live.',
    es: 'Una partitura en video para una pieza musical sobre cuidar a un bebé: las notas cruzan la pantalla como en un juego de ritmo y le marcan a lxs músicxs cuándo tocar en vivo.',
  },
  summary: {
    en: 'I designed the **visuals** and built the **video score** in **p5.js**. It turns the piece’s **MIDI files** into notes that reach a **playing line** at the exact moment to play, over backgrounds that follow the baby’s day.',
    es: 'Diseñé los **visuales** y programé la **partitura en video** en **p5.js**. Convierte los **archivos MIDI** de la pieza en notas que llegan a una **línea de ejecución** en el momento exacto de tocarlas, sobre fondos que siguen el día del bebé.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '2 people', es: '2 personas' },
    platform: { en: 'Projection', es: 'Proyección' },
    format: { en: 'Video score · Live music', es: 'Partitura en video · Música en vivo' },
    status: { en: 'Premiered October 17, 2025', es: 'Estrenada el 17 de octubre de 2025' },
    impact: { en: 'Played live by Catchpenny Ensemble at Splendor Amsterdam', es: 'Interpretada en vivo por Catchpenny Ensemble en Splendor Ámsterdam' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Jimena Maldonado is a Mexican composer. The Room Holds Time turns an average day of caring for her baby, built from months of tracking feeds, naps and diaper changes, into 11 minutes of music for flute, clarinet, double bass, piano and percussion. She asked me for a video score: an animation projected behind the ensemble that tells the musicians when to play.\n\nCatchpenny Ensemble premiered it at Splendor Amsterdam on October 17, 2025. Jimena’s website has more about the piece and how she composed it.',
    es: 'Jimena Maldonado es una compositora mexicana. The Room Holds Time convierte un día promedio de cuidar a su bebé, construido a partir de meses de registrar tomas, siestas y cambios de pañal, en 11 minutos de música para flauta, clarinete, contrabajo, piano y percusión. Me pidió una partitura en video: una animación proyectada detrás del ensamble que le indica a lxs músicxs cuándo tocar.\n\nCatchpenny Ensemble la estrenó en Splendor Ámsterdam el 17 de octubre de 2025. El sitio de Jimena tiene más información sobre la pieza y sobre cómo la compuso.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'A rhythm game for musicians', es: 'Un juego de ritmo para músicxs' },
      text: {
        en: 'Each row is an instrument: flute, clarinet and double bass, from top to bottom. Notes travel from right to left and are played the moment they touch the white playing line, where they turn orange; their length shows how long to hold them. The green planet on the right pulses with the tempo, so piano and percussion can follow it.',
        es: 'Cada fila es un instrumento: flauta, clarinete y contrabajo, de arriba abajo. Las notas viajan de derecha a izquierda y se tocan en el momento en que tocan la línea blanca de ejecución, donde se vuelven naranjas; su largo indica cuánto sostenerlas. El planeta verde de la derecha pulsa con el tempo, para que el piano y la percusión puedan seguirlo.',
      },
      visual: {
        src: 'notes.mp4',
        caption: { en: 'Every note reaches the line at the exact moment to play it', es: 'Cada nota llega a la línea en el momento exacto de tocarla' },
      },
    },
    {
      type: 'decision',
      title: { en: 'From MIDI to the screen', es: 'Del MIDI a la pantalla' },
      text: {
        en: 'Animating 11 minutes of notes by hand would have taken far too long and could never be exact. My p5.js code converts the piece’s MIDI files into JSON with the start and end of every note, then draws each one in the right place and with the right length.',
        es: 'Animar a mano 11 minutos de notas habría tomado demasiado tiempo y nunca habría sido exacto. Mi código en p5.js convierte los archivos MIDI de la pieza en un JSON con el inicio y el fin de cada nota, y luego dibuja cada una en el lugar correcto y con el largo correcto.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'MIDI', es: 'MIDI' }, text: { en: 'One file per instrument, from the score', es: 'Un archivo por instrumento, a partir de la partitura' } },
          { title: { en: 'JSON', es: 'JSON' }, text: { en: 'The start and end of every note', es: 'El inicio y el fin de cada nota' } },
          { title: { en: 'p5.js', es: 'p5.js' }, text: { en: 'Draws each note in its row, with its length', es: 'Dibuja cada nota en su fila, con su largo' } },
          { title: { en: 'Video', es: 'Video' }, text: { en: 'Recorded in 4K and projected live', es: 'Grabado en 4K y proyectado en vivo' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Backgrounds that tell the baby’s day', es: 'Fondos que cuentan el día del bebé' },
      text: {
        en: 'A starry sky is the baby sleeping, and a white ellipse opening is the baby’s eyes after a nap. Textured backgrounds are nappy changes, free sections where the musicians play without a strict score. Navy is the baby feeding and awake.',
        es: 'Un cielo estrellado es el bebé durmiendo, y una elipse blanca que se abre son sus ojos al despertar de la siesta. Los fondos texturizados son los cambios de pañal, secciones libres en las que lxs músicxs tocan sin una partitura estricta. El azul marino es el bebé comiendo y despierto.',
      },
      visual: {
        src: 'eyes_open.mp4',
        caption: { en: 'The baby’s eyes opening after a nap', es: 'Los ojos del bebé abriéndose después de la siesta' },
      },
    },
    {
      type: 'decision',
      title: { en: 'A timer that doesn’t keep time', es: 'Un cronómetro que no lleva el tiempo' },
      text: {
        en: 'The timer at the top tells the musicians where they are in the piece, but on purpose it doesn’t march with the tempo. The mismatch adds some confusion, a way of talking about how hard it is to care for a child.',
        es: 'El cronómetro de arriba le indica a lxs músicxs en qué parte de la pieza están, pero a propósito no avanza al ritmo del tempo. El desfase agrega algo de confusión, una forma de hablar de lo difícil que es cuidar a una criatura.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Glitches at 4K', es: 'Glitches en 4K' },
      text: {
        en: 'The animation needed a very high resolution (at least 4K) to be projected large behind the musicians. At that resolution, a few glitches appeared when recording it to video, so I recorded it several times and assembled the final video from the parts of each take that looked flawless.',
        es: 'La animación necesitaba una resolución muy alta (al menos 4K) para proyectarse en gran tamaño detrás de lxs músicxs. A esa resolución aparecían algunos glitches al grabarla en video, así que la grabé varias veces y armé el video final con los fragmentos de cada grabación que se veían impecables.',
      },
    },
  ],
  whatIDid: [
    { en: 'Analyzed the **music** to understand the piece’s structure', es: 'Analicé la **música** para comprender la estructura de la pieza' },
    { en: 'Designed the **visual language**: a row per instrument, the **playing line**, the **pulsing planet** and a background for each part of the baby’s day', es: 'Diseñé el **lenguaje visual**: una fila por instrumento, la **línea de ejecución**, el **planeta que pulsa** y un fondo para cada parte del día del bebé' },
    { en: 'Built the **MIDI-to-JSON** conversion and the **p5.js** animation that draws every note from it', es: 'Programé la conversión de **MIDI a JSON** y la animación en **p5.js** que dibuja cada nota a partir de ella' },
    { en: 'A **rehearsal version** with a MIDI rendering of the score, for the musicians and for my own work', es: 'Una **versión de ensayo** con una interpretación MIDI de la partitura, para lxs músicxs y para mi propio trabajo' },
    { en: 'The **4K final video**, projected behind the ensemble', es: 'El **video final en 4K**, proyectado detrás del ensamble' },
  ],
  tech: ['p5.js', 'JavaScript', 'MIDI'],       // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Jimena Maldonado', role: { en: 'Composition', es: 'Composición' } },
    { name: 'Catchpenny Ensemble', role: { en: 'Performance', es: 'Interpretación' } },
  ],
};
