export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'simplifai',                             // = this file's name, no spaces
  title: 'Simple Predict',
  type: 'webapp',                               // a key from taxonomy.js → projectTypes
  roles: ['programmer', 'uxDesigner', 'graphicDesigner'],           // keys from taxonomy.js → roles
  start: 2017,
  // end: 2018,                                // null = ongoing ("Present") · leave commented for a single year
  palette: 'pop',                              // colors from config.js, used when there's no cover

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                        // card image, 16:9
  preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'train.mp4', caption: { en: 'Training, sped up: each line is one network’s loss as it learns', es: 'El entrenamiento, acelerado: cada línea es la pérdida de una red mientras aprende' } },
    { src: 'upload_define.mp4', caption: { en: 'Uploading a spreadsheet and checking the columns and types the app detected', es: 'Subir una hoja de cálculo y revisar las columnas y los tipos que detectó la app' } },
    { src: 'infer.mp4', caption: { en: 'Filling in new data and running a prediction', es: 'Llenar datos nuevos y hacer una predicción' } },
    { src: 'model_ready.jpg', caption: { en: 'Each trained model gets an ID, to use it again later, through the API or from Google Sheets', es: 'Cada modelo entrenado recibe un ID para volver a usarlo después, con la API o desde Google Sheets' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'SimplifAI', url: '', type: 'startup' }, // who/how you made it · type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    // { label: { en: '…', es: '…' }, url: 'https://…' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'A web app that let small and medium-sized businesses train neural networks and make predictions just by uploading a spreadsheet, without writing any code.',
    es: 'Una aplicación web que permitía a pequeñas y medianas empresas entrenar redes neuronales y hacer predicciones con solo subir una hoja de cálculo, sin escribir código.',
  },
  summary: {
    en: 'I designed the **UI/UX** and the **visual style**, and built the **entire frontend** in **HTML, CSS and jQuery**, including **live D3.js charts** that show every network as it trains, updated through **websockets**.',
    es: 'Diseñé la **UI/UX** y el **estilo visual**, y construí **todo el frontend** en **HTML, CSS y jQuery**, incluidas **gráficas en vivo con D3.js** que muestran cada red mientras se entrena, actualizadas con **websockets**.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '2 people', es: '2 personas' },
    platform: 'Web',
    format: { en: 'Machine learning · No code', es: 'Machine learning · Sin código' },
    status: { en: 'Working prototype · never launched', es: 'Prototipo funcional · nunca se lanzó' },
    impact: { en: '', es: '' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'SimplifAI was a startup that wanted to make neural networks accessible to small and medium-sized businesses, so they could forecast sales, manage their inventory or predict anything else in their data. Neural networks were becoming common, but using them meant knowing at least some Python or R. Simple Predict skipped the code: you uploaded a spreadsheet, it found a network architecture that worked for your data, and it gave you an interface to make predictions.\n\nAndrés Páez built the machine learning and the backend, and I built the frontend. We ran out of money and couldn’t find investors, so the project ended before it had any users.',
    es: 'SimplifAI era una startup que quería hacer accesibles las redes neuronales para pequeñas y medianas empresas, para que pudieran predecir sus ventas, gestionar su inventario o predecir cualquier otra cosa en sus datos. Las redes neuronales empezaban a ser comunes, pero usarlas requería saber al menos un poco de Python o R. Simple Predict se saltaba el código: subías una hoja de cálculo, encontraba una arquitectura de red que funcionara con tus datos y te daba una interfaz para hacer predicciones.\n\nAndrés Páez construyó el machine learning y el backend, y yo construí el frontend. Nos quedamos sin dinero y no encontramos inversionistas, así que el proyecto terminó antes de tener usuarixs.',
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Four steps, no code', es: 'Cuatro pasos, sin código' },
      text: {
        en: 'The app walks users through four steps, shown in a bar at the top of every screen. None of them asks for code or math.',
        es: 'La app guía a lxs usuarixs por cuatro pasos, que se muestran en una barra arriba de cada pantalla. Ninguno pide código ni matemáticas.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Upload', es: 'Subir' }, text: { en: 'An Excel or .csv file', es: 'Un archivo de Excel o .csv' } },
          { title: { en: 'Define', es: 'Definir' }, text: { en: 'Check the columns and the types the app detected', es: 'Revisar las columnas y los tipos que detectó la app' } },
          { title: { en: 'Train', es: 'Entrenar' }, text: { en: '20 networks with different architectures; the best one is kept', es: '20 redes con arquitecturas distintas; se queda la mejor' } },
          { title: { en: 'Infer', es: 'Inferir' }, text: { en: 'Fill in new data and get a prediction', es: 'Llenar datos nuevos y obtener una predicción' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'The spreadsheet defines the problem', es: 'La hoja de cálculo define el problema' },
      text: {
        en: 'After the upload, the app shows every column it found and the data type it detected for each one. Users mark what they want to predict in the spreadsheet itself, by starting that column’s name with output_.',
        es: 'Después de subir el archivo, la app muestra cada columna que encontró y el tipo de dato que detectó para cada una. Lxs usuarixs marcan lo que quieren predecir en la misma hoja de cálculo, haciendo que el nombre de esa columna empiece con output_.',
      },
      visual: {
        src: 'upload_define.mp4',
        caption: { en: 'From the upload to the detected columns and types', es: 'De la subida del archivo a las columnas y tipos detectados' },
      },
    },
    {
      type: 'challenge',
      title: { en: 'Watching 20 networks learn', es: 'Ver aprender a 20 redes' },
      text: {
        en: 'The backend trains 20 networks with different architectures, one after another, and keeps the one with the lowest loss. I drew each network’s loss curve with D3.js while it trained, with the updates arriving through websockets. A progress bar counts how many models are left.',
        es: 'El backend entrena 20 redes con arquitecturas distintas, una tras otra, y se queda con la de menor pérdida. Dibujé la curva de pérdida de cada red con D3.js mientras se entrenaba, con las actualizaciones llegando por websockets. Una barra de progreso cuenta cuántos modelos faltan.',
      },
      visual: {
        src: 'train.mp4',
        caption: { en: 'Five minutes of training, sped up', es: 'Cinco minutos de entrenamiento, acelerados' },
      },
    },
    {
      type: 'result',
      title: { en: 'A model you can keep using', es: 'Un modelo que puedes seguir usando' },
      text: {
        en: 'Each trained model is saved with an ID. Users can retrieve it later to make predictions without training it again, or use it directly from Google Sheets. Andrés built the backend for this; I built the screens and the API calls from the frontend.',
        es: 'Cada modelo entrenado se guarda con un ID. Lxs usuarixs pueden recuperarlo después para hacer predicciones sin volver a entrenarlo, o usarlo directamente desde Google Sheets. Andrés construyó el backend para esto; yo construí las pantallas y las llamadas a la API desde el frontend.',
      },
      visual: {
        src: 'infer.mp4',
        caption: { en: 'Filling in new data and running a prediction', es: 'Llenar datos nuevos y hacer una predicción' },
      },
    },
  ],
  whatIDid: [
    { en: 'Designed the **UI/UX** and **visual style** of the whole app, from the upload to the predictions', es: 'Diseñé la **UI/UX** y el **estilo visual** de toda la app, desde la subida del archivo hasta las predicciones' },
    { en: 'Built the **entire frontend** in **HTML**, **CSS** and **jQuery**', es: 'Construí **todo el frontend** en **HTML**, **CSS** y **jQuery**' },
    { en: 'Drew **live D3.js charts** of every network’s **training**, updated through **websockets**', es: 'Dibujé **gráficas en vivo con D3.js** del **entrenamiento** de cada red, actualizadas con **websockets**' },
    { en: 'Built the **API calls** to retrieve saved models and **run predictions** on new data', es: 'Construí las **llamadas a la API** para recuperar modelos guardados y **hacer predicciones** con datos nuevos' },
  ],
  tech: ['HTML', 'CSS', 'jQuery', 'D3.js', 'WebSockets'],                                    // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Andrés Páez', role: { en: 'Machine learning engineering, backend', es: 'Ingeniería de machine learning, backend' } },
  ],
};
