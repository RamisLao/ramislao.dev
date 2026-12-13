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
    { src: 'batch_full.mp4', caption: { en: 'Building a code batch in the full editor: picking a variable, its operation and its value', es: 'Armando un code batch en el editor completo: eligiendo una variable, su operación y su valor' } },
    { src: 'batch_simple.mp4', caption: { en: 'Curating a variable with a friendly name and description, then using it as an action in the simple editor', es: 'Curando una variable con un nombre y una descripción fáciles de entender, y usándola después como acción en el editor simple' } },
    { src: 'codes_generate.mp4', caption: { en: 'Generating five codes with a prefix, use limits and an expiry date, then exporting them as a CSV', es: 'Generando cinco códigos con un prefijo, límites de uso y fecha de vencimiento, y exportándolos como CSV' } },
    { src: 'https://youtu.be/jg1zoCG5wBg', caption: { en: 'A demo of the app', es: 'Demo de la aplicación' } },
    { src: '/media/projects/hyperbeard/screenshot_1.png', caption: { en: 'Creating a group, with its own color and icon', es: 'La creación de un grupo, con su propio color e ícono' } },
    { src: '/media/projects/hyperbeard/screenshot_2.png', caption: { en: 'The user list, with filters for name, role and group', es: 'La lista de usuarios, con filtros por nombre, rol y grupo' } },
    { src: '/media/projects/hyperbeard/screenshot_3.png', caption: { en: 'Creating a partial snapshot for a specific version of a game', es: 'La creación de un snapshot parcial para una versión específica de un juego' } },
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
  summary: {
    en: 'I built the **entire web app** in React (36 screens, including the **code batch editor**), designed most of its **UI/UX**, reorganized the **Node.js backend** and wrote about **half of its API**, and adapted the **Unity tools** so the games work with it.',
    es: 'Construí **toda la aplicación web** en React (36 vistas, incluido el **editor de code batches**), diseñé la mayor parte de su **UI/UX**, reorganicé el **backend en Node.js** y escribí cerca de **la mitad de su API**, y adapté las **herramientas de Unity** para que los juegos funcionaran con ella.',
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
    en: 'Hyper Cheats is a web app I developed for Hyperbeard, a Mexican video game studio. It makes the tools the studio uses to test and debug its games far easier to use, along with the system it uses to give players gift codes.\n\nIts core is the code batch: a list of changes to a game’s variables and calls to its methods. Codes are made from batches in bulk, and each one has a total use limit, a per-player limit and an expiry date, and is either public or limited to certain groups. Codes can also travel inside push notifications, sent through Firebase to selected devices, a group, or every device at the studio. The platform also manages users, groups and devices, snapshots (“photographs” of a game’s state at a specific moment) and macros (recorded sequences of a player’s actions).\n\nI also reviewed every game the studio had shipped in the last 10 years, such as Kleptocats and Clawbert: I cleaned up their code and made sure Hyper Cheats worked in each one.',
    es: 'Hyper Cheats es una aplicación web que desarrollé para Hyperbeard, un estudio mexicano de videojuegos. Hace mucho más fáciles de usar las herramientas con las que el estudio prueba y depura sus juegos, al igual que el sistema con el que entrega códigos de regalo a sus jugadorxs.\n\nSu núcleo es el code batch: una lista de cambios a las variables de un juego y de llamadas a sus métodos. Los códigos se crean en lote a partir de los batches, y cada uno tiene un límite total de usos, un límite por jugadorx y una fecha de vencimiento, y es público o limitado a ciertos grupos. Los códigos también pueden viajar dentro de notificaciones push, enviadas con Firebase a dispositivos seleccionados, a un grupo o a todos los dispositivos del estudio. La plataforma también gestiona usuarixs, grupos y dispositivos, snapshots (“fotografías” del estado de un juego en un momento específico) y macros (secuencias grabadas de las acciones de unx jugadorx).\n\nTambién revisé todos los juegos que el estudio había publicado en los últimos 10 años, como Kleptocats y Clawbert: limpié su código y me aseguré de que Hyper Cheats funcionara en cada uno.',
  },
  highlights: [
    {
      type: 'challenge',
      title: { en: 'Batches anyone can build', es: 'Batches que cualquiera puede armar' },
      text: {
        en: 'Code batches had to be flexible enough that anyone could build one without a programmer around. The editor only offers the operations each data type allows, and it has two modes. In the full one, QA and the team leaders pick variables and methods. They can also curate a game’s variables and methods, giving each one a friendly name, an icon and a description, and those become ready-made actions like “Add Hard Currency” or “Reset Hard Currency”. In the simple one, social media and player support just pick an action and fill in its value.',
        es: 'Los code batches debían ser lo bastante flexibles para que cualquiera pudiera armar uno sin tener cerca a unx programadorx. El editor solo ofrece las operaciones que permite cada tipo de dato, y tiene dos modos. En el completo, QA y lxs líderes de equipo eligen variables y métodos. También pueden curar las variables y los métodos de un juego, dándole a cada uno un nombre fácil de entender, un ícono y una descripción, y así se convierten en acciones listas para usar, como “Add Hard Currency” o “Reset Hard Currency”. En el simple, redes sociales y atención a jugadorxs solo eligen una acción y llenan su valor.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Data type', es: 'Tipo de dato' },
          { en: 'Operations the editor offers', es: 'Operaciones que ofrece el editor' },
        ],
        rows: [
          ['Int · Float · Double', { en: 'Reset, assign, negate, add, subtract, multiply, divide, modulus, exponentiate, round down', es: 'Reiniciar, asignar, negar, sumar, restar, multiplicar, dividir, módulo, potencia, redondear hacia abajo' }],
          ['Bool', { en: 'Reset, assign, negate', es: 'Reiniciar, asignar, negar' }],
          ['String · DateTime · JSON', { en: 'Reset, assign', es: 'Reiniciar, asignar' }],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'One batch, many rewards', es: 'Un batch, muchas recompensas' },
      text: {
        en: 'A batch works as a template. Each code made from it can override its values and operations, so codes for different amounts of coins share one batch. Values can also be placeholders, filled in order with the values the game sends when it redeems the code.',
        es: 'Un batch funciona como plantilla. Cada código creado a partir de él puede reemplazar sus valores y operaciones, así que códigos con distintas cantidades de monedas comparten un mismo batch. Los valores también pueden ser comodines, que se llenan en orden con los valores que envía el juego al canjear el código.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Where the value comes from', es: 'De dónde sale el valor' },
          { en: 'Example', es: 'Ejemplo' },
        ],
        rows: [
          [{ en: 'The batch', es: 'El batch' }, { en: 'Add %%1%% to coins', es: 'Sumar %%1%% a las monedas' }],
          [{ en: 'One code’s own values', es: 'Los valores propios de un código' }, { en: 'This code adds 100 coins instead', es: 'Este código suma 100 monedas en su lugar' }],
          [{ en: 'The game, when it redeems the code', es: 'El juego, al canjear el código' }, { en: 'The game sends 500, so %%1%% becomes 500', es: 'El juego envía 500, así que %%1%% se vuelve 500' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Codes that survive game updates', es: 'Códigos que sobreviven a las actualizaciones' },
      text: {
        en: 'Every new build of a game uploads its variables and methods from Unity, and each one has a version. When a game redeems a code, the server first looks for a batch made for that exact build. If there isn’t one, it can use a batch from another build, as long as every variable and method it touches is unchanged. So a “give coins” batch keeps working across updates until the coins variable changes. Codes made for all games work in every game, and a game’s own codes come first.',
        es: 'Cada nueva versión de un juego sube sus variables y métodos desde Unity, y cada uno tiene una versión. Cuando un juego canjea un código, el servidor primero busca un batch hecho para esa versión exacta. Si no lo hay, puede usar un batch de otra versión, siempre que todas las variables y métodos que toca sigan iguales. Así, un batch de “dar monedas” sigue funcionando entre actualizaciones hasta que cambie la variable de las monedas. Los códigos hechos para todos los juegos funcionan en cada juego, y los códigos propios de un juego van primero.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'The game asks', es: 'El juego pregunta' }, text: { en: 'It sends the code, its build, and how many times this player has used it.', es: 'Envía el código, su versión y cuántas veces lx jugadorx lo ha usado.' } },
          { title: { en: 'Check the code', es: 'Revisar el código' }, text: { en: 'Active, not expired, under its limits, and public or shared with the player’s group.', es: 'Activo, sin vencer, dentro de sus límites, y público o compartido con el grupo de lx jugadorx.' } },
          { title: { en: 'Match the build', es: 'Empatar la versión' }, text: { en: 'A batch from another build counts only if all it touches is unchanged.', es: 'Un batch de otra versión solo cuenta si todo lo que toca sigue igual.' } },
          { title: { en: 'Send the changes', es: 'Enviar los cambios' }, text: { en: 'With the code’s own values and the placeholders filled in.', es: 'Con los valores propios del código y los comodines llenos.' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'One tool, many teams', es: 'Una herramienta, muchos equipos' },
      text: {
        en: 'QA, player support and social media all use the platform, so it has 9 roles, with permissions down to single fields: a team leader can edit the users of their own team, but only some of their fields. Apart from the admin, everyone works only on the games of their own groups.',
        es: 'QA, atención a jugadorxs y redes sociales usan la plataforma, así que tiene 9 roles, con permisos que llegan hasta campos individuales: unx líder de equipo puede editar a lxs usuarixs de su propio equipo, pero solo algunos de sus campos. Salvo quien administra, cada persona trabaja solo en los juegos de sus propios grupos.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Role', es: 'Rol' },
          { en: 'Batch editor', es: 'Editor de batches' },
          { en: 'Can also', es: 'También puede' },
        ],
        rows: [
          [{ en: 'Admin', es: 'Admin' }, { en: 'Full', es: 'Completo' }, { en: 'Manage everything: users, roles, groups and games', es: 'Gestionar todo: usuarixs, roles, grupos y juegos' }],
          [{ en: 'QA programming leader', es: 'Líder de QA programación' }, { en: 'Full', es: 'Completo' }, { en: 'Snapshots and macros; the users and devices of the other teams; the logs', es: 'Snapshots y macros; lxs usuarixs y dispositivos de los otros equipos; los logs' }],
          [{ en: 'QA programmer', es: 'QA programación' }, { en: 'Full', es: 'Completo' }, { en: 'Snapshots and macros', es: 'Snapshots y macros' }],
          [{ en: 'Social media leader', es: 'Líder de redes sociales' }, { en: 'Full', es: 'Completo' }, { en: 'Their team’s users and devices', es: 'Lxs usuarixs y dispositivos de su equipo' }],
          [{ en: 'Social media', es: 'Redes sociales' }, { en: 'Simple', es: 'Simple' }, '—'],
          [{ en: 'Player support leader', es: 'Líder de atención a jugadorxs' }, { en: 'Full', es: 'Completo' }, { en: 'Their team’s users and devices', es: 'Lxs usuarixs y dispositivos de su equipo' }],
          [{ en: 'Player support', es: 'Atención a jugadorxs' }, { en: 'Simple', es: 'Simple' }, '—'],
          [{ en: 'New user', es: 'Usuarix nuevx' }, { en: 'View only', es: 'Solo ver' }, '—'],
          [{ en: 'General', es: 'General' }, { en: 'View only', es: 'Solo ver' }, '—'],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'A backend you can find your way around', es: 'Un backend fácil de recorrer' },
      text: {
        en: 'The backend had grown into a few huge, confusing files, two of them over 2,000 lines. I reorganized it by resource, with 18 routes for the web app and 6 for the games, so each endpoint is easy to find and extend.',
        es: 'El backend se había convertido en unos cuantos archivos enormes y confusos, dos de ellos de más de 2,000 líneas. Lo reorganicé por recurso, con 18 rutas para la aplicación web y 6 para los juegos, para que cada endpoint fuera fácil de encontrar y de ampliar.',
      },
      visual: {
        code: {
          en: `// app.js: the web app and the games each get their own routes
app.use(API_BASE_PATH, require('./Routes/CheatsWeb/index'));
app.use(API_BASE_PATH + '/game/', require('./Routes/CheatsApp/index'));

// Routes/CheatsWeb/index.js: one file per resource
router.use('/users', require('./users'));
router.use('/groups', require('./groups'));
router.use('/cheatDefinitions', require('./cheatDefinitions'));
router.use('/cheatKeys', require('./cheatKeys'));
router.use('/pushNotifications', require('./pushNotifications'));
// …and 13 more`,
          es: `// app.js: la app web y los juegos tienen cada uno sus rutas
app.use(API_BASE_PATH, require('./Routes/CheatsWeb/index'));
app.use(API_BASE_PATH + '/game/', require('./Routes/CheatsApp/index'));

// Routes/CheatsWeb/index.js: un archivo por recurso
router.use('/users', require('./users'));
router.use('/groups', require('./groups'));
router.use('/cheatDefinitions', require('./cheatDefinitions'));
router.use('/cheatKeys', require('./cheatKeys'));
router.use('/pushNotifications', require('./pushNotifications'));
// …y 13 más`,
        },
      },
    },
  ],
  whatIDid: [
    { en: 'The **entire frontend** in **React.js**: about 36 screens, including the **code batch editor**', es: '**Todo el frontend** en **React.js**: unas 36 vistas, incluido el **editor de code batches**' },
    { en: 'The new **structure of the Node.js backend**, and about **half of its API**', es: 'La nueva **estructura del backend en Node.js**, y cerca de **la mitad de su API**' },
    { en: 'The **UI/UX design** of most of the screens', es: 'El **diseño de UI/UX** de la mayoría de las vistas' },
    { en: 'Changes to the **Unity tools** so they work smoothly with the **web app**', es: 'Modificaciones a las **herramientas de Unity** para que funcionaran de forma fluida con la **aplicación web**' },
    { en: 'Reviewed **every game Hyperbeard shipped in the last 10 years**, such as **Kleptocats** and **Clawbert**: cleaned up their code and made sure **Hyper Cheats** worked in each one', es: 'Revisé **todos los juegos que Hyperbeard publicó en los últimos 10 años**, como **Kleptocats** y **Clawbert**: limpié su código y me aseguré de que **Hyper Cheats** funcionara en cada uno' },
  ],
  tech: ['React.js', 'Node.js', 'Express', 'MySQL', 'Unity', 'Firebase Cloud Messaging', 'JWT'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Alison Rivero', role: { en: 'UI/UX design', es: 'Diseño de UI/UX' } },
    { name: 'Héctor Reyes', role: { en: 'Unity programming, database management', es: 'Programación en Unity, gestión de bases de datos' } },
  ],
};
