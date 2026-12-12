export default {
  // ── Basics ──────────────────────────────────────────────
  id: 'noys-comms',                            // = this file's name, no spaces
  title: 'Noys Comms',
  type: 'tool',                                // a key from taxonomy.js → projectTypes
  roles: ['programmer'],                       // keys from taxonomy.js → roles
  start: 2024,
  end: null,                                   // null = ongoing ("Present") · leave commented for a single year
  palette: 'secondary',                        // colors from config.js, used when there's no cover
  engine: 'Unity',                             // shown on the card next to the type

  // ── Images & video ─ files go in public/media/projects/<id>/ (a plain filename is enough) ──
  cover: 'main.jpg',                           // card image, 16:9
  preview: 'preview.mp4',                      // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [
    { src: 'preview.mp4', caption: { en: 'Generating a Variable type: the window checks the type before it writes any file', es: 'Generar un tipo de Variable: la ventana revisa el tipo antes de escribir ningún archivo' } },
    { src: 'screenshot_1.png', caption: { en: 'The Event Monitor during Play: every channel and who listens to it. The Inspector can raise the event by hand', es: 'El Event Monitor durante el Play: cada canal y quién lo escucha. El Inspector puede lanzar el evento a mano' } },
    { src: 'screenshot_2.png', caption: { en: 'The sample scene: coins, a score and a reset button that never reference each other', es: 'La escena de ejemplo: monedas, un puntaje y un botón de reinicio que nunca se referencian entre sí' } },
    { src: 'screenshot_3.png', caption: { en: 'The RuntimeSet generator shows the file it will write, and explains when it skips the components', es: 'El generador de RuntimeSets muestra el archivo que va a escribir, y explica cuándo omite los componentes' } },
  ],

  // ── Made with / for (use the ones that apply) ─────────────
  org: { name: 'Crafted Mayhem', url: 'https://www.craftedmayhem.studio/', type: 'studio' }, // type: studio · startup · company · collective · freelance · independent
  // client: { name: '…', url: 'https://…' },  // or 'Client name'

  // ── Buttons ─────────────────────────────────────────────
  links: [
    { label: { en: 'View the code on GitHub', es: 'Ver el código en GitHub' }, url: 'https://github.com/Noys-Studio/Noys-Comms' },
  ],

  // ── Top of the side sheet ───────────────────────────────
  // pitch: ONE sentence, ~25 words: what the project is (your roles already show as chips above it)
  pitch: {
    en: 'An open-source Unity package that lets game systems talk to each other through assets instead of direct references, with editor tools to wire, test and debug every connection.',
    es: 'Un paquete de Unity de código abierto que permite que los sistemas de un juego se comuniquen mediante assets en lugar de referencias directas, con herramientas de editor para conectar, probar y depurar cada conexión.',
  },
  summary: {
    en: 'I designed and built it on my own: the **architecture** (event channels, Variables and RuntimeSets), the **code generators**, the **debugging tools** and **66 automated tests**. The same approach runs the architecture of Buriti, Party Demon, Extraction and Shutterbug Skies.',
    es: 'Lo diseñé y programé por mi cuenta: la **arquitectura** (canales de eventos, Variables y RuntimeSets), los **generadores de código**, las **herramientas de depuración** y **66 pruebas automatizadas**. El mismo enfoque sostiene la arquitectura de Buriti, Party Demon, Extraction y Shutterbug Skies.',
  },
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: 'Solo', es: 'Individual' },
    platform: 'Unity 6',
    format: { en: 'Unity package · Open source', es: 'Paquete de Unity · Código abierto' },
    status: { en: 'Released (v1.0)', es: 'Publicado (v1.0)' },
    impact: { en: 'Used in Shutterbug Skies and Extraction', es: 'En uso en Shutterbug Skies y Extraction' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Noys Comms is how the systems in Crafted Mayhem’s games talk to each other, and it’s now open source. I first used the approach, based on Ryan Hipple’s talk, in Buriti, a game jam game with eight people in one Unity project, and then for Party Demon’s architecture. Over the following years I turned it into this package.\n\nIt has three building blocks, all ScriptableObject assets: event channels that carry an event, Variables that hold a shared value and announce its changes, and RuntimeSets that keep a list of objects, like the enemies alive right now.',
    es: 'Noys Comms es la forma en que se comunican los sistemas de los juegos de Crafted Mayhem, y ahora es de código abierto. Usé este enfoque, basado en la charla de Ryan Hipple, por primera vez en Buriti, un juego de game jam con ocho personas en un mismo proyecto de Unity, y después para la arquitectura de Party Demon. En los años siguientes lo convertí en este paquete.\n\nTiene tres piezas, todas assets de tipo ScriptableObject: canales de eventos que transmiten un evento, Variables que guardan un valor compartido y avisan cuando cambia, y RuntimeSets que mantienen una lista de objetos, como los enemigos vivos en ese momento.',
  },
  // A short code example (shown after the description)
  code: {
    en: `using Noys.Comms;

// The coin only knows about the channel, not who listens.
public class Coin : MonoBehaviour
{
    [SerializeField] private EventChannelInt _coinCollected;
    [SerializeField] private int _value = 5;

    public void Collect() => _coinCollected.Invoke(_value);
}

// The score keeper listens to the channel and updates a shared Variable.
public class ScoreKeeper : MonoBehaviour
{
    [SerializeField] private EventChannelInt _coinCollected;
    [SerializeField] private VariableInt _score;

    private void OnEnable() => _coinCollected.AddListener(OnCoinCollected);
    private void OnDisable() => _coinCollected.RemoveListener(OnCoinCollected);

    // Everyone listening to the score hears the new value.
    private void OnCoinCollected(int value) => _score.Value += value;
}`,
    es: `using Noys.Comms;

// La moneda solo conoce el canal, no a quién lo escucha.
public class Coin : MonoBehaviour
{
    [SerializeField] private EventChannelInt _coinCollected;
    [SerializeField] private int _value = 5;

    public void Collect() => _coinCollected.Invoke(_value);
}

// El marcador escucha el canal y actualiza una Variable compartida.
public class ScoreKeeper : MonoBehaviour
{
    [SerializeField] private EventChannelInt _coinCollected;
    [SerializeField] private VariableInt _score;

    private void OnEnable() => _coinCollected.AddListener(OnCoinCollected);
    private void OnDisable() => _coinCollected.RemoveListener(OnCoinCollected);

    // Quien escuche el puntaje recibe el nuevo valor.
    private void OnCoinCollected(int value) => _score.Value += value;
}`,
  },
  highlights: [
    {
      type: 'decision',
      title: { en: 'Connections you can see', es: 'Conexiones que se pueden ver' },
      text: {
        en: 'A coin doesn’t need to know about the score, the UI or the sound. It sends an event through a channel, and whoever cares listens. Every connection is an asset, so the team wires systems in the Inspector, and designers can hook a UnityEvent to a channel without code.',
        es: 'Una moneda no necesita saber nada del puntaje, la interfaz o el sonido. Envía un evento por un canal, y quien lo necesite lo escucha. Cada conexión es un asset, así que el equipo conecta sistemas desde el Inspector, y lxs diseñadorxs pueden enganchar un UnityEvent a un canal sin código.',
      },
      visual: {
        diagram: 'flow',
        steps: [
          { title: { en: 'Coin', es: 'Moneda' }, text: { en: 'Sends an event through the channel, with its value. It knows nothing else.', es: 'Envía un evento por el canal, con su valor. No sabe nada más.' } },
          { title: 'EC_int_CoinCollected', text: { en: 'An event channel asset in the project.', es: 'Un asset de canal de eventos en el proyecto.' } },
          { title: { en: 'Score, UI, sound', es: 'Puntaje, interfaz, sonido' }, text: { en: 'Each one listens to the channel. Add or remove one without touching the coin.', es: 'Cada uno escucha el canal. Puedes agregar o quitar uno sin tocar la moneda.' } },
        ],
      },
    },
    {
      type: 'decision',
      title: { en: 'Tools that write the code', es: 'Herramientas que escriben el código' },
      text: {
        en: 'Unity needs one concrete class per type to create assets. Instead of writing them by hand, you type a type name and a window checks that it exists and generates the channel, Variable or set, plus their components. It understands keywords, generics, arrays and names that exist in more than one place.',
        es: 'Unity necesita una clase concreta por cada tipo para crear assets. En lugar de escribirlas a mano, escribes el nombre de un tipo y una ventana verifica que exista y genera el canal, la Variable o el set, junto con sus componentes. Entiende palabras clave, genéricos, arreglos y nombres que existen en más de un lugar.',
      },
      visual: {
        diagram: 'table',
        head: [
          { en: 'You type', es: 'Escribes' },
          { en: 'It generates', es: 'Genera' },
        ],
        rows: [
          ['float', { v: 'EventChannelFloat', tone: 'keep' }],
          ['Vector3', { v: { en: 'EventChannelVector3 (Unity’s, not System.Numerics’)', es: 'EventChannelVector3 (el de Unity, no el de System.Numerics)' }, tone: 'keep' }],
          ['List<int>', { v: 'EventChannelListInt', tone: 'keep' }],
          ['int[]', { v: 'EventChannelIntArray', tone: 'keep' }],
          ['List<int', { v: { en: 'An error, and no files written', es: 'Un error, y ningún archivo escrito' }, tone: 'drop' }],
        ],
      },
    },
    {
      type: 'challenge',
      title: { en: 'Debugging what you can’t see', es: 'Depurar lo que no se ve' },
      text: {
        en: 'Decoupled systems are harder to debug, because nothing points to who is listening. So every channel can describe its listeners as “object → method”, which feeds an Event Channel Monitor that lists every channel live, Inspectors that raise events during Play, and optional logging that only runs in the editor.',
        es: 'Los sistemas desacoplados son más difíciles de depurar, porque nada indica quién está escuchando. Por eso cada canal puede describir a sus listeners como “objeto → método”, lo que alimenta un Event Channel Monitor que muestra cada canal en vivo, Inspectors que lanzan eventos durante el Play y un registro opcional que solo corre en el editor.',
      },
      visual: {
        code: {
          en: `// Each listener as "object → method",
// for the Inspector and the Event Channel Monitor.
public List<string> GetListenerDescriptions()
{
    List<string> descriptions = new List<string>();
    Delegate listeners = Listeners;
    if (listeners == null) return descriptions;

    foreach (Delegate listener in listeners.GetInvocationList())
    {
        string target = listener.Target != null
            ? listener.Target.ToString() : "(static)";
        descriptions.Add($"{target} → {listener.Method.Name}");
    }
    return descriptions;
}`,
          es: `// Cada listener como "objeto → método",
// para el Inspector y el Event Channel Monitor.
public List<string> GetListenerDescriptions()
{
    List<string> descriptions = new List<string>();
    Delegate listeners = Listeners;
    if (listeners == null) return descriptions;

    foreach (Delegate listener in listeners.GetInvocationList())
    {
        string target = listener.Target != null
            ? listener.Target.ToString() : "(static)";
        descriptions.Add($"{target} → {listener.Method.Name}");
    }
    return descriptions;
}`,
        },
      },
    },
    {
      type: 'challenge',
      title: { en: 'Variables that reset themselves', es: 'Variables que se reinician solas' },
      text: {
        en: 'A ScriptableObject keeps its changes after Play, so a shared value can quietly overwrite the asset. Each Variable keeps an Initial Value in the asset and a separate runtime Value, which goes back when Play stops. Leftover listeners are cleared too, so it also works with Unity’s fast Enter Play Mode.',
        es: 'Un ScriptableObject conserva sus cambios después del Play, así que un valor compartido puede sobrescribir el asset sin que nadie lo note. Cada Variable guarda un Initial Value en el asset y un Value aparte para el juego, que vuelve a su valor al detener el Play. Los listeners que quedan también se eliminan, así que funciona con el Enter Play Mode rápido de Unity.',
      },
      visual: {
        diagram: 'table',
        head: [
          'V_int_Score',
          'Initial Value',
          'Value',
        ],
        rows: [
          [{ en: 'Before Play', es: 'Antes del Play' }, '0', '0'],
          [{ en: 'During Play (3 coins)', es: 'Durante el Play (3 monedas)' }, { v: '0', tone: 'keep' }, { v: '15', tone: 'add' }],
          [{ en: 'After Play stops', es: 'Al detener el Play' }, { v: '0', tone: 'keep' }, { v: '0', tone: 'keep' }],
        ],
      },
    },
    {
      type: 'result',
      title: { en: 'Tested, and proven in four games', es: 'Probado, y en uso en cuatro juegos' },
      text: {
        en: '66 automated tests cover the channels, Variables, sets, components and the code generators. The package runs Extraction and Shutterbug Skies, and the same approach ran Buriti and Party Demon.',
        es: '66 pruebas automatizadas cubren los canales, las Variables, los sets, los componentes y los generadores de código. El paquete funciona en Extraction y Shutterbug Skies, y el mismo enfoque sostuvo Buriti y Party Demon.',
      },
      visual: {
        code: {
          en: `[Test]
public void SettingValue_DoesNotChangeInitialValue()
{
    _number.InitialValue = 5;
    _number.Value = 8;

    Assert.AreEqual(5, _number.InitialValue);
    Assert.AreEqual(8, _number.Value);
}`,
          es: `[Test]
public void SettingValue_DoesNotChangeInitialValue()
{
    _number.InitialValue = 5;
    _number.Value = 8;

    Assert.AreEqual(5, _number.InitialValue);
    Assert.AreEqual(8, _number.Value);
}`,
        },
      },
    },
  ],
  whatIDid: [
    { en: 'The **architecture**: event channels, **Variables** and **RuntimeSets** as ScriptableObject assets, built on shared base classes', es: 'La **arquitectura**: canales de eventos, **Variables** y **RuntimeSets** como assets de tipo ScriptableObject, sobre clases base compartidas' },
    { en: '**Components** that connect GameObjects without code: join a set when enabled and leave it when disabled, fill a Variable, or fire a UnityEvent when an event comes through a channel', es: '**Componentes** que conectan GameObjects sin código: entrar a un set al activarse y salir al desactivarse, llenar una Variable o lanzar un UnityEvent cuando llega un evento por un canal' },
    { en: '**Custom Inspectors** to send events through channels by hand, edit live values, and copy or clear sets during Play', es: '**Inspectors personalizados** para enviar eventos por los canales a mano, editar valores en vivo y copiar o vaciar sets durante el Play' },
    { en: 'An installable **Unity package**, with a sample scene, tests and full documentation', es: 'Un **paquete de Unity** instalable, con una escena de ejemplo, pruebas y documentación completa' },
  ],
  tech: ['Unity', 'C#', 'Unity Test Framework', 'Unity Package Manager'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Ryan Hipple', role: { en: 'The approach follows his Unite Austin 2017 talk, Game Architecture with Scriptable Objects', es: 'El enfoque parte de su charla en Unite Austin 2017, Game Architecture with Scriptable Objects' }, url: 'https://www.youtube.com/watch?v=raQ3iHhE_Kk' },
  ],
};
