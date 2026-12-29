export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'shutterbug-skies',                      // = this file's name, no spaces
  title: 'Shutterbug Skies: Idle Camping',
  cardTitle: 'Shutterbug Skies',               // the card shows this; the sheet shows the full title
  type: 'videogame',                           // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'gameDesigner', 'uxDesigner', 'producer', 'artDirector', 'music'], // keys from taxonomy.js → roles
  start: 2026,
  end: null,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'pop',                              // colors from config.js, used when there's no cover
  engine: 'Unity',                         // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: '/media/projects/shutterbug-skies/main.jpg', // card image, 16:9
  preview: 'about_2.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'about_3.mp4', caption: { en: 'Traveling between the 7 floating islands', es: 'Viajando entre las 7 islas flotantes' } },
    { src: 'https://www.youtube.com/watch?v=SOqJEuZyA6M', caption: { en: 'Gameplay trailer', es: 'Tráiler de gameplay' } },
    { src: 'about_2.mp4', caption: { en: 'The photo minigame: focus, then snap at the right moment', es: 'El minijuego de fotografía: enfoca y dispara en el momento justo' } },
    { src: 'about_5.mp4', caption: { en: 'Customizing the camp and Kes’s outfit', es: 'Personalizando el campamento y el atuendo de Kes' } },
    { src: 'about_4.mp4', caption: { en: 'The camera shop: cameras, film and lenses', es: 'La tienda de fotografía: cámaras, rollos y lentes' } },
    { src: 'about_1.mp4', caption: { en: 'Kes rests at camp between photo hunts', es: 'Kes descansa en el campamento entre sesiones de fotos' } },
    { src: 'gcmx-2026-sarah-and-juan.jpg', caption: { en: 'Sarah and Juan at our stand at Game Conference MX 2026', es: 'Sarah y Juan en nuestro stand en Game Conference MX 2026' } },
    { src: 'gcmx-2026-visitor-playing.jpg', caption: { en: 'A visitor playing the demo at Game Conference MX 2026', es: 'Unx visitante jugando el demo en Game Conference MX 2026' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://www.craftedmayhem.studio/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  steam: 'https://store.steampowered.com/app/5523830/Shutterbug_Skies_Idle_Camping/',
  wishlist: true,                              // remove when the game is released
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'Our save system: Noys Save', es: 'Nuestro sistema de guardado: Noys Save' }, url: 'https://github.com/Noys-Studio/Noys-Save' },
    { label: { en: 'Our events system: Noys Comms', es: 'Nuestro sistema de eventos: Noys Comms' }, url: 'https://github.com/Noys-Studio/Noys-Comms' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A cozy desktop companion about photographing bugs and crustaceans while you work or relax.',
    es: 'Un desktop companion acogedor sobre fotografiar insectos y crustáceos mientras trabajas o descansas.',
  },
  // summary: "My role" in 1–2 sentences, ~35 words. Many reviewers only read this, so name the strongest work. **bold** works.
  summary: {
    en: 'I lead programming and technical design, and I run the 6-person team. I set up the **architecture**, wrote most of the **core systems**, designed the **economy model**, built **Noys Data** (a Google Sheets-to-Unity tool) and coded the **custom desktop window**. I also designed most of the **UI**, directed the **art**, drew much of the **pixel art** and composed 2 of the game’s 7 **songs**.',
    es: 'Lidero la programación y el diseño técnico, y dirijo al equipo de 6 personas. Definí la **arquitectura**, programé la mayoría de los **sistemas base**, diseñé el **modelo económico**, creé **Noys Data** (una herramienta de Google Sheets a Unity) y desarrollé la **ventana de escritorio**. También diseñé la mayor parte de la **interfaz**, dirigí el **arte**, dibujé gran parte del **pixel art** y compuse 2 de las 7 **canciones** del juego.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '6 people', es: '6 personas' },
    platform: 'PC · Steam',
    format: { en: 'Idle · Desktop companion', es: 'Idle · Compañero de escritorio' },
    status: { en: 'In development', es: 'En desarrollo' },
    impact: { en: 'One of 10 games Unity chose, out of about 100, for Game Conference MX 2026', es: 'Uno de los 10 juegos que Unity eligió, entre unos 100, para Game Conference MX 2026' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'A cozy idle game that sits in a corner of your screen while you work. You travel to 7 floating islands to photograph at least 175 bugs and crustaceans, then sell or exhibit the photos to buy better cameras and decorate your camp.\n\nWe chose the genre after market research, looking for a niche on Steam that we could finish in 12 months at most.',
    es: 'Un idle acogedor que vive en una esquina de tu pantalla mientras trabajas. Viajas a 7 islas flotantes para fotografiar al menos 175 insectos y crustáceos, y luego vendes o exhibes las fotos para comprar mejores cámaras y decorar tu campamento.\n\nElegimos el género después de una investigación de mercado, buscando un nicho en Steam que pudiéramos terminar en 12 meses como máximo.',
  },
  // Each highlight can have a visual: { src }, { code } or { diagram } (see parts.js → visualBlock)
  highlights: [
    {
      type: 'decision',
      title: { en: 'An economy built on a model, not on guesses', es: 'Una economía basada en un modelo, no en corazonadas' },
      text: {
        en: 'I’m modeling the economy around a reference player: how many hours they play, and how often and how long they step away. The model sets the hourly income of 5 sources, and each price is that income times how long the player should wait, so progression is paced across about 80 hours.',
        es: 'Estoy modelando la economía alrededor de unx jugadorx de referencia: cuántas horas juega, y cada cuánto y por cuánto tiempo se ausenta. El modelo fija el ingreso por hora de 5 fuentes, y cada precio es ese ingreso por el tiempo que lx jugadorx debe esperar, así que el avance está medido a lo largo de unas 80 horas.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Reference player', es: 'Jugadorx de referencia' }, text: { en: 'Hours played, and how often and how long they step away', es: 'Horas de juego, y cada cuánto y por cuánto tiempo se ausenta' } },
          { title: { en: 'Income per hour', es: 'Ingreso por hora' }, text: { en: '5 sources, each with a target share', es: '5 fuentes, cada una con una proporción objetivo' } },
          { title: { en: 'Price', es: 'Precio' }, text: { en: 'Income per hour × hours to wait', es: 'Ingreso por hora × horas de espera' } },
          { title: { en: 'Pacing', es: 'Ritmo' }, text: { en: 'About 80 hours of progression', es: 'Unas 80 horas de avance' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'From Google Sheets to Unity in one click', es: 'De Google Sheets a Unity en un clic' },
      text: {
        en: 'I built Noys Data, an editor tool. The first row of a sheet names the fields and the second gives their types, from numbers and enums to sprites, Aseprite animations and colors. One click downloads the sheet and creates or updates the ScriptableObjects. About 20 kinds of data use it, so the team balances the game without opening Unity.',
        es: 'Creé Noys Data, una herramienta de editor. La primera fila de una hoja nombra los campos y la segunda indica sus tipos, desde números y enums hasta sprites, animaciones de Aseprite y colores. Con un clic, descarga la hoja y crea o actualiza los ScriptableObjects. Unos 20 tipos de datos la usan, así que el equipo balancea el juego sin abrir Unity.',
      },
      visual: {
        diagram: 'sheet',
        rows: [
          ['ID', 'CommonName', 'Biome', 'Sprite'],
          ['string', 'string', 'enum', 'sprite'],
          ['stag_beetle', 'European Stag Beetle', 'Forest', 'stag_beetle'],
          ['…', '…', '…', '…'],
        ],
        rowLabels: [
          { en: 'Field names', es: 'Nombres de los campos' },
          { en: 'Types', es: 'Tipos' },
          { en: 'One row per asset', es: 'Una fila por asset' },
        ],
        result: { title: 'BugSO_stag_beetle.asset', text: { en: 'One ScriptableObject per row', es: 'Un ScriptableObject por fila' } },
        caption: { en: 'A simplified version of the bugs sheet', es: 'Una versión simplificada de la hoja de insectos' },
      },
    },
    {
      type: 'challenge',
      title: { en: 'A window that lives on your desktop', es: 'Una ventana que vive en tu escritorio' },
      text: {
        en: 'A desktop companion can’t look like a normal game window. I used the Windows API to remove the title bar and borders, let players drag the game from a button, and keep the window inside the edges of whichever monitor it’s on.',
        es: 'Un desktop companion no puede verse como una ventana de juego normal. Usé la API de Windows para quitar la barra de título y los bordes, dejar que lx jugadorx arrastre el juego desde un botón y mantener la ventana dentro de los bordes del monitor en el que esté.',
      },
      visual: {
        code: {
          en: `// Drag button: hand the drag to Windows, as if the player
// grabbed a title bar the window no longer has
public void OnPointerDown(PointerEventData eventData)
{
    IntPtr window = GetActiveWindow();
    ReleaseCapture();
    SendMessage(window, WM_NCLBUTTONDOWN, HTCAPTION, 0);
    WindowController.Instance.EnforceMonitorBounds();
}

// Keep the window inside its monitor's work area (no taskbar)
IntPtr monitor = MonitorFromWindow(_windowHandle, MONITOR_DEFAULTTONEAREST);
if (GetMonitorInfo(monitor, ref mi))
{
    if (x + _currentWindowWidth > mi.rcWork.Right)
        x = mi.rcWork.Right - _currentWindowWidth;
    if (x < mi.rcWork.Left)
        x = mi.rcWork.Left;
    // …and the same for y
}
SetWindowPos(_windowHandle, HWND_TOPMOST, x, y,
             _currentWindowWidth, _currentWindowHeight, flags);`,
          es: `// Botón para arrastrar: le pasa el arrastre a Windows, como si
// se tomara una barra de título que la ventana ya no tiene
public void OnPointerDown(PointerEventData eventData)
{
    IntPtr window = GetActiveWindow();
    ReleaseCapture();
    SendMessage(window, WM_NCLBUTTONDOWN, HTCAPTION, 0);
    WindowController.Instance.EnforceMonitorBounds();
}

// Mantiene la ventana dentro del área útil de su monitor
IntPtr monitor = MonitorFromWindow(_windowHandle, MONITOR_DEFAULTTONEAREST);
if (GetMonitorInfo(monitor, ref mi))
{
    if (x + _currentWindowWidth > mi.rcWork.Right)
        x = mi.rcWork.Right - _currentWindowWidth;
    if (x < mi.rcWork.Left)
        x = mi.rcWork.Left;
    // …y lo mismo para y
}
SetWindowPos(_windowHandle, HWND_TOPMOST, x, y,
             _currentWindowWidth, _currentWindowHeight, flags);`,
        },
        caption: { en: 'From WindowDragHandler.cs and WindowController.cs, trimmed', es: 'De WindowDragHandler.cs y WindowController.cs, recortado' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Kes’s home is the menu', es: 'La casa de Kes es el menú' },
      text: {
        en: 'We wanted to keep the interface as diegetic as possible. Point at a room and Kes appears there; click it, and its screen opens. Even the story supports this: the game is a window floating on your desktop, so you travel between floating islands. The window is transparent around them, so it blends with whatever is behind it.',
        es: 'Queríamos que la interfaz fuera lo más diegética posible. Pasas el mouse por un cuarto y Kes aparece ahí; haces clic y se abre su pantalla. Hasta la historia lo apoya: el juego es una ventana que flota en tu escritorio, así que viajas entre islas flotantes. A su alrededor, la ventana es transparente, así que se integra con lo que haya detrás.',
      },
      visual: {
        ratio: '5:3',
        shots: [
          {
            src: 'ui-home.png',
            alt: { en: 'Kes’s home on a floating island: an office, a studio, a darkroom, a bedroom, a gallery and, outside, a bug-shaped ship', es: 'La casa de Kes sobre una isla flotante: una oficina, un estudio, un cuarto oscuro, una recámara, una galería y, afuera, una nave con forma de insecto' },
            caption: { en: 'Kes’s home, with the ship outside', es: 'La casa de Kes, con la nave afuera' },
          },
          {
            src: 'ui-camera-shop.png',
            alt: { en: 'The camera shop, which looks like an old website: three cameras with their prices and a button to buy each one', es: 'La tienda de cámaras, que parece un sitio web antiguo: tres cámaras con su precio y un botón para comprar cada una' },
            caption: { en: 'The office opens the camera shop, a website on Kes’s computer', es: 'La oficina abre la tienda de cámaras, un sitio web en la computadora de Kes' },
          },
          {
            src: 'ui-checklist.png',
            alt: { en: 'A notepad that lists camera, lens and cartridge, next to a see-through panel with the chosen camera', es: 'Una libreta con la lista de cámara, lente y cartucho, junto a un panel semitransparente con la cámara elegida' },
            caption: { en: 'The bedroom opens the checklist, where you choose your gear', es: 'La recámara abre la lista, donde eliges tu equipo' },
          },
          {
            src: 'ui-travel-map.png',
            alt: { en: 'The travel map: floating islands among clouds, most of them locked, inside a magenta frame with dials', es: 'El mapa de viaje: islas flotantes entre nubes, la mayoría bloqueadas, dentro de un marco magenta con medidores' },
            caption: { en: 'The ship opens the travel map', es: 'La nave abre el mapa de viaje' },
          },
        ],
        caption: { en: 'I designed these screens and built them in Unity. I drew the home, the cameras and the map; Juan drew the rest from my instructions', es: 'Diseñé estas pantallas y las construí en Unity. Dibujé la casa, las cámaras y el mapa; Juan dibujó lo demás siguiendo mis instrucciones' },
      },
    },
    {
      type: 'result',
      title: { en: 'From wireframe to final screen', es: 'Del wireframe a la pantalla final' },
      text: {
        en: 'I decide what goes where in a wireframe first. For the bug collection, that was a tab for each island, a grid of bugs and arrows to turn the page. Then I replaced the grid with a frame that holds bugs of different sizes, like a real collection, gave each tab its own color and added a count of the bugs you’ve discovered. Juan drew the frame from my instructions, and I built the screen in Unity.',
        es: 'Primero decido en un wireframe dónde va cada cosa. Para la colección de insectos fueron una pestaña por isla, una cuadrícula de insectos y flechas para cambiar de página. Después cambié la cuadrícula por un marco con insectos de distintos tamaños, como una colección real, le di su propio color a cada pestaña y agregué la cuenta de insectos descubiertos. Juan dibujó el marco siguiendo mis instrucciones y yo construí la pantalla en Unity.',
      },
      visual: {
        ratio: '5:3',
        shots: [
          {
            src: 'ui-bug-collection-wireframe.png',
            alt: { en: 'Wireframe of the bug collection: seven tabs on the left, a grid of empty squares and an arrow on each side', es: 'Wireframe de la colección de insectos: siete pestañas a la izquierda, una cuadrícula de cuadros vacíos y una flecha a cada lado' },
            caption: { en: 'My wireframe', es: 'Mi wireframe' },
          },
          {
            src: 'ui-bug-collection.png',
            alt: { en: 'The final bug collection: a wooden frame with forest bugs of different sizes, colored tabs on the left and page arrows on the right', es: 'La colección final: un marco de madera con insectos del bosque de distintos tamaños, pestañas de colores a la izquierda y flechas de página a la derecha' },
            caption: { en: 'The final screen. I also drew some of the bugs', es: 'La pantalla final. También dibujé algunos de los insectos' },
          },
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'No two photos alike', es: 'Que ninguna foto se repita' },
      text: {
        en: 'Each photo is a 96 × 96 px window into a 512 × 512 px biome background, placed at random: about 174,000 possible crops per biome. Your minigame score (red, yellow or green) sets a range for the bug’s position and focus (3 levels), and the exact value is random within it. Add 25 bugs per biome, and the same photo almost never happens twice.',
        es: 'Cada foto es una ventana de 96 × 96 px sobre un fondo de bioma de 512 × 512 px, colocada al azar: unos 174,000 encuadres posibles por bioma. Tu resultado en el minijuego (rojo, amarillo o verde) define un rango para la posición y el enfoque del insecto (3 niveles), y el valor exacto se elige al azar dentro de ese rango. Si sumas 25 insectos por bioma, es casi imposible que una foto se repita.',
      },
      visual: {
        src: 'about_2.mp4',
        alt: { en: 'The photo minigame: focusing the camera, snapping, and the resulting photo of a stag beetle', es: 'El minijuego de fotografía: enfocar la cámara, disparar y la foto resultante de un escarabajo ciervo' },
        caption: { en: 'The photo minigame: focus, then snap at the right moment', es: 'El minijuego de fotografía: enfoca y dispara en el momento justo' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Pixel-perfect, corner-sized', es: 'Pixel perfect y a la medida de una esquina' },
      text: {
        en: 'Pixel art only scales cleanly by whole numbers, and a desktop companion has to fit in a corner of the screen. So we chose a 240 × 144 px base: at ×2 and ×4 it gives a medium and a large window.',
        es: 'El pixel art solo se escala bien en múltiplos enteros, y un desktop companion tiene que caber en una esquina de la pantalla. Por eso elegimos una base de 240 × 144 px: a ×2 y ×4 da una ventana mediana y una grande.',
      },
      visual: {
        diagram: 'sizes',
        screen: [1920, 1080],
        base: [240, 144],
        screenLabel: { en: 'Full HD screen', es: 'Pantalla Full HD' },
        scales: [
          { factor: 2, label: { en: 'Medium', es: 'Mediana' } },
          { factor: 4, label: { en: 'Large', es: 'Grande' } },
        ],
      },
    },
  ],
  whatIDid: [
    { en: '**Game and economy design**: mechanics and progression with Rafa, plus an economy model that sets every price from how a reference player plays', es: '**Diseño de juego y economía**: mecánicas y progresión junto con Rafa, y un modelo económico que fija cada precio a partir de cómo juega unx jugadorx de referencia' },
    { en: '**Tools**: Noys Data (Google Sheets → ScriptableObjects) and an Aseprite-to-Unity pipeline that brings animations in without exporting animator controllers', es: '**Herramientas**: Noys Data (Google Sheets → ScriptableObjects) y un pipeline de Aseprite a Unity que trae las animaciones sin exportar animator controllers' },
    { en: '**Architecture**: a **state machine** manages the game’s state, and the systems talk through events with **Noys Comms** and save their data with **Noys Save**, our two open-source packages', es: '**Arquitectura**: una **máquina de estados** controla el estado del juego, y los sistemas se comunican por eventos con **Noys Comms** y guardan sus datos con **Noys Save**, nuestros dos paquetes de código abierto' },
    { en: '**Gameplay**: the photo minigame and the system that makes every photo unique', es: '**Gameplay**: el minijuego de fotografía y el sistema que hace única cada foto' },
    { en: '**Inventory and shops**: the equipment, photos and two currencies, and the stores where players buy cameras, outfits and camp gear', es: '**Inventario y tiendas**: el equipo, las fotos y las dos monedas, y las tiendas donde se compran cámaras, atuendos y cosas para el campamento' },
    { en: '**UI, art direction and team**: designed most screens and built them in Unity, directed the art, and planned the team’s sprints', es: '**UI, dirección de arte y equipo**: diseñé la mayoría de las pantallas y las construí en Unity, dirigí el arte y planeé los sprints del equipo' },
    { en: '**Pixel art**: both characters and their animations, Kes’s home, the forest, the travel map, some of the forest bugs and many of the items', es: '**Pixel art**: los dos personajes y sus animaciones, la casa de Kes, el bosque, el mapa de viaje, algunos insectos del bosque y muchos de los objetos' },
  ],
  tech: ['Unity', 'C#', 'Windows API', 'Google Sheets', 'Aseprite', 'Wwise', 'Addressables', 'Noys Save', 'Noys Comms'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Juan Téllez', role: { en: 'Art', es: 'Arte' } },
    { name: 'Rafa Arias', role: { en: 'Game design, programming, audio implementation, music', es: 'Diseño de juego, programación, implementación de audio, música' } },
    { name: 'João', role: { en: 'Audio design, music', es: 'Diseño de audio, música' } },
    { name: 'Taylor', role: { en: 'Audio design', es: 'Diseño de audio' } },
    { name: 'Rito Rifelli', role: { en: 'Steam art', es: 'Arte para Steam' } },
  ],
};
