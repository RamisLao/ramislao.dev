/**
 * ABOUT SECTION
 */

export const about = {
  // Put your photo in /public/media/about/ and set e.g. '/media/about/photo.jpg'.
  // While empty, a placeholder illustration is shown.
  photo: '/media/about/me.jpg',

  // Your CV: put the PDF in /public/files/ and write its filename.
  // One file for both languages:   cv: 'ramis-lao-cv.pdf',
  // Or one per language:           cv: { en: 'ramis-lao-cv-en.pdf', es: 'ramis-lao-cv-es.pdf' },
  // The "Download CV" button only appears once the file actually exists.
  // These two are made by `npm run cv` (names set in cv/data.js → files.web).
  cv: { en: 'ramis-lao-cv-en.pdf', es: 'ramis-lao-cv-es.pdf' },
  showCV: true, // true shows the "Download CV" button again

  // Paragraphs are separated by a blank line (\n\n). Wrap keywords in **double asterisks** to highlight them.
  // Links: [text](#section) goes to a section, [text](?project=id) opens that project's side sheet.
  bio: {
    en: 'Hi! I’m Ramis Lao, a **game programmer and technical designer** based in Mexico City.\n\nI’ve been building interactive software for ten years, the last five of them making games. I studied Game Design at Vancouver Film School, where I won the **Award for Excellence in Code**. At Crafted Mayhem, a small indie studio I co-founded, I was lead programmer on [Party Demon](?project=party-demon), released on Steam, and I’m now making [Shutterbug Skies](?project=shutterbug-skies) in a team of six. At Hyperbeard, a mobile game studio, I built [Hyper Cheats](?project=hyperbeard), the QA and live-ops platform used across all their games.\n\n**I specialize in systems**: architecture, economies, save systems and the tools designers use. I’ve released two of them as open source: [Noys Save](?project=noys-save) and [Noys Comms](?project=noys-comms). I also design UI/UX, and I’ve composed music for some of my games.\n\nI’ve also been CTO and lead game designer at a [startup](?project=marakana-sports). Outside games, I’ve built software for clients and artists, and I’ve taught for twenty years, including university courses in game development.\n\nI’m looking for a **full-time remote role** at a small or mid-sized studio, in English or Spanish. If that sounds like your team, write to me!',
    es: '¡Hola! Soy Ramis Lao. **Programo videojuegos y hago diseño técnico** desde la Ciudad de México.\n\nLlevo diez años desarrollando software interactivo, los últimos cinco haciendo videojuegos. Estudié Diseño de Videojuegos en Vancouver Film School, donde gané el **Premio a la Excelencia en Código**. En Crafted Mayhem, un pequeño estudio indie que cofundé, lideré la programación de [Party Demon](?project=party-demon), publicado en Steam, y ahora hago [Shutterbug Skies](?project=shutterbug-skies) en un equipo de seis personas. En Hyperbeard, un estudio de videojuegos móviles, construí [Hyper Cheats](?project=hyperbeard), la plataforma de QA y live ops que usan en todos sus juegos.\n\n**Me especializo en sistemas**: arquitectura, economías, sistemas de guardado y las herramientas que usa el equipo de diseño. Publiqué dos de ellas como código abierto: [Noys Save](?project=noys-save) y [Noys Comms](?project=noys-comms). También diseño UI/UX, y he compuesto música para algunos de mis juegos.\n\nTambién fui CTO y dirigí el diseño de juego en una [startup](?project=marakana-sports). Fuera de los videojuegos, he desarrollado software para clientes y artistas, y llevo veinte años enseñando, incluidos cursos universitarios de desarrollo de videojuegos.\n\nBusco un puesto **de tiempo completo y remoto** en un estudio pequeño o mediano, para trabajar en inglés o en español. Si suena a tu equipo, ¡escríbeme!',
  },



  /**
   * Skills, shown as playful cards.
   * shape: circle | half | arch | square | triangle | ring | pill
   * color: a color token from src/styles/tokens.css, e.g. 'var(--primary)' (any CSS color also works).
   *        Keep the same 6 colors repeating in order: the grid has up to 4 columns, so no two
   *        cards that touch get the same color.
   *        Skip the light ones (--pop, --pop-soft, --primary-soft, --accent-soft): their cards look washed out next to the rest.
   */
  skills: [
    {
      shape: 'square', color: 'var(--primary-deep)',
      name: { en: 'Gameplay programming', es: 'Programación de gameplay' },
      line: { en: 'Combat, enemy AI, waves and multiplayer, easy for designers to tune and change.', es: 'Combate, IA de enemigos, oleadas y multijugador, fáciles de ajustar y cambiar para el equipo de diseño.' },
    },
    {
      shape: 'ring', color: 'var(--secondary)',
      name: { en: 'Architecture & testing', es: 'Arquitectura y pruebas' },
      line: { en: 'Systems that talk through events, save systems, and automated tests that catch bugs early.', es: 'Sistemas que se comunican por eventos, sistemas de guardado y pruebas automatizadas que detectan errores a tiempo.' },
    },
    {
      shape: 'pill', color: 'var(--accent)',
      name: { en: 'Tools & pipelines', es: 'Herramientas y pipelines' },
      line: { en: 'Editors and data pipelines that let designers build without waiting on code.', es: 'Editores y pipelines de datos para que el equipo de diseño construya sin esperar a programación.' },
    },
    {
      shape: 'circle', color: 'var(--tertiary)',
      name: { en: 'Systems design', es: 'Diseño de sistemas' },
      line: { en: 'Economies, progression and level rules, planned with models and spreadsheets.', es: 'Economías, progresión y reglas de niveles, planeadas con modelos y hojas de cálculo.' },
    },
    {
      shape: 'arch', color: 'var(--primary)',
      name: { en: 'UI/UX design', es: 'Diseño UI/UX' },
      line: { en: 'Game screens and internal tools, from wireframes to the final build.', es: 'Pantallas de juegos y herramientas internas, de los wireframes a la versión final.' },
    },
    {
      shape: 'triangle', color: 'var(--highlight)',
      name: { en: 'Leading teams', es: 'Liderazgo de equipos' },
      line: { en: 'Planning sprints, unblocking people and taking small teams to a finished product.', es: 'Planear sprints, destrabar al equipo y llevar equipos pequeños hasta un producto terminado.' },
    },
    {
      shape: 'half', color: 'var(--primary-deep)',
      name: { en: 'Full-stack web', es: 'Desarrollo web full-stack' },
      line: { en: 'React and Node.js apps, from the database to the screens.', es: 'Aplicaciones en React y Node.js, de la base de datos a las pantallas.' },
    },
    {
      shape: 'circle', color: 'var(--secondary)',
      name: { en: 'Teaching', es: 'Enseñanza' },
      line: { en: 'Explaining complex systems clearly, in classrooms and in teams.', es: 'Explicar sistemas complejos con claridad, en el aula y en los equipos.' },
    },
  ],

  // Tools & tech. "core" are the tools I know best (shown first, larger);
  // "software" is the rest, grouped: only tools I could start using tomorrow. Small details live in each project's sheet.
  // An item can be a plain name or { en, es } when it needs translating.
  core: ['Unity', 'C#', 'Git', 'Odin Inspector', 'Google Sheets', 'Python', 'JavaScript / TypeScript', 'React', 'Node.js', 'PostgreSQL / MySQL', 'Figma', 'Aseprite'],
  software: [
    { group: { en: 'Game development', es: 'Desarrollo de videojuegos' }, items: ['Unreal Engine 5', 'Blueprints', 'URP', 'Cinemachine', 'Addressables', 'DOTween', 'Unity Test Framework'] },
    { group: { en: 'Programming', es: 'Programación' }, items: ['HTML & CSS', 'Express', 'Firebase', 'Google Cloud', 'WebSockets'] },
    { group: { en: 'Data & ML', es: 'Datos y ML' }, items: ['pandas', 'NumPy', 'scikit-learn'] },
    { group: { en: 'Design & media', es: 'Diseño y medios' }, items: ['Photoshop', 'Illustrator', 'InDesign', 'Affinity', 'Premiere', 'DaVinci Resolve'] },
    { group: { en: 'Workflow', es: 'Flujo de trabajo' }, items: ['Jira', 'Miro', 'Trello'] },
  ],


};
