export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'hyperbeard',                            // = this file's name, no spaces
  title: 'Hyper Cheats',
  type: 'webapp',                              // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'uxDesigner', 'producer'],           // keys from taxonomy.js → roles
  start: 2023,
  end: 2024,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'deep',                             // colors from config.js, used when there's no cover
  engine: 'React + Unity',                 // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: '/media/projects/hyperbeard/main.jpg', // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'https://youtu.be/jg1zoCG5wBg', caption: { en: 'A demo of the app', es: 'Demo de la aplicación' } },
    { src: '/media/projects/hyperbeard/screenshot_1.png', caption: { en: 'Creating a group, with its own color and icon', es: 'La creación de un grupo, con su propio color e ícono' } },
    { src: '/media/projects/hyperbeard/screenshot_2.png', caption: { en: 'The user list, with filters for name, role and group', es: 'La lista de usuarios, con filtros por nombre, rol y grupo' } },
    { src: '/media/projects/hyperbeard/screenshot_3.png', caption: { en: 'Creating a partial snapshot for a specific version of a game', es: 'La creación de un snapshot parcial para una versión específica de un juego' } },
    { src: '/media/projects/hyperbeard/screenshot_4.png', caption: { en: 'Editing a code batch and choosing which groups can access it', es: 'La edición de un code batch y la elección de los grupos que tienen acceso a él' } },
    { src: '/media/projects/hyperbeard/screenshot_5.png', caption: { en: 'Variables registered in the game, ready to use in code batches', es: 'Variables dadas de alta en el juego, listas para usarse en code batches' } },
    { src: '/media/projects/hyperbeard/screenshot_6.png', caption: { en: 'The code batch editor: choosing which game variables a code changes', es: 'El editor de code batches: la elección de las variables del juego que modifica un código' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Hyperbeard Games', url: 'https://hyperbeard.com/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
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
    en: 'An internal web platform, built from scratch, where Hyperbeard’s teams turn game variables into reward codes, push notifications and debugging tools, with no programmer needed.',
    es: 'Una plataforma web interna, desarrollada desde cero, donde los equipos de Hyperbeard convierten las variables de sus juegos en códigos de recompensa, notificaciones push y herramientas de depuración, sin necesidad de unx programadorx.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '3 people', es: '3 personas' },
    platform: { en: 'Web app + Unity tools', es: 'App web + herramientas en Unity' },
    format: { en: 'Internal tool for QA and live ops', es: 'Herramienta interna para QA y live ops' },
    status: { en: 'Live', es: 'En línea' },
    impact: { en: 'Used by QA, player support and social media', es: 'La usan QA, atención a jugadorxs y redes sociales' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Hyper Cheats is a web app I developed for Hyperbeard, a Mexican video game studio. We designed it to make the tools the studio uses to test and debug its games far more accessible and flexible, along with the reward system it uses to give players gift codes.\n\nIts core is the code batch: a list of changes to a game\'s variables (assign, add, multiply, round down…, limited to what each data type allows) and calls to its methods. Any value can be a placeholder that is filled in later, so a single batch like "give coins" can power many codes with different amounts. Codes are generated in bulk, and each one has a total use limit, a per-player limit and an expiry date, and is either public or limited to certain groups.\n\nEvery new build of a game uploads its variables and methods from Unity, and the team picks which ones the editor offers. Codes can also travel inside push notifications, sent through Firebase to specific devices, a group or a whole audience, with a separate permission to approve them before they go out.\n\nThe platform also manages users, groups and devices: only registered devices can use internal codes, and 9 roles, with permissions down to single fields, let QA, player support and social media each use the tool for their own work. Finally, it manages snapshots ("photographs" of a game\'s state at a specific moment) and macros (recorded sequences of a player\'s actions), which make debugging Hyperbeard\'s games easier.\n\nBesides Hyper Cheats, I maintained several of the studio\'s games already on the market, such as Kleptocats and Clawbert.',
    es: 'Hyper Cheats es una aplicación web que desarrollé para Hyperbeard, un estudio mexicano de videojuegos. La diseñamos para que las herramientas que el estudio usa para probar y depurar sus juegos fueran mucho más accesibles y flexibles, al igual que el sistema de recompensas con el que entrega códigos de regalo a sus jugadores.\n\nSu núcleo es el code batch: una lista de cambios a las variables de un juego (asignar, sumar, multiplicar, redondear hacia abajo…, según lo que permita cada tipo de dato) y de llamadas a sus métodos. Cualquier valor puede ser un comodín que se llena después, así que un solo batch, como "dar monedas", sirve para muchos códigos con cantidades distintas. Los códigos se generan en lote, y cada uno tiene un límite total de usos, un límite por jugadorx y una fecha de vencimiento, y es público o limitado a ciertos grupos.\n\nCada nueva versión de un juego sube sus variables y métodos desde Unity, y el equipo elige cuáles ofrece el editor. Los códigos también pueden viajar dentro de notificaciones push, enviadas con Firebase a dispositivos específicos, a un grupo o a toda una audiencia, con un permiso aparte para aprobarlas antes de que salgan.\n\nLa plataforma también gestiona usuarixs, grupos y dispositivos: solo los dispositivos registrados pueden usar códigos internos, y 9 roles, con permisos que llegan hasta campos individuales, permiten que QA, atención a jugadorxs y redes sociales usen la herramienta para su propio trabajo. Por último, gestiona snapshots ("fotografías" del estado de un juego en un momento específico) y macros (secuencias grabadas de las acciones de unx jugadorx), que facilitan la depuración de los juegos de Hyperbeard.\n\nAdemás de Hyper Cheats, di mantenimiento a varios de los juegos del estudio que ya estaban a la venta, como Kleptocats y Clawbert.',
  },
  highlights: [
    {
      type: 'challenge',
      title: { en: 'Total flexibility', es: 'Flexibilidad total' },
      text: {
        en: 'Code batches had to be completely flexible, so anyone could put one together without a programmer around. That called for a complex database design and some very clever queries.',
        es: 'Los code batches debían ser totalmente flexibles, para que cualquiera pudiera armarlos sin tener cerca a unx programadorx. Esto exigió un diseño complejo de la base de datos y consultas muy ingeniosas.',
      },
    },
    {
      type: 'decision',
      title: { en: 'Codes as templates', es: 'Códigos como plantillas' },
      text: {
        en: 'Values in a batch can be placeholders, filled in for each code or notification. One batch, like "give coins", covers every reward of that kind, instead of needing a new one each time.',
        es: 'Los valores de un batch pueden ser comodines, que se llenan para cada código o notificación. Un solo batch, como "dar monedas", cubre todas las recompensas de ese tipo, en lugar de necesitar uno nuevo cada vez.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Every game build is different', es: 'Cada versión del juego es distinta' },
      text: {
        en: 'Each new build of a game can add or change variables. So every build uploads its own definitions from Unity, the team curates which ones the editor shows, and each batch stays tied to the version it was made for.',
        es: 'Cada nueva versión de un juego puede agregar o cambiar variables. Por eso cada versión sube sus propias definiciones desde Unity, el equipo elige cuáles muestra el editor, y cada batch queda ligado a la versión para la que se creó.',
      },
    },
    {
      type: 'decision',
      title: { en: 'One tool, many teams', es: 'Una herramienta, muchos equipos' },
      text: {
        en: 'QA, player support and social media all use the platform, so it has 9 roles with permissions down to single fields: each person sees and edits only what their work needs.',
        es: 'QA, atención a jugadorxs y redes sociales usan la plataforma, así que tiene 9 roles con permisos que llegan hasta campos individuales: cada persona ve y edita solo lo que su trabajo necesita.',
      },
    },
    {
      type: 'decision',
      title: { en: 'A backend you can find your way around', es: 'Un backend fácil de recorrer' },
      text: {
        en: 'The backend had grown into a few huge, confusing files. I reorganized it by resource, with separate routes for the web app and for the games, so each endpoint is easy to find and extend.',
        es: 'El backend se había convertido en unos cuantos archivos enormes y confusos. Lo reorganicé por recurso, con rutas separadas para la aplicación web y para los juegos, para que cada endpoint fuera fácil de encontrar y de ampliar.',
      },
    },
    {
      type: 'result',
      title: { en: 'In use across the studio', es: 'En uso en todo el estudio' },
      text: {
        en: 'Hyperbeard still uses the tool to manage all of its games, which makes debugging and development easier.',
        es: 'Hyperbeard sigue usando la herramienta para gestionar todos sus juegos, lo que facilita su depuración y desarrollo.',
      },
    },
  ],
  whatIDid: [
    { en: 'The **entire frontend** in **React.js**: about 36 screens, including the **code batch editor**', es: '**Todo el frontend** en **React.js**: unas 36 vistas, incluido el **editor de code batches**' },
    { en: 'The new **structure of the Node.js backend**, and much of its **API**', es: 'La nueva **estructura del backend en Node.js**, y buena parte de su **API**' },
    { en: 'The **UI/UX design** of most of the screens', es: 'El **diseño de UI/UX** de la mayoría de las vistas' },
    { en: 'Changes to the **Unity tools** so they work smoothly with the **web app**', es: 'Modificaciones a las **herramientas de Unity** para que funcionaran de forma fluida con la **aplicación web**' },
    { en: 'The **maintenance** of shipped games such as **Kleptocats** and **Clawbert**', es: 'El **mantenimiento** de juegos ya publicados, como **Kleptocats** y **Clawbert**' },
  ],
  tech: ['React.js', 'Node.js', 'Express', 'MySQL', 'Unity', 'Firebase Cloud Messaging', 'JWT'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Alison', role: { en: 'UI/UX design', es: 'Diseño de UI/UX' } },
    { name: 'Héctor', role: { en: 'Unity programming, database management', es: 'Programación en Unity, gestión de bases de datos' } },
  ],
};
