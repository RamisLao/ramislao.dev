export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'nectoma-community',                     // = this file's name, no spaces
  title: 'Nectoma',
  type: 'other',                               // a key from taxonomy.js → projectTypes
  roles: ['graphicDesigner', 'community'],            // keys from taxonomy.js → roles
  start: 2022,
  end: null,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'primary',                            // colors from config.js, used when there's no cover

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg', // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'fiesta.mp4', caption: { en: 'Reel: what really happens at a Fiesta de Apapachos (Cuddle Party), from the agreements to the cuddle pile at the end', es: 'Reel: qué sucede realmente en una Fiesta de Apapachos, desde los acuerdos hasta el apapacho grupal del final' } },
    { src: 'si_o_no.mp4', caption: { en: 'Reel: a game of “Is it a yes or a no?”, where each polite answer freezes and reveals what the person meant', es: 'Reel: un juego de “¿Es un sí o es un no?”, donde cada respuesta amable se congela y revela lo que la persona quería decir' } },
    { src: 'no_asertivas.mp4', caption: { en: 'Reel: three non-assertive requests, paused and labeled to show what goes wrong in each one', es: 'Reel: tres peticiones no asertivas, pausadas y señaladas para mostrar qué falla en cada una' } },
    { src: 'asertivas.mp4', caption: { en: 'Reel: two assertive requests, asking for the listening you need and asking for clarity or space', es: 'Reel: dos peticiones asertivas, pedir la escucha que necesitas y pedir claridad o espacio' } },
    { src: 'decir_no.mp4', caption: { en: 'Reel: everyday moments where it’s hard to say no, inviting people to a live session on setting limits', es: 'Reel: momentos cotidianos en los que cuesta decir que no, para invitar a un live sobre cómo poner límites' } },
    { src: 'post_1.jpg', caption: { en: 'Poster I designed for an Incubadora de Amiguis (friendship incubator) co-hosted with Conexión en Boga', es: 'Cartel que diseñé para una Incubadora de Amiguis organizada junto con Conexión en Boga' } },
    { src: 'post_2.jpg', caption: { en: 'Poster I designed for the workshop “Apapachos y cuidados más allá de la pareja” (affection and care beyond romantic partners)', es: 'Cartel que diseñé para el taller “Apapachos y cuidados más allá de la pareja”' } },
    { src: 'post_3.jpg', caption: { en: 'Poster I designed for a Fiesta de Apapachos (Cuddle Party)', es: 'Cartel que diseñé para una Fiesta de Apapachos' } },
    { src: 'post_4.jpg', caption: { en: 'Poster I designed for the “Preferred Identities” edition of the Incubadora de Amiguis, with costumes', es: 'Cartel que diseñé para la Incubadora de Amiguis, edición “Identidades preferidas”, con disfraces' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Nectoma', url: 'https://www.instagram.com/nectoma', type: 'collective' }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'Nectoma on Instagram', es: 'Nectoma en Instagram' }, url: 'https://www.instagram.com/nectoma/' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A collective that helps people practice social skills and build support networks, through events, short videos that teach social tools, and an online community.',
    es: 'Un colectivo que ayuda a las personas a practicar habilidades sociales y tejer redes afectivas, con eventos, videos cortos que enseñan herramientas sociales y una comunidad virtual.',
  },
  summary: {
    en: 'With co-founder Dinorah Ponce, I run Nectoma’s **community** and **content**: I shoot and edit the **Reels**, design the **posters**, set up the **sales funnels** and moderate the **WhatsApp community**.',
    es: 'Junto con la cofundadora Dinorah Ponce, llevo la **comunidad** y el **contenido** de Nectoma: grabo y edito los **Reels**, diseño los **carteles**, configuro los **embudos de venta** y modero la **comunidad en WhatsApp**.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '6 people', es: '6 personas' },
    platform: { en: 'Instagram · WhatsApp', es: 'Instagram · WhatsApp' },
    format: { en: 'Community · Social media', es: 'Comunidad · Redes sociales' },
    status: { en: 'Active', es: 'Activo' },
    impact: { en: '7,000+ Instagram followers · 1,000+ people at 100+ events · 500-member online community', es: 'Más de 7000 seguidorxs en Instagram · más de 1000 personas en más de 100 eventos · comunidad virtual de 500 miembrxs' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Nectoma is a collective I co-founded with Dinorah Ponce to help people grow their social skills and strengthen their support networks. Its workshops and experiences are listed under Teaching; this project is about everything around them: the brand, the content and the community.\n\nWe also host an online community on WhatsApp, where members can propose activities, ask for advice and recommendations, and practice the tools we share.\n\nWe currently work with four more people who run and facilitate online spaces for the community, such as a monthly Reading Circle and a Meditation Circle every two weeks.',
    es: 'Nectoma es un colectivo que cofundé junto con Dinorah Ponce para ayudar a las personas a cultivar sus habilidades sociales y fortalecer sus redes afectivas. Sus talleres y experiencias aparecen en Docencia; este proyecto trata de todo lo que los rodea: la marca, el contenido y la comunidad.\n\nTambién tenemos una comunidad virtual en WhatsApp, donde lxs miembrxs pueden proponer actividades, pedir consejos y recomendaciones, y practicar las herramientas que compartimos.\n\nActualmente colaboramos con cuatro personas más, que gestionan y facilitan espacios virtuales para la comunidad, como un Círculo de Lectura mensual y un Círculo de Meditación quincenal.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Social skills, acted out', es: 'Habilidades sociales, actuadas' },
      text: {
        en: 'Each Reel takes one social tool and acts it out in everyday scenes, like coffee with a friend or a chat on the couch. Some are games: in “Is it a yes or a no?”, each polite answer freezes and reveals what the person really meant.',
        es: 'Cada Reel toma una herramienta social y la actúa en escenas cotidianas, como un café con una amistad o una plática en el sillón. Algunos son juegos: en “¿Es un sí o es un no?”, cada respuesta amable se congela y revela lo que la persona quería decir en realidad.',
      },
      visual: {
        src: 'si_o_no.mp4',
        caption: { en: 'A polite answer, revealed as a “No!”, then a real “Yes!”', es: 'Una respuesta amable que se revela como un “¡No!”, y luego un “¡Sí!” de verdad' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Showing what goes wrong', es: 'Mostrar qué falla' },
      text: {
        en: 'In the Reel on non-assertive requests, each scene pauses in black and white while labels name what goes wrong, like a generalizing statement or a judgment disguised as a question.',
        es: 'En el Reel sobre peticiones no asertivas, cada escena se pausa en blanco y negro mientras unas etiquetas nombran qué falla, como una afirmación generalizante o un juicio velado de pregunta.',
      },
      visual: {
        src: 'no_asertivas.mp4',
        caption: { en: 'Labels breaking down each request', es: 'Etiquetas que desarman cada petición' },
      },
    },
    {
      type: 'challenge',
      title: { en: 'A warm online space', es: 'Un espacio virtual cálido' },
      text: {
        en: 'Online communities often become impersonal or uncomfortable for some people. We’ve worked hard to build a culture grounded in tenderness, consent and vulnerability.',
        es: 'Es común que las comunidades virtuales se vuelvan espacios impersonales o incómodos para algunas personas. Nos hemos esforzado mucho por construir una cultura cuyos pilares son la ternura, el consentimiento y la vulnerabilidad.',
      },
    },
    {
      type: 'result',
      title: { en: 'Real friendships', es: 'Amistades reales' },
      text: {
        en: 'Many friendships have been born and grown in this space. We’ve met our goal of weaving support networks; we ourselves have even found circles of friends we love dearly.',
        es: 'En este espacio han nacido y se han fortalecido muchas amistades. El objetivo de tejer redes afectivas se ha cumplido; incluso nosotrxs hemos formado círculos de amistades a quienes queremos mucho.',
      },
    },
  ],
  whatIDid: [
    { en: 'Run **community management** with Dinorah: planning and creating Instagram content to grow the community', es: 'Junto con Dinorah, llevo la **gestión de la comunidad**: planeo y creo contenido para Instagram para hacerla crecer' },
    { en: 'Design **posters** to promote our activities', es: 'Diseño **carteles** para promocionar nuestras actividades' },
    { en: 'Shoot and edit **Reels** that teach social tools and attract followers', es: 'Grabo y edito **Reels** que enseñan herramientas sociales y atraen seguidorxs' },
    { en: 'Design our **sales funnels** and set up the **tools** that make them work', es: 'Diseño nuestros **embudos de venta** y configuro las **herramientas tecnológicas** que los hacen posibles' },
    { en: 'Moderate our **WhatsApp community**, starting conversations and activities that strengthen bonds', es: 'Modero nuestra **comunidad en WhatsApp** y propongo conversaciones y actividades para fortalecer los vínculos' },
  ],
  tech: ['Canva', 'Affinity', 'CapCut', 'Instagram Edits', 'Instagram', 'WhatsApp'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Dinorah Ponce', role: { en: 'Co-founding, content creation, moderation, facilitation', es: 'Cofundación, creación de contenido, moderación, facilitación' } },
    { name: 'Dan', role: { en: 'Reading circle facilitation', es: 'Facilitación del círculo de lectura' } },
    { name: 'Paula', role: { en: 'Meditation circle facilitation', es: 'Facilitación del círculo de meditación' } },
    { name: 'Ivette', role: { en: 'Meditation circle facilitation', es: 'Facilitación del círculo de meditación' } },
    { name: 'Vero', role: { en: 'Meditation circle facilitation', es: 'Facilitación del círculo de meditación' } },
  ],
};
