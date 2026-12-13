export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'catalyst',                              // = this file's name, no spaces
  title: 'Hannover Messe Touch Table',
  type: 'other',                               // a key from taxonomy.js → projectTypes
  roles: ['programmer'],                       // keys from taxonomy.js → roles
  start: 2018,
  // end: 2019,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'accent',                             // colors from config.js, used when there's no cover
  engine: 'Unity',                         // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                        // card image, 16:9
  preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'booth.mp4', caption: { en: 'The table at Mexico’s booth, Hannover Messe 2018', es: 'La mesa en el pabellón de México, Hannover Messe 2018' } },
    { src: 'piece_menu.mp4', caption: { en: 'A piece placed on a module opens its industry’s menu', es: 'Una pieza colocada en un módulo abre el menú de su industria' } },
    { src: 'video.mp4', caption: { en: 'Opening a video inside an industry’s section', es: 'Abriendo un video dentro de la sección de una industria' } },
    { src: 'visit.mp4', caption: { en: 'Angela Merkel’s visit to the table', es: 'La visita de Angela Merkel a la mesa' } },
    { src: 'pieces.jpg', caption: { en: 'The pieces, one per industry, each with an RFID tag', es: 'Las piezas, una por industria, cada una con una etiqueta RFID' } },
    { src: 'under_table.jpg', caption: { en: 'Under the table: projectors and PCs for the modules', es: 'Debajo de la mesa: proyectores y computadoras de los módulos' } },
    { src: 'team.jpg', caption: { en: 'Our team of three, in front of the table', es: 'Nuestro equipo de tres, frente a la mesa' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Catalyst', url: '', type: 'studio' }, // who/how you made it · type: studio · startup · company · collective · freelance · independent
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
    en: 'A round touch table, 5 meters across and split into 8 modules, where Hannover Messe visitors used physical RFID pieces and their fingers to explore investment opportunities in Mexico.',
    es: 'Una mesa táctil redonda de 5 metros de diámetro, dividida en 8 módulos, donde lxs visitantes de Hannover Messe usaban piezas físicas con RFID y sus dedos para explorar oportunidades de inversión en México.',
  },
  summary: {
    en: 'I was a full-stack software engineer at Catalyst. I wrote the **Unity app** that ran on each of the table’s **8 modules**, the **OpenCV** code that found and tracked fingers in each module’s **infrared camera**, and the link between the **RFID readers** and the app.',
    es: 'Trabajé en Catalyst como ingenierx de software full-stack. Escribí la **aplicación en Unity** que corría en cada uno de los **8 módulos** de la mesa, el código en **OpenCV** que encontraba y seguía los dedos en la **cámara infrarroja** de cada módulo, y la conexión entre los **lectores RFID** y la aplicación.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '3 people · 3 months', es: '3 personas · 3 meses' },
    platform: { en: 'Custom-made hardware · 8 modules', es: 'Hardware hecho a la medida · 8 módulos' },
    format: { en: 'Unity app + touchscreen table', es: 'App en Unity + mesa táctil' },
    status: { en: 'Completed', es: 'Terminado' },
    impact: { en: 'Shown for 3 days at Hannover Messe 4.0 (2018), visited by Angela Merkel', es: 'Se presentó 3 días en Hannover Messe 4.0 (2018) y la visitó Angela Merkel' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Catalyst was a studio that made software and other projects for clients. A Mexican government institution hired us as part of the team that represented Mexico at Hannover Messe 4.0 in 2018, where Mexico was the partner country. Our part was a round touch table, 5 meters across, to show investment opportunities in Mexico’s industries.\n\nThe table had 8 modules, each one a touchscreen of its own. A visitor placed the piece of an industry, like energy or medical devices, on a module, and its section opened, with facts, photos, videos and contacts. They tapped buttons, dragged images and videos around, and pinched to open them. We built it in 3 months and ran it for the 3 days of the fair.',
    es: 'Catalyst era un estudio que hacía software y otros proyectos para clientes. Una institución del gobierno mexicano nos contrató como parte del equipo que representó a México en Hannover Messe 4.0, en 2018, cuando México fue el país socio. Nuestra parte fue una mesa táctil redonda de 5 metros de diámetro, para mostrar oportunidades de inversión en las industrias de México.\n\nLa mesa tenía 8 módulos, y cada uno era una pantalla táctil independiente. Lx visitante colocaba la pieza de una industria, como energía o dispositivos médicos, en un módulo, y se abría su sección, con datos, fotos, videos y contactos. Podía tocar botones, arrastrar imágenes y videos, y pellizcar para abrirlos. La construimos en 3 meses y la operamos durante los 3 días de la feria.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Eight tables in one', es: 'Ocho mesas en una' },
      text: {
        en: 'Instead of one huge screen, the table was split into 8 modules, and each one had all it needed: its own projector, camera, RFID reader, PC and copy of the Unity app. That way, 8 people could use the table at the same time, each one on their own.',
        es: 'En lugar de una sola pantalla enorme, la mesa se dividió en 8 módulos, y cada uno tenía todo lo que necesitaba: su propio proyector, cámara, lector RFID, computadora y copia de la aplicación en Unity. Así, 8 personas podían usar la mesa al mismo tiempo, cada una por su cuenta.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'In each module', es: 'En cada módulo' },
          { en: 'Where', es: 'Dónde' },
          { en: 'What it does', es: 'Qué hace' },
        ],
        rows: [
          [{ en: 'Projector', es: 'Proyector' }, { en: 'In the middle of the table, facing its module', es: 'En el centro de la mesa, frente a su módulo' }, { en: 'Projects the app onto a mirror', es: 'Proyecta la aplicación sobre un espejo' }],
          [{ en: 'Mirror', es: 'Espejo' }, { en: 'Inside the module', es: 'Dentro del módulo' }, { en: 'Sends the image up to the screen', es: 'Manda la imagen hacia arriba, a la pantalla' }],
          [{ en: 'Curved screen', es: 'Pantalla curva' }, { en: 'On top', es: 'Arriba' }, { en: 'Shows the app, curved to fit the circle', es: 'Muestra la aplicación, curvada para seguir el círculo' }],
          [{ en: 'Infrared camera', es: 'Cámara infrarroja' }, { en: 'Inside the module, looking up', es: 'Dentro del módulo, mirando hacia arriba' }, { en: 'Sees the fingers on the screen', es: 'Ve los dedos sobre la pantalla' }],
          [{ en: 'RFID reader', es: 'Lector RFID' }, { en: 'Below the screen', es: 'Debajo de la pantalla' }, { en: 'Reads the piece placed on top', es: 'Lee la pieza colocada encima' }],
          [{ en: 'PC + Unity app', es: 'Computadora + app en Unity' }, { en: 'Under the table', es: 'Debajo de la mesa' }, { en: 'Runs the module on its own', es: 'Hace funcionar el módulo por su cuenta' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Touch on a curved screen', es: 'Tacto en una pantalla curva' },
      text: {
        en: 'Regular touchscreens are flat rectangles, and ours were large and curved to follow the circle, so they didn’t work for us. Instead, an infrared camera inside each module looked up at the screen. I wrote the OpenCV code that found fingers as blobs in the camera image and tracked them from frame to frame. Their positions were then mapped to the screen’s real size in Unity, so a finger could press buttons and move things. We had to calibrate every module each time we set the table up.',
        es: 'Las pantallas táctiles normales son rectángulos planos, y las nuestras eran grandes y curvas para seguir el círculo, así que no nos servían. En su lugar, una cámara infrarroja dentro de cada módulo miraba hacia la pantalla. Escribí el código en OpenCV que encontraba los dedos como manchas (blobs) en la imagen de la cámara y los seguía de un cuadro a otro. Después, sus posiciones se mapeaban al tamaño real de la pantalla en Unity, para que un dedo pudiera presionar botones y mover cosas. Teníamos que calibrar cada módulo cada vez que montábamos la mesa.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Infrared camera', es: 'Cámara infrarroja' }, text: { en: 'Looks up at the screen from inside the module.', es: 'Mira la pantalla desde dentro del módulo.' } },
          { title: { en: 'Find blobs', es: 'Encontrar manchas' }, text: { en: 'OpenCV finds each finger touching the screen.', es: 'OpenCV encuentra cada dedo que toca la pantalla.' } },
          { title: { en: 'Track them', es: 'Seguirlas' }, text: { en: 'Each finger is followed from frame to frame.', es: 'Cada dedo se sigue de un cuadro a otro.' } },
          { title: { en: 'Map to the screen', es: 'Mapear a la pantalla' }, text: { en: 'Camera positions become screen positions, set by calibration.', es: 'Las posiciones de la cámara se vuelven posiciones en pantalla, según la calibración.' } },
          { title: { en: 'Unity', es: 'Unity' }, text: { en: 'Tap, drag and pinch.', es: 'Tocar, arrastrar y pellizcar.' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Pieces that open each industry', es: 'Piezas que abren cada industria' },
      text: {
        en: 'Each industry had a physical piece with an RFID tag inside. Placing it on a module’s reader opened that industry’s section on that module, and it stayed open until someone placed a different piece.',
        es: 'Cada industria tenía una pieza física con una etiqueta RFID adentro. Al colocarla sobre el lector de un módulo, se abría la sección de esa industria en ese módulo, y se quedaba abierta hasta que alguien colocara otra pieza.',
      },
      visual: {
        src: 'piece_menu.mp4',
        caption: { en: 'The industry’s menu opens around the piece', es: 'El menú de la industria se abre alrededor de la pieza' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Gestures everyone knows', es: 'Gestos que todxs conocen' },
      text: {
        en: 'The app used the gestures everyone knows from their phones: tap to press buttons, drag to move images and videos around the screen, and pinch to open them.',
        es: 'La aplicación usaba los gestos que todxs conocen por sus teléfonos: tocar para presionar botones, arrastrar para mover imágenes y videos por la pantalla, y pellizcar para abrirlos.',
      },
      visual: {
        src: 'video.mp4',
        caption: { en: 'A video opening on a module', es: 'Un video abriéndose en un módulo' },
      },
    },
    {
      type: 'result',
      title: { en: 'Three days at Hannover Messe', es: 'Tres días en Hannover Messe' },
      text: {
        en: 'The table was part of Mexico’s booth for the 3 days of the fair, the year Mexico was the partner country. We set it up, calibrated it and kept it running, and its visitors included Angela Merkel.',
        es: 'La mesa formó parte del pabellón de México durante los 3 días de la feria, el año en que México fue el país socio. La montamos, la calibramos y la mantuvimos funcionando, y entre sus visitantes estuvo Angela Merkel.',
      },
      visual: {
        src: 'visit.mp4',
        caption: { en: 'Angela Merkel at the table', es: 'Angela Merkel en la mesa' },
      },
    },
  ],
  whatIDid: [
    { en: 'The **Unity app** that ran on each of the **8 modules**: industry sections with facts, photos, videos and contacts, and **tap, drag and pinch** gestures', es: 'La **aplicación en Unity** que corría en cada uno de los **8 módulos**: secciones por industria con datos, fotos, videos y contactos, y gestos para **tocar, arrastrar y pellizcar**' },
    { en: 'The **finger tracking** in **OpenCV**: finding fingers as blobs in the **infrared camera** image and following them from frame to frame', es: 'El **seguimiento de dedos** en **OpenCV**: encontrar los dedos como manchas en la imagen de la **cámara infrarroja** y seguirlos de un cuadro a otro' },
    { en: '**Mapping each touch** from the camera onto the real size of the screen in Unity', es: '**Mapear cada toque** de la cámara al tamaño real de la pantalla en Unity' },
    { en: 'The link between the **RFID readers** and the app, so a physical piece opened its industry', es: 'La conexión entre los **lectores RFID** y la aplicación, para que una pieza física abriera su industria' },
    { en: 'Setting up, **calibrating** and running the table for the **3 days** of **Hannover Messe 4.0**, as part of the **Mexican delegation**', es: 'Montar, **calibrar** y operar la mesa durante los **3 días** de **Hannover Messe 4.0**, como parte de la **comitiva mexicana**' },
  ],
  tech: ['Unity', 'C#', 'OpenCV', 'Infrared cameras', 'RFID'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Cristina Manrique Juan', role: { en: 'Programmer, hardware designer', es: 'Programación, diseño de hardware' } },
    { name: 'Cecilia Silva', role: { en: 'Graphic designer', es: 'Diseño gráfico' } },
  ],
};
