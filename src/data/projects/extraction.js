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
    { src: 'preview.mp4', caption: { en: 'The ending: with every machine off, the mantises come for you', es: 'El final: con todas las máquinas apagadas, las mantis vienen por ti' } },
    { src: 'machine_off.mp4', caption: { en: 'Opening a cabinet and turning off the machine inside. Each one you switch off hurts you: the light turns cold and the colors split', es: 'Abrir un gabinete y apagar la máquina de adentro. Cada una que apagas te lastima: la luz se vuelve fría y los colores se separan' } },
    { src: 'main_tv.mp4', caption: { en: 'The cables lead to the main TV, which shows your heartbeat. It won’t turn off while other machines are still on', es: 'Los cables llevan a la tele principal, que muestra tu ritmo cardíaco. No se apaga mientras sigan encendidas otras máquinas' } },
    { src: 'reading.mp4', caption: { en: 'Reading a drawing: the world goes black and white and out of focus, while the page stays sharp', es: 'Leer un dibujo: el mundo se vuelve blanco y negro y se desenfoca, mientras la hoja sigue nítida' } },
    { src: 'wardrobe.mp4', caption: { en: 'Dragging a wardrobe open with the mouse', es: 'Abrir un ropero arrastrando el mouse' } },
    { src: 'drawer_key.mp4', caption: { en: 'Dragging a drawer open with the mouse to find a key', es: 'Abrir un cajón arrastrando el mouse para encontrar una llave' } },
    { src: 'kitchen.mp4', caption: { en: 'In the kitchen, the machine in the fridge won’t turn off yet, and there’s a valve on the pipes to turn', es: 'En la cocina, la máquina del refri todavía no se apaga, y hay una válvula que girar en las tuberías' } },
    { src: 'radio.mp4', caption: { en: 'Pressing the radio’s buttons', es: 'Presionar los botones del radio' } },
    { src: 'window.mp4', caption: { en: 'What’s going on outside the kitchen?', es: '¿Qué está pasando fuera de la cocina?' } },
    { src: 'mantis.mp4', caption: { en: 'Something in the bedroom doorway', es: 'Algo en la puerta del cuarto' } },
    { src: 'https://www.youtube.com/watch?v=I2VMwEIasUI', caption: { en: 'A playthrough of the whole game', es: 'Una partida completa del juego' } },
    { src: 'screenshot_1.jpg', caption: { en: 'Are mantises really a person’s best friend?', es: '¿De verdad las mantis son las mejores amigas de las personas?' } },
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
  summary: {
    en: 'I led the project and programmed most of the game: the **interaction system**, the **doors and drawers** you drag with the mouse, the **inspection view**, the **inventory**, and the **damage system** that makes every machine you turn off hurt you. It was also the first game built on our packages **Noys Save** and **Noys Comms**.',
    es: 'Dirigí el proyecto y programé la mayor parte del juego: el **sistema de interacción**, las **puertas y cajones** que arrastras con el mouse, la **vista de inspección**, el **inventario** y el **sistema de daño** que hace que cada máquina que apagas te lastime. También fue el primer juego hecho con nuestros paquetes **Noys Save** y **Noys Comms**.',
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
      type: 'decision',
      title: { en: 'The house is you', es: 'La casa eres tú' },
      text: {
        en: 'The heartbeat you hear through the whole game is your own, and in a way the house is your body. Every machine you turn off hurts you, and I designed and built how that feels: you get slower, the camera shakes harder, and the screen bends and turns cold. When the last machine stops, your captors come for you.',
        es: 'El latido que escuchas durante todo el juego es el tuyo, y de cierta forma la casa es tu cuerpo. Cada máquina que apagas te lastima, y diseñé y programé cómo se siente: te vuelves más lentx, la cámara tiembla más y la pantalla se deforma y se enfría. Cuando se detiene la última máquina, tus captorxs vienen por ti.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Health', es: 'Vida' },
          { en: 'Speed', es: 'Rapidez' },
          { en: 'Camera shake', es: 'Temblor' },
          { en: 'Screen distortion', es: 'Distorsión' },
        ],
        rows: [
          ['4', '100%', '×1', { en: 'none', es: 'ninguna' }],
          ['3', '90%', '×1.25', '⅓'],
          ['2', '80%', '×1.75', '⅔'],
          ['1', '70%', '×2.5', { en: 'full', es: 'total' }],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Everything you touch', es: 'Todo lo que tocas' },
      text: {
        en: 'I built the interaction system from scratch. One raycast from the player finds the object and shows the right action icon above it. Every object is one of four types, and designers connect what it does, like sounds, locks and puzzles, with events instead of code.',
        es: 'Construí desde cero el sistema de interacción. Un solo raycast desde lx jugadorx encuentra el objeto y muestra encima el ícono de la acción correcta. Cada objeto es de uno de cuatro tipos, y el equipo de diseño conecta lo que hace, como sonidos, cerraduras y acertijos, con eventos en lugar de código.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Type', es: 'Tipo' },
          { en: 'What you do', es: 'Qué haces' },
          { en: 'For example', es: 'Por ejemplo' },
        ],
        rows: [
          ['Actionable', { en: 'Click it', es: 'Le das clic' }, { en: 'Machines, the radio, pipes', es: 'Máquinas, el radio, tuberías' }],
          ['Observable', { en: 'Click to look closer, click again to leave', es: 'Clic para verlo de cerca, otro clic para salir' }, { en: 'Notes and other papers', es: 'Notas y otros papeles' }],
          ['Draggable', { en: 'Hold and move the mouse', es: 'Mantienes presionado y mueves el mouse' }, { en: 'Doors, drawers, wardrobes', es: 'Puertas, cajones, roperos' }],
          ['Grabbable', { en: 'Click to pick it up', es: 'Clic para recogerlo' }, { en: 'Keys, batteries', es: 'Llaves, baterías' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'A closer look', es: 'Una mirada de cerca' },
      text: {
        en: 'When you read a note, the world fades to black and white and goes out of focus, while the page stays sharp and in color. The hard part was the second camera: it draws the page without the post-processing, on top of a world that has it.',
        es: 'Cuando lees una nota, el mundo se vuelve blanco y negro y se desenfoca, mientras la página se queda nítida y a color. Lo difícil fue la segunda cámara: dibuja la página sin el post-procesado, encima de un mundo que sí lo tiene.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Click', es: 'Clic' }, text: { en: 'The note sends an event with its image.', es: 'La nota envía un evento con su imagen.' } },
          { title: { en: 'The world fades', es: 'El mundo se apaga' }, text: { en: 'Over 0.5 s, color drops to black and white and the focus pulls in.', es: 'En 0.5 s, el color pasa a blanco y negro y el enfoque se cierra.' } },
          { title: { en: 'Second camera', es: 'Segunda cámara' }, text: { en: 'Draws the page in full color on top. Click again to go back.', es: 'Dibuja la página a todo color encima. Otro clic para volver.' } },
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Doors you push with the mouse', es: 'Puertas que empujas con el mouse' },
      text: {
        en: 'Doors, drawers and wardrobes move as you move the mouse, with acceleration and inertia, so opening a door slowly feels tense. The game checks which side of the door you are on, so the same mouse move always pushes it away from you. Your view turns slower while you hold one, and doors stay locked until you have the right key.',
        es: 'Las puertas, cajones y roperos se mueven al mover el mouse, con aceleración e inercia, así que abrir una puerta despacio genera tensión. El juego revisa de qué lado de la puerta estás, así que el mismo movimiento del mouse siempre la aleja de ti. La cámara gira más lento mientras sostienes una, y las puertas siguen cerradas hasta que tienes la llave correcta.',
      },
      visual: {
        code: {
          en: `// Which side of the door is the player on?
Vector3 pivotToPlayer = player.position - transform.position;
bool playerInFront = Vector3.Dot(transform.forward, pivotToPlayer) > 0;

// Flip the mouse on one side, so the same move
// always pushes the door away from the player.
_negateMouse = playerInFront != _mouseAlignedInFront;
_targetVelocity = mouseX * (_negateMouse ? -1 : 1) * _movementSpeed;

// Ease toward that speed. When you let go, inertia fades it out.
_currentVelocity = Mathf.Lerp(_currentVelocity, _targetVelocity,
    Time.deltaTime * _acceleration);`,
          es: `// ¿De qué lado de la puerta está lx jugadorx?
Vector3 pivotToPlayer = player.position - transform.position;
bool playerInFront = Vector3.Dot(transform.forward, pivotToPlayer) > 0;

// Invierte el mouse de un lado, para que el mismo movimiento
// siempre aleje la puerta de lx jugadorx.
_negateMouse = playerInFront != _mouseAlignedInFront;
_targetVelocity = mouseX * (_negateMouse ? -1 : 1) * _movementSpeed;

// Se acerca a esa velocidad. Al soltar, la inercia la apaga.
_currentVelocity = Mathf.Lerp(_currentVelocity, _targetVelocity,
    Time.deltaTime * _acceleration);`,
        },
      },
    },
  ],
  whatIDid: [
    { en: 'Managed the **project**, planned each person’s **tasks** and made sure the game was **finished**', es: 'Gestioné el **proyecto**, planeé las **tareas** de cada persona y me aseguré de que el juego se **terminara**' },
    { en: 'Designed the **narrative experience** and the **game mechanics** together with Rafa', es: 'Junto con Rafa, diseñé la **experiencia narrativa** y las **mecánicas** del juego' },
    { en: 'Designed and built the **damage system**: slower movement, stronger camera shake and screen distortion with every machine you turn off', es: 'Diseñé y programé el **sistema de daño**: movimiento más lento, más temblor de cámara y distorsión de pantalla con cada máquina que apagas' },
    { en: 'Programmed the **interaction system**, the **inspection view**, the **doors and drawers** and the **inventory** of keys', es: 'Programé el **sistema de interacción**, la **vista de inspección**, las **puertas y cajones** y el **inventario** de llaves' },
    { en: 'Built the **baby room** and **kitchen puzzles**, from finding keys to turning pipes that stop a machine', es: 'Construí los **acertijos** del **cuarto del bebé** y de la **cocina**, desde encontrar llaves hasta girar tuberías que detienen una máquina' },
    { en: 'Connected the game with **Noys Comms** (7 event channels and 4 shared variables) and saved progress with **Noys Save**, fixing the bugs a real game revealed', es: 'Conecté el juego con **Noys Comms** (7 canales de eventos y 4 variables compartidas) y guardé el progreso con **Noys Save**, corrigiendo los errores que reveló un juego real' },
    { en: 'The **main and pause menus**, **camera shake**, and a **trigger** component the team used across the level', es: 'Los **menús principal y de pausa**, el **temblor de cámara** y un componente de **trigger** que el equipo usó en todo el nivel' },
  ],
  tech: ['Unity', 'C#', 'URP', 'Cinemachine', 'Wwise', 'Noys Save', 'Noys Comms', 'DOTween', 'Unity Splines'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Sarah Grommelt', role: { en: 'Programmer / Audio Designer', es: 'Programación / Diseño de audio' } },
    { name: 'Rafa Arias', role: { en: 'Programmer / Technical Artist', es: 'Programación / Arte técnico' } },
  ],
};
