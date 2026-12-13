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
  summary: {
    en: 'I was one of the two programmers and wrote most of the game: the **card game** (deck, hand, mana and the cards designers filled in), the **turn-based combat** with block and **five status effects**, the **enemies** that show their next move, and the flow that **joins exploring and fighting**. I also set up the **event channels** that let eight people work in one project.',
    es: 'Fui unx de lxs dos programadorxs y escribí la mayor parte del juego: el **juego de cartas** (mazo, mano, maná y las cartas que llenaba el equipo de diseño), el **combate por turnos** con bloqueo y **cinco efectos de estado**, los **enemigos** que muestran su siguiente movimiento y el flujo que **une la exploración con las peleas**. También armé los **canales de eventos** que permitieron que ocho personas trabajaran en un mismo proyecto.',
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
        en: 'Every card is a ScriptableObject. Designers turn on what a card does (damage, healing, block, a status effect, drawing or discarding) and only then see the number to fill in. Enemy cards use the same asset, so our two designers made all 22 player cards and 17 enemy cards, and built four enemy decks, while we programmers kept building systems.',
        es: 'Cada carta es un ScriptableObject. El equipo de diseño activa lo que hace una carta (daño, curación, bloqueo, un efecto de estado, robar o descartar) y solo entonces ve el número que hay que llenar. Las cartas de los enemigos usan el mismo asset, así que nuestrxs dos diseñadorxs hicieron las 22 cartas de lx jugadorx y las 17 de los enemigos, y armaron cuatro mazos de enemigos, mientras lxs programadorxs seguíamos construyendo sistemas.',
      },
      visual: {
        code: {
          en: `[CreateAssetMenu(menuName = "Deckbuilding/Card Data")]
public class CardData : ScriptableObject
{
    public int ManaCost = 3;
    public bool TargetsAll;
    public bool AppliesToSelf;

    public bool AppliesDamage;
    [ShowIf("@this.AppliesDamage")]   // the amount only shows when it's on
    public int DamageAmount = 3;

    public bool AppliesExposed;
    [ShowIf("@this.AppliesExposed")]
    public int ExposedAmount = 1;

    // …and the same for heal, block, sapling, stun,
    // protected, absorb, draw and discard
}`,
          es: `[CreateAssetMenu(menuName = "Deckbuilding/Card Data")]
public class CardData : ScriptableObject
{
    public int ManaCost = 3;
    public bool TargetsAll;
    public bool AppliesToSelf;

    public bool AppliesDamage;
    [ShowIf("@this.AppliesDamage")]   // la cantidad solo aparece si está activo
    public int DamageAmount = 3;

    public bool AppliesExposed;
    [ShowIf("@this.AppliesExposed")]
    public int ExposedAmount = 1;

    // …y lo mismo para curación, bloqueo, retoño, aturdir,
    // protegido, absorber, robar y descartar
}`,
        },
      },
    },
    {
      type: 'decision',
      title: { en: 'How damage adds up', es: 'Cómo se suma el daño' },
      text: {
        en: 'Every hit goes through one function, so the effects work the same on Buriti and on enemies. Exposed or Protected changes the damage first: if a target has both, only the bigger one counts. Then block takes what it can before health goes down.',
        es: 'Cada golpe pasa por una sola función, así que los efectos funcionan igual en Buriti y en los enemigos. Primero, Expuesto o Protegido cambian el daño: si un objetivo tiene los dos, solo cuenta el mayor. Después, el bloqueo absorbe lo que puede antes de que baje la salud.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Effect', es: 'Efecto' },
          { en: 'What it does', es: 'Qué hace' },
        ],
        rows: [
          [{ en: 'Block', es: 'Bloqueo' }, { en: 'Takes damage before health does, until it runs out', es: 'Recibe el daño antes que la salud, hasta que se acaba' }],
          [{ en: 'Exposed', es: 'Expuesto' }, { en: '+25% damage taken per point; loses a point every turn', es: '+25% de daño recibido por punto; pierde un punto cada turno' }],
          [{ en: 'Protected', es: 'Protegido' }, { en: '−25% damage taken per point; loses a point every turn', es: '−25% de daño recibido por punto; pierde un punto cada turno' }],
          [{ en: 'Sapling', es: 'Retoño' }, { en: 'At the start of each turn, deals 1 damage per sapling, then one sapling goes away (3 saplings hit for 3, 2, then 1)', es: 'Al inicio de cada turno, hace 1 de daño por retoño y luego se va un retoño (3 retoños golpean por 3, 2 y luego 1)' }],
          [{ en: 'Stun', es: 'Aturdir' }, { en: 'The enemy skips its next move', es: 'El enemigo se salta su siguiente movimiento' }],
          [{ en: 'Absorb', es: 'Absorber' }, { en: 'Damages the target and heals the attacker by the same amount', es: 'Daña al objetivo y cura a quien ataca por la misma cantidad' }],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Enemies that show their move', es: 'Enemigos que muestran su movimiento' },
      text: {
        en: 'Enemies play cards too, from their own decks. At the start of your turn, each one draws a random card and shows its icons and numbers above its head, so you can plan around it. On their turn they play it, unless you stunned them.',
        es: 'Los enemigos también juegan cartas, de sus propios mazos. Al inicio de tu turno, cada uno roba una carta al azar y muestra sus íconos y números sobre su cabeza, para que puedas planear en torno a eso. En su turno la juegan, a menos que los hayas aturdido.',
      },
      visual: {
        src: 'three_enemies.mp4',
        caption: { en: 'Each enemy shows the card it will play. Aiming a card turns the enemy under the mouse red', es: 'Cada enemigo muestra la carta que va a jugar. Al apuntar una carta, el enemigo bajo el mouse se pone rojo' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Two ways to play a card', es: 'Dos formas de jugar una carta' },
      text: {
        en: 'A card aimed at one enemy draws a line from the card to your mouse, and the enemy under it turns red. A card that hits Buriti or every enemy is dragged instead. Letting go over your hand puts the card back, and a card you can’t pay for doesn’t move at all.',
        es: 'Una carta que apunta a un enemigo dibuja una línea de la carta al mouse, y el enemigo debajo se pone rojo. Una carta que afecta a Buriti o a todos los enemigos se arrastra. Si la sueltas sobre tu mano, la carta regresa, y una carta que no puedes pagar ni siquiera se mueve.',
      },
      visual: {
        src: 'card_attack.mp4',
        caption: { en: 'Aiming a card at an enemy with the line', es: 'Apuntando una carta a un enemigo con la línea' },
      },
    },
    {
      type: 'challenge',
      title: { en: 'From walking to fighting', es: 'De caminar a pelear' },
      text: {
        en: 'Exploring and the card battles were built separately, so I joined them: a fight takes control away from the player and gives it back when it ends. I also used events from fights to open locked rooms.',
        es: 'La exploración y las batallas de cartas se hicieron por separado, así que yo las uní: una pelea le quita el control a lx jugadorx y se lo devuelve al terminar. También usé eventos de las peleas para abrir cuartos cerrados.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Walk into a fight', es: 'Entrar a una pelea' }, text: { en: 'A trigger in the grove starts it.', es: 'Un trigger en el palmar la inicia.' } },
          { title: { en: 'Get in place', es: 'Tomar posición' }, text: { en: 'The camera moves to the fight, and Buriti walks to its spot on its own.', es: 'La cámara se mueve a la pelea, y Buriti camina solo a su lugar.' } },
          { title: { en: 'Card battle', es: 'Batalla de cartas' }, text: { en: 'Turns go back and forth until every enemy is dead.', es: 'Los turnos van y vienen hasta que muere el último enemigo.' } },
          { title: { en: 'The grove heals', es: 'El palmar sana' }, text: { en: 'The palm trees linked to that fight turn green again.', es: 'Las palmeras ligadas a esa pelea vuelven a ponerse verdes.' } },
          { title: { en: 'Pick a card', es: 'Elegir una carta' }, text: { en: 'You add one of three random cards to your deck, and you can walk again.', es: 'Agregas a tu mazo una de tres cartas al azar, y puedes volver a caminar.' } },
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Eight people, one project', es: 'Ocho personas, un proyecto' },
      text: {
        en: 'With eight people in the same Unity project for 48 hours, systems couldn’t depend on each other. I set them up to talk through event channels (45 of them) and shared variables instead of direct references, and we each tested our part in our own test scene before it went into the game. I later turned this approach into Noys Comms, our system for connecting game systems in Unity.',
        es: 'Con ocho personas en el mismo proyecto de Unity durante 48 horas, los sistemas no podían depender unos de otros. Hice que se comunicaran mediante canales de eventos (45 en total) y variables compartidas en lugar de referencias directas, y cada quien probaba su parte en su propia escena de prueba antes de meterla al juego. Después convertí este enfoque en Noys Comms, nuestro sistema para conectar los sistemas de un juego en Unity.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Turn manager', es: 'Gestor de turnos' }, text: { en: 'Only knows the order of a turn. It raises events and calls no one directly.', es: 'Solo conoce el orden de un turno. Lanza eventos y no llama a nadie directamente.' } },
          { title: { en: 'Your turn starts', es: 'Empieza tu turno' }, text: { en: 'The hand draws 5 cards, mana refills, saplings hit, and enemies pick their move.', es: 'La mano roba 5 cartas, el maná se llena, los retoños golpean y los enemigos eligen su movimiento.' } },
          { title: { en: 'You end the turn', es: 'Terminas el turno' }, text: { en: 'The hand is discarded, and Exposed and Protected lose a point.', es: 'La mano se descarta, y Expuesto y Protegido pierden un punto.' } },
          { title: { en: 'Enemy turn', es: 'Turno enemigo' }, text: { en: 'Saplings hit the enemies, then each one plays its card.', es: 'Los retoños golpean a los enemigos y luego cada uno juega su carta.' } },
          { title: { en: 'Fight ends', es: 'Termina la pelea' }, text: { en: 'When the last enemy dies, the grove heals and the card choice opens.', es: 'Cuando muere el último enemigo, el palmar sana y se abre la elección de carta.' } },
        ],
      },
    },
  ],
  whatIDid: [
    { en: 'Programmed the **deck-building**: the deck, hand, draw and discard piles, mana, and the deck viewer', es: 'Programé la **construcción de mazos**: el mazo, la mano, las pilas de robo y descarte, el maná y el visor del mazo' },
    { en: 'Built the **turn-based combat**: turns, health, block and **five status effects** (Exposed, Protected, sapling, stun and absorb)', es: 'Desarrollé el **combate por turnos**: turnos, salud, bloqueo y **cinco efectos de estado** (Expuesto, Protegido, retoño, aturdir y absorber)' },
    { en: 'Made **data-driven cards** that designers created in the Inspector, for Buriti and for every enemy', es: 'Hice **cartas basadas en datos** que el equipo de diseño creaba desde el Inspector, para Buriti y para cada enemigo' },
    { en: 'Programmed the **enemies**: they play from their own decks and **show their next move**', es: 'Programé a los **enemigos**: juegan con sus propios mazos y **muestran su siguiente movimiento**' },
    { en: '**Joined exploring and fighting**: the camera, Buriti walking to its spot, the grove turning green, and **picking one of three new cards** after each win', es: '**Uní la exploración con las peleas**: la cámara, Buriti caminando a su lugar, el palmar volviéndose verde y la **elección de una de tres cartas nuevas** después de cada victoria' },
    { en: 'Made the **two ways to play a card**: an aim line for single targets and dragging for the rest', es: 'Hice las **dos formas de jugar una carta**: una línea para apuntar a un objetivo y arrastrar para lo demás' },
    { en: 'Set up the **event channels and shared variables**, and the **test scenes** for deck-building and combat', es: 'Armé los **canales de eventos y las variables compartidas**, y las **escenas de prueba** de construcción de mazos y combate' },
    { en: 'Hooked up the **music** and the **sound effects** of Buriti and the enemies', es: 'Conecté la **música** y los **efectos de sonido** de Buriti y los enemigos' },
  ],
  tech: ['Unity', 'C#', 'URP', 'Cinemachine', 'Odin Inspector'],     // chips, e.g. ['Unity', 'C#', 'Blender']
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
