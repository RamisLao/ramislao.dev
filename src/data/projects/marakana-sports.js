export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'marakana-sports',                       // = this file's name, no spaces
  title: 'Combine.ai',
  type: 'mobile',                              // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'gameDesigner', 'uxDesigner', 'producer'],           // keys from taxonomy.js → roles
  start: 2017,
  end: 2019,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'deep',                             // colors from config.js, used when there's no cover

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                        // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'challenges.mp4', caption: { en: 'The challenges, with a suggested one at the top', es: 'Los retos, con uno sugerido hasta arriba' } },
    { src: 'jump.mp4', caption: { en: 'Explosive Power: set up the phone, match the silhouette, jump, and watch it again with the pose drawn on top', es: 'Explosive Power: colocar el teléfono, alinearse con la silueta, saltar y volver a verlo con la pose dibujada encima' } },
    { src: 'juggle_count.mp4', caption: { en: 'Juggling in the first version: the app finds the ball and counts every juggle', es: 'Dominadas en la primera versión: la app encuentra el balón y cuenta cada dominada' } },
    { src: 'reaction.mp4', caption: { en: 'Mental Agility: a soccer game that measures stop-signal reaction time', es: 'Mental Agility: un juego de futbol que mide el tiempo de reacción a la señal de alto' } },
    { src: 'ranking.mp4', caption: { en: 'The global ranking and a player’s profile (with test data)', es: 'El ranking global y el perfil de unx jugadorx (con datos de prueba)' } },
    { src: 'juggle_result.mp4', caption: { en: 'A juggling result: juggles per minute, global ranking and ball control', es: 'Un resultado de dominadas: dominadas por minuto, ranking global y control de balón' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Marakana Sports', url: '', type: 'startup' }, // who/how you made it · type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'Player data for the research: Transfermarkt scraper', es: 'Datos de jugadorxs para la investigación: scraper de Transfermarkt' }, url: 'https://github.com/RamisLao/data_scraper_transfermarkt' },
    { label: { en: 'Player data for the research: WhoScored scraper', es: 'Datos de jugadorxs para la investigación: scraper de WhoScored' }, url: 'https://github.com/RamisLao/scraper-whoscored' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A gamified iPhone app where soccer players took on physical and mental challenges measured with computer vision, competed in a global ranking and showcased their talent to scouts.',
    es: 'Una app gamificada para iPhone en la que jugadorxs de futbol superaban retos físicos y mentales medidos con visión por computadora, competían en un ranking global y mostraban su talento a scouts.',
  },
  summary: {
    en: 'As **CTO** of a five-person remote startup, I built the **iPhone app** in **Swift** and its **Node.js backend** on Google Cloud. With our machine learning lead, I moved **pose estimation onto the phone** and trained a **soccer ball detector** on data we collected ourselves. I also built **all three challenges** in the app, from the camera setup to the results, including the **reaction-time game**.',
    es: 'Como **CTO** de una startup remota de cinco personas, construí la **app para iPhone** en **Swift** y su **backend en Node.js** sobre Google Cloud. Junto con la persona a cargo de machine learning, llevé la **estimación de pose al teléfono** y entrené un **detector de balones de futbol** con datos que recabamos nosotrxs. También construí **los tres retos** de la app, desde la preparación de la cámara hasta los resultados, incluido el **juego de tiempo de reacción**.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '5 people · remote, Mexico and the US', es: '5 personas · remoto, México y EE. UU.' },
    platform: { en: 'iPhone (iOS) · TestFlight', es: 'iPhone (iOS) · TestFlight' },
    format: { en: 'Mobile app with computer vision', es: 'App móvil con visión por computadora' },
    status: { en: 'Tested on TestFlight · never released', es: 'Probada en TestFlight · nunca se lanzó' },
    impact: { en: 'Raised investment · tested with professional teams', es: 'Levantó inversión · se probó con equipos profesionales' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Combine.ai was the app of Marakana Sports, later renamed Marakana.ai, a startup with a team of five spread across Mexico and the US. Its goal was to make soccer scouting easier and to help find talent in remote places that rarely get noticed. Our data science team researched which traits make a successful soccer career more likely, and those markers became challenges anyone could take with just a phone.\n\nPlayers recorded themselves jumping, played a reaction game and juggled a ball in front of the camera. The app measured each result, and every score fed a global ranking, so players could compare themselves with others and scouts could find them. We tested it with professional teams through TestFlight, but it was never released.',
    es: 'Combine.ai era la app de Marakana Sports, que luego se llamó Marakana.ai, una startup con un equipo de cinco personas repartidas entre México y Estados Unidos. Su objetivo era facilitar el scouting de futbol y ayudar a encontrar talento en lugares remotos que casi nunca reciben atención. Nuestro equipo de ciencia de datos investigó qué características hacen más probable una carrera exitosa en el futbol, y esos marcadores se volvieron retos que cualquiera podía hacer solo con un teléfono.\n\nLxs jugadorxs se grababan saltando, jugaban un juego de reacción y hacían dominadas frente a la cámara. La app medía cada resultado, y cada puntaje alimentaba un ranking global, para que lxs jugadorxs se compararan con otras personas y lxs scouts pudieran encontrarlxs. La probamos con equipos profesionales a través de TestFlight, pero nunca se lanzó.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Challenges built from research', es: 'Retos basados en investigación' },
      text: {
        en: 'Elliot Stern and Isabel Hutchison researched which markers best predict success in soccer, using player data we scraped from Transfermarkt and WhoScored. Each marker became a challenge. Three of them worked in the app; others, like measuring the ratio between your fingers, only got as far as promo videos.',
        es: 'Elliot Stern e Isabel Hutchison investigaron qué marcadores predicen mejor el éxito en el futbol, con datos de jugadorxs que extrajimos de Transfermarkt y WhoScored. Cada marcador se volvió un reto. Tres de ellos funcionaban en la app; otros, como medir la proporción entre tus dedos, solo llegaron a videos promocionales.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Challenge', es: 'Reto' },
          { en: 'What it measures', es: 'Qué mide' },
          { en: 'How', es: 'Cómo' },
        ],
        rows: [
          ['Explosive Power', { en: 'How high you jump', es: 'Qué tan alto saltas' }, { en: 'Pose estimation on a video recorded with the phone on the floor', es: 'Estimación de pose en un video grabado con el teléfono en el piso' }],
          ['Mental Agility', { en: 'Stop-signal reaction time', es: 'Tiempo de reacción a la señal de alto' }, { en: 'A soccer game: react to each arrow, unless you hear a whistle', es: 'Un juego de futbol: reacciona a cada flecha, a menos que escuches un silbato' }],
          ['Juggle Below the Hip', { en: 'Juggles per minute and ball control', es: 'Dominadas por minuto y control de balón' }, { en: 'A ball detector we trained, and an algorithm that counts juggles', es: 'Un detector de balones que entrenamos y un algoritmo que cuenta las dominadas' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Neural networks on a phone', es: 'Redes neuronales en un teléfono' },
      text: {
        en: 'This was before AI on phones was common. At first, players’ videos went to our Node.js backend, which ran the pose estimation. Then, with Rafa Arias, our head of machine learning, I moved it onto the phone with PoseNet, so videos never had to leave it. For the ball, there was no model we could use, so we collected and labeled our own training data. We built for iPhone only, starting with the iPhone X, because those phones had the hardware to run it.',
        es: 'Esto fue antes de que la IA en los teléfonos fuera común. Al principio, los videos de lxs jugadorxs iban a nuestro backend en Node.js, que corría la estimación de pose. Después, junto con Rafa Arias, a cargo de machine learning, la llevé al teléfono con PoseNet, para que los videos nunca tuvieran que salir de él. Para el balón no había un modelo que pudiéramos usar, así que recabamos y etiquetamos nuestros propios datos de entrenamiento. Hicimos la app solo para iPhone, empezando por el iPhone X, porque esos teléfonos tenían el hardware para correrlo.',
      },
      visual: {
        diagram: 'table',
        head: [
          '',
          { en: 'At first', es: 'Al principio' },
          { en: 'In the end', es: 'Al final' },
        ],
        rows: [
          [{ en: 'Pose estimation', es: 'Estimación de pose' }, { v: { en: 'On the server (Node.js, Google Cloud)', es: 'En el servidor (Node.js, Google Cloud)' }, tone: 'drop' }, { v: { en: 'On the phone, with PoseNet', es: 'En el teléfono, con PoseNet' }, tone: 'add' }],
          [{ en: 'Players’ videos', es: 'Videos de lxs jugadorxs' }, { v: { en: 'Uploaded to the server', es: 'Se subían al servidor' }, tone: 'drop' }, { v: { en: 'Stay on the phone', es: 'Se quedan en el teléfono' }, tone: 'add' }],
          [{ en: 'Ball detection', es: 'Detección del balón' }, { v: { en: 'No model we could use', es: 'Ningún modelo que pudiéramos usar' }, tone: 'drop' }, { v: { en: 'Our own model, trained on data we labeled', es: 'Nuestro propio modelo, entrenado con datos que etiquetamos' }, tone: 'add' }],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'A jump measured from one video', es: 'Un salto medido con un solo video' },
      text: {
        en: 'The player leans the phone against a wall on the floor, steps back until they match a silhouette, and jumps after a countdown. Pose estimation follows their body through the video to measure the jump, and the result is compared with reference jumps, like Ronaldo’s and the average for different ages. They can then watch the jump again with the skeleton drawn on top. The algorithm that turns the pose into a height was written by someone else; I built everything around it, from the camera setup to the result and the replay.',
        es: 'Lx jugadorx apoya el teléfono contra una pared en el piso, se aleja hasta coincidir con una silueta y salta después de una cuenta regresiva. La estimación de pose sigue su cuerpo a lo largo del video para medir el salto, y el resultado se compara con saltos de referencia, como el de Ronaldo y el promedio de distintas edades. Después puede volver a ver el salto con el esqueleto dibujado encima. El algoritmo que convierte la pose en una altura lo escribió otra persona; yo construí todo lo demás, desde la preparación de la cámara hasta el resultado y la repetición.',
      },
      visual: {
        src: 'jump.mp4',
        caption: { en: 'From setting up the phone to the pose replay', es: 'Desde colocar el teléfono hasta ver la pose' },
      },
    },
    {
      type: 'challenge',
      title: { en: 'Counting juggles for you', es: 'Contar las dominadas por ti' },
      text: {
        en: 'In the first version of the app, juggling was the main challenge, with levels and a ranking for each one. The detector we trained finds the ball in every frame, and an algorithm counts the juggles while a timer runs, so players only have to keep the ball up. The result shows their juggles per minute, their place in the global ranking and a ball-control score. The counting and ball-control algorithms were written by someone else; I built the rest of the challenge, from the levels to the live tracking on screen and the results.',
        es: 'En la primera versión de la app, las dominadas eran el reto principal, con niveles y un ranking para cada uno. El detector que entrenamos encuentra el balón en cada cuadro, y un algoritmo cuenta las dominadas mientras corre el tiempo, así que lxs jugadorxs solo tienen que mantener el balón arriba. El resultado muestra sus dominadas por minuto, su lugar en el ranking global y un puntaje de control de balón. Los algoritmos de conteo y de control de balón los escribió otra persona; yo construí el resto del reto, desde los niveles hasta el seguimiento en vivo en pantalla y los resultados.',
      },
      visual: {
        src: 'juggle_count.mp4',
        caption: { en: 'The ball is tracked live and every juggle is counted', es: 'El balón se sigue en vivo y se cuenta cada dominada' },
      },
    },
    {
      type: 'decision',
      title: { en: 'Reaction speed as a soccer game', es: 'Velocidad de reacción como juego de futbol' },
      text: {
        en: 'Mental Agility measures stop-signal reaction time: how quickly you can stop something you were about to do. I didn’t design the test, but I built it as a soccer game with native iOS tools: the player reacts to each arrow, unless a whistle tells them to hold back. Players can do a practice round first.',
        es: 'Mental Agility mide el tiempo de reacción a la señal de alto: qué tan rápido puedes detener algo que estabas a punto de hacer. No diseñé la prueba, pero la construí como un juego de futbol con herramientas nativas de iOS: lx jugadorx reacciona a cada flecha, a menos que un silbato le indique que se detenga. Antes se puede hacer una ronda de práctica.',
      },
      visual: {
        src: 'reaction.mp4',
        caption: { en: 'The game, and the result in milliseconds', es: 'El juego y el resultado en milisegundos' },
      },
    },
    {
      type: 'decision',
      title: { en: 'A global ranking', es: 'Un ranking global' },
      text: {
        en: 'Every result fed a global ranking for its challenge, with search and a profile that shows each player’s best scores. The Node.js backend on Google Cloud kept accounts and rankings in PostgreSQL.',
        es: 'Cada resultado alimentaba un ranking global de su reto, con búsqueda y un perfil que muestra los mejores puntajes de cada jugadorx. El backend en Node.js sobre Google Cloud guardaba las cuentas y los rankings en PostgreSQL.',
      },
      visual: {
        src: 'ranking.mp4',
        caption: { en: 'Searching the ranking and opening a profile (with test data)', es: 'Buscando en el ranking y abriendo un perfil (con datos de prueba)' },
      },
    },
  ],
  whatIDid: [
    { en: 'As **CTO** of a five-person **remote team**, researched technologies and chose the best fit for our use case', es: 'Como **CTO** de un **equipo remoto** de cinco personas, investigué tecnologías y elegí las más adecuadas para nuestro caso de uso' },
    { en: 'Pitched the project to investors to **raise funding** for the startup', es: 'Presenté el proyecto a inversionistas para **conseguir fondos** para la startup' },
    { en: 'Designed the **wireframes** for most of the app’s screens, based on an outside studio’s visual design', es: 'Diseñé los **wireframes** de la mayoría de las pantallas, a partir del diseño visual de un estudio externo' },
    { en: 'Built the **iPhone app** in **Swift** and the **backend** in **Node.js** on **Google Cloud**, with **PostgreSQL** for accounts and rankings', es: 'Construí la **app para iPhone** en **Swift** y el **backend** en **Node.js** sobre **Google Cloud**, con **PostgreSQL** para cuentas y rankings' },
    { en: 'With Rafa Arias, moved **pose estimation** from the server **onto the phone**, and collected and labeled the data for our own **ball detector**', es: 'Junto con Rafa Arias, llevé la **estimación de pose** del servidor **al teléfono**, y recabé y etiqueté los datos para nuestro propio **detector de balones**' },
    { en: 'Built the **Explosive Power** and **Juggle Below the Hip** challenges around their measuring algorithms: camera setup, countdown, recording, **live ball tracking**, results and the **pose replay**', es: 'Construí los retos **Explosive Power** y **Juggle Below the Hip** alrededor de sus algoritmos de medición: preparación de la cámara, cuenta regresiva, grabación, **seguimiento del balón en vivo**, resultados y la **repetición con la pose**' },
    { en: 'Built the **Mental Agility** reaction game with native iOS tools', es: 'Construí el juego de reacción **Mental Agility** con herramientas nativas de iOS' },
    { en: 'Took part in **testing sessions** with professional soccer teams and iterated on their feedback', es: 'Participé en **sesiones de prueba** con equipos de futbol profesionales e iteré a partir de su retroalimentación' },
  ],
  tech: ['Swift', 'Node.js', 'Google Cloud', 'PostgreSQL', 'PoseNet', 'Neural Networks', 'Python'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Nadia Haven', role: 'CEO' },
    { name: 'Elliot Stern', role: { en: 'Head of Data Science', es: 'Dirección de ciencia de datos' } },
    { name: 'Isabel Hutchison', role: { en: 'Head of Research', es: 'Dirección de investigación' } },
    { name: 'Rafa Arias', role: { en: 'Head of Machine Learning', es: 'Dirección de machine learning' } },
  ],
};
