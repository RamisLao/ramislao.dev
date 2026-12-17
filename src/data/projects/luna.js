export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'luna',                                  // = this file's name, no spaces
  title: 'Luna',
  type: 'videogame',                           // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'gameDesigner', 'music'],              // keys from taxonomy.js → roles
  start: 2021,
  end: 2022,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'primary',                            // colors from config.js, used when there's no cover
  engine: 'Unity',                         // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                        // card image, 16:9
  preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'preview.mp4', caption: { en: 'Fighting a group of enemies in the Eclipse Trial', es: 'Peleando contra un grupo de enemigos en la Prueba del Eclipse' } },
    { src: 'eclipse_walls.mp4', caption: { en: 'The Eclipse Trial: two rings of walls start turning and closing in', es: 'La Prueba del Eclipse: dos anillos de muros empiezan a girar y a cerrarse' } },
    { src: 'trial_complete.mp4', caption: { en: 'Breaking the last core ends the Heart Trial', es: 'Romper el último núcleo termina la Prueba del Corazón' } },
    { src: 'fervor_empower.mp4', caption: { en: 'In the Fervor Trial, a core can’t be broken while its empowered enemy is alive. Kill the enemy and the core loses its shield', es: 'En la Prueba del Fervor, un núcleo no se puede romper mientras su enemigo potenciado siga vivo. Al vencerlo, el núcleo pierde su escudo' } },
    { src: 'panzer_stomp.mp4', caption: { en: 'A Panzer stomps, then spikes burst out of the floor around it', es: 'Un Panzer pisotea y luego salen picos del suelo a su alrededor' } },
    { src: 'enemies_spawn.mp4', caption: { en: 'A new group of enemies spawns in the Heart Trial', es: 'Aparece un nuevo grupo de enemigos en la Prueba del Corazón' } },
    { src: 'ai_scarecrow.png', caption: { en: 'The Scarecrow’s state machine, from our design documents', es: 'La máquina de estados del Scarecrow, de nuestros documentos de diseño' } },
    { src: 'heart_intro.mp4', caption: { en: 'The camera sweeps over the Heart Trial before it starts', es: 'La cámara recorre la Prueba del Corazón antes de empezar' } },
    { src: 'warmup.mp4', caption: { en: 'Warming up: dashing, then the three-hit combo on training scarecrows', es: 'Calentamiento: el dash y luego el combo de tres golpes con espantapájaros de entrenamiento' } },
    { src: 'chakra_pulse.mp4', caption: { en: 'Learning Chakra Pulse on Voodoo Doll dummies', es: 'Aprendiendo Chakra Pulse con muñecos de Voodoo Doll' } },
    { src: 'cyclone.mp4', caption: { en: 'Learning Cyclone: Luna spins and pulls in the wooden Panzers', es: 'Aprendiendo Cyclone: Luna gira y atrae a los Panzers de madera' } },
    { src: 'https://youtu.be/s1uMM31Fz4U', caption: { en: 'A playthrough of the whole game', es: 'Una partida completa del juego' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Vancouver Film School', url: 'https://vfs.edu/', label: { en: 'School', es: 'Escuela' } }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  itch: 'https://ramislao.itch.io/luna',
  links: [
    { label: { en: 'The package this approach became: Noys Comms', es: 'El paquete en el que se convirtió este enfoque: Noys Comms' }, url: 'https://github.com/Noys-Studio/Noys-Comms' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A roguelike hack-and-slash where you play as Luna, a young Teuschen monk who must pass the Trial of the Gates to finally become a master.',
    es: 'Un hack and slash roguelike en el que juegas como Luna, una joven monja teuschen que debe superar la Prueba de las Puertas para convertirse, al fin, en maestra.',
  },
  summary: {
    en: 'I built the tools and systems behind every level: the **trial tool** designers used to script each one, the **wave tool**, the **objectives**, and each trial’s own mechanic. I also co-designed and built the **enemy AI**, wrote the **story** and the team’s **code conventions**, and composed **all the music**.',
    es: 'Construí las herramientas y los sistemas detrás de cada nivel: la **herramienta de pruebas** con la que lxs diseñadorxs armaban cada una, la **herramienta de oleadas**, los **objetivos** y la mecánica propia de cada prueba. También codiseñé y programé la **IA de los enemigos**, escribí la **historia** y las **convenciones de código** del equipo, y compuse **toda la música**.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '10 people (6 core + 4 external)', es: '10 personas (6 del equipo base + 4 externas)' },
    platform: 'PC (Windows) · itch.io',
    format: { en: 'Roguelike · Hack-and-slash', es: 'Roguelike · Hack and slash' },
    status: { en: 'Released', es: 'Publicado' },
    impact: { en: 'Winner of the Best Final Project award at Vancouver Film School', es: 'Ganador del premio a Mejor Proyecto Final de Vancouver Film School' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Luna is an isometric 3D game. The Trial of the Gates is made up of four trials: Eclipse, Root, Fervor and Heart. Along the way, Luna faces waves of enemies and unlocks new skills to take on each one.\n\nWe developed it as our final project for Vancouver Film School’s Game Design program.',
    es: 'Luna es un juego isométrico en 3D. La Prueba de las Puertas se compone de cuatro pruebas: Eclipse, Raíz, Fervor y Corazón. En su camino, Luna se enfrenta a oleadas de enemigos y desbloquea nuevas habilidades para superar cada una.\n\nLo desarrollamos como proyecto final del programa de Diseño de Videojuegos de Vancouver Film School.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Designers script each trial', es: 'Lxs diseñadorxs arman cada prueba' },
      text: {
        en: 'I built a trial tool where designers set up a level as a chain of steps, in any order, each with its own objectives. When a step’s objectives are met, the next one starts. Steps and waves talk through events, so a step can start a wave and a wave’s last enemy can end a step.',
        es: 'Hice una herramienta de pruebas en la que lxs diseñadorxs arman un nivel como una cadena de pasos, en el orden que quieran, cada uno con sus propios objetivos. Cuando se cumplen los objetivos de un paso, empieza el siguiente. Los pasos y las oleadas se comunican con eventos, así que un paso puede iniciar una oleada y el último enemigo de una oleada puede terminar un paso.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Heart Trial', es: 'Prueba del Corazón' },
          { en: 'The next step starts when…', es: 'El siguiente paso empieza cuando…' },
        ],
        rows: [
          [{ en: '1. Wave', es: '1. Oleada' }, { en: 'every enemy is defeated', es: 'se derrota a todos los enemigos' }],
          [{ en: '2. Dialogue', es: '2. Diálogo' }, { en: 'the talk about the cores ends', es: 'termina la charla sobre los núcleos' }],
          [{ en: '3. Core', es: '3. Núcleo' }, { en: 'the first core is destroyed', es: 'se destruye el primer núcleo' }],
          [{ en: '4. Wave', es: '4. Oleada' }, { en: 'every enemy is defeated', es: 'se derrota a todos los enemigos' }],
          [{ en: '5. Core', es: '5. Núcleo' }, { en: 'the second core is destroyed', es: 'se destruye el segundo núcleo' }],
          [{ en: '6. Dialogue', es: '6. Diálogo' }, { en: 'the talk about the healing shrine ends', es: 'termina la charla sobre el santuario de curación' }],
          [{ en: '7. Wave', es: '7. Oleada' }, { en: 'every enemy is defeated', es: 'se derrota a todos los enemigos' }],
          [{ en: '8. Core', es: '8. Núcleo' }, { v: { en: 'the last core is destroyed: slow motion, and the trial is won', es: 'se destruye el último núcleo: cámara lenta, y la prueba se gana' }, tone: 'keep' }],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'One objective system for everything', es: 'Un solo sistema de objetivos para todo' },
      text: {
        en: 'Each objective is a ScriptableObject that checks one condition. A tracker checks its list of objectives every frame, and when all are met, it raises an event. The same objectives decide when a step ends, when you win and when you lose, so designers could change a trial without new code.',
        es: 'Cada objetivo es un ScriptableObject que revisa una condición. Un tracker revisa su lista de objetivos en cada frame y, cuando todos se cumplen, lanza un evento. Los mismos objetivos deciden cuándo termina un paso, cuándo ganas y cuándo pierdes, así que lxs diseñadorxs podían cambiar una prueba sin código nuevo.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Objectives', es: 'Objetivos' }, text: { en: 'Each checks one condition, like “every core destroyed”.', es: 'Cada uno revisa una condición, como “todos los núcleos destruidos”.' } },
          { title: { en: 'Tracker', es: 'Tracker' }, text: { en: 'Checks its objectives every frame. When all are met, it raises an event.', es: 'Revisa sus objetivos en cada frame. Cuando todos se cumplen, lanza un evento.' } },
          { title: { en: 'Next step, win or lose', es: 'Siguiente paso, ganar o perder' }, text: { en: 'Losing is a tracker too, with conditions like “health at 0”.', es: 'Perder también es un tracker, con condiciones como “salud en 0”.' } },
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Four trials, four rules', es: 'Cuatro pruebas, cuatro reglas' },
      text: {
        en: 'Each trial introduces an enemy in a short intro, then adds a rule of its own. I built every one of them on top of the same tools: enemies and cores react to events.',
        es: 'Cada prueba presenta a un enemigo en una intro corta y luego agrega una regla propia. Las construí todas sobre las mismas herramientas: los enemigos y los núcleos reaccionan a eventos.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Trial', es: 'Prueba' },
          { en: 'New enemy', es: 'Enemigo nuevo' },
          { en: 'Its own rule', es: 'Su propia regla' },
        ],
        rows: [
          [{ en: 'Heart', es: 'Corazón' }, 'Scarecrow', { en: 'Fight waves and break cores in turns', es: 'Pelear contra oleadas y romper núcleos por turnos' }],
          [{ en: 'Fervor', es: 'Fervor' }, 'Voodoo Doll', { en: 'Each core empowers one enemy (×1.5 size, health, damage and speed) and can’t be broken until that enemy dies', es: 'Cada núcleo potencia a un enemigo (×1.5 tamaño, salud, daño y velocidad) y no se puede romper hasta que ese enemigo muere' }],
          [{ en: 'Root', es: 'Raíz' }, 'Panzer', { en: 'Snow slows Luna and shortens her dash; each core destroyed clears a zone', es: 'La nieve frena a Luna y acorta su dash; cada núcleo destruido despeja una zona' }],
          [{ en: 'Eclipse', es: 'Eclipse' }, { en: 'All of them', es: 'Todos' }, { en: 'Two rings of walls turn in opposite directions; when they close, an Eclipse wave spawns, and the cycle speeds up', es: 'Dos anillos de muros giran en sentidos opuestos; cuando se cierran, aparece una oleada Eclipse, y el ciclo se acelera' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Enemies that fight as a group', es: 'Enemigos que pelean en grupo' },
      text: {
        en: 'I co-designed each enemy’s state machine (the Scarecrow’s flowchart is in the gallery) and built them, then made them fight together: only a few attack at once, Scarecrows take turns, and Voodoo Dolls flank Luna or hide behind Panzers. After playtests, I made Voodoo Dolls teleport faster and stopped Scarecrows from hitting Luna while she fights another one.',
        es: 'Codiseñé la máquina de estados de cada enemigo (el diagrama del Scarecrow está en la galería) y los programé, y luego los hice pelear juntos: solo unos cuantos atacan a la vez, los Scarecrows se turnan y los Voodoo Dolls flanquean a Luna o se esconden detrás de los Panzers. Después de las pruebas con jugadorxs, hice que los Voodoo Dolls se teletransportaran más rápido y evité que los Scarecrows golpearan a Luna mientras pelea con otro.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Enemy', es: 'Enemigo' },
          { en: 'Alone', es: 'Solo' },
          { en: 'In a group', es: 'En grupo' },
        ],
        rows: [
          ['Scarecrow', { en: 'Spins toward Luna; enrages at low health', es: 'Gira hacia Luna; se enfurece con poca salud' }, { en: 'Up to 3 attack at once; one charges up while another attacks', es: 'Hasta 3 atacan a la vez; uno carga mientras otro ataca' }],
          ['Voodoo Doll', { en: 'Shoots, and teleports away when Luna gets close; a ranged hit stuns it', es: 'Dispara y se teletransporta cuando Luna se acerca; un ataque a distancia lo aturde' }, { en: 'Up to 2 attack at once; they flank Luna from opposite sides, or hide behind a Panzer', es: 'Hasta 2 atacan a la vez; flanquean a Luna por lados opuestos, o se esconden detrás de un Panzer' }],
          ['Panzer', { en: 'Stomps, then spikes burst out of the floor all around it; explodes when it dies, hurting other enemies too', es: 'Pisotea y luego salen picos del suelo a su alrededor; explota al morir y también daña a otros enemigos' }, { en: 'Up to 2 attack at once; each covers up to two Voodoo Dolls', es: 'Hasta 2 atacan a la vez; cada uno cubre hasta dos Voodoo Dolls' }],
        ],
      },
    },
  ],
  whatIDid: [
    { en: 'The team’s **code conventions**, with systems that talk through ScriptableObjects and events instead of singletons: an early version of what became Noys Comms', es: 'Las **convenciones de código** del equipo, con sistemas que se comunican con ScriptableObjects y eventos en lugar de singletons: una primera versión de lo que se volvió Noys Comms' },
    { en: 'The **wave tool**: tagged waves that loop or play once, run in parallel, and start and stop through events from the trial tool', es: 'La **herramienta de oleadas**: oleadas con etiquetas que se repiten o se juegan una vez, corren en paralelo, e inician y terminan con eventos de la herramienta de pruebas' },
    { en: '**Abilities** as pluggable parts: a component for the behaviour and a ScriptableObject for the tuning, so designers could swap or buff them', es: '**Habilidades** como piezas intercambiables: un componente para el comportamiento y un ScriptableObject para los valores, para que lxs diseñadorxs pudieran cambiarlas o potenciarlas' },
    { en: 'The **game flow**: choosing trials, moving between scenes, and keeping progress for the whole run (4 trials to win, 3 failures allowed)', es: 'El **flujo del juego**: elegir pruebas, cambiar de escena y conservar el progreso durante toda la partida (4 pruebas para ganar, 3 fallos permitidos)' },
    { en: '**Debug tools**: jump to any scene, spawn any enemy or a stronger version, heal or kill the player, complete objectives and skip waves', es: '**Herramientas de depuración**: saltar a cualquier escena, generar cualquier enemigo o una versión más fuerte, curar o matar a lx jugadorx, cumplir objetivos y saltar oleadas' },
    { en: 'The **camera** with Cinemachine, and melee and ranged attacks that still hit when they barely miss', es: 'La **cámara** con Cinemachine, y ataques cuerpo a cuerpo y a distancia que aciertan aunque fallen por poco' },
    { en: 'Wrote the game’s **story** and its **characters**', es: 'Escribí la **historia** del juego y sus **personajes**' },
    { en: 'Composed **all of the game’s music**, and **recorded and edited** the protagonist’s **voice**', es: 'Compuse **toda la música** del juego, y **grabé y edité la voz** de la protagonista' },
  ],
  tech: ['Unity', 'C#', 'Cinemachine'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    // Core team
    { name: 'André Ruiz', role: { en: 'Project management, systems design', es: 'Gestión del proyecto, diseño de sistemas' } },
    { name: 'Santiago Bañuelos', role: { en: 'Character art, animation', es: 'Arte de personajes, animación' } },
    { name: 'David Klassen', role: { en: 'Programming, level design', es: 'Programación, diseño de niveles' } },
    { name: 'Yoshimaro Ikeguchi', role: { en: 'Technical art, level design', es: 'Arte técnico, diseño de niveles' } },
    { name: 'Jimena Fernández', role: { en: 'Concept art, environment art', es: 'Arte conceptual, arte de entornos' } },
    // External collaborators
    { name: 'Octavio Baltazar', role: { en: 'Sound', es: 'Sonido' } },
    { name: 'Francisco Lara', role: { en: 'Sound', es: 'Sonido' } },
    { name: 'Mariana C.R. de Souza', role: { en: 'Voice acting', es: 'Actuación de voz' } },
    { name: 'Maria del Carmen Martinez Lopez', role: { en: 'Voice acting', es: 'Actuación de voz' } },
  ],
};
