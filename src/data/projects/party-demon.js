export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'party-demon',                           // = this file's name, no spaces
  title: 'Party Demon',
  type: 'videogame',                           // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'gameDesigner'],                       // keys from taxonomy.js → roles
  start: 2022,
  end: 2025,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'secondary',                          // colors from config.js, used when there's no cover
  engine: 'Unity',                         // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: '/media/projects/party-demon/main.jpg', // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'preview.mp4', caption: { en: 'Choosing cards, building the deck, drawing the path and playing traps', es: 'Elegir cartas, armar el mazo, trazar el camino y jugar trampas' } },
    { src: 'path_floors.mp4', caption: { en: 'A guest follows the path you drew through the castle, room by room', es: 'Unx invitadx sigue el camino que trazaste por el castillo, cuarto por cuarto' } },
    { src: 'busy_wave.mp4', caption: { en: 'A busy wave: enemies and guests on the path while you play traps', es: 'Una oleada intensa: enemigos e invitadxs en el camino mientras juegas trampas' } },
    { src: 'wave_choice.mp4', caption: { en: 'Choosing the next wave: each one shows its enemies and its rewards', es: 'Elegir la siguiente oleada: cada una muestra sus enemigos y sus recompensas' } },
    { src: 'room_sets.mp4', caption: { en: 'Placing rooms: the Torture set appears and starts counting toward its bonus', es: 'Colocar cuartos: aparece la colección Tortura y empieza a sumar hacia su bono' } },
    { src: 'wave_complete.mp4', caption: { en: 'Winning a wave and getting its rewards', es: 'Ganar una oleada y recibir sus recompensas' } },
    { src: 'https://youtu.be/Q7G6yXLfwlY?si=bCXgqGln_UL2HlFR', caption: { en: 'Game trailer (Gamescom Latam 2025)', es: 'Tráiler del juego (Gamescom Latam 2025)' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://www.craftedmayhem.studio/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  steam: 'https://store.steampowered.com/app/1659530/Party_Demon/',
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'The package this approach became: Noys Comms', es: 'El paquete en el que se convirtió este enfoque: Noys Comms' }, url: 'https://github.com/Noys-Studio/Noys-Comms' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A tower defense deck-builder: build a castle, draw the path the humans must walk, and stop them in real time with trap cards to save Lady Demon’s birthday party.',
    es: 'Un tower defense con construcción de mazos: construye un castillo, traza el camino que recorrerán los humanos y detenlos en tiempo real con cartas de trampas para salvar la fiesta de cumpleaños de Lady Demon.',
  },
  // summary: "My role" in 1–2 sentences, ~35 words. Many reviewers only read this, so name the strongest work. **bold** works.
  summary: {
    en: 'As lead programmer, I wrote most of the game’s code: the **architecture**, the **designer tools**, **pathfinding**, the **deck and card systems**, most **trap effects** and the **save system**. I also co-designed the waves, the path mechanics and the traps.',
    es: 'Como líder de programación, escribí la mayor parte del código del juego: la **arquitectura**, las **herramientas para el equipo de diseño**, el **pathfinding**, los **sistemas de mazo y cartas**, la mayoría de los **efectos de trampas** y el **sistema de guardado**. También codiseñé las oleadas, las mecánicas del camino y las trampas.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '10 people', es: '10 personas' },
    platform: { en: 'PC (Windows)', es: 'PC (Windows)' },
    format: { en: 'Tower defense · Deck-building', es: 'Tower defense · Deck-building' },
    status: { en: 'Released on Steam', es: 'Publicado en Steam' },
    impact: { en: 'Gamescom Latam 2025 Official Selection', es: 'Selección oficial de Gamescom Latam 2025' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Party Demon was Crafted Mayhem’s first game, made with the Brazilian studio Barely Alive. Between waves, you buy rooms, build your castle and set the exact path the humans will walk. During a wave, you play trap cards in real time to stop them before they reach the party.\n\nIts twist on tower defense: most towers are temporary traps you place on the fly, and upgrades let you carry more cards and place them faster.',
    es: 'Party Demon fue el primer juego de Crafted Mayhem, hecho junto con el estudio brasileño Barely Alive. Entre oleadas compras cuartos, construyes tu castillo y defines el camino exacto que recorrerán los humanos. Durante cada oleada juegas cartas de trampas en tiempo real para detenerlos antes de que lleguen a la fiesta.\n\nSu giro al tower defense: la mayoría de las torres son trampas temporales que colocas sobre la marcha, y las mejoras te dejan llevar más cartas y colocarlas más rápido.',
  },
  // Each highlight can have a visual: { src }, { code } or { diagram } (see parts.js → visualBlock)
  highlights: [
    {
      type: 'decision',
      title: { en: 'A wave tool for the designers', es: 'Una herramienta de oleadas para el equipo de diseño' },
      text: {
        en: 'I designed and built the tool used to make every wave. A wave is an ordered list of fixed and random batches; each batch has enemies that always come, plus some picked at random from a pool. The Inspector flags setup mistakes, so designers could test ideas without waiting for a programmer.',
        es: 'Diseñé y programé la herramienta con la que se hizo cada oleada. Una oleada es una lista ordenada de grupos fijos y aleatorios; cada grupo tiene enemigos que siempre aparecen, más algunos elegidos al azar de una lista. El Inspector marca los errores de configuración, así que lxs diseñadorxs podían probar ideas sin esperar a unx programadorx.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Wave', es: 'Oleada' }, text: { en: 'An ordered list of fixed and random batches', es: 'Una lista ordenada de grupos fijos y aleatorios' } },
          { title: { en: 'Batch', es: 'Grupo' }, text: { en: 'Enemies that always come, plus N picked at random from a pool', es: 'Enemigos que siempre aparecen, más N elegidos al azar de una lista' } },
          { title: { en: 'Spawns', es: 'Aparición' }, text: { en: 'A random gap between enemies, like 1–3 s', es: 'Una pausa al azar entre enemigos, como 1–3 s' } },
          { title: { en: 'Rewards', es: 'Recompensas' }, text: { en: 'Gold, cards and upgrades when the wave ends', es: 'Oro, cartas y mejoras al terminar la oleada' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'A trap tool that only shows what you need', es: 'Una herramienta de trampas que solo muestra lo necesario' },
      text: {
        en: 'I designed and built the tool behind the game’s 50+ traps. Designers turn on what a trap does, and only then do its settings appear, most with a short explanation: it has 72 in total, but nobody has to see them all. They could combine effects into new traps on their own, and only needed a programmer for a brand-new effect. I made a similar tool for enemies and guests: how they move, heal, fly, jump over traps or get lost.',
        es: 'Diseñé y programé la herramienta detrás de las más de 50 trampas del juego. Lxs diseñadorxs activan lo que hace una trampa, y solo entonces aparecen sus opciones, casi todas con una explicación corta: son 72 en total, pero nadie tiene que verlas todas. Podían combinar efectos en trampas nuevas por su cuenta, y solo necesitaban programación para un efecto que no existía. Hice una herramienta parecida para enemigos e invitados: cómo se mueven, curan, vuelan, saltan trampas o se pierden.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Where', es: 'Dónde' }, text: { en: 'One room, a line or a cross of rooms, or every room of a type', es: 'Un cuarto, una línea o una cruz de cuartos, o todos los de un tipo' } },
          { title: { en: 'What it does', es: 'Qué hace' }, text: { en: 'Damage, poison, burn, freeze, slow, stun, drain mana…', es: 'Daño, veneno, quemadura, congelamiento, ralentización, aturdimiento, drenar maná…' } },
          { title: { en: 'When', es: 'Cuándo' }, text: { en: 'Right away, after a delay or at intervals', es: 'De inmediato, después de un tiempo o a intervalos' } },
          { title: { en: 'How long', es: 'Cuánto dura' }, text: { en: 'A single use, a number of uses or some seconds', es: 'Un solo uso, varios usos o unos segundos' } },
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Enemies on a path the player draws', es: 'Enemigos en un camino que traza lx jugadorx' },
      text: {
        en: 'Players draw the path the humans walk through the castle’s rooms, across several floors. I wrote how enemies follow it room by room and use doors to change floors. Some enemies wander off the path, and A* pathfinding brings them back around obstacles.',
        es: 'Lx jugadorx traza el camino que recorren los humanos por los cuartos del castillo, en varios pisos. Programé cómo los enemigos lo siguen cuarto por cuarto y usan las puertas para cambiar de piso. Algunos enemigos se salen del camino, y el pathfinding con A* los regresa esquivando obstáculos.',
      },
      visual: {
        code: {
          en: `// Runs each time an enemy reaches its current destination
public void ChooseNextPosition()
{
    // Going up or down: move to the matching door in the next room
    if (_changingFloor) ChangeFloor();
    // Just reached the center of the next room
    else if (_agent.Destination ==
             GetPositionWithOffset(_nextNode.Room.CenterBottom))
    {
        _currentNode = _nextNode;
        if (_inMainPath && _agent.AgentData.MaybeLosesPath) MaybeGetLost();

        _nextNode = GetNextNodeInPath(_currentNode);
        // Off the main path: A* finds the way back
        if (Pathfinding.NextNodeIsNull(_nextNode))
        {
            FindAPathTowardsTheMainPath();
            _nextNode = GetNextNodeInPath(_currentNode);
        }

        // Next room is above or below: walk to this room's door first
        if (Pathfinding.NextNodeIsUp(_currentNode, _nextNode) ||
            Pathfinding.NextNodeIsDown(_currentNode, _nextNode))
            _changingFloor = true;
        // …otherwise keep walking left or right
    }
}`,
          es: `// Se ejecuta cada vez que un enemigo llega a su destino actual
public void ChooseNextPosition()
{
    // Sube o baja de piso: va a la puerta del siguiente cuarto
    if (_changingFloor) ChangeFloor();
    // Acaba de llegar al centro del siguiente cuarto
    else if (_agent.Destination ==
             GetPositionWithOffset(_nextNode.Room.CenterBottom))
    {
        _currentNode = _nextNode;
        if (_inMainPath && _agent.AgentData.MaybeLosesPath) MaybeGetLost();

        _nextNode = GetNextNodeInPath(_currentNode);
        // Fuera del camino principal: A* encuentra cómo regresar
        if (Pathfinding.NextNodeIsNull(_nextNode))
        {
            FindAPathTowardsTheMainPath();
            _nextNode = GetNextNodeInPath(_currentNode);
        }

        // El siguiente cuarto está arriba o abajo: primero va a la puerta
        if (Pathfinding.NextNodeIsUp(_currentNode, _nextNode) ||
            Pathfinding.NextNodeIsDown(_currentNode, _nextNode))
            _changingFloor = true;
        // …si no, sigue caminando a la izquierda o a la derecha
    }
}`,
        },
        caption: { en: 'From PathFollower.cs, trimmed', es: 'De PathFollower.cs, recortado' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Traps that do more than damage', es: 'Trampas que hacen más que dañar' },
      text: {
        en: 'I co-designed and built most trap and card effects: traps that cover a whole line or several rooms, traps that arm after a delay, traps placed in every room of a type, and a card that replays the last one played. Enemies react with 5 status effects: poison, burn, freeze, slow and wounded.',
        es: 'Codiseñé y programé la mayoría de los efectos de trampas y cartas: trampas que cubren una línea completa o varios cuartos, trampas que se activan después de un tiempo, trampas que aparecen en todos los cuartos de un tipo y una carta que repite la última carta jugada. Los enemigos reaccionan con 5 estados alterados: veneno, quemadura, congelamiento, ralentización y herida.',
      },
      visual: {
        src: 'traps.mp4',
        alt: { en: 'Traps hitting a group of humans as they walk through the castle', es: 'Trampas golpeando a un grupo de humanos mientras recorren el castillo' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Rooms that add up', es: 'Cuartos que suman' },
      text: {
        en: 'Rooms belong to sets. Each room adds points to its set, more if it’s rarer, and reaching a threshold switches on a stronger set bonus. It’s one of the systems behind the combos you build in your castle.',
        es: 'Los cuartos pertenecen a colecciones. Cada cuarto suma puntos a su colección, más si es más raro, y al llegar a un umbral se activa un bono más fuerte. Es uno de los sistemas detrás de los combos que armas en tu castillo.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Place a room', es: 'Colocas un cuarto' }, text: { en: 'It belongs to a set', es: 'Pertenece a una colección' } },
          { title: { en: 'Points', es: 'Puntos' }, text: { en: 'Rarer rooms add more', es: 'Los cuartos más raros suman más' } },
          { title: { en: 'Threshold', es: 'Umbral' }, text: { en: 'Each set has several levels', es: 'Cada colección tiene varios niveles' } },
          { title: { en: 'Set bonus', es: 'Bono' }, text: { en: 'The highest level reached switches on', es: 'Se activa el nivel más alto alcanzado' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Systems that talk through events', es: 'Sistemas que se comunican por eventos' },
      text: {
        en: 'I set up the architecture so systems never reference each other directly. They talk through ScriptableObject event channels, shared variables and runtime sets, so a trap, the UI and the sound can react to the same event without knowing about each other. It’s the same approach behind our open-source Noys Comms.',
        es: 'Definí la arquitectura para que los sistemas nunca se referencien directamente. Se comunican con canales de eventos, variables compartidas y runtime sets hechos con ScriptableObjects, así que una trampa, la UI y el sonido pueden reaccionar al mismo evento sin conocerse. Es el mismo enfoque detrás de Noys Comms, nuestro paquete de código abierto.',
      },
      visual: {
        code: {
          en: `// An asset that carries events: any system sends, any other listens.
// The game has 23 typed channels (traps, cards, waves, rooms…)
public class EventChannel<T> : DescriptionBaseSO
{
    public UnityAction<T> OnEventRaised;

    [Button("Raise Event")]
    public void RaiseEvent(T value)
    {
        if (OnEventRaised != null)
            OnEventRaised.Invoke(value);
    }
}`,
          es: `// Un asset que transmite eventos: un sistema envía y otro escucha.
// El juego tiene 23 canales con tipo (trampas, cartas, oleadas, cuartos…)
public class EventChannel<T> : DescriptionBaseSO
{
    public UnityAction<T> OnEventRaised;

    [Button("Raise Event")]
    public void RaiseEvent(T value)
    {
        if (OnEventRaised != null)
            OnEventRaised.Invoke(value);
    }
}`,
        },
        caption: { en: 'From EventChannel.cs, trimmed', es: 'De EventChannel.cs, recortado' },
      },
    },
  ],
  whatIDid: [
    { en: '**Architecture**: event channels, shared variables and runtime sets that connect every system', es: '**Arquitectura**: canales de eventos, variables compartidas y runtime sets que conectan todos los sistemas' },
    { en: '**Tools for designers**: the wave, trap and character tools, all in the Unity Inspector', es: '**Herramientas para el equipo de diseño**: las de oleadas, trampas y personajes, todas en el Inspector de Unity' },
    { en: '**Enemies**: movement across floors, **A*** pathfinding and 5 status effects', es: '**Enemigos**: el movimiento entre pisos, el pathfinding con **A*** y 5 estados alterados' },
    { en: '**Castle building**: the room shop, room placement and the path players draw through the castle', es: '**Construcción del castillo**: la tienda de cuartos, la colocación de cuartos y el camino que lxs jugadorxs trazan en el castillo' },
    { en: '**Cards and traps**: the deck, hand, mana and recycling systems, and most trap and card effects', es: '**Cartas y trampas**: los sistemas de mazo, mano, maná y reciclaje, y la mayoría de los efectos de trampas y cartas' },
    { en: '**Progression and game flow**: set collections, upgrades, rewards, the save system, game phases, dialogue and the tutorial', es: '**Progresión y flujo del juego**: colecciones, mejoras, recompensas, el sistema de guardado, las fases del juego, los diálogos y el tutorial' },
  ],
  tech: ['Unity', 'C#', 'Odin Inspector', 'Easy Save 3', 'FMOD', 'DOTween'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'André Ruiz', role: { en: 'Creative direction, game design, systems design, UI/UX', es: 'Dirección creativa, diseño de juego, diseño de sistemas, UI/UX' } },
    { name: 'Henrique Rito', role: { en: 'Art, UI/UX', es: 'Arte, UI/UX' } },
    { name: 'João Victor Barreto', role: { en: 'Programming', es: 'Programación' } },
    { name: 'Arthur Francesconi', role: { en: 'Technical art', es: 'Arte técnico' } },
    { name: 'Danny Oliveira', role: { en: 'Technical art', es: 'Arte técnico' } },
    { name: 'Helena Coelho', role: { en: 'Animation', es: 'Animación' } },
    { name: 'Sarah Grommelt', role: { en: 'Sound design', es: 'Diseño de sonido' } },
    { name: 'Rafael “Overthinker” Arias', role: { en: 'Music', es: 'Música' } },
    { name: 'Luci Andrade', role: { en: 'Marketing, community', es: 'Marketing, comunidad' } },
  ],
};
