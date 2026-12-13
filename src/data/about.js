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
  showCV: false, // true shows the "Download CV" button again

  // Paragraphs are separated by a blank line (\n\n). Wrap keywords in **double asterisks** to highlight them.
  bio: {
    en: 'Hi! I’m Ramis Lao, a **game programmer and technical designer** based in Mexico City.\n\nI’ve been building interactive software for ten years, the last five of them making games. With my studio, Crafted Mayhem, I launched Party Demon on Steam, and I now lead the team building Shutterbug Skies. At Hyperbeard, I built Hyper Cheats, the QA and live-ops platform used across all their games.\n\n**I specialize in systems**: architecture, economies, save systems and the tools designers use, two of which I’ve released as open source. I also design UI/UX, and I composed the music for two of my games.\n\nOutside games, I’ve been a startup CTO and built apps for clients ([Beyond Games](#projects-beyond)), and I’ve taught for twenty years, including university courses in game development ([Teaching](#teaching)).\n\nI’m looking for a **full-time remote role** at a small or mid-sized studio, in English or Spanish. If that sounds like your team, write to me!',
    es: '¡Hola! Soy Ramis Lao. **Programo videojuegos y hago diseño técnico** desde la Ciudad de México.\n\nLlevo diez años desarrollando software interactivo, los últimos cinco haciendo videojuegos. Con mi estudio, Crafted Mayhem, lancé Party Demon en Steam, y ahora dirijo al equipo que desarrolla Shutterbug Skies. En Hyperbeard construí Hyper Cheats, la plataforma de QA y live ops que usan en todos sus juegos.\n\n**Me especializo en sistemas**: arquitectura, economías, sistemas de guardado y las herramientas que usa el equipo de diseño, dos de las cuales publiqué como código abierto. También diseño UI/UX, y compuse la música de dos de mis juegos.\n\nFuera de los videojuegos, fui CTO de una startup y he construido apps para clientes ([Más allá de los juegos](#projects-beyond)), y llevo veinte años enseñando, incluidos cursos universitarios de desarrollo de videojuegos ([Docencia](#teaching)).\n\nBusco un puesto **de tiempo completo y remoto** en un estudio pequeño o mediano, para trabajar en inglés o en español. Si suena a tu equipo, ¡escríbeme!',
  },



  /**
   * Skills, shown as playful cards.
   * shape: circle | half | arch | square | triangle | ring | pill
   * color: a color token from src/styles/tokens.css, e.g. 'var(--primary)' (any CSS color also works).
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
      shape: 'circle', color: 'var(--primary)',
      name: { en: 'Systems design', es: 'Diseño de sistemas' },
      line: { en: 'Economies, progression and level rules, planned with models and spreadsheets.', es: 'Economías, progresión y reglas de niveles, planeadas con modelos y hojas de cálculo.' },
    },
    {
      shape: 'arch', color: 'var(--highlight)',
      name: { en: 'UI/UX design', es: 'Diseño UI/UX' },
      line: { en: 'Game screens and internal tools, from wireframes to the final build.', es: 'Pantallas de juegos y herramientas internas, de los wireframes a la versión final.' },
    },
    {
      shape: 'triangle', color: 'var(--primary-deep)',
      name: { en: 'Leading teams', es: 'Liderazgo de equipos' },
      line: { en: 'Planning sprints, unblocking people and taking small teams to a finished product.', es: 'Planear sprints, destrabar al equipo y llevar equipos pequeños hasta un producto terminado.' },
    },
    {
      shape: 'half', color: 'var(--accent)',
      name: { en: 'Full-stack web', es: 'Desarrollo web full-stack' },
      line: { en: 'React and Node.js apps, from the database to the screens.', es: 'Aplicaciones en React y Node.js, de la base de datos a las pantallas.' },
    },
    {
      shape: 'circle', color: 'var(--secondary)',
      name: { en: 'Teaching', es: 'Enseñanza' },
      line: { en: 'Explaining complex systems clearly, in classrooms and in teams.', es: 'Explicar sistemas complejos con claridad, en el aula y en los equipos.' },
    },
  ],

  // Tools & tech, grouped. Every tool listed in a project's "Tools & tech" should appear here.
  // An item can be a plain name or { en, es } when it needs translating.
  software: [
    { group: { en: 'Engines', es: 'Motores' }, items: ['Unity', 'Unreal Engine 5', 'Blueprints', 'Pixel Streaming', 'Nanite + Lumen', 'Data Assets', 'Datasmith'] },
    { group: { en: 'Unity packages', es: 'Paquetes de Unity' }, items: ['URP', 'Cinemachine', 'Addressables', 'DOTween', 'Odin Inspector', 'Easy Save 3', 'Unity Splines', 'Unity Test Framework', 'Unity Package Manager', 'Noys Save', 'Noys Comms'] },
    { group: { en: 'Languages', es: 'Lenguajes' }, items: ['C#', 'C++', 'JavaScript', 'TypeScript', 'Python', 'Swift', 'HTML & CSS'] },
    { group: { en: 'Web & backend', es: 'Web y backend' }, items: ['React', 'Node.js', 'Express', 'jQuery', 'D3.js', 'p5.js', 'three.js', 'WebSockets', 'JWT', 'MySQL', 'PostgreSQL', 'Firebase', 'Firebase Cloud Messaging', 'Google Cloud', 'Google Cloud Storage'] },
    { group: { en: 'Audio', es: 'Audio' }, items: ['FMOD', 'Wwise', 'MIDI'] },
    { group: { en: 'Hardware & computer vision', es: 'Hardware y visión por computadora' }, items: ['OpenCV', 'PoseNet', { en: 'Infrared cameras', es: 'Cámaras infrarrojas' }, 'RFID', 'Windows API'] },
    { group: { en: 'Data & ML', es: 'Datos y ML' }, items: [{ en: 'Neural networks', es: 'Redes neuronales' }, 'pandas', 'NumPy', 'scikit-learn', 'Jupyter'] },
    { group: { en: 'Design', es: 'Diseño' }, items: ['Figma', 'Aseprite', 'Blender', 'Photoshop', 'Illustrator', 'InDesign', 'Affinity', 'Canva', 'dbdiagram.io'] },
    { group: { en: 'Video & social media', es: 'Video y redes sociales' }, items: ['Premiere', 'DaVinci Resolve', 'CapCut', 'Instagram Edits', 'Instagram', 'WhatsApp'] },
    { group: { en: 'Workflow', es: 'Flujo de trabajo' }, items: ['Git', 'Google Sheets', 'Miro', 'Trello'] },
  ],

};
