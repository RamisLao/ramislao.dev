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
  // cover: 'main.jpg',                        // card image, 16:9 (to add: the Event Channel Monitor or a generator window)
  // preview: 'preview.mp4',                   // hover video on featured cards (otherwise the first .mp4 in media)
  // Each item: { src: file or link, caption: short description shown under it }
  media: [],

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
  facts: {                                     // small tiles under the media; empty ones are hidden
    team: { en: '1 person', es: '1 persona' },
    platform: 'Unity 6',
    format: { en: 'Unity package · Open source', es: 'Paquete de Unity · Código abierto' },
    status: { en: 'Released (v1.0)', es: 'Publicado (v1.0)' },
    impact: { en: 'Used in Shutterbug Skies and Extraction', es: 'En uso en Shutterbug Skies y Extraction' },
  },

  // ── Texts · new paragraph = \n\n ──
  description: {
    en: 'Noys Comms is the system we use to connect the systems in Crafted Mayhem’s games, and it’s now open source. A coin doesn’t need to know about the score, the UI or the sound manager: it raises a “coin collected” event, and whoever cares listens. Scenes and prefabs stay independent, so the team can change one system without breaking another.\n\nIt has three building blocks, all ScriptableObject assets: event channels that carry an event, Variables that hold a shared value and announce its changes, and RuntimeSets that keep a list of objects, like the enemies alive right now. Components connect them to GameObjects without code, and editor windows generate the typed classes for any type you need.\n\nI first used this approach in Buriti, a game jam game, and turned it into a full package over the following years. It comes as a Unity package you can install from a git URL, with a sample scene, automated tests and full documentation.',
    es: 'Noys Comms es el sistema que usamos para conectar los sistemas de los juegos de Crafted Mayhem, y ahora es de código abierto. Una moneda no necesita saber nada del puntaje, la interfaz o el sonido: lanza un evento de “moneda recolectada”, y quien lo necesite lo escucha. Las escenas y los prefabs se mantienen independientes, así que el equipo puede cambiar un sistema sin romper otro.\n\nTiene tres piezas, todas assets de tipo ScriptableObject: canales de eventos que transmiten un evento, Variables que guardan un valor compartido y avisan cuando cambia, y RuntimeSets que mantienen una lista de objetos, como los enemigos vivos en ese momento. Hay componentes que los conectan con los GameObjects sin código, y ventanas del editor que generan las clases para cualquier tipo de dato.\n\nUsé este enfoque por primera vez en Buriti, un juego de game jam, y en los años siguientes lo convertí en un paquete completo. Se distribuye como un paquete de Unity que se instala desde una URL de git, con una escena de ejemplo, pruebas automatizadas y documentación completa.',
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
        en: 'Because every connection is an asset, the team can wire systems in the Inspector, and designers can hook up a UnityEvent to a channel without code. The same assets make each system easy to test on its own.',
        es: 'Como cada conexión es un asset, el equipo puede conectar sistemas desde el Inspector, y lxs diseñadorxs pueden enganchar un UnityEvent a un canal sin código. Los mismos assets hacen que cada sistema sea fácil de probar por separado.',
      },
    },
    {
      type: 'decision',
      title: { en: 'Tools that write the code', es: 'Herramientas que escriben el código' },
      text: {
        en: 'Unity needs one concrete class per type to create assets. Instead of writing them by hand, you type a type name, like float, Vector3 or one of your own classes, and a window checks that it exists and generates the channel, Variable or set, plus their components.',
        es: 'Unity necesita una clase concreta por cada tipo para crear assets. En lugar de escribirlas a mano, escribes el nombre de un tipo, como float, Vector3 o una clase propia, y una ventana verifica que exista y genera el canal, la Variable o el set, junto con sus componentes.',
      },
    },
    {
      type: 'challenge',
      title: { en: 'Debugging what you can’t see', es: 'Depurar lo que no se ve' },
      text: {
        en: 'Decoupled systems are harder to debug, because nothing points to who is listening. So the package includes an Event Channel Monitor that lists every channel and its listeners live, Inspectors to raise events and edit values during Play, and optional logging that is compiled out of builds.',
        es: 'Los sistemas desacoplados son más difíciles de depurar, porque nada indica quién está escuchando. Por eso el paquete incluye un Event Channel Monitor que muestra cada canal y sus listeners en vivo, Inspectors para lanzar eventos y editar valores durante el Play, y un registro opcional que se elimina de las builds.',
      },
    },
    {
      type: 'result',
      title: { en: 'Safe with fast Play Mode', es: 'Compatible con el Play Mode rápido' },
      text: {
        en: 'It works with Unity’s fast Enter Play Mode, where nothing is reset between sessions: Variables return to their initial value and leftover listeners are cleared when Play stops. Automated tests cover the channels, Variables, sets, components and the code generators.',
        es: 'Funciona con el Enter Play Mode rápido de Unity, en el que nada se reinicia entre sesiones: las Variables vuelven a su valor inicial y los listeners que quedan se eliminan al detener el Play. Las pruebas automatizadas cubren los canales, las Variables, los sets, los componentes y los generadores de código.',
      },
    },
  ],
  whatIDid: [
    { en: 'The **architecture**: event channels, shared **Variables** and **RuntimeSets** as ScriptableObject assets', es: 'La **arquitectura**: canales de eventos, **Variables** compartidas y **RuntimeSets** como assets de tipo ScriptableObject' },
    { en: '**Editor tools**: windows that generate typed classes, custom Inspectors and an **Event Channel Monitor**', es: '**Herramientas de editor**: ventanas que generan clases con tipos, Inspectors personalizados y un **Event Channel Monitor**' },
    { en: '**Components** that connect GameObjects to channels, Variables and sets without code', es: '**Componentes** que conectan GameObjects con canales, Variables y sets sin código' },
    { en: '**Automated tests**, a sample scene and documentation, packaged as an installable **Unity package**', es: '**Pruebas automatizadas**, una escena de ejemplo y documentación, empaquetadas como un **paquete de Unity** instalable' },
  ],
  tech: ['Unity', 'C#', 'Unity Test Framework'], // chips, e.g. ['Unity', 'C#', 'Blender']
  credits: [
    { name: 'Ryan Hipple', role: { en: 'The approach follows his Unite Austin 2017 talk, Game Architecture with Scriptable Objects', es: 'El enfoque parte de su charla en Unite Austin 2017, Game Architecture with Scriptable Objects' }, url: 'https://www.youtube.com/watch?v=raQ3iHhE_Kk' },
  ],
};
