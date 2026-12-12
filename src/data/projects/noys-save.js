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
  cover: 'main.jpg',                           // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'preview.mp4', caption: { en: 'Creating a save variable in the editor window, with no code', es: 'Crear una variable de guardado desde la ventana del editor, sin código' } },
    { src: 'screenshot_1.png', caption: { en: 'Every variable in one asset: a GUID, a collection, a name, a type and a default value', es: 'Todas las variables en un asset: un GUID, una colección, un nombre, un tipo y un valor por defecto' } },
    { src: 'screenshot_2.png', caption: { en: 'Each variable also gets its own backup asset, so the definitions can be restored', es: 'Cada variable tiene además su propio asset de respaldo, para poder restaurar las definiciones' } },
    { src: 'screenshot_3.png', caption: { en: 'The Save Variable window: collection, name, description, type and default value', es: 'La ventana Save Variable: colección, nombre, descripción, tipo y valor por defecto' } },
  ],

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
  summary: {
    en: 'I designed and built it on my own: the **API**, the **editor tools** designers use to create save variables, **crash-safe file handling**, **save migration** between game versions and **80 automated tests**. It’s the save system in Extraction and Shutterbug Skies.',
    es: 'Lo diseñé y programé por mi cuenta: la **API**, las **herramientas de editor** con las que lxs diseñadorxs crean variables de guardado, el **manejo de archivos a prueba de fallos**, la **migración de guardados** entre versiones del juego y **80 pruebas automatizadas**. Es el sistema de guardado de Extraction y Shutterbug Skies.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: 'Solo', es: 'Individual' },
    platform: 'Unity 6',
    format: { en: 'Unity package · Open source', es: 'Paquete de Unity · Código abierto' },
    status: { en: 'Released (v1.0)', es: 'Publicado (v1.0)' },
    impact: { en: 'Used in Extraction and Shutterbug Skies', es: 'En uso en Extraction y Shutterbug Skies' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Noys Save is the save system in Crafted Mayhem’s games. I built it so designers could add and change save data without a programmer, and so a game update could never break a player’s save. Extraction was the first game to use it, then Shutterbug Skies, and it’s now open source under the MIT License.\n\nIt supports int, long, float, double, bool, string, DateTime, lists of numbers and text, and lists of your own [Serializable] classes.',
    es: 'Noys Save es el sistema de guardado de los juegos de Crafted Mayhem. Lo hice para que lxs diseñadorxs pudieran agregar y cambiar datos de guardado sin unx programadorx, y para que una actualización nunca rompiera el guardado de nadie. Extraction fue el primer juego en usarlo, luego Shutterbug Skies, y ahora es de código abierto con licencia MIT.\n\nAcepta int, long, float, double, bool, string, DateTime, listas de números y de texto, y listas de tus propias clases [Serializable].',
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
        en: 'Save variables are made in an editor window, not in code: a name, a collection (like Player or Inventory), a type and a default value. Adding one never needs a programmer. Code reads it by name, and asking for the wrong type gives a clear error instead of bad data.',
        es: 'Las variables de guardado se crean en una ventana del editor, no en el código: un nombre, una colección (como Player o Inventory), un tipo y un valor por defecto. Agregar una nunca requiere a unx programadorx. El código la lee por nombre, y pedir el tipo equivocado da un error claro en lugar de datos incorrectos.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Saves that survive updates', es: 'Guardados que sobreviven a las actualizaciones' },
      text: {
        en: 'A game keeps changing after launch. Every variable has a GUID, and saved values are matched by it, not by name or position. When an older save loads, new variables get their default value and deleted ones are dropped, so a patch never breaks anyone’s progress.',
        es: 'Un juego sigue cambiando después de su lanzamiento. Cada variable tiene un GUID, y los valores guardados se emparejan por él, no por nombre ni por posición. Al cargar un guardado antiguo, las variables nuevas reciben su valor por defecto y las eliminadas se descartan, así que un parche nunca rompe el progreso de nadie.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Variable', es: 'Variable' },
          { en: 'In a v1.0 save', es: 'En un guardado v1.0' },
          { en: 'In game v1.1', es: 'En el juego v1.1' },
          { en: 'After loading', es: 'Al cargar' },
        ],
        rows: [
          ['Money', '250', { en: 'kept', es: 'sigue' }, { v: '250', tone: 'keep' }],
          ['Level', '7', { en: 'kept', es: 'sigue' }, { v: '7', tone: 'keep' }],
          ['Pets', '—', { en: 'new (default 0)', es: 'nueva (0 por defecto)' }, { v: '0', tone: 'add' }],
          ['Tutorial', '4', { en: 'deleted', es: 'eliminada' }, { v: { en: 'dropped', es: 'descartada' }, tone: 'drop' }],
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Crash-safe writes', es: 'Escritura a prueba de fallos' },
      text: {
        en: 'A crash in the middle of a save can’t destroy progress. The new save is written to a temp file first and then swapped in, and the previous save stays as a backup.',
        es: 'Un fallo a mitad de un guardado no puede destruir el progreso. El guardado nuevo se escribe primero en un archivo temporal y luego lo reemplaza, y el guardado anterior se queda como respaldo.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: '1. Write', es: '1. Escribir' }, text: { en: 'The whole new save goes to slot1.ns.tmp.', es: 'Todo el guardado nuevo va a slot1.ns.tmp.' } },
          { title: { en: '2. Swap', es: '2. Reemplazar' }, text: { en: 'In one step, the temp file becomes slot1.ns and the old save becomes slot1.ns.bak.', es: 'En un solo paso, el temporal pasa a ser slot1.ns y el guardado anterior, slot1.ns.bak.' } },
          { title: { en: '3. Load', es: '3. Cargar' }, text: { en: 'If slot1.ns is missing or damaged, slot1.ns.bak loads instead.', es: 'Si slot1.ns falta o está dañado, se carga slot1.ns.bak.' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'The same on every machine', es: 'Igual en cualquier computadora' },
      text: {
        en: 'By default, C# writes numbers and dates in the format of the system’s language, so a save made in Spanish would load wrong in English. Noys Save always writes them in one fixed format.',
        es: 'Por defecto, C# escribe números y fechas en el formato del idioma del sistema, así que un guardado hecho en español cargaría mal en inglés. Noys Save siempre los escribe en un formato fijo.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'Saving 1.5', es: 'Guardar 1.5' },
          { en: 'Written on a Spanish system', es: 'Escrito en un sistema en español' },
          { en: 'Read on an English system', es: 'Leído en un sistema en inglés' },
        ],
        rows: [
          [{ en: 'Default C#', es: 'C# por defecto' }, '"1,5"', { v: '15', tone: 'drop' }],
          ['Noys Save', '"1.5"', { v: '1.5', tone: 'keep' }],
        ],
      },
    },
    {
      type: 'result',
      title: { en: 'Tested, and used in two games', es: 'Probado, y en uso en dos juegos' },
      text: {
        en: '80 automated tests cover value conversion, merging saves after updates and file handling, damaged files included. Noys Save runs in Extraction and Shutterbug Skies.',
        es: '80 pruebas automatizadas cubren la conversión de valores, la fusión de guardados tras las actualizaciones y el manejo de archivos, incluidos los archivos dañados. Noys Save funciona en Extraction y Shutterbug Skies.',
      },
      visual: {
        code: {
          en: `[Test]
public void VariableAddedAfterTheSave_GetsItsDefault()
{
    // The save was made before "Level" existed.
    _controller.MergeLoadedValues(new List<SaveVariableUser>
        { Saved(_money, "250"), Saved(_name, "Ana") });

    Assert.AreEqual("250", ValueOf("Money"));
    Assert.AreEqual("1", ValueOf("Level"));
}`,
          es: `[Test]
public void VariableAddedAfterTheSave_GetsItsDefault()
{
    // El guardado se hizo antes de que existiera "Level".
    _controller.MergeLoadedValues(new List<SaveVariableUser>
        { Saved(_money, "250"), Saved(_name, "Ana") });

    Assert.AreEqual("250", ValueOf("Money"));
    Assert.AreEqual("1", ValueOf("Level"));
}`,
        },
      },
    },
  ],
  whatIDid: [
    { en: 'The **API**: typed access by name, save slots, and saving in the background with a write lock, so two saves never overlap', es: 'La **API**: acceso por nombre con tipos, ranuras de guardado y guardado en segundo plano con un bloqueo de escritura, para que dos guardados nunca se encimen' },
    { en: '**Editor tools**: windows to create variables and collections, name checks, and a backup asset for each variable definition', es: '**Herramientas de editor**: ventanas para crear variables y colecciones, revisión de nombres y un asset de respaldo por cada variable' },
    { en: 'The **file format**: readable JSON while developing, GZip-compressed in release builds, detected by itself on load', es: 'El **formato de archivo**: JSON legible durante el desarrollo, comprimido con GZip en las builds finales, y detectado solo al cargar' },
    { en: 'An installable **Unity package**, with a sample scene, tests and full documentation', es: 'Un **paquete de Unity** instalable, con una escena de ejemplo, pruebas y documentación completa' },
  ],
  tech: ['Unity', 'C#', 'Unity Test Framework', 'Unity Package Manager'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Trever Mock', role: { en: 'The file handling started from his save-load-system tutorial (MIT License)', es: 'El manejo de archivos partió de su tutorial save-load-system (licencia MIT)' }, url: 'https://github.com/shapedbyrainstudios/save-load-system' },
  ],
};
