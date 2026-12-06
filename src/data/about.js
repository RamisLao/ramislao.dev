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
    en: 'Hi! I’m Ramis Lao, a **game programmer and technical designer** based in Mexico City.\n\nI’ve been building interactive software for **ten years**, the last five of them making games. With my studio, Crafted Mayhem, I took **Party Demon** from start to launch on Steam, and I’m now building **Shutterbug Skies**, an idle game whose demo is almost ready. At **Hyperbeard**, I built tools and maintained games like Kleptocats and Clawbert. **I specialize in systems**: economies, save systems, game states and the tools designers use. I also have experience in graphic design and teaching.\n\nI’m looking for a **full-time remote role** at a small or mid-sized studio, working in **English or Spanish**. If that sounds like your team, write to me!',
    es: '¡Hola! Soy Ramis Lao. **Programo videojuegos y hago diseño técnico** desde la Ciudad de México.\n\nLlevo **diez años** desarrollando software interactivo, los últimos cinco haciendo videojuegos. Con mi estudio, Crafted Mayhem, llevé **Party Demon** desde el inicio hasta su lanzamiento en Steam, y ahora desarrollo **Shutterbug Skies**, un juego idle cuya demo está casi lista. En **Hyperbeard** desarrollé herramientas y di mantenimiento a juegos como Kleptocats y Clawbert. **Me especializo en sistemas**: economías, sistemas de guardado, estados de juego y las herramientas que usa el equipo de diseño. También tengo experiencia en diseño gráfico y docencia.\n\nBusco un puesto **de tiempo completo y remoto** en un estudio pequeño o mediano, para trabajar **en inglés o en español**. Si suena a tu equipo, ¡escríbeme!',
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
      name: { en: 'Programming', es: 'Programación' },
      line: { en: 'Game systems that hold up and are easy to change.', es: 'Sistemas de juego sólidos y fáciles de modificar.' },
    },
    {
      shape: 'pill', color: 'var(--secondary)',
      name: { en: 'Tools & pipelines', es: 'Herramientas y pipelines' },
      line: { en: 'Tools that help the whole team move faster.', es: 'Herramientas para que todo el equipo avance más rápido.' },
    },
    {
      shape: 'circle', color: 'var(--accent)',
      name: { en: 'Game design', es: 'Diseño de juegos' },
      line: { en: 'Turning systems into fun.', es: 'Convertir sistemas en diversión.' },
    },
    {
      shape: 'arch', color: 'var(--primary)',
      name: { en: 'UI/UX design', es: 'Diseño UI/UX' },
      line: { en: 'Designing around the people who use it.', es: 'Diseñar pensando en quienes lo usan.' },
    },
    {
      shape: 'triangle', color: 'var(--highlight)',
      name: { en: 'Production', es: 'Producción' },
      line: { en: 'Seeing projects through to the end.', es: 'Llevar los proyectos hasta el final.' },
    },
    {
      shape: 'ring', color: 'var(--primary-deep)',
      name: { en: 'Project management', es: 'Gestión de proyectos' },
      line: { en: 'Careful planning to deliver on time.', es: 'Planear con precisión para entregar a tiempo.' },
    },
    {
      shape: 'half', color: 'var(--accent-text)',
      name: { en: 'Teaching', es: 'Enseñanza' },
      line: { en: 'Making hard things enjoyable.', es: 'Hacer disfrutable lo difícil.' },
    },
    {
      shape: 'circle', color: 'var(--secondary)',
      name: { en: 'Communication', es: 'Comunicación' },
      line: { en: 'Helping people and ideas connect.', es: 'Facilitar la conexión entre personas e ideas.' },
    },
  ],

  // Software & technical capabilities, grouped. (Starter list — edit to match.)
  software: [
    { group: { en: 'Games', es: 'Juegos' }, items: ['Unity', 'Unreal Engine 5', 'Aseprite', 'Blender'] },
    { group: { en: 'Development', es: 'Desarrollo' }, items: ['JavaScript', 'TypeScript', 'C#', 'C++', 'Python', 'HTML & CSS', 'React', 'Node.js', 'three.js'] },
    { group: { en: 'Design', es: 'Diseño' }, items: ['Figma', 'Photoshop', 'Illustrator', 'InDesign', 'Affinity'] },
    { group: { en: 'Workflow', es: 'Flujo de trabajo' }, items: ['Git', 'Miro', 'Trello'] },
    { group: { en: 'Video Editing', es: 'Edición de Video' }, items: ['Premiere', 'Davinci Resolve', 'Instagram Edits', 'Capcut'] },
    { group: { en: 'Data & ML', es: 'Datos y ML' }, items: ['pandas', 'NumPy', 'scikit-learn', 'Jupyter'] },
  ],
};
