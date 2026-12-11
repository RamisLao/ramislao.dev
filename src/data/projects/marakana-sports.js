export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'marakana-sports',                       // = this file's name, no spaces
  title: 'Combine.ai',
  type: 'mobile',                              // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'gameDesigner', 'uxDesigner', 'producer'],           // keys from taxonomy.js → roles
  start: 2017,
  end: 2019,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'deep',                             // colors from config.js, used when there's no cover

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                        // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'https://youtu.be/bPQogR7FPmY', caption: { en: 'A walkthrough of the Combine app', es: 'Un recorrido por la app Combine' } },
    { src: 'https://youtu.be/o_8BXjnw_ow', caption: { en: 'The video we made to apply to Y Combinator', es: 'El video que hicimos para postularnos a Y Combinator' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Marakana Sports', url: '', type: 'startup' }, // who/how you made it · type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'Scouting data: Transfermarkt scraper', es: 'Datos de scouting: scraper de Transfermarkt' }, url: 'https://github.com/RamisLao/data_scraper_transfermarkt' },
    { label: { en: 'Scouting data: WhoScored scraper', es: 'Datos de scouting: scraper de WhoScored' }, url: 'https://github.com/RamisLao/scraper-whoscored' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A gamified mobile app where soccer players took on mini-games and physical challenges, competed in a global ranking and showcased their talent to get noticed by scouts.',
    es: 'Una app móvil gamificada en la que jugadorxs de futbol superaban minijuegos y retos físicos, competían en un ranking global y mostraban su talento para llamar la atención de scouts.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '5 people', es: '5 personas' },
    platform: 'iPhone (iOS)',
    format: { en: 'Mobile app with computer vision', es: 'App móvil con visión por computadora' },
    status: { en: 'Completed · not in production', es: 'Terminado · no está en producción' },
    impact: { en: '', es: '' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Combine.ai was a mobile app we developed at Marakana Sports, a San Francisco startup. Its goal was to create technology that made soccer scouting easier and helped discover talent in remote places that often don’t have access to these opportunities. The first step was in-depth, data-driven research to identify which traits make someone more likely to have a successful career as a soccer player.\n\nWith those markers in hand, we built technology to automate the analysis of that potential. We used pose-estimation neural networks to measure jumping power from a video players recorded on their own phones. We also trained a neural network to detect soccer balls and developed an algorithm that counted how many keep-ups each player could do. On top of that, we created mini-games to measure reaction speed.\n\nEvery result fed a global ranking, so players could compare their skills with others around the world. The whole app was built around one goal: showcasing that talent so scouts could find it.',
    es: 'Combine.ai era una aplicación móvil que desarrollamos en Marakana Sports, una startup de San Francisco. Su objetivo era crear una tecnología que facilitara el scouting de futbolistas y permitiera descubrir talento en lugares remotos que muchas veces no tienen acceso a estas oportunidades. El primer paso fue una investigación a fondo, basada en ciencia de datos, para identificar qué características hacen más probable que una persona tenga una carrera exitosa en el futbol.\n\nCon esos marcadores, desarrollamos tecnología para automatizar el análisis de ese potencial. Usamos redes neuronales de estimación de pose para medir la fuerza de salto a partir de un video que lxs jugadorxs grababan con su propio celular. También entrenamos una red neuronal para detectar balones de futbol y desarrollamos un algoritmo que contaba cuántas dominadas podía hacer cada persona. Además, creamos minijuegos para medir la velocidad de reacción.\n\nCada resultado alimentaba un ranking global, para que lxs jugadorxs compararan sus habilidades con personas de todo el mundo. Toda la app giraba en torno a un objetivo: mostrar ese talento para que lxs scouts pudieran encontrarlo.',
  },
  highlights: [
    {
      type: 'challenge',
      title: { en: 'Neural networks on a phone', es: 'Redes neuronales en un celular' },
      text: {
        en: 'Our biggest challenge, which I solved together with Rafa Arias, was developing neural networks accurate and efficient enough to run on a phone. This was before the AI boom, so we had to collect much of the data and train the models ourselves.',
        es: 'Nuestro mayor reto, que resolví junto con Rafa Arias, fue desarrollar redes neuronales lo suficientemente precisas y eficientes para correr en un celular. Esto fue antes del auge de la IA, así que tuvimos que recabar muchos de los datos y entrenar los modelos por nuestra cuenta.',
      },
    },
    {
      type: 'decision',
      title: { en: 'iPhone first', es: 'Primero, iPhone' },
      text: {
        en: 'We decided to build the app for iPhone only, because we knew those phones had the hardware to run the cutting-edge technology we needed. The iPhone X had just come out, and it was our starting point. We knew that if the product worked, phones would eventually catch up enough for us to build versions for Android and other brands.',
        es: 'Decidimos desarrollar la aplicación solo para iPhone, porque sabíamos que esos teléfonos tenían el hardware necesario para correr la tecnología de punta que necesitábamos. El iPhone X acababa de salir y fue nuestro punto de partida. Sabíamos que, si el producto funcionaba, la tecnología avanzaría lo suficiente como para desarrollar versiones para Android y otras marcas.',
      },
    },
  ],
  whatIDid: [
    { en: 'As **CTO**, researched technologies and chose the best fit for our use case', es: 'Como **CTO**, investigué tecnologías y elegí las más adecuadas para nuestro caso de uso' },
    { en: 'Pitched the project to investors to **raise funding** for the startup', es: 'Presenté el proyecto a inversionistas para **conseguir fondos** para la startup' },
    { en: 'Designed the **wireframes** for most of the app’s screens', es: 'Diseñé los **wireframes** de la mayoría de las pantallas de la aplicación' },
    { en: 'Built **the whole app from scratch** in **Swift** and **Node.js**', es: 'Desarrollé **la aplicación desde cero** con **Swift** y **Node.js**' },
    { en: 'Took part in **testing sessions** with professional soccer teams and iterated on their feedback', es: 'Participé en **sesiones de prueba** con equipos de futbol profesionales e iteré a partir de su retroalimentación' },
    { en: 'Trained and optimized **computer-vision neural networks** with Rafa Arias to run directly **on a phone**', es: 'Junto con Rafa Arias, entrené y optimicé **redes neuronales de visión por computadora** para que corrieran directamente **en un celular**' },
    { en: 'Designed and built **mini-games** to measure players’ **reaction speed**', es: 'Diseñé e implementé **minijuegos** para medir la **velocidad de reacción**' },
  ],
  tech: ['Swift', 'Node.js', 'Google Cloud', 'Neural Networks', 'Python'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Nadia Haven', role: 'CEO' },
    { name: 'Elliot Stern', role: { en: 'Head of Data Science', es: 'Dirección de ciencia de datos' } },
    { name: 'Isabel Hutchison', role: { en: 'Head of Research', es: 'Dirección de investigación' } },
    { name: 'Rafa Arias', role: { en: 'Head of Machine Learning', es: 'Dirección de machine learning' } },
  ],
};
