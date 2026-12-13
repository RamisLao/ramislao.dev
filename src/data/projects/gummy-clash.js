export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'gummy-clash',                           // = this file's name, no spaces
  title: 'Gummy Clash',
  type: 'videogame',                           // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'gameDesigner', 'music'],              // keys from taxonomy.js → roles
  start: 2021,
  // end: 2022,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'soft',                            // colors from config.js, used when there's no cover
  engine: 'Unity',                         // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                        // card image, 16:9
  preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'preview.mp4', caption: { en: 'A level morphing into another in the middle of a match', es: 'Un nivel transformándose en otro en plena partida' } },
    { src: 'morph_pillars.mp4', caption: { en: 'Another random pair: a field of loose pillars rises into a walled arena', es: 'Otro par al azar: un campo de pilares sueltos se levanta y forma una arena amurallada' } },
    { src: 'morph_arena.mp4', caption: { en: 'Two levels picked at random, morphing mid-match: the hills flatten and walls rise around the arena', es: 'Dos niveles elegidos al azar, transformándose en plena partida: las colinas se aplanan y se levantan muros alrededor de la arena' } },
    { src: 'spreadsheet_level.png', caption: { en: 'Hard level 3 in our level spreadsheet: each cell is a tile type and a height', es: 'El nivel difícil 3 en nuestra hoja de niveles: cada celda es un tipo de tile y una altura' } },
    { src: 'rage.mp4', caption: { en: 'In “rage” mode, a gummy launches itself at the others and knocks their berries out of them', es: 'En modo “rage”, una gomita se lanza contra las demás y les saca las bayas a golpes' } },
    { src: 'lava.mp4', caption: { en: 'Touching lava makes a gummy drop its berries', es: 'Al tocar la lava, una gomita suelta sus bayas' } },
    { src: 'crown.mp4', caption: { en: 'The crown you have to grab to end the battle', es: 'La corona que hay que recoger para terminar la batalla' } },
    { src: 'ragdoll_chaos.mp4', caption: { en: 'Late in the match: ragdoll fights, with berries and props everywhere', es: 'Al final de la partida: peleas entre ragdolls, con bayas y objetos por todas partes' } },
    { src: 'lobby.mp4', caption: { en: 'The lobby: signs on the tiles tell players how each one feels (slippery, sticky, painful)', es: 'El lobby: unos letreros en los tiles dicen cómo se siente cada uno (resbaloso, pegajoso, doloroso)' } },
    { src: 'victory.mp4', caption: { en: 'The last seconds of a match, then the podium', es: 'Los últimos segundos de una partida, y luego el podio' } },
    { src: 'https://youtu.be/l6F9ZjVlYG0', caption: { en: 'A full playthrough', es: 'Una partida completa' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Vancouver Film School', url: 'https://vfs.edu/', label: { en: 'School', es: 'Escuela' } }, // who/how you made it · type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  itch: 'https://ramislao.itch.io/gummy-clash',
  links: [
    // { label: { en: '…', es: '…' }, url: 'https://…' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A local multiplayer 3D arena game where ragdoll gummies fight over berries on stages that change shape in real time.',
    es: 'Un juego de arena en 3D, multijugador local, en el que gomitas con físicas de ragdoll se disputan bayas en escenarios que cambian de forma en tiempo real.',
  },
  summary: {
    en: 'I programmed most of the game: the **spreadsheet pipeline** we used to build all 25 levels, the system that **morphs any level into any other**, the **local multiplayer** for 2–4 players, every **tile type**, and the **scoring and powers**. I also composed **all the music**.',
    es: 'Programé la mayor parte del juego: el **flujo desde hojas de cálculo** con el que construimos los 25 niveles, el sistema que **transforma cualquier nivel en cualquier otro**, el **multijugador local** para 2 a 4 personas, todos los **tipos de tile** y el **sistema de puntos y poderes**. También compuse **toda la música**.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '5 people', es: '5 personas' },
    platform: 'PC (Windows) · itch.io',
    format: { en: '3D arena platformer · local multiplayer for 2–4', es: 'Plataformas y arena en 3D · multijugador local de 2 a 4' },
    status: { en: 'Released', es: 'Publicado' },
    impact: { en: '', es: '' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'In Gummy Clash, every match is a race to eat more berries than your rivals. You can play with controllers or keyboards, and the candies scattered around the stage give you special powers to steal berries from the other players.',
    es: 'En Gummy Clash, cada partida es una carrera por comer más bayas que tus rivales. Se juega con controles o teclados, y los dulces que aparecen en el escenario dan poderes especiales para robarles bayas a lxs demás.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Levels from a spreadsheet', es: 'Niveles desde una hoja de cálculo' },
      text: {
        en: 'We needed to design and test levels fast, so I built a pipeline where each level is a 9×13 block of cells in a spreadsheet. Each cell holds a tile type and a height: b3 is a bouncy tile at height 3, and e0 is a hole. The game builds the level from the sheet, so a change in the sheet was ready to play in Unity. We made 24 levels this way, in three difficulties, plus the lobby.',
        es: 'Necesitábamos diseñar y probar niveles rápido, así que construí un flujo en el que cada nivel es un bloque de 9×13 celdas en una hoja de cálculo. Cada celda guarda un tipo de tile y una altura: b3 es un tile de rebote a altura 3, y e0 es un hueco. El juego construye el nivel desde la hoja, así que un cambio en la hoja quedaba listo para jugar en Unity. Así hicimos 24 niveles, en tres dificultades, más el lobby.',
      },
      visual: {
        diagram: 'grid',
        codes: true,
        grids: [{
          label: { en: 'Easy level 1, cell by cell, as it is in the spreadsheet', es: 'El nivel fácil 1, celda por celda, como está en la hoja de cálculo' },
          rows: [
            'e0 e0 e0 y3 y3 y3 y3 b3 b3 b3 e0 e0 e0',
            'e0 e0 y3 y2 y2 y2 b2 b2 b2 b2 b3 e0 e0',
            'e0 y3 y2 y2 y1 y1 y1 b1 b1 b2 b2 b3 e0',
            'y3 y2 y2 y1 y1 y1 b1 b1 b1 b1 b1 b2 b3',
            'y3 s2 y2 s1 y1 s1 p1 t1 b1 t1 b1 t2 b3',
            's3 s2 s2 s1 s1 s1 t1 t1 t1 t1 t1 t2 t3',
            'e0 s3 s2 s2 s1 s1 s1 t1 t1 t2 t2 t3 e0',
            'e0 e0 s3 s2 s2 s2 t2 t2 t2 t2 t3 e0 e0',
            'e0 e0 e0 s3 s3 s3 s3 t3 t3 t3 e0 e0 e0',
          ],
        }],
        legend: [
          { code: 's', label: { en: 'Standard', es: 'Normal' } },
          { code: 'b', label: { en: 'Bouncy', es: 'Rebote' } },
          { code: 't', label: { en: 'Sticky', es: 'Pegajoso' } },
          { code: 'y', label: { en: 'Slippery', es: 'Resbaloso' } },
          { code: 'p', label: { en: 'Portal', es: 'Portal' } },
          { code: 'd', label: { en: 'Damage', es: 'Daño' } },
        ],
        note: { en: 'Darker tiles are higher, from 1 to 4. Empty cells are holes.', es: 'Los tiles más oscuros están más altos, de 1 a 4. Las celdas vacías son huecos.' },
      },
    },
    {
      type: 'challenge',
      title: { en: 'Levels that morph mid-match', es: 'Niveles que se transforman en plena partida' },
      text: {
        en: 'Every so often, the level turns into another one while everyone keeps playing. The next level is picked at random from a pool that moves from Easy to Hard as the match goes on, so the morph had to work between any two of our levels. It also had to look delicious and not break the physics, so only the tiles that differ between the two levels move or change type; the rest stay still under the players’ feet. Meanwhile, berries and props spawn more and more often.',
        es: 'Cada cierto tiempo, el nivel se convierte en otro mientras todxs siguen jugando. El siguiente nivel se elige al azar de un grupo que pasa de Fácil a Difícil conforme avanza la partida, así que la transformación tenía que funcionar entre cualquier par de nuestros niveles. Además tenía que verse deliciosa y no romper la física, así que solo los tiles que cambian entre los dos niveles se mueven o cambian de tipo; el resto se queda quieto bajo lxs jugadorxs. Mientras tanto, las bayas y los objetos aparecen cada vez más seguido.',
      },
      visual: {
        diagram: 'grid',
        grids: [
          {
            label: { en: 'Easy level 8', es: 'Nivel fácil 8' },
            rows: [
              'e0 e0 e0 s1 s1 b1 b1 b1 s1 s1 e0 e0 e0',
              'e0 e0 s1 s1 b1 s2 s2 s2 b1 s1 s1 e0 e0',
              'e0 s1 s1 b1 s2 s2 b2 s2 s2 b1 s1 s1 e0',
              's1 s1 b1 s2 s2 b2 s3 b2 s2 s2 b1 s1 s1',
              'b1 b1 s2 s2 b2 s3 s3 s3 b2 s2 s2 b1 b1',
              's4 s2 s2 b2 s3 s3 b3 s3 s3 b2 s2 s2 s4',
              'e0 s4 b2 s3 s3 b3 s4 b3 s3 s3 b2 s4 e0',
              'e0 e0 s4 s3 b3 s4 s4 s4 b3 s3 s4 e0 e0',
              'e0 e0 e0 s4 s4 s4 s4 s4 s4 s4 e0 e0 e0',
            ],
          },
          {
            label: { en: 'Medium level 7: faded tiles stay in place', es: 'Nivel medio 7: los tiles tenues no se mueven' },
            from: 0,
            rows: [
              'e0 e0 e0 s1 s1 s1 s1 s1 s1 s1 e0 e0 e0',
              'e0 e0 s1 s1 s1 b2 b2 b2 s1 s1 s1 e0 e0',
              'e0 s1 s1 s1 b2 b2 b2 b2 b2 s1 s1 s1 e0',
              's1 s1 b2 b2 b2 b2 s3 b2 b2 b2 b2 s1 s1',
              's4 b2 b2 b2 b2 s3 s3 s3 b2 b2 b2 b2 s4',
              's4 s3 s3 s3 s3 s3 s3 s3 s3 s3 s3 s3 s4',
              'e0 s4 s3 s3 s3 s3 s4 s3 s3 s3 s3 s4 e0',
              'e0 e0 s4 s3 s3 s4 s4 s4 s3 s3 s4 e0 e0',
              'e0 e0 e0 s4 s4 s4 s4 s4 s4 s4 e0 e0 e0',
            ],
          },
        ],
        legend: [
          { code: 's', label: { en: 'Standard', es: 'Normal' } },
          { code: 'b', label: { en: 'Bouncy', es: 'Rebote' } },
        ],
        note: { en: 'In this change, 52 of the 93 tiles stay where they are.', es: 'En este cambio, 52 de los 93 tiles se quedan donde están.' },
      },
    },
    {
      type: 'decision',
      title: { en: 'A lobby you can play in', es: 'Un lobby en el que se puede jugar' },
      text: {
        en: 'I built the local multiplayer for 2 to 4 players, with controllers or keyboards. Players join in the lobby, which is our tutorial level: every tile type is there, so people learn how each one feels while they wait for the others.',
        es: 'Programé el multijugador local para 2 a 4 personas, con controles o teclados. Lxs jugadorxs se unen en el lobby, que es nuestro nivel tutorial: ahí están todos los tipos de tile, así que aprenden cómo se siente cada uno mientras esperan a lxs demás.',
      },
      visual: { src: 'lobby.mp4', caption: { en: 'Players joining the lobby, our tutorial level', es: 'Jugadorxs uniéndose en el lobby, nuestro nivel tutorial' } },
    },
    {
      type: 'decision',
      title: { en: 'Ragdoll chaos', es: 'El caos del ragdoll' },
      text: {
        en: 'We wanted the game to be funny and a little absurd, so the gummies are ragdolls, which make every move and hit a bit unpredictable. Yoshi and I built them together, working out each problem as it came up.',
        es: 'Queríamos que el juego fuera divertido y un poco absurdo, así que las gomitas son ragdolls, que hacen cada movimiento y cada golpe un poco impredecible. Yoshi y yo las construimos juntxs, resolviendo cada problema conforme aparecía.',
      },
    },
  ],
  whatIDid: [
    { en: 'Designed and built the **level pipeline**: levels drawn in a spreadsheet and built by the game', es: 'Diseñé y construí el **flujo de niveles**: niveles dibujados en una hoja de cálculo y construidos por el juego' },
    { en: 'The **morph system** that turns any level into any other in real time, with levels picked at random from a pool that gets harder as the match goes on', es: 'El **sistema de transformación** que convierte cualquier nivel en cualquier otro en tiempo real, con niveles elegidos al azar de un grupo que se vuelve más difícil conforme avanza la partida' },
    { en: '**Local multiplayer** for 2–4 players with controllers or keyboards, and the lobby', es: 'El **multijugador local** para 2 a 4 personas con controles o teclados, y el lobby' },
    { en: 'Every **tile type**: bouncy, sticky, slippery, portal, damage and random', es: 'Todos los **tipos de tile**: rebote, pegajoso, resbaloso, portal, daño y aleatorio' },
    { en: 'The **scoring** and the **powers** you get from candies, like the rage mode that lets you steal berries', es: 'El **sistema de puntos** y los **poderes** que dan los dulces, como el modo rage que permite robar bayas' },
    { en: 'Built the **ragdoll** gummies together with Yoshi', es: 'Construí las gomitas con **ragdoll** junto con Yoshi' },
    { en: 'Composed **all of the game’s music** and integrated the **audio**', es: 'Compuse **toda la música** del juego e integré el **audio**' },
  ],
  tech: ['Unity', 'C#', 'Google Sheets'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'André Ruiz', role: { en: 'Project Manager / System Designer', es: 'Gestión del proyecto / Diseño de sistemas' } },
    { name: 'Yoshimaro Ikeguchi', role: { en: 'Programmer / Technical Artist / Level Designer', es: 'Programación / Arte técnico / Diseño de niveles' } },
    { name: 'Jimena Fernández', role: { en: 'Character Artist / Environment Artist', es: 'Arte de personajes / Arte de entornos' } },
    { name: 'Braulio Perez', role: { en: 'Level Designer / Programmer / Artist', es: 'Diseño de niveles / Programación / Arte' } },
  ],
};
