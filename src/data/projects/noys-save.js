export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'noys-save',                             // = this file's name, no spaces
  title: 'Noys Save',
  type: 'tool',                                // a key from taxonomy.js → projectTypes
  roles: ['programmer'],                       // keys from taxonomy.js → roles
  start: 2024,
  end: null,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'deep',                             // colors from config.js, used when there's no cover
  engine: 'Unity',                             // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  // cover: 'main.jpg',                        // card image, 16:9 (to add: the editor window creating a save variable)
  // preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://www.craftedmayhem.studio/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  // steam: 'https://store.steampowered.com/app/…',
  // itch: 'https://….itch.io/…',
  links: [
    { label: { en: 'View the code on GitHub', es: 'Ver el código en GitHub' }, url: 'https://github.com/Noys-Studio/Noys-Save' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'An open-source save system for Unity: designers create save variables in an editor window, and code reads and writes them by name, with type checking.',
    es: 'Un sistema de guardado de código abierto para Unity: lxs diseñadorxs crean variables de guardado desde una ventana del editor, y el código las lee y escribe por nombre, con verificación de tipos.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '1 person', es: '1 persona' },
    platform: 'Unity 6',
    format: { en: 'Unity package · Open source', es: 'Paquete de Unity · Código abierto' },
    status: { en: 'Released (v1.0)', es: 'Publicado (v1.0)' },
    impact: { en: 'Used in Shutterbug Skies', es: 'En uso en Shutterbug Skies' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Noys Save is the save system we use in Crafted Mayhem’s games, and it’s now open source. I designed and built it so the whole team could work with save data without touching code.\n\nDesigners create save variables from an editor window, each with a name, a collection (like Player, Inventory or Progression), a type and a default value. Code reads and writes them by name, with type checking, so asking for the wrong type fails with a clear error instead of corrupting data. It handles numbers, text, dates, lists and lists of custom classes, multiple save slots and saving in the background.\n\nIt comes as a Unity package you can install from a git URL, with a sample scene, automated tests and full documentation.',
    es: 'Noys Save es el sistema de guardado que usamos en los juegos de Crafted Mayhem, y ahora es de código abierto. Lo diseñé y programé para que todo el equipo pudiera trabajar con los datos de guardado sin tocar código.\n\nLxs diseñadorxs crean variables de guardado desde una ventana del editor, cada una con un nombre, una colección (como Player, Inventory o Progression), un tipo y un valor por defecto. El código las lee y escribe por nombre, con verificación de tipos, así que pedir un tipo equivocado da un error claro en lugar de corromper los datos. Maneja números, texto, fechas, listas y listas de clases propias, varias ranuras de guardado y guardado en segundo plano.\n\nSe distribuye como un paquete de Unity que se instala desde una URL de git, con una escena de ejemplo, pruebas automatizadas y documentación completa.',
  },
  // A short code example (shown after the description)
  code: {
    en: `using Noys.Save;

// Pick a save slot and load it.
// Variables added in a game update get their default value.
NoysSave.Instance.PrepareSaveFile("slot1");
NoysSave.Instance.Load();

// Read and write values by name, with type checking.
int money = NoysSave.Instance.GetValue<int>("MoneyAmount");
NoysSave.Instance.SetValue("MoneyAmount", money + 100);

// Lists of your own [Serializable] classes.
List<Picture> pictures = NoysSave.Instance.GetValueAsGenericList<Picture>("Pictures");

// Write to disk without blocking the main thread.
await NoysSave.Instance.SaveAsync();`,
    es: `using Noys.Save;

// Elige una ranura de guardado y cárgala.
// Las variables añadidas en una actualización reciben su valor por defecto.
NoysSave.Instance.PrepareSaveFile("slot1");
NoysSave.Instance.Load();

// Lee y escribe valores por nombre, con verificación de tipos.
int money = NoysSave.Instance.GetValue<int>("MoneyAmount");
NoysSave.Instance.SetValue("MoneyAmount", money + 100);

// Listas de tus propias clases [Serializable].
List<Picture> pictures = NoysSave.Instance.GetValueAsGenericList<Picture>("Pictures");

// Guarda en disco sin bloquear el hilo principal.
await NoysSave.Instance.SaveAsync();`,
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Designers own the data', es: 'Lxs diseñadorxs controlan los datos' },
      text: {
        en: 'Save variables are defined in the editor, not in code, so adding one never needs a programmer. Each gets a GUID, and saved values are matched by it rather than by name or position, so the order of the variables never matters.',
        es: 'Las variables de guardado se definen en el editor, no en el código, así que agregar una nunca requiere a unx programadorx. Cada una recibe un GUID, y los valores guardados se emparejan por él y no por nombre o posición, así que el orden de las variables no importa.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Saves that survive updates', es: 'Guardados que sobreviven a las actualizaciones' },
      text: {
        en: 'A game keeps changing after launch. When an older save is loaded, variables added in an update get their default value and removed ones are dropped, so a patch never breaks a player’s progress.',
        es: 'Un juego sigue cambiando después de su lanzamiento. Al cargar un guardado antiguo, las variables añadidas en una actualización reciben su valor por defecto y las eliminadas se descartan, así que un parche nunca rompe el progreso de nadie.',
      },
    },
    {
      type: 'decision',
      title: { en: 'Crash-safe writes', es: 'Escritura a prueba de fallos' },
      text: {
        en: 'Each save is written to a temporary file and then swapped in, keeping the previous save as a backup that loads automatically if the main file is damaged. A crash in the middle of a save can’t destroy progress.',
        es: 'Cada guardado se escribe primero en un archivo temporal y luego lo reemplaza, conservando el guardado anterior como respaldo, que se carga automáticamente si el archivo principal está dañado. Un fallo a mitad de un guardado no puede destruir el progreso.',
      },
    },
    {
      type: 'result',
      title: { en: 'The same on every machine', es: 'Igual en cualquier computadora' },
      text: {
        en: 'Numbers and dates are written in one fixed format, so a save made on a system set to Spanish or German loads correctly anywhere. Automated tests cover this, the merge after updates and the file handling.',
        es: 'Los números y las fechas se escriben en un formato fijo, así que un guardado hecho en un sistema configurado en español o alemán carga bien en cualquier lugar. Las pruebas automatizadas cubren esto, la fusión tras las actualizaciones y el manejo de archivos.',
      },
    },
  ],
  whatIDid: [
    { en: 'The **architecture** and the **API**: typed access by name, save slots and background saving', es: 'La **arquitectura** y la **API**: acceso por nombre con tipos, ranuras de guardado y guardado en segundo plano' },
    { en: '**Editor tools** so designers can create and manage save variables without code', es: '**Herramientas de editor** para que lxs diseñadorxs creen y administren variables sin código' },
    { en: '**Save migration** between game versions and **crash-safe writes** with an automatic backup', es: '**Migración de guardados** entre versiones del juego y **escritura a prueba de fallos** con respaldo automático' },
    { en: '**Automated tests**, a sample scene and documentation, packaged as an installable **Unity package**', es: '**Pruebas automatizadas**, una escena de ejemplo y documentación, empaquetadas como un **paquete de Unity** instalable' },
  ],
  tech: ['Unity', 'C#', 'Unity Test Framework'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Trever Mock', role: { en: 'The file handling started from his save-load-system tutorial (MIT License)', es: 'El manejo de archivos partió de su tutorial save-load-system (licencia MIT)' }, url: 'https://github.com/shapedbyrainstudios/save-load-system' },
  ],
};
