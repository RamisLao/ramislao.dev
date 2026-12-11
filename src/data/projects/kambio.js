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
  cover: '/media/projects/kambio/main.jpg',   // card image, 16:9
  preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: '/media/projects/kambio/screenshot_1.jpg', caption: { en: 'Customizing the wood finishes of the furniture', es: 'Personalización de los acabados de madera de los muebles' } },
    { src: '/media/projects/kambio/screenshot_2.jpg', caption: { en: 'Choosing the main color for the outside of the home', es: 'Selección del color principal para el exterior de la vivienda' } },
    { src: '/media/projects/kambio/screenshot_3.jpg', caption: { en: 'Exploration mode, to imagine what walking through your new home will feel like', es: 'El modo de exploración, para imaginar cómo será caminar por tu nueva casa' } },
    { src: '/media/projects/kambio/screenshot_4.jpg', caption: { en: 'Screensaver mode, to sit back and enjoy your creation', es: 'El modo protector de pantalla, para sentarte a disfrutar de tu creación' } },
    { src: 'https://youtu.be/T402YGcUt_Y', caption: { en: 'A full walkthrough of the app', es: 'Un recorrido completo por la aplicación' } },
    { src: '/media/projects/kambio/pipeline.jpg', caption: { en: 'How a new home is set up in the configurator, with no code', es: 'Cómo se configura una nueva vivienda, sin código' } },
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
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '3 people', es: '3 personas' },
    platform: { en: 'Web app · any device', es: 'App web · cualquier dispositivo' },
    format: { en: 'Architectural visualization tool', es: 'Herramienta de visualización arquitectónica' },
    status: { en: 'Completed · not in production', es: 'Terminado · no está en producción' },
    impact: { en: '', es: '' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Kambio is a startup that sells homes and buildings made with materials and techniques that make construction much easier, cheaper and faster. We built them a web app where their customers could view a home in real time and customize it to their liking before buying it.\n\nThe tool showed the home in 3D and let customers change the materials of walls, floors and ceilings, choose their colors, and decide which furniture to include in the purchase. They could also walk through it in first person, to get a close feel for what living there would be like.\n\nWe built it in Unreal Engine 5. Nanite and Lumen sped up asset creation and lighting, and Pixel Streaming made it possible to view the home in high resolution and fine detail from any device: desktops, laptops, tablets or phones.\n\nUnder the hood, it was a data-driven configurator, built entirely in Blueprints. A new home is set up without code: its options are planned in spreadsheets, its 3D models are tagged with IDs, cameras are placed in the level, and Data Assets define everything else, from the materials to the interface. Each customer’s choices are saved, so they can come back to their design. I also wrote step-by-step documentation of the whole process.',
    es: 'Kambio es una startup que comercializa viviendas y construcciones hechas con materiales y técnicas que vuelven la construcción mucho más fácil, barata y rápida. Le desarrollamos una aplicación web en la que sus clientes podían visualizar una vivienda en tiempo real y personalizarla a su gusto antes de comprarla.\n\nLa herramienta mostraba la vivienda en 3D y permitía cambiar los materiales de paredes, pisos y techos, elegir sus colores y decidir qué muebles incluir en la compra. También se podía recorrer en primera persona, para experimentar de cerca cómo sería habitarla.\n\nLa desarrollamos en Unreal Engine 5. Nanite y Lumen agilizaron la creación de assets y la iluminación, y Pixel Streaming permitió ver la vivienda en alta resolución y con gran nivel de detalle desde cualquier dispositivo: computadoras de escritorio, laptops, tablets o móviles.\n\nPor dentro, era un configurador basado en datos, hecho por completo con Blueprints. Una nueva vivienda se configura sin código: sus opciones se planean en hojas de cálculo, sus modelos 3D se etiquetan con IDs, las cámaras se colocan en el nivel y los Data Assets definen todo lo demás, desde los materiales hasta la interfaz. Las decisiones de cada cliente se guardan, para que pueda volver a su diseño. También escribí la documentación paso a paso de todo el proceso.',
  },
  highlights: [
    {
      type: 'challenge',
      title: { en: 'High fidelity on any device', es: 'Alta fidelidad en cualquier dispositivo' },
      text: {
        en: 'The app was high fidelity: it rendered realistic models in real time. At the same time, it had to be easy to access through the web for people on any kind of device. That’s why we chose UE5 and Pixel Streaming: the rendering happened on a remote server, and each person’s device only received the video.',
        es: 'La aplicación era de alta fidelidad: renderizaba modelos realistas en tiempo real. Al mismo tiempo, necesitábamos que fuera fácil acceder a ella desde la web, con cualquier tipo de dispositivo. Por eso elegimos UE5 y Pixel Streaming: el render se hacía en un servidor remoto y al dispositivo de cada persona solo le llegaba el video.',
      },
    },
    {
      type: 'decision',
      title: { en: 'Dynamic lighting with Lumen', es: 'Iluminación dinámica con Lumen' },
      text: {
        en: 'We chose Lumen instead of baked lighting because we knew our client needed to be able to customize the app easily. We built everything so that adding new homes would be very easy, without needing a programmer.',
        es: 'Decidimos usar Lumen en lugar de iluminación precalculada, porque sabíamos que nuestro cliente debía poder personalizar la aplicación fácilmente. Implementamos todo pensando en que fuera muy fácil añadir nuevas viviendas sin necesidad de unx programadorx.',
      },
    },
    {
      type: 'decision',
      title: { en: 'Homes made of data', es: 'Viviendas hechas de datos' },
      text: {
        en: 'Every mesh carries tags with the IDs of the option, section and ceiling it belongs to, and the app finds what to change by tag. The IDs are planned first in spreadsheets: one shared by every project for materials and selections, and one per home for its variations, sections, cameras and options. The tags also survive the Datasmith import, so they can be added in Archicad or 3ds Max.',
        es: 'Cada malla lleva etiquetas con los IDs de la opción, la sección y el techo a los que pertenece, y la aplicación encuentra qué cambiar por etiqueta. Los IDs se planean primero en hojas de cálculo: una compartida por todos los proyectos para materiales y selecciones, y una por vivienda para sus variaciones, secciones, cámaras y opciones. Las etiquetas también sobreviven a la importación con Datasmith, así que se pueden añadir en Archicad o 3ds Max.',
      },
    },
    {
      type: 'decision',
      title: { en: 'A UI that builds itself', es: 'Una interfaz que se construye sola' },
      text: {
        en: 'The configuration screens are generated from Data Assets every time the app starts. Panels group related decisions and move the camera to the best view for them, each decision gets its list of options, and four types of buttons cover materials, visibility and linked choices. One decision can drive several surfaces at once, like flat and grooved exterior walls that share a color but need different materials.',
        es: 'Las pantallas de configuración se generan a partir de Data Assets cada vez que inicia la aplicación. Los paneles agrupan decisiones relacionadas y llevan la cámara a la mejor vista para ellas, cada decisión tiene su lista de opciones, y cuatro tipos de botones cubren materiales, visibilidad y opciones vinculadas. Una sola decisión puede controlar varias superficies a la vez, como los muros exteriores lisos y acanalados, que comparten color pero necesitan materiales distintos.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Designed for human error', es: 'Diseñado para el error humano' },
      text: {
        en: 'Setting up a home means entering hundreds of IDs, so typos were a real risk. Option types are picked from a fixed list instead of typed, and “influences” cascade changes: when a surface changes material, the surfaces that matched it follow along, so related parts of the home stay consistent.',
        es: 'Configurar una vivienda implica capturar cientos de IDs, así que los errores de dedo eran un riesgo real. Los tipos de opción se eligen de una lista fija en lugar de escribirse, y las “influencias” propagan los cambios: cuando una superficie cambia de material, las superficies que coincidían con ella la siguen, así que las partes relacionadas de la vivienda se mantienen consistentes.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Exploring without the cost', es: 'Explorar sin costo' },
      text: {
        en: 'Exploration mode is a graph of cameras: each one knows which camera is in front, behind, to the left and to the right, and the user moves between them with a click. Only the active camera renders, which matters when every frame is rendered on a server and streamed. A map camera also turns the level into a 2D minimap.',
        es: 'El modo de exploración es un grafo de cámaras: cada una sabe qué cámara tiene enfrente, detrás, a la izquierda y a la derecha, y la persona se mueve entre ellas con un clic. Solo la cámara activa renderiza, algo importante cuando cada cuadro se renderiza en un servidor y se transmite. Además, una cámara de mapa convierte el nivel en un minimapa 2D.',
      },
    },
  ],
  whatIDid: [
    { en: 'Led the **research** to fully understand the client’s **needs** and **business model**', es: 'Llevé a cabo la **investigación** para comprender a fondo las **necesidades** del cliente y su **modelo de negocio**' },
    { en: '**Managed the project** and coordinated a **team of three**', es: '**Gestioné el proyecto** y coordiné a un **equipo de tres personas**' },
    { en: 'Programmed **the entire app** in **Unreal Engine 5**, making the most of tools like Lumen and Nanite', es: 'Programé **toda la aplicación** en **Unreal Engine 5**, aprovechando herramientas como Lumen y Nanite' },
    { en: 'Built a **data-driven configurator** in **Blueprints**: new homes are set up from spreadsheets, tags and Data Assets, with **no code**', es: 'Construí un **configurador basado en datos** con **Blueprints**: las nuevas viviendas se configuran con hojas de cálculo, etiquetas y Data Assets, **sin código**' },
    { en: 'Made the **configuration UI build itself** from Data Assets, with four types of options and linked choices', es: 'Hice que la **interfaz de configuración se construyera sola** a partir de Data Assets, con cuatro tipos de opciones y opciones vinculadas' },
    { en: 'Built the **camera system**: a view for each decision, orbit and static cameras, a minimap, and a camera graph for **exploration mode**', es: 'Desarrollé el **sistema de cámaras**: una vista para cada decisión, cámaras orbitales y fijas, un minimapa y un grafo de cámaras para el **modo de exploración**' },
    { en: 'Wrote **step-by-step documentation** for setting up a new home', es: 'Escribí la **documentación paso a paso** para configurar una nueva vivienda' },
    { en: 'Set up **Pixel Streaming** so the app runs in high resolution on **any device**', es: 'Configuré **Pixel Streaming** para usar la aplicación en alta resolución desde **cualquier dispositivo**' },
  ],
  tech: ['Unreal Engine 5', 'Blueprints', 'Pixel Streaming', 'Nanite + Lumen', 'Data Assets', 'Datasmith', 'Google Sheets', 'Trello'],                            // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Jimena Fernández', role: { en: '3D modeling', es: 'Modelado 3D' } },
    { name: 'Adrián Regnier', role: { en: 'UI/UX design', es: 'Diseño UI/UX' } },
  ],
};
