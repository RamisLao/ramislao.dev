/**
 * CV CONTENT — everything the CV says lives in this file.
 * Aimed at Game Programmer & Technical Designer jobs: one page, one column.
 *
 * ── How to update ──────────────────────────────────────────────────────
 * 1. Edit the texts below. Any text can be one string (same in both languages)
 *    or { es: '…', en: '…' }.
 * 2. Preview: with the dev server running (npm run dev), open
 *      http://localhost:5173/cv/cv.html?lang=en   (or ?lang=es)
 *    It updates as you save. A red banner appears if the page gets too full.
 * 3. Export the PDFs:  npm run cv
 *      cv/pdf/        full copy, to send yourself (has your phone)
 *      public/files/  website copy (no phone). It goes public when you publish.
 *
 * ── Dates ──────────────────────────────────────────────────────────────
 *   from / to: '2024-08' (year-month), '2016' (year only), or to: null = "Present".
 *
 * ── Privacy ────────────────────────────────────────────────────────────
 *   This file is public on GitHub. Phone, legal name and birth date never go
 *   here: use cv/private.js (see cv/private.example.js).
 * ──────────────────────────────────────────────────────────────────────
 */

export const cv = {
  name: 'Ramis Lao',
  role: { en: 'Game Programmer & Technical Designer', es: 'Programación de videojuegos y diseño técnico' },

  // row: 1 → second line.
  // { private: 'name' } → a line kept in cv/private.js, which is not uploaded to GitHub.
  contact: [
    { text: { en: 'Mexico City (UTC−6), remote', es: 'Ciudad de México (UTC−6), remoto' } },
    { text: { en: 'Bilingual: English and Spanish', es: 'Bilingüe: español e inglés' } },
    { text: 'ramislao@craftedmayhem.studio', href: 'mailto:ramislao@craftedmayhem.studio' },
    { private: 'phone' },
    { row: 1, text: 'ramislao.craftedmayhem.studio', href: 'https://ramislao.craftedmayhem.studio' },
    { row: 1, text: 'linkedin.com/in/ramis-lao', href: 'https://www.linkedin.com/in/ramis-lao/' },
    { row: 1, text: 'github.com/RamisLao', href: 'https://github.com/RamisLao' },
  ],

  // [text](https://…) makes a link
  summary: {
    en: 'I design and program gameplay systems in Unity, and build tools that help designers try ideas fast and find the fun. Lead programmer and co-designer of Party Demon, released on [Steam](https://store.steampowered.com/app/1659530/Party_Demon/). Ten years building software, the last five making games.',
    es: 'Diseño y programo sistemas de gameplay en Unity, y construyo herramientas para que el equipo de diseño pruebe ideas rápido y encuentre lo divertido. En Party Demon, publicado en [Steam](https://store.steampowered.com/app/1659530/Party_Demon/), lideré la programación y codiseñé el juego. Diez años desarrollando software, los últimos cinco haciendo videojuegos.',
  },

  skills: [
    { name: { en: 'Engines & languages', es: 'Motores y lenguajes' },
      text: { en: 'Unity, C#, Unreal Engine 5 (Blueprints), Python, JavaScript / TypeScript, SQL', es: 'Unity, C#, Unreal Engine 5 (Blueprints), Python, JavaScript / TypeScript, SQL' } },
    { name: { en: 'Gameplay programming', es: 'Gameplay' },
      text: { en: 'enemy AI, pathfinding, combat, cards, inventory, interaction, save systems, event-driven architecture', es: 'IA enemiga, pathfinding, combate, cartas, inventario, interacción, guardado, arquitectura por eventos' } },
    { name: { en: 'Tools', es: 'Herramientas' },
      text: { en: 'Unity editor tools, Odin Inspector, Google Sheets pipelines, automated tests, profiling, PC / Android / iOS builds, React, Node.js, Git', es: 'editores en Unity, Odin Inspector, Google Sheets, pruebas automatizadas, profiling, builds para PC / Android / iOS, React, Node.js, Git' } },
    { name: { en: 'Design', es: 'Diseño' },
      text: { en: 'core loops, NPC behaviors, economy and progression systems, UI/UX', es: 'loops de juego, comportamientos de NPCs, sistemas de economía y progresión, UI/UX' } },
  ],

  // Each job has its own points, or a list of projects with points.
  work: [
    {
      from: '2022-04', to: null,
      mode: { en: 'Part-time', es: 'Tiempo parcial' }, // optional, shown after the dates
      org: 'Crafted Mayhem',
      title: { en: 'Lead Programmer & Technical Designer, co-founder', es: 'Programación principal y diseño técnico, cofundación' },
      projects: [
        {
          name: 'Party Demon', href: 'https://ramislao.craftedmayhem.studio/?project=party-demon',
          info: { en: 'Tower defense deck-builder · Released on [Steam](https://store.steampowered.com/app/1659530/Party_Demon/) · Team of 10 · Gamescom Latam 2025 Official Selection', es: 'Tower defense con cartas · Publicado en [Steam](https://store.steampowered.com/app/1659530/Party_Demon/) · 10 personas · Selección oficial de Gamescom Latam 2025' },
          points: [
            { en: 'Wrote most of the game’s code: architecture, deck and card systems, pathfinding, save system and most trap effects.', es: 'Escribí la mayor parte del código: arquitectura, mazo y cartas, pathfinding, guardado y la mayoría de las trampas.' },
            { en: 'Co-designed the waves, the path mechanics and the traps.', es: 'Codiseñé las oleadas, las mecánicas del camino y las trampas.' },
            { en: 'Designed and built tools for designers to make waves, traps and characters without code: 60+ waves and 50+ traps.', es: 'Diseñé y construí las herramientas para crear oleadas, trampas y personajes sin código: más de 60 oleadas y 50 trampas.' },
          ],
        },
        {
          name: 'Shutterbug Skies', href: 'https://ramislao.craftedmayhem.studio/?project=shutterbug-skies',
          info: { en: 'Idle desktop companion · Coming to [Steam](https://store.steampowered.com/app/5523830/Shutterbug_Skies_Idle_Camping/) · Team of 6 · One of 10 games Unity chose for Game Conference MX', es: 'Idle de escritorio · Pronto en [Steam](https://store.steampowered.com/app/5523830/Shutterbug_Skies_Idle_Camping/) · 6 personas · Uno de 10 juegos elegidos por Unity para Game Conference MX' },
          points: [
            { en: 'Plan sprints, and lead programming and technical design: architecture, most core systems and a custom desktop window.', es: 'Planeo los sprints y dirijo la programación y el diseño técnico: arquitectura, sistemas centrales y ventana propia.' },
            { en: 'Built a Google Sheets-to-Unity tool for about 20 kinds of data, so the team balances the game without opening Unity.', es: 'Construí una herramienta que lleva unos 20 tipos de datos de Google Sheets a Unity, para balancear sin abrirlo.' },
            { en: 'Designed most of the UI and the economy model, which paces progression across about 80 hours of play.', es: 'Diseñé la mayor parte de la UI y el modelo de economía, que reparte la progresión en unas 80 horas de juego.' },
          ],
        },
        {
          name: '[Noys Save](https://github.com/Noys-Studio/Noys-Save) & [Noys Comms](https://github.com/Noys-Studio/Noys-Comms)',
          info: { en: 'Open-source Unity packages · Solo', es: 'Paquetes de Unity de código abierto · Individual' },
          points: [
            { en: 'A save system that survives crashes and game updates, and an event system with code generators and live debugging. Both are covered by automated tests and used in Shutterbug Skies and Extraction.', es: 'Un sistema de guardado que resiste cierres inesperados y actualizaciones, y un sistema de eventos con generadores de código y depuración en vivo. Ambos tienen pruebas automatizadas y se usan en Shutterbug Skies y Extraction.' },
          ],
        },
        {
          name: 'Extraction', href: 'https://ramislao.craftedmayhem.studio/?project=extraction',
          info: { en: 'First-person horror · Released on [itch.io](https://ramislao.itch.io/extraction) · Team of 3', es: 'Terror en primera persona · Publicado en [itch.io](https://ramislao.itch.io/extraction) · 3 personas' },
          points: [
            { en: 'Project lead. Programmed the interaction, inspection, inventory and damage systems, and co-designed the mechanics.', es: 'Dirigí el proyecto. Programé la interacción, la inspección, el inventario y el daño, y codiseñé las mecánicas.' },
          ],
        },
        {
          name: 'Kambio', href: 'https://ramislao.craftedmayhem.studio/?project=kambio',
          info: { en: 'Home configurator for a client · Unreal Engine 5 · Team of 3', es: 'Configurador de casas para un cliente · Unreal Engine 5 · 3 personas' },
          points: [
            { en: 'Led the project and built the whole app in Blueprints: new homes need no code, and it runs on any device.', es: 'Dirigí el proyecto y construí toda la app en Blueprints: casas nuevas sin código, en cualquier dispositivo.' },
          ],
        },
      ],
    },
    {
      from: '2023-03', to: '2024-08',
      org: 'Hyperbeard', href: 'https://ramislao.craftedmayhem.studio/?project=hyperbeard',
      title: { en: 'Tools Developer', es: 'Desarrollo de herramientas (Tools Developer)' },
      points: [
        { en: 'Built the entire web app for Hyper Cheats, one of this mobile game studio’s internal tools, in React. QA, player support and social media teams use it to debug games and send rewards to players, without needing a programmer.', es: 'Construí toda la app web de Hyper Cheats, una de las herramientas internas de este estudio de videojuegos móviles, en React. QA, atención a jugadorxs y redes sociales la usan para depurar juegos y enviar recompensas, sin depender de programación.' },
        { en: 'Wrote about half of its Node.js API, and made it work in every game the studio shipped in 10 years, such as KleptoCats.', es: 'Escribí cerca de la mitad de su API en Node.js y la hice funcionar en todos los juegos que el estudio publicó en 10 años.' },
        { en: 'Rewrote the Unity localization tool so translators could work in Weblate and teams could download the texts into Unity, and reduced the build size of the studio’s games.', es: 'Reescribí la herramienta de localización en Unity para poder traducir en Weblate y descargar los textos a Unity, y reduje el tamaño de los builds de los juegos del estudio.' },
      ],
    },
    {
      from: '2021-11', to: '2022-04',
      org: 'Vancouver Film School',
      title: { en: 'Programmer & Game Designer, student games', es: 'Programación y diseño de juego, proyectos estudiantiles' },
      projects: [
        {
          name: 'Luna', href: 'https://ramislao.craftedmayhem.studio/?project=luna',
          info: { en: 'Roguelike hack-and-slash · Released on [itch.io](https://ramislao.itch.io/luna) · Team of 10 · Best Final Project award', es: 'Hack-and-slash roguelike · Publicado en [itch.io](https://ramislao.itch.io/luna) · 10 personas · Premio a Mejor Proyecto Final' },
          points: [
            { en: 'Built the tools designers used to script every level, its waves and its objectives, and each level’s own mechanic.', es: 'Construí las herramientas para armar cada nivel, sus oleadas y sus objetivos, y la mecánica propia de cada uno.' },
            { en: 'Co-designed and built the enemy AI: state machines, and enemies that coordinate to fight as a group.', es: 'Codiseñé y construí la IA: máquinas de estados y enemigos que se coordinan para pelear en grupo.' },
          ],
        },
        {
          name: 'Gummy Clash', href: 'https://ramislao.craftedmayhem.studio/?project=gummy-clash',
          info: { en: 'Local multiplayer arena · Released on [itch.io](https://ramislao.itch.io/gummy-clash) · Team of 5', es: 'Arena multijugador local · Publicado en [itch.io](https://ramislao.itch.io/gummy-clash) · 5 personas' },
          points: [
            { en: 'Programmed most of the game, including levels built from a spreadsheet that morph into each other mid-match.', es: 'Programé la mayor parte del juego, con niveles hechos en hojas de cálculo que se transforman en plena partida.' },
            { en: 'Designed how the levels work, and co-designed the main loop and the mechanics.', es: 'Diseñé cómo funcionan los niveles, y codiseñé el loop principal y las mecánicas.' },
          ],
        },
      ],
    },
  ],

  // Also inside Experience, after the jobs above: a title and a short note, on one line
  shortWork: [
    { from: '2022', to: '2022', title: { en: 'Programmer, game jam', es: 'Programación, game jam' }, org: '[Buriti](https://ramislao.craftedmayhem.studio/?project=buriti)', info: { en: 'Deck-builder on [itch.io](https://ssaannttiibb.itch.io/buriti) · 2nd place at GameJamPlus (regional) · Wrote most of the code', es: 'Juego de cartas en [itch.io](https://ssaannttiibb.itch.io/buriti) · 2.º lugar regional en GameJamPlus · Programé la mayor parte' } },
    { from: '2017-07', to: '2019-12', title: { en: 'CTO & Lead Game Designer', es: 'CTO y dirección de diseño de juego' }, org: 'Marakana Sports', info: { en: 'iPhone soccer app, tested at the World Economic Forum', es: 'App de futbol, llevada al Foro Económico Mundial' } },
    { from: '2018-01', to: '2018-12', title: { en: 'Full-Stack Software Engineer', es: 'Ingeniería full-stack' }, org: 'Catalyst', info: { en: 'Interactive Unity table shown at Hannover Messe 2018', es: 'Mesa interactiva en Unity, presentada en Hannover Messe 2018' } },
    { from: '2020', to: '2025', title: { en: 'Teacher', es: 'Docencia' }, org: { en: 'SAE & BEDU', es: 'SAE y BEDU' }, info: { en: 'Game AI, technical art, engines · Data science and machine learning, 1,000+ students', es: 'IA para videojuegos, arte técnico, motores · Ciencia de datos y ML, +1,000 estudiantes' } },
  ],

  studies: [
    { from: '2021', to: '2022', name: { en: 'Diploma in Game Design', es: 'Diploma en Diseño de Videojuegos' }, text: { en: 'Vancouver Film School. Awards: Excellence in Code, Final Project, Board Game.', es: 'Vancouver Film School. Premios: Código, Proyecto Final y Juego de Mesa.' } },
    { from: '2024', to: '2027', name: { en: 'BA in Digital Graphic Design', es: 'Licenciatura en Diseño Gráfico Digital' }, text: { en: 'UNIR. Coursework completed, graduating in April 2027.', es: 'UNIR. Créditos concluidos, titulación en abril de 2027.' } },
    { from: '2008', to: '2016', name: { en: 'Music Composition', es: 'Composición Musical' }, text: { en: 'UNAM. Coursework completed, degree not conferred. Gabino Barreda Medal (top GPA).', es: 'UNAM. Créditos concluidos, sin titulación. Medalla Gabino Barreda.' } },
  ],


  labels: {
    skills:    { en: 'Skills', es: 'Habilidades' },
    work:      { en: 'Experience', es: 'Experiencia' },
    studies:   { en: 'Education', es: 'Educación' },
    present:   { en: 'Present', es: 'Presente' },
    grade:     { en: 'GPA', es: 'Promedio' }, // website only (About → education)
  },

  // File names for the exported PDFs. The web names must match src/data/about.js → cv.
  files: {
    full: { es: 'Ramis_Lao_CV_ES.pdf', en: 'Ramis_Lao_CV_EN.pdf' },
    web:  { es: 'ramis-lao-cv-es.pdf', en: 'ramis-lao-cv-en.pdf' },
  },

  // ── WEBSITE ONLY: About → Education ───────────────────
  // Not printed in the CV (that uses "studies" above).
  // badge: one award, or a list of awards: [{ es, en }, { es, en }]
  // siteFirst: true → shown before the others (the rest stay newest first)
  education: [
    {
      years: '2024 – 2027',
      site: true,
      name: { es: 'Licenciatura en Diseño Gráfico Digital', en: 'BA in Digital Graphic Design' },
      note: { es: 'Créditos concluidos, titulación en abril de 2027', en: 'Coursework completed, graduating in April 2027' },
      grade: '9.48 / 10',
      where: 'UNIR',
      badge: [{ es: 'Diploma en Bases Técnicas del Diseño', en: 'Diploma in Technical Foundations of Design' }, { es: 'Diploma en Producción y Desarrollo de Diseño Gráfico', en: 'Diploma in Graphic Design Production and Development' }, { es: 'Diploma en Desarrollo del Diseño Web', en: 'Diploma in Web Design Development' }],
    },
    {
      years: '2008 – 2016',
      site: true,
      name: { es: 'Licenciatura en Composición Musical', en: 'BA in Music Composition' },
      note: { es: 'Créditos concluidos, sin titulación', en: 'Coursework completed, degree not conferred' },
      grade: '9.7 / 10',
      where: { es: 'Facultad de Música, UNAM', en: 'Faculty of Music, UNAM' },
      badge: [{ es: 'Medalla Gabino Barreda', en: 'Gabino Barreda Medal' }, { es: 'Diploma de Aprovechamiento por Excelencia Académica, 4 años seguidos', en: 'Academic Excellence Diploma, 4 years in a row' }],
    },
  ],
  courses: [
    {
      years: '2021 – 2022',
      site: true,
      siteFirst: true,
      name: { es: 'Diploma en Diseño de Videojuegos', en: 'Diploma in Game Design' },
      grade: '94.15 / 100',
      where: { es: 'Vancouver Film School, Canadá', en: 'Vancouver Film School, Canada' },
      badge: [{ es: 'Premio a la Excelencia en Código', en: 'Award for Excellence in Code' }, { es: 'Beca “VFS’ My Year”', en: '“VFS’ My Year” Scholarship' }, { es: 'Premio a Mejor Juego de Mesa', en: 'Best Board Game award' }, { es: 'Premio a Mejor Proyecto Final', en: 'Best Final Project award' }],
    },
    {
      years: '2016 – 2017',
      site: true,
      name: { es: 'Especialización en Fundamentos de Computación', en: 'Fundamentals of Computing Specialization' },
      note: { es: 'Ciencias de la computación de primer año: programación en Python y algoritmos', en: 'First-year computer science: programming in Python and algorithms' },
      where: { es: 'Rice University, en Coursera', en: 'Rice University, on Coursera' },
    },
  ],
};
