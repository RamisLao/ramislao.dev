export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'kambio',                                // = this file's name, no spaces
  title: 'Kambio',
  type: 'webapp',                              // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'producer'], // keys from taxonomy.js → roles
  start: 2022,
  // end: 2023,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'highlight',                              // colors from config.js, used when there's no cover
  engine: 'Unreal Engine 5',               // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                           // card image, 16:9
  preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'exterior_color.mp4', caption: { en: 'Choosing the color of the outside walls while the camera circles the home', es: 'Eligiendo el color de los muros exteriores mientras la cámara gira alrededor de la casa' } },
    { src: 'panel_tour.mp4', caption: { en: 'Each panel takes the camera to the best view for its choices: wood, interior walls, floors and ceilings, bathrooms', es: 'Cada panel lleva la cámara a la mejor vista para sus opciones: madera, muros interiores, pisos y techos, baños' } },
    { src: 'furniture.mp4', caption: { en: 'Deciding which furniture comes with the home, like the sofa and the patio chairs', es: 'Decidiendo qué muebles vienen con la casa, como el sofá y las sillas del patio' } },
    { src: 'explore.mp4', caption: { en: 'Exploration mode: clicking the arrow moves you to the next camera', es: 'El modo de exploración: al hacer clic en la flecha pasas a la siguiente cámara' } },
    { src: 'enjoy.mp4', caption: { en: 'Enjoy mode: the app plays camera shots of the home you designed', es: 'El modo Enjoy: la aplicación muestra tomas de la casa que diseñaste' } },
    { src: 'https://youtu.be/T402YGcUt_Y', caption: { en: 'A full walkthrough of the app', es: 'Un recorrido completo por la aplicación' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://www.craftedmayhem.studio/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  client: { name: 'Kambio', url: 'https://wearekambio.com/' }, // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    // { label: { en: '…', es: '…' }, url: 'https://…' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A data-driven home configurator in Unreal Engine 5: customers explore a home in real time and customize it, and new homes are set up from spreadsheets and Data Assets, with no code.',
    es: 'Un configurador de viviendas basado en datos, hecho en Unreal Engine 5: lxs clientes recorren una casa en tiempo real y la personalizan, y las nuevas viviendas se configuran con hojas de cálculo y Data Assets, sin código.',
  },
  summary: {
    en: 'I led a team of three and built the whole app in **Unreal Engine 5** with **Blueprints**: a **data-driven configurator** where a new home is set up with **no code**, a **UI that builds itself** from Data Assets, the **cameras** behind configuring, exploring and the screensaver, and **Pixel Streaming** so it runs on **any device**.',
    es: 'Coordiné a un equipo de tres personas y construí toda la aplicación en **Unreal Engine 5** con **Blueprints**: un **configurador basado en datos** en el que una nueva vivienda se configura **sin código**, una **interfaz que se construye sola** a partir de Data Assets, las **cámaras** detrás de la configuración, la exploración y el protector de pantalla, y **Pixel Streaming** para usarla desde **cualquier dispositivo**.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '3 people', es: '3 personas' },
    platform: { en: 'Web app · any device', es: 'App web · cualquier dispositivo' },
    format: { en: 'Architectural visualization tool', es: 'Herramienta de visualización arquitectónica' },
    status: { en: 'Completed · not in production', es: 'Terminado · no está en producción' },
    impact: { en: '', es: '' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Kambio is a startup that sells homes built with materials and techniques that make construction easier, cheaper and faster. At Crafted Mayhem we built them a web app where their customers could see a home in real time and make it their own before buying it.\n\nCustomers choose the materials and colors of the walls, floors and ceilings, and decide which furniture and equipment come with the home. Then they can walk through it, or sit back and watch it in a screensaver mode. Their choices are saved, so they can come back to their design later.',
    es: 'Kambio es una startup que vende viviendas hechas con materiales y técnicas que vuelven la construcción más fácil, barata y rápida. En Crafted Mayhem le desarrollamos una aplicación web en la que sus clientes podían ver una vivienda en tiempo real y hacerla suya antes de comprarla.\n\nLxs clientes eligen los materiales y colores de muros, pisos y techos, y deciden qué muebles y equipos vienen con la casa. Después pueden recorrerla, o sentarse a verla en un modo de protector de pantalla. Sus decisiones se guardan, para que puedan volver a su diseño más tarde.',
  },
  highlights: [
    {
      type: 'challenge',
      title: { en: 'Photoreal on any device', es: 'Fotorrealista en cualquier dispositivo' },
      text: {
        en: 'The app had to look real and still open in a web browser on any device. We used Unreal Engine 5 with Pixel Streaming: a server renders every frame, and each person’s device only receives the video. We lit it with Lumen instead of baked lighting: baked light would need a new bake for every home, and it wouldn’t react when a customer changes the color of a wall.',
        es: 'La aplicación tenía que verse real y aun así abrirse en un navegador desde cualquier dispositivo. Usamos Unreal Engine 5 con Pixel Streaming: un servidor renderiza cada cuadro y al dispositivo de cada persona solo le llega el video. La iluminamos con Lumen en lugar de iluminación precalculada: esa habría necesitado un nuevo cálculo para cada vivienda, y no reaccionaría cuando lx clientx cambia el color de un muro.',
      },
      visual: {
        src: 'preview.mp4',
        caption: { en: 'Changing the wood and the walls: with Lumen, the light in the room follows each choice', es: 'Cambiando la madera y los muros: con Lumen, la luz del cuarto sigue cada decisión' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Homes made of data', es: 'Viviendas hechas de datos' },
      text: {
        en: 'Every mesh carries tags with the IDs of the option, section and ceiling it belongs to, and the app finds what to change by tag. The IDs are planned first in spreadsheets: one shared by every project for materials and selections, and one per home for its variations (like a different number of floors), sections, cameras and options. Ceiling tags let aerial views hide the ceilings. The tags also survive the Datasmith import, so they can be added in Archicad or 3ds Max.',
        es: 'Cada malla lleva etiquetas con los IDs de la opción, la sección y el techo a los que pertenece, y la aplicación encuentra qué cambiar por etiqueta. Los IDs se planean primero en hojas de cálculo: una compartida por todos los proyectos para materiales y selecciones, y una por vivienda para sus variaciones (como un número distinto de pisos), secciones, cámaras y opciones. Las etiquetas de techo permiten ocultar los techos en las vistas aéreas. Además, las etiquetas sobreviven a la importación con Datasmith, así que se pueden añadir en Archicad o 3ds Max.',
      },
      visual: {
        src: 'pipeline.jpg',
        caption: { en: 'How a new home is set up in the configurator, with no code', es: 'Cómo se configura una nueva vivienda, sin código' },
      },
    },
    {
      type: 'decision',
      title: { en: 'A UI that builds itself', es: 'Una interfaz que se construye sola' },
      text: {
        en: 'The configuration screens are generated from Data Assets every time the app starts. Each panel groups related choices, like the interior walls, and takes the camera to the best view for them: an orbit camera that circles the home, or a static one that can look around. Each choice lists its options, and one choice can drive several surfaces at once, like flat and grooved outside walls that share a color but need different materials.',
        es: 'Las pantallas de configuración se generan a partir de Data Assets cada vez que inicia la aplicación. Cada panel agrupa decisiones relacionadas, como los muros interiores, y lleva la cámara a la mejor vista para ellas: una cámara orbital que gira alrededor de la casa, o una fija que puede mirar a su alrededor. Cada decisión tiene su lista de opciones, y una sola decisión puede controlar varias superficies a la vez, como los muros exteriores lisos y acanalados, que comparten color pero necesitan materiales distintos.',
      },
      visual: {
        src: 'panel_tour.mp4',
        caption: { en: 'Clicking Next: the camera moves to each panel’s view', es: 'Al hacer clic en Siguiente, la cámara se mueve a la vista de cada panel' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Four kinds of buttons', es: 'Cuatro tipos de botones' },
      text: {
        en: 'Every option in a panel is one of four types of buttons. Between them they cover every choice in the app, so a new home’s panels are just Data Assets that use them, with no new code.',
        es: 'Cada opción de un panel es uno de cuatro tipos de botones. Entre los cuatro cubren todas las decisiones de la aplicación, así que los paneles de una nueva vivienda son solo Data Assets que los usan, sin código nuevo.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Button', es: 'Botón' },
          { en: 'What it does', es: 'Qué hace' },
          { en: 'For example', es: 'Por ejemplo' },
        ],
        rows: [
          [{ en: 'One material', es: 'Un material' }, { en: 'Puts the same material on every surface of the choice', es: 'Pone el mismo material en todas las superficies de la decisión' }, { en: 'The color of the outside walls', es: 'El color de los muros exteriores' }],
          [{ en: 'A material per surface', es: 'Un material por superficie' }, { en: 'Gives each surface its own material from a single click', es: 'Le da a cada superficie su propio material con un solo clic' }, { en: 'Flat and grooved walls in the same color', es: 'Muros lisos y acanalados del mismo color' }],
          [{ en: 'Copy another choice', es: 'Copiar otra decisión' }, { en: 'Uses the material another choice has, and follows it when it changes', es: 'Usa el material que tiene otra decisión, y lo sigue cuando cambia' }, { en: 'A surface that always matches another one', es: 'Una superficie que siempre combina con otra' }],
          [{ en: 'Include or not', es: 'Incluir o no' }, { en: 'Shows or hides objects', es: 'Muestra u oculta objetos' }, { en: 'The sofa, or the patio chairs', es: 'El sofá, o las sillas del patio' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Designed for human error', es: 'Diseñado para el error humano' },
      text: {
        en: 'Setting up a home means entering hundreds of IDs, so typos were a real risk. Option types are picked from a fixed list instead of typed, and “influences” keep related surfaces consistent: when a surface changes material, the surfaces that matched it follow along, and the ones a customer had already changed keep their own.',
        es: 'Configurar una vivienda implica capturar cientos de IDs, así que los errores de dedo eran un riesgo real. Los tipos de opción se eligen de una lista fija en lugar de escribirse, y las “influencias” mantienen consistentes las superficies relacionadas: cuando una superficie cambia de material, las superficies que coincidían con ella la siguen, y las que lx clientx ya había cambiado conservan el suyo.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'An example', es: 'Un ejemplo' },
          { en: 'Before', es: 'Antes' },
          { en: 'After the main walls turn green', es: 'Después de que los muros principales cambian a verde' },
        ],
        rows: [
          [{ en: 'Main walls (the influencer)', es: 'Muros principales (los que influyen)' }, { en: 'Beige', es: 'Beige' }, { v: { en: 'Green', es: 'Verde' }, tone: 'add' }],
          [{ en: 'Hallway walls, matched them', es: 'Muros del pasillo, coincidían' }, { en: 'Beige', es: 'Beige' }, { v: { en: 'Green, follows along', es: 'Verde, los sigue' }, tone: 'add' }],
          [{ en: 'Bathroom walls, changed by the customer', es: 'Muros del baño, cambiados por lx clientx' }, { en: 'White', es: 'Blanco' }, { v: { en: 'White, stays', es: 'Blanco, se queda' }, tone: 'keep' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Exploring without the cost', es: 'Explorar sin costo' },
      text: {
        en: 'Exploration mode is a graph of cameras: each one knows which camera is in front, behind, to the left and to the right, and the user moves between them with a click. Only the active camera renders, which matters when every frame is rendered on a server and streamed, so extra cameras for exploring cost almost nothing. Cameras marked for the sequence also play in Enjoy mode, the screensaver. A map camera turns the level into a 2D minimap, hiding what doesn’t belong to the section you’re in.',
        es: 'El modo de exploración es un grafo de cámaras: cada una sabe qué cámara tiene enfrente, detrás, a la izquierda y a la derecha, y la persona se mueve entre ellas con un clic. Solo la cámara activa renderiza, algo importante cuando cada cuadro se renderiza en un servidor y se transmite, así que las cámaras extra para explorar casi no cuestan. Las cámaras marcadas para la secuencia también se reproducen en el modo Enjoy, el protector de pantalla. Una cámara de mapa convierte el nivel en un minimapa 2D, y oculta lo que no pertenece a la sección en la que estás.',
      },
      visual: {
        src: 'explore.mp4',
        caption: { en: 'Moving through the home in exploration mode', es: 'Recorriendo la casa en el modo de exploración' },
      },
    },
  ],
  whatIDid: [
    { en: 'Led the **research** to understand the client’s **needs** and **business model**, and **managed the project** with a **team of three**', es: 'Llevé a cabo la **investigación** para comprender las **necesidades** del cliente y su **modelo de negocio**, y **gestioné el proyecto** con un **equipo de tres personas**' },
    { en: 'Built **the entire app** in **Unreal Engine 5** with **Blueprints**: a **data-driven configurator** where new homes are set up from spreadsheets, tags and Data Assets, with **no code**', es: 'Construí **toda la aplicación** en **Unreal Engine 5** con **Blueprints**: un **configurador basado en datos** en el que las nuevas viviendas se configuran con hojas de cálculo, etiquetas y Data Assets, **sin código**' },
    { en: 'Made the **configuration UI build itself** from Data Assets, with **four types of buttons** and linked choices', es: 'Hice que la **interfaz de configuración se construyera sola** a partir de Data Assets, con **cuatro tipos de botones** y decisiones vinculadas' },
    { en: 'Built the **camera system**: a view for each panel, orbit and static cameras, a minimap, a camera graph for **exploration mode**, and the **screensaver**', es: 'Desarrollé el **sistema de cámaras**: una vista para cada panel, cámaras orbitales y fijas, un minimapa, un grafo de cámaras para el **modo de exploración** y el **protector de pantalla**' },
    { en: 'Set up **Pixel Streaming** and **Lumen** so the app looks real and runs on **any device**', es: 'Configuré **Pixel Streaming** y **Lumen** para que la aplicación se viera real y funcionara en **cualquier dispositivo**' },
    { en: 'Wrote **step-by-step documentation** for setting up a new home', es: 'Escribí la **documentación paso a paso** para configurar una nueva vivienda' },
  ],
  tech: ['Unreal Engine 5', 'Blueprints', 'Pixel Streaming', 'Nanite + Lumen', 'Data Assets', 'Datasmith', 'Google Sheets', 'Trello'],                            // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Jimena Fernández', role: { en: '3D modeling', es: 'Modelado 3D' } },
    { name: 'Adrián Regnier', role: { en: 'UI/UX design', es: 'Diseño UI/UX' } },
  ],
};
