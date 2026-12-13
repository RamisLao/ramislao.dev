export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'yanga-casting',                         // = this file's name, no spaces
  title: 'Wayob by Yanga',
  type: 'webapp',                              // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'uxDesigner', 'producer', 'graphicDesigner'],            // keys from taxonomy.js → roles
  start: 2026,
  // end: 2027,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'soft',                            // colors from config.js, used when there's no cover

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                           // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'screenshot_2.jpg', caption: { en: 'The talent database, with the key details at a glance', es: 'La base de datos de talentos, con los datos clave a la vista' } },
    { src: 'screenshot_1.jpg', caption: { en: 'A talent profile as the Yanga team sees it', es: 'El perfil de un talento visto por el equipo de Yanga' } },
    { src: 'screenshot_6.png', caption: { en: 'Open casting calls for talent, with each project’s characters', es: 'Las convocatorias abiertas para talentos, con los personajes de cada proyecto' } },
    { src: 'screenshot_5.jpg', caption: { en: 'A character from a casting call, ready for talent to apply', es: 'Un personaje de una convocatoria, listo para que los talentos se postulen' } },
    { src: 'screenshot_4.png', caption: { en: 'The talent’s view: their own profile, fully editable', es: 'La vista del talento: su propio perfil, completamente editable' } },
    { src: 'screenshot_8.jpg', caption: { en: 'The cast proposal the client receives, organized by character', es: 'La propuesta de elenco que recibe el cliente, organizada por personaje' } },
    { src: 'screenshot_9.png', caption: { en: 'A casting call document with all of the project’s details', es: 'El documento de una convocatoria con todos los detalles del proyecto' } },
    { src: 'screenshot_3.png', caption: { en: 'The admin panel: users and their roles (Admin, Booking, Casting)', es: 'El panel de administración: usuarios y sus roles (Admin, Booking, Casting)' } },
    { src: 'yanga_1.jpg', caption: { en: 'The user flow for the staff role', es: 'El flujo de usuario del rol de staff' } },
    { src: 'yanga_2.jpg', caption: { en: 'Some of the wireframes designed for the app', es: 'Algunos de los wireframes diseñados para la aplicación' } },
    { src: 'yanga_3.jpg', caption: { en: 'Screen designs with the branding applied', es: 'Diseños de vistas con el branding aplicado' } },
    { src: 'yanga_4.jpg', caption: { en: 'Part of the database schema', es: 'Parte del esquema de la base de datos' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://www.craftedmayhem.studio/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  client: { name: 'Yanga', url: 'https://yangacasting.mx/' }, // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'Visit Wayob', es: 'Wayob en línea' }, url: 'https://wayob.yanga.mx/' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A web platform for managing casting projects, from creating casting calls to producing deliverables for clients.',
    es: 'Una plataforma web para gestionar proyectos de casting, desde la creación de convocatorias hasta la generación de entregables para clientes.',
  },
  summary: {
    en: 'With a team of three, we built Wayob in six months to replace the tool Yanga Casting had used for years. I ran the **client research**, designed the **user flows** for five roles, the **wireframes**, the **branding** and **every screen**, planned the **sprints**, designed the **database**, fine-tuned the UI in **CSS** and reworked parts of the **React** frontend.',
    es: 'Con un equipo de tres personas, construimos Wayob en seis meses para reemplazar la herramienta que Yanga Casting llevaba años usando. Realicé la **investigación con el cliente**, diseñé los **flujos de usuario** de cinco roles, los **wireframes**, el **branding** y **todas las vistas**, planeé los **sprints**, diseñé la **base de datos**, pulí la interfaz en **CSS** y rehíce partes del frontend en **React**.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '3 people · 6 months', es: '3 personas · 6 meses' },
    platform: { en: 'Web app · mobile and desktop', es: 'App web · móvil y escritorio' },
    format: { en: 'Casting · Project management', es: 'Casting · Gestión de proyectos' },
    status: { en: 'Live · first phase complete', es: 'En línea · primera fase terminada' },
    impact: { en: '1,400+ talent profiles after the first round of sign-ups', es: 'Más de 1400 talentos tras la primera ronda de registros' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Wayob is a web platform we built at Crafted Mayhem for Yanga Casting. It covers a casting project from start to finish: Yanga’s staff create the casting calls, talent and agencies apply with photos and videos, and clients review the presentations the staff put together.',
    es: 'Wayob es una plataforma web que desarrollamos en Crafted Mayhem para Yanga Casting. Cubre un proyecto de casting de principio a fin: el staff de Yanga crea las convocatorias, los talentos y las agencias se postulan con fotos y videos, y lxs clientes revisan las presentaciones que arma el staff.',
  },
  highlights: [
    {
      type: 'challenge',
      title: { en: 'Replacing CasConnect Pro', es: 'Reemplazar CasConnect Pro' },
      text: {
        en: 'Yanga had used CasConnect Pro for years, but it kept having problems with availability and speed, and parts of its UX got in the way. We had six months to build, from scratch, something good enough to take its place, and to fix what didn’t work.',
        es: 'Yanga llevaba años usando CasConnect Pro, pero tenía problemas constantes de disponibilidad y velocidad, y partes de su UX estorbaban. Teníamos seis meses para construir, desde cero, algo lo bastante bueno para sustituirlo, y para corregir lo que no funcionaba.',
      },
      visual: {
        diagram: 'table',
        head: [
          '',
          { en: 'Before, with CasConnect Pro', es: 'Antes, con CasConnect Pro' },
          { en: 'With Wayob', es: 'Con Wayob' },
        ],
        rows: [
          [{ en: 'Talent profiles', es: 'Perfiles de talento' }, { v: { en: 'Uploaded again for every application', es: 'Se subían de nuevo en cada postulación' }, tone: 'drop' }, { v: { en: 'One base profile, used for every application', es: 'Un perfil base, que sirve para todas las postulaciones' }, tone: 'add' }],
          [{ en: 'Agencies', es: 'Agencias' }, { v: { en: 'No way to manage several talents', es: 'Sin forma de gestionar varios talentos' }, tone: 'drop' }, { v: { en: 'One account for all of an agency’s talents', es: 'Una cuenta para todos los talentos de una agencia' }, tone: 'add' }],
          [{ en: 'Documents', es: 'Documentos' }, { v: { en: 'Made in Google Docs and Sheets', es: 'Se hacían en Google Docs y Sheets' }, tone: 'drop' }, { v: { en: 'Created and downloaded in the app', es: 'Se crean y se descargan en la app' }, tone: 'add' }],
          [{ en: 'Projects', es: 'Proyectos' }, { v: { en: 'Managed outside the tool', es: 'Se gestionaban fuera de la herramienta' }, tone: 'drop' }, { v: { en: 'Run in the app, from casting call to client', es: 'Se llevan en la app, de la convocatoria a lx cliente' }, tone: 'add' }],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Design first', es: 'Primero, el diseño' },
      text: {
        en: 'We spent three of the six months on research, wireframes and screen design, so the platform would fit the workflow Yanga has refined over many years. Development took the other three, planned in sprints.',
        es: 'Dedicamos tres de los seis meses a la investigación, los wireframes y el diseño de vistas, para que la plataforma se adaptara al flujo de trabajo que Yanga ha perfeccionado durante años. El desarrollo ocupó los otros tres, planeado en sprints.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Client research', es: 'Investigación' }, text: { en: 'Yanga’s needs and workflows, in depth.', es: 'Las necesidades y los flujos de trabajo de Yanga, a fondo.' } },
          { title: { en: 'User flows', es: 'Flujos de usuario' }, text: { en: 'One for each of the five roles.', es: 'Uno para cada uno de los cinco roles.' } },
          { title: { en: 'Wireframes', es: 'Wireframes' }, text: { en: 'The whole app, on mobile and desktop.', es: 'Toda la aplicación, para móvil y escritorio.' } },
          { title: { en: 'Branding and screens', es: 'Branding y vistas' }, text: { en: 'Style, colors, shapes and type, applied to every screen.', es: 'Estilo, colores, formas y tipografía, aplicados a cada vista.' } },
          { title: { en: 'Development', es: 'Desarrollo' }, text: { en: 'The other three months, task by task in sprints.', es: 'Los otros tres meses, tarea por tarea en sprints.' } },
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'One pipeline for every casting', es: 'Un mismo proceso para cada casting' },
      text: {
        en: 'The hardest part to design and build was the pipeline every project goes through, from the casting call to the client. It had to be flexible enough for any project, and still easy to use.',
        es: 'Lo más difícil de diseñar y construir fue el proceso por el que pasa cada proyecto, desde la convocatoria hasta lx cliente. Tenía que ser lo bastante flexible para cualquier proyecto, y aun así fácil de usar.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Project', es: 'Proyecto' }, text: { en: 'Yanga creates the project and its casting calls.', es: 'Yanga crea el proyecto y sus convocatorias.' } },
          { title: { en: 'Applications', es: 'Postulaciones' }, text: { en: 'Talent and agencies apply, and the staff curate the applications.', es: 'Los talentos y las agencias se postulan, y el staff selecciona las postulaciones.' } },
          { title: { en: 'Deliveries', es: 'Entregas' }, text: { en: 'The chosen applications go on to deliveries, which are curated too.', es: 'Las postulaciones elegidas pasan a entregas, que también se seleccionan.' } },
          { title: { en: 'Presentations', es: 'Presentaciones' }, text: { en: 'The staff build presentations from the deliveries.', es: 'El staff arma presentaciones a partir de las entregas.' } },
          { title: { en: 'Client', es: 'Cliente' }, text: { en: 'Reviews the presentation, marks favorites and leaves notes.', es: 'Revisa la presentación, marca favoritos y deja notas.' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Five roles, each with its own flow', es: 'Cinco roles, cada uno con su flujo' },
      text: {
        en: 'Everyone involved in a casting works on the platform, and each role only sees what it needs.',
        es: 'Todas las personas que participan en un casting trabajan en la plataforma, y cada rol solo ve lo que necesita.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Role', es: 'Rol' },
          { en: 'What they do', es: 'Qué hace' },
        ],
        rows: [
          [{ en: 'Admin', es: 'Admin' }, { en: 'Manages every user and agency account, and some global settings', es: 'Gestiona todas las cuentas de usuario y de agencia, y algunas configuraciones globales' }],
          [{ en: 'Staff (Casting and Booking)', es: 'Staff (Casting y Booking)' }, { en: 'Run the castings; Booking can also edit talent profiles', es: 'Llevan los castings; Booking también puede editar los perfiles de los talentos' }],
          [{ en: 'Talent', es: 'Talentos' }, { en: 'Keep one profile and apply to open casting calls with photos and videos', es: 'Mantienen un perfil y se postulan a las convocatorias abiertas con fotos y videos' }],
          [{ en: 'Agencies', es: 'Agencias' }, { en: 'Manage several talents from one account and apply for them', es: 'Gestionan varios talentos desde una cuenta y los postulan' }],
          [{ en: 'Clients', es: 'Clientes' }, { en: 'Review the presentations, mark favorites and leave notes for Yanga', es: 'Revisan las presentaciones, marcan favoritos y dejan notas para Yanga' }],
        ],
      },
    },
    {
      type: 'result',
      title: { en: '1,400+ talent profiles', es: 'Más de 1400 talentos' },
      text: {
        en: 'After the first round of sign-ups, the platform already holds more than 1,400 talent profiles, which the Yanga team can browse and filter.',
        es: 'Tras la primera ronda de registros, la plataforma ya cuenta con más de 1400 talentos, que el equipo de Yanga puede explorar y filtrar.',
      },
      visual: {
        src: 'preview.mp4',
        caption: { en: 'Filtering the talent database, then opening a profile', es: 'Filtrando la base de datos de talentos y abriendo un perfil' },
      },
    },
  ],
  whatIDid: [
    { en: 'Ran the **client research** to understand Yanga’s needs and workflows in depth', es: 'Realicé la **investigación con el cliente** para entender a fondo sus necesidades y flujos de trabajo' },
    { en: 'Designed the **user flows** for all five roles, and the **wireframes** for the whole app, on mobile and desktop', es: 'Diseñé los **flujos de usuario** de los cinco roles y los **wireframes** de toda la aplicación, para móvil y escritorio' },
    { en: 'Created the app’s **branding** (style, color palette, shape language and typography) and designed **every screen** with it', es: 'Creé el **branding** de la aplicación (estilo, paleta de colores, lenguaje de formas y tipografía) y diseñé **todas las vistas** con él' },
    { en: 'Wrote the **development plan** and assigned the tasks for each sprint', es: 'Elaboré el **plan de desarrollo** y asigné las tareas de cada sprint' },
    { en: 'Designed the **database schema** and wrote the migration scripts', es: 'Diseñé el **esquema de la base de datos** y escribí los scripts de migración' },
    { en: 'Fine-tuned every screen directly in **CSS**, and fixed and reworked parts of the **React** frontend', es: 'Ajusté y pulí todas las vistas directamente en **CSS**, y corregí y rehíce partes del frontend en **React**' },
  ],
  tech: ['React.js', 'CSS', 'PostgreSQL', 'Google Cloud', 'Firebase', 'Google Cloud Storage', 'Figma', 'dbdiagram.io', 'Miro'],
  credits: [
    { name: 'Sarah Grommelt', role: { en: 'Programming', es: 'Programación' } },
    { name: 'Rafa Arias', role: { en: 'Programming', es: 'Programación' } },
  ],
};
