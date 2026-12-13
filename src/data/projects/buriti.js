export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'buriti',                                  // = this file's name, no spaces
  title: 'Buriti',
  type: 'videogame',                           // a key from taxonomy.js → projectTypes
  roles: ['programmer'],                       // keys from taxonomy.js → roles
  start: 2022,
  // end: 2022,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'primary',                          // colors from config.js, used when there's no cover
  engine: 'Unity',                             // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                           // card image, 16:9
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'card_attack.mp4', caption: { en: 'Dragging a card onto an enemy to attack it', es: 'Arrastrar una carta sobre un enemigo para atacarlo' } },
    { src: 'battle_won.mp4', caption: { en: 'Winning a battle: you pick one of three new cards, and the grove turns green again', es: 'Ganar una batalla: eliges una de tres cartas nuevas y el palmar vuelve a ponerse verde' } },
    { src: 'enemy_turn.mp4', caption: { en: 'Ending the turn: the enemy hits back and a new hand is drawn', es: 'Terminar el turno: el enemigo devuelve el golpe y se roba una mano nueva' } },
    { src: 'three_enemies.mp4', caption: { en: 'A fight against three enemies, choosing which one each card hits', es: 'Una pelea contra tres enemigos, eligiendo a cuál golpea cada carta' } },
    { src: 'explore.mp4', caption: { en: 'Exploring the palm tree grove', es: 'Explorando el palmar' } },
    { src: 'screenshot_1.jpg', caption: { en: 'Some of Master Buriti’s cards', es: 'Algunas de las cartas del Maestro Buriti' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Offsite Games', url: '', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  itch: 'https://ssaannttiibb.itch.io/buriti',
  links: [
    { label: { en: 'View the code on GitHub', es: 'Ver el código en GitHub' }, url: 'https://github.com/RamisLao/OffsiteGames_GameJamPlus' },
    { label: { en: 'The package this approach became: Noys Comms', es: 'El paquete en el que se convirtió este enfoque: Noys Comms' }, url: 'https://github.com/Noys-Studio/Noys-Comms' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A 2D exploration and deck-building game made in 48 hours, where a forest spirit fights a curse to save a sacred grove of palm trees.',
    es: 'Un juego 2D de exploración y construcción de mazos hecho en 48 horas, en el que un espíritu del bosque combate una maldición para salvar un palmar sagrado.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '8 people', es: '8 personas' },
    platform: 'PC (Windows) · itch.io',
    format: { en: 'Game jam · 48 hours', es: 'Game jam · 48 horas' },
    status: { en: 'Released', es: 'Publicado' },
    impact: { en: '2nd place, GameJamPlus 22/23 regional phase', es: '2.º lugar, fase regional de GameJamPlus 22/23' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Buriti is a game we made in 48 hours at Offsite Games for GameJamPlus 2022, and it won second place in the regional phase. The jam’s theme was “Retell a Tale”, so we based it on a Brazilian myth: you play as Master Buriti, the spirit the god Tupã chose to protect the palm tree groves from Mauarí’s curse.\n\nYou explore the grove and fight its enemies in turn-based card battles, building the strongest deck you can along the way.',
    es: 'Buriti es un juego que hicimos en 48 horas en Offsite Games para la GameJamPlus 2022, y ganó el segundo lugar en la fase regional. El tema de la jam era “Retell a Tale” (vuelve a contar una historia), así que nos basamos en un mito brasileño: juegas como el Maestro Buriti, el espíritu que el dios Tupã eligió para proteger los palmares de la maldición de Mauarí.\n\nExploras el palmar y te enfrentas a sus enemigos en batallas de cartas por turnos, mientras construyes el mazo más fuerte posible.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Cards the designers could build', es: 'Cartas que el equipo de diseño podía crear' },
      text: {
        en: 'Every card is a ScriptableObject that designers fill in from the Inspector: cost, damage, healing, block, card draw and status effects. With only 48 hours, this let our two designers create and balance cards on their own while we programmers kept building systems.',
        es: 'Cada carta es un ScriptableObject que el equipo de diseño llena desde el Inspector: costo, daño, curación, bloqueo, robo de cartas y efectos de estado. Con solo 48 horas, esto permitió que nuestrxs dos diseñadorxs crearan y balancearan cartas por su cuenta mientras lxs programadorxs seguíamos construyendo sistemas.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Eight people, one project', es: 'Ocho personas, un proyecto' },
      text: {
        en: 'With eight people working in the same Unity project at once, systems had to stay independent. They talk through event channels and shared variables instead of direct references, an approach I later turned into Noys Comms, our system for connecting game systems in Unity.',
        es: 'Con ocho personas trabajando al mismo tiempo en el mismo proyecto de Unity, los sistemas tenían que ser independientes. Se comunican mediante canales de eventos y variables compartidas en lugar de referencias directas, un enfoque que después convertí en Noys Comms, nuestro sistema para conectar los sistemas de un juego en Unity.',
      },
    },
    {
      type: 'result',
      title: { en: 'Second place', es: 'Segundo lugar' },
      text: {
        en: 'Buriti won second place in the regional phase of GameJamPlus 22/23.',
        es: 'Buriti ganó el segundo lugar en la fase regional de la GameJamPlus 22/23.',
      },
    },
  ],
  whatIDid: [
    { en: 'Programmed the **deck-building**: the deck, hand, draw and discard piles, and mana', es: 'Programé la **construcción de mazos**: el mazo, la mano, las pilas de robo y descarte, y el maná' },
    { en: 'Built the **turn-based combat**, with health, block and **five status effects**', es: 'Desarrollé el **combate por turnos**, con salud, bloqueo y **cinco efectos de estado**' },
    { en: 'Made **data-driven cards** that designers could create without touching code', es: 'Hice **cartas basadas en datos** que el equipo de diseño podía crear sin tocar código' },
    { en: 'Programmed the **enemy AI**: enemies play from their own decks and **show their intent** before acting', es: 'Programé la **IA de los enemigos**: juegan con sus propios mazos y **muestran su intención** antes de actuar' },
    { en: 'Set up the **architecture** of event channels and shared variables that kept the systems independent', es: 'Armé la **arquitectura** de canales de eventos y variables compartidas que mantuvo independientes los sistemas' },
    { en: 'Integrated the game’s **music and sound effects**', es: 'Integré la **música y los efectos de sonido** del juego' },
  ],
  tech: ['Unity', 'C#', 'Odin Inspector'],     // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Santiago Bañuelos', role: { en: 'Design', es: 'Diseño' } },
    { name: 'David Klassen', role: { en: 'Design', es: 'Diseño' } },
    { name: 'Angel Ornelas', role: { en: 'Programming', es: 'Programación' } },
    { name: 'Jimena Fernandez', role: { en: 'Art', es: 'Arte' } },
    { name: 'Aldrich', role: { en: 'Art', es: 'Arte' } },
    { name: 'Monica Lyrae', role: { en: 'Music & sound effects', es: 'Música y efectos de sonido' } },
    { name: 'Héctor Escajadillo', role: { en: 'Production', es: 'Producción' } },
  ],
};
