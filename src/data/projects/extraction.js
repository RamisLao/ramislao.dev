export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'extraction',                                  // = this file's name, no spaces
  title: 'Extraction',
  type: 'videogame',                           // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'gameDesigner', 'producer'],              // keys from taxonomy.js → roles
  start: 2024,
  end: 2025,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'primary',                            // colors from config.js, used when there's no cover
  engine: 'Unity',                         // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                        // card image, 16:9
  preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'https://www.youtube.com/watch?v=I2VMwEIasUI', caption: { en: 'A playthrough of the whole game', es: 'Una partida completa del juego' } },
    { src: 'screenshot_1.jpg', caption: { en: 'Are mantises really a person’s best friend?', es: '¿De verdad las mantis son las mejores amigas de las personas?' } },
    { src: 'screenshot_2.jpg', caption: { en: 'Following the colored cables to untangle the mystery', es: 'Sigue los cables de colores para desenredar el misterio' } },
    { src: 'screenshot_3.jpg', caption: { en: 'What’s going on outside the kitchen?', es: '¿Qué está pasando fuera de la cocina?' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://craftedmayhem.studio/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  itch: 'https://ramislao.itch.io/extraction',
  links: [
    { label: { en: 'Our save system: Noys Save', es: 'Nuestro sistema de guardado: Noys Save' }, url: 'https://github.com/Noys-Studio/Noys-Save' },
    { label: { en: 'Our events system: Noys Comms', es: 'Nuestro sistema de eventos: Noys Comms' }, url: 'https://github.com/Noys-Studio/Noys-Comms' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A short first-person psychological horror game where you wake up held captive in an unfamiliar apartment.',
    es: 'Un juego corto de horror psicológico en primera persona en el que despiertas en cautiverio en un departamento desconocido.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '3 people', es: '3 personas' },
    platform: 'PC (Windows) · itch.io',
    format: { en: 'First-person psychological horror', es: 'Horror psicológico en primera persona' },
    status: { en: 'Released', es: 'Publicado' },
    impact: { en: '', es: '' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Extraction is a short psychological horror game where you wake up in an unfamiliar apartment and explore it to find out why you’re there and who is holding you captive.\n\nIt was a short project we made to test our development pipeline and to finish some tools we’ve used in our later projects, such as Noys Save, our save system, and Noys Comms, our system for connecting game systems in Unity. Extraction was the first real game built on both.',
    es: 'Extraction es un videojuego corto de horror psicológico en el que despiertas en un departamento desconocido y lo exploras para descubrir qué haces ahí y quién te tiene en cautiverio.\n\nFue un proyecto breve que hicimos para poner a prueba nuestro pipeline de desarrollo y terminar algunas herramientas que hemos usado en nuestros proyectos posteriores, como Noys Save, nuestro sistema de guardado, y Noys Comms, nuestro sistema para conectar los sistemas de un juego en Unity. Extraction fue el primer juego real hecho con ambos.',
  },
  highlights: [
    {
      type: 'challenge',
      title: { en: 'A one-month plan', es: 'Un plan de un mes' },
      text: {
        en: 'We first planned the game for one month. It took about three, so we kept cutting and reshaping the original idea to finish it, instead of letting it grow.',
        es: 'Al principio planeamos el juego para un mes. Nos tomó unos tres, así que fuimos recortando y ajustando la idea original para terminarlo, en lugar de dejar que creciera.',
      },
    },
    {
      type: 'decision',
      title: { en: 'Everything you touch', es: 'Todo lo que tocas' },
      text: {
        en: 'I built the interaction system from scratch, with four kinds of objects: things you press, like machines and the radio; notes and objects you inspect up close, with the background blurred; doors and drawers you drag; and keys and batteries you pick up. One raycast from the player finds the object and shows the right action icon, and designers connect what each object does, like sounds, locks and puzzles, without code.',
        es: 'Construí desde cero el sistema de interacción, con cuatro tipos de objetos: cosas que presionas, como máquinas y el radio; notas y objetos que inspeccionas de cerca, con el fondo desenfocado; puertas y cajones que arrastras; y llaves y baterías que recoges. Un solo raycast desde lx jugadorx encuentra el objeto y muestra el ícono de la acción correcta, y el equipo de diseño conecta lo que hace cada objeto, como sonidos, cerraduras y acertijos, sin código.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Doors you push with the mouse', es: 'Puertas que empujas con el mouse' },
      text: {
        en: 'Doors, drawers and wardrobes open as you move the mouse, with speed, inertia and damping, so opening a door slowly feels tense. Turning your view slows down while you hold one. They can be locked until you find the right key, and they open or close on their own when the story needs it.',
        es: 'Las puertas, cajones y roperos se abren al mover el mouse, con velocidad, inercia y amortiguación, así que abrir una puerta despacio genera tensión. La cámara gira más lento mientras sostienes una. Pueden estar cerradas con llave hasta que encuentras la correcta, y se abren o cierran solas cuando la historia lo necesita.',
      },
    },
    {
      type: 'decision',
      title: { en: 'Building with existing assets', es: 'Construir con assets existentes' },
      text: {
        en: 'Because of the short development time we agreed on, we built much of the environment with assets from the Unity Asset Store. This sped up our process enormously and let us create a dark, realistic atmosphere on a very small budget.',
        es: 'Por el poco tiempo de desarrollo que acordamos, construimos gran parte del escenario con assets de la Unity Asset Store. Esto aceleró muchísimo nuestro proceso y nos permitió crear un ambiente tenebroso y realista con muy poco presupuesto.',
      },
    },
  ],
  whatIDid: [
    { en: 'Managed the **project**, planned each person’s **tasks** and made sure the game was **finished on time**', es: 'Gestioné el **proyecto**, planeé las **tareas** de cada persona y me aseguré de que el juego se **terminara a tiempo**' },
    { en: 'Programmed the **interaction system**, the **physical doors and drawers**, the **inventory**, each room’s **puzzles** and the **menus**', es: 'Programé el **sistema de interacción**, las **puertas y cajones físicos**, el **inventario**, los **acertijos** de cada cuarto y los **menús**' },
    { en: 'Tested and fixed our tools **Noys Save** and **Noys Comms** in a real game, before using them in later projects', es: 'Probé y corregí nuestras herramientas **Noys Save** y **Noys Comms** en un juego real, antes de usarlas en proyectos posteriores' },
    { en: 'Designed the **narrative experience** and the **game mechanics** together with Rafa', es: 'Junto con Rafa, diseñé la **experiencia narrativa** y las **mecánicas** del juego' },
  ],
  tech: ['Unity', 'C#', 'Wwise', 'Noys Save', 'Noys Comms', 'DOTween', 'Unity Splines'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Sarah Grommelt', role: { en: 'Programming, audio and the Wwise integration', es: 'Programación, audio y la integración con Wwise' } },
    { name: 'Rafa Arias', role: { en: 'Programming & technical art, including the procedural hoses', es: 'Programación y arte técnico, incluidas las mangueras procedurales' } },
  ],
};
