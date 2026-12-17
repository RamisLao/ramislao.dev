/**
 * TEACHING
 * Shown as a list in this order. Clicking an entry opens the side sheet.
 *
 * Fields:
 *   id, institution, subject {en, es}, start, end (null = ongoing, leave out for one year)
 *   group       'tech' (Game development & tech) or 'other' (Other teaching, folded: people open it with a click)
 *   pitch       one sentence under the title: what this was {en, es}
 *   summary     "My role" box: what I did, 1–2 sentences, **words** turn bold {en, es}
 *   facts       small tiles: { students, format, level, where, impact } each {en, es}; empty ones are hidden
 *   (all entries share one color: the palette's accent, --accent in tokens.css)
 *   media       optional gallery, same format as in projects.js:
 *                 '/media/teaching/<id>/01.jpg'                image or GIF
 *                 '/media/teaching/<id>/clip.mp4'              looping video (plays like a GIF)
 *                 'https://www.youtube.com/watch?v=VIDEO_ID'    YouTube (Shorts too)
 *                 'https://www.instagram.com/p/POST_ID/'        Instagram post or reel
 *               Files go in public/media/teaching/<id>/ — then just write the filename,
 *               e.g. 'workshop.jpg'. Leave media out for no gallery.
 *   description paragraph(s) about the course / role
 *   topics      list: what you taught
 *   highlights  list: achievements, numbers, memorable moments
 *   links       buttons under the gallery (optional; entries without a url or project are skipped).
 *               { project: 'luna', label: {…} } opens that project's sheet instead of a website:
 *                 [{ label: { en: 'Instagram', es: 'Instagram' }, url: 'https://…' }]
 *   collaborators  people you did it with (optional) → "Collaborators / Colaboradorxs":
 *                 [{ name: 'Ana López', role: { en: 'Co-facilitator', es: 'Cofacilitación' }, url: 'https://…' }]
 *                 role and url are optional; with a url, the name becomes a link.
 */

export const teaching = [
  {
    id: 'vfs',
    group: 'tech',
    institution: 'Vancouver Film School',
    subject: { en: 'Game development and ethical AI', es: 'Desarrollo de videojuegos e IA ética' },
    start: 2024,
    end: 2025,
    pitch: {
      en: 'Talks and hands-on classes at universities, as an academic ambassador for Vancouver Film School’s Game Design program.',
      es: 'Conferencias y clases prácticas en universidades, como embajadorx académicx del programa de Diseño de Videojuegos de Vancouver Film School.',
    },
    summary: {
      en: 'I gave two talks on the **myths of generative AI** to audiences of hundreds, and taught hands-on classes where students built a **2D platformer** and learned the tricks behind **game feel**.',
      es: 'Di dos conferencias sobre los **mitos de la IA generativa** ante cientos de personas, e impartí clases prácticas en las que lxs estudiantes construyeron un **juego de plataformas 2D** y aprendieron los trucos detrás del **game feel**.',
    },
    facts: {
      students: { en: 'Hundreds per talk', es: 'Cientos por conferencia' },
      format: { en: 'Talks and hands-on classes · In person', es: 'Conferencias y clases prácticas · Presencial' },
      where: { en: 'Medellín, Colombia · Monterrey, Mexico', es: 'Medellín, Colombia · Monterrey, México' },
    },
    media: [
      { src: 'medellin_1.jpeg', caption: { en: 'My talk at UPB’s Saberes summer school, “Humanidad Aumentada” (Augmented Humanity), in Medellín', es: 'Mi conferencia en la Escuela de Verano Saberes UPB, “Humanidad Aumentada”, en Medellín' } },
      { src: 'medellin_2.jpeg', caption: { en: 'On stage, with my introduction on the big screen', es: 'En el escenario, con mi presentación en la pantalla' } },
      { src: 'medellin_3.jpeg', caption: { en: 'A hands-on workshop in a classroom, with code on screen', es: 'Un taller práctico en un aula, con código en la pantalla' } },
      { src: 'medellin_4.jpeg', caption: { en: 'The audience at the talk', es: 'El público de la conferencia' } },
      { src: 'medellin_5.jpeg', caption: { en: 'A conversation on stage after the talk', es: 'Una conversación en el escenario después de la conferencia' } },
    ],
    description: {
      en: 'As an academic ambassador for Vancouver Film School, I gave talks and classes to promote the school and invite more people to enroll in its Game Design program.\n\nAt Universidad Pontificia Bolivariana (UPB), in Medellín, I gave a talk on the myths of generative AI, and a class where we built a 2D platformer together. At Tecnológico de Monterrey, in Monterrey, I gave the same talk, and a class on game feel: the same space shooter, built once plain and once with the practices and shortcuts that make a game feel great to play.',
      es: 'Como embajadorx académicx de Vancouver Film School, impartí conferencias y clases para dar a conocer la escuela e invitar a más personas a inscribirse en su programa de Diseño de Videojuegos.\n\nEn la Universidad Pontificia Bolivariana (UPB), en Medellín, di una conferencia sobre los mitos de la IA generativa y una clase en la que creamos juntxs un juego de plataformas 2D. En el Tecnológico de Monterrey, en Monterrey, di la misma conferencia y una clase de game feel: el mismo juego de naves, hecho una vez sin adornos y otra con las prácticas y atajos que hacen que un videojuego se sienta genial al jugarlo.',
    },
    topics: [
      { en: 'Myths of generative AI', es: 'Mitos de la IA generativa' },
      { en: '2D platformers', es: 'Juegos de plataformas 2D' },
      { en: 'Game feel', es: 'Game feel' },
    ],
    highlights: [
      {
        en: 'The talks took place on very large stages, in front of hundreds of people. Traveling to Medellín and connecting with students there who want to make games was very rewarding.',
        es: 'Las conferencias fueron en escenarios muy grandes, frente a cientos de personas. Fue muy satisfactorio viajar a Medellín y conectar allá con estudiantes que quieren desarrollar videojuegos.',
      },
    ],
    links: [
      { label: { en: 'VFS website', es: 'Sitio de VFS' }, url: 'https://vfs.edu/' },
      { project: 'luna', label: { en: 'Luna, my final project at VFS', es: 'Luna, mi proyecto final en VFS' } },
    ],
  },
  {
    id: 'sae',
    group: 'tech',
    institution: 'SAE Institute',
    subject: { en: 'Game development', es: 'Desarrollo de videojuegos' },
    start: 2022,
    pitch: {
      en: 'Three game development courses I designed and taught for students in the last two trimesters of their bachelor’s degree.',
      es: 'Tres asignaturas de desarrollo de videojuegos que diseñé e impartí a estudiantes de los dos últimos trimestres de su licenciatura.',
    },
    summary: {
      en: 'I designed the **curricula** and **materials** and taught **AI for games**, **technical art in Unity** and **engine programming in C++**, building a working example of each topic in class.',
      es: 'Diseñé los **planes de estudio** y los **materiales**, e impartí **IA para videojuegos**, **arte técnico en Unity** y **programación de motores en C++**, construyendo en clase un ejemplo funcional de cada tema.',
    },
    facts: {
      students: { en: 'About 10 per course, over 3 trimesters', es: 'Unas 10 personas por curso, durante 3 trimestres' },
      format: { en: '3 university courses · In person', es: '3 asignaturas universitarias · Presencial' },
      level: { en: 'Bachelor’s degree, final two trimesters', es: 'Licenciatura, dos últimos trimestres' },
    },
    media: [
      { src: 'water_shader.jpg', caption: { en: 'Technical art in Unity: a water shader', es: 'Arte técnico en Unity: un shader de agua' } },
      { src: 'ml_agents.jpg', caption: { en: 'AI for games: agents learning through reinforcement learning with ML-Agents', es: 'IA para videojuegos: agentes que aprenden con reinforcement learning usando ML-Agents' } },
      { src: 'dungeon_generation.jpg', caption: { en: 'AI for games: procedural dungeons with cellular automata', es: 'IA para videojuegos: calabozos procedurales con autómatas celulares' } },
      { src: 'outline_shader.jpg', caption: { en: 'Technical art in Unity: an outline shader', es: 'Arte técnico en Unity: un shader de contorno' } },
      { src: 'opengl.jpg', caption: { en: 'Game engine programming in C++: 3D rendering with OpenGL', es: 'Programación de motores en C++: render 3D con OpenGL' } },
    ],
    description: {
      en: 'I designed the curricula, created the materials and content, and taught 3 university courses in SAE Institute’s Game Design and Programming department.\n\nFor each topic, I built a working example in class, and then my students built their own. The pictures above are my examples.',
      es: 'Diseñé los planes de estudio, elaboré los materiales y contenidos, e impartí 3 asignaturas universitarias en el departamento de Diseño y Programación de Videojuegos de SAE Institute.\n\nPara cada tema construí un ejemplo funcional en clase, y después mis estudiantes construyeron el suyo. Las imágenes de arriba son mis ejemplos.',
    },
    topics: [
      { en: 'AI for games', es: 'Inteligencia artificial para videojuegos' },
      { en: 'Technical art in Unity', es: 'Arte técnico en Unity' },
      { en: 'Game engine programming in C++', es: 'Programación de motores de videojuegos en C++' },
    ],
    links: [
      { label: { en: 'SAE website', es: 'Sitio de SAE' }, url: 'https://mexico.sae.edu/' },
    ],
  },
  {
    id: 'bedu',
    group: 'tech',
    institution: 'BEDU',
    subject: { en: 'Data Science and Machine Learning', es: 'Ciencia de datos y machine learning' },
    start: 2020,
    end: 2025,
    pitch: {
      en: 'Live online bootcamps in data science and machine learning, where people of all ages trained for jobs in tech.',
      es: 'Bootcamps en vivo y en línea de ciencia de datos y machine learning, donde personas de todas las edades se preparaban para trabajar en tecnología.',
    },
    summary: {
      en: 'I taught **data analysis with Python**, **machine learning** and **ethical AI** in 10-week courses, and designed the **materials**, **hands-on projects** and **assessments** for all of them.',
      es: 'Impartí **análisis de datos con Python**, **machine learning** e **IA ética** en cursos de 10 semanas, y diseñé los **materiales**, los **proyectos prácticos** y las **evaluaciones** de todos ellos.',
    },
    facts: {
      students: { en: '1,000+ over 5 years', es: 'Más de 1000 en 5 años' },
      format: { en: 'Live online bootcamps · 10-week courses', es: 'Bootcamps en vivo en línea · Cursos de 10 semanas' },
      impact: { en: 'Many students got jobs or promotions in the field', es: 'Muchxs estudiantes consiguieron trabajo o un ascenso en el área' },
    },
    description: {
      en: 'For 5 years I taught online courses on cutting-edge tech topics, for people of all ages who wanted to keep up with the most relevant subjects of the moment. I designed the teaching materials, activities, hands-on projects and assessments for all of my courses, aligned with the real needs of the tech industry.',
      es: 'Durante 5 años impartí cursos en línea sobre temas de vanguardia en tecnología, para personas de todas las edades que querían actualizarse en los temas más relevantes del momento. Diseñé el material didáctico, las actividades, los proyectos prácticos y las evaluaciones de todos mis cursos, alineados con las necesidades reales de la industria tecnológica.',
    },
    topics: [
      { en: 'Data analysis with Python', es: 'Análisis de datos con Python' },
      { en: 'Data processing with Python', es: 'Procesamiento de datos con Python' },
      { en: 'Machine learning', es: 'Machine learning' },
      { en: 'Ethical AI', es: 'Inteligencia artificial ética' },
    ],
    highlights: [
      {
        en: 'Over those 5 years I taught more than 1,000 people. Many of them went on to land jobs in those fields, or to earn a promotion, after finishing the programs. It was deeply rewarding to meet so many people along the way and support their professional growth.',
        es: 'En esos 5 años di clases a más de 1000 personas. Muchas de ellas, al terminar los programas, consiguieron trabajo en esas áreas o lograron un ascenso. Me dio mucha satisfacción conocer a tantas personas en ese proceso y acompañarlas en su crecimiento profesional.',
      },
    ],
    links: [
      { label: { en: 'BEDU website', es: 'Sitio de BEDU' }, url: 'https://bedu.org/' },
    ],
  },
  {
    id: 'nectoma',
    group: 'other',
    institution: 'Nectoma',
    subject: { en: 'Interpersonal skills', es: 'Habilidades interpersonales' },
    start: 2022,
    end: null,
    pitch: {
      en: 'Workshops and gatherings that help adults build social skills and networks of care, from consent to conflict resolution.',
      es: 'Talleres y encuentros que ayudan a personas adultas a desarrollar habilidades sociales y redes afectivas, del consentimiento a la resolución de conflictos.',
    },
    summary: {
      en: 'With Dinorah Ponce, I design and lead **workshops** on **consent**, **nonviolent communication** and **conflict resolution**, and host our **Fiestas de Apapachos** (cuddle parties) and **Incubadoras de Amiguis** (friendship incubators). I also shoot and edit **short videos** that teach social skills through acted scenes and games.',
      es: 'Junto con Dinorah Ponce, diseño e imparto **talleres** sobre **consentimiento**, **comunicación no violenta** y **resolución de conflictos**, y organizo nuestras **Fiestas de Apapachos** e **Incubadoras de Amiguis**. También grabo y edito **videos cortos** que enseñan habilidades sociales con escenas actuadas y juegos.',
    },
    facts: {
      students: { en: '15–30 per event', es: 'De 15 a 30 por evento' },
      format: { en: 'Workshops and gatherings in person · Online community', es: 'Talleres y encuentros presenciales · Comunidad en línea' },
      where: { en: 'Mexico City', es: 'Ciudad de México' },
      impact: { en: '1,000+ people at 100+ events · 500-member online community', es: 'Más de 1000 personas en más de 100 eventos · Comunidad en línea de 500 miembrxs' },
    },
    media: [
      { src: 'foto_1.jpg', caption: { en: 'A picnic with members of Comunidad Tierna, our online WhatsApp community', es: 'Picnic con miembrxs de Comunidad Tierna, nuestra comunidad en línea de WhatsApp' } },
      { src: 'foto_2.jpg', caption: { en: '“Una vida sabrosa”, an improv and play workshop, 2025', es: '“Una vida sabrosa”, taller de improvisación y juego, 2025' } },
      { src: 'foto_3.jpg', caption: { en: '“Co-creating a Culture of Consent” workshop, 2026', es: 'Taller “Cocreando una cultura del consentimiento”, 2026' } },
      { src: 'foto_4.jpg', caption: { en: '“Affection and Care Beyond the Couple” workshop, at the Encuentro de Poliamor y otras Diversidades Relacionales, 2025', es: 'Taller “Apapachos y cuidados más allá de la pareja”, en el Encuentro de Poliamor y otras Diversidades Relacionales, 2025' } },
      { src: 'foto_5.jpg', caption: { en: '“Conectando sabroso”, an improv and play workshop, 2025', es: '“Conectando sabroso”, taller de improvisación y juego, 2025' } },
      { src: 'foto_6.jpg', caption: { en: '“Diversifying Our Bonds” workshop, at the Encuentro de Poliamor y otras Diversidades Relacionales, 2024', es: 'Taller “Diversificar nuestros vínculos”, en el Encuentro de Poliamor y otras Diversidades Relacionales, 2024' } },
      { src: 'foto_7.jpg', caption: { en: 'Incubadora de Amiguis (friendship incubator), “Saberes Intergeneracionales” edition, 2026', es: 'Incubadora de Amiguis, emisión “Saberes Intergeneracionales”, 2026' } },
      // These three live in the (hidden) Nectoma project's folder
      { src: '/media/projects/nectoma-community/si_o_no.mp4', caption: { en: 'Video: a game of “Is it a yes or a no?”, where each polite answer freezes and reveals what the person meant', es: 'Video: un juego de “¿Es un sí o es un no?”, donde cada respuesta amable se congela y revela lo que la persona quería decir' } },
      { src: '/media/projects/nectoma-community/no_asertivas.mp4', caption: { en: 'Video: three non-assertive requests, paused and labeled to show what goes wrong in each one', es: 'Video: tres peticiones no asertivas, pausadas y señaladas para mostrar qué falla en cada una' } },
      { src: '/media/projects/nectoma-community/asertivas.mp4', caption: { en: 'Video: two assertive requests, asking for the listening you need and asking for clarity or space', es: 'Video: dos peticiones asertivas, pedir la escucha que necesitas y pedir claridad o espacio' } },
    ],
    description: {
      en: 'Nectoma is a project that aims to build social skills so people can create and sustain their networks of care. We run workshops and experiences on topics such as consent, nonviolent communication, self-awareness, agreements and conflict resolution.\n\nWe organize Fiestas de Apapachos (cuddle parties): spaces where people can explore non-sexual physical touch grounded in respect and consent. It’s an experience that can help ease the sense of isolation so many people feel today, and a way to practice consent tools and meet new people.\n\nWe also host Incubadoras de Amiguis (friendship incubators), spaces where adults can meet new people and relearn how to connect with others through tenderness, play and consent.\n\nOn top of that, we run a wide range of workshops, such as “Co-creating a Culture of Consent”, “Affection and Care Beyond the Couple”, “The Art of Self-Love”, “Diversifying Our Bonds” and many more.\n\nBetween events, people keep practicing in Comunidad Tierna, our online community on WhatsApp, which Dinorah and I moderate. Members propose activities, ask for advice and use the tools we share, and four more people run online spaces there, like a monthly Reading Circle and a Meditation Circle every two weeks.',
      es: 'Nectoma es un proyecto que busca cultivar habilidades sociales para que las personas puedan construir y sostener sus redes afectivas. Hacemos talleres y experiencias sobre temas como el consentimiento, la comunicación no violenta, el autoconocimiento, los acuerdos y la resolución de conflictos.\n\nOrganizamos Fiestas de Apapachos, espacios en los que las personas pueden explorar el contacto físico no sexual desde el respeto y el consentimiento. Es una experiencia que puede ayudar a aliviar la sensación de aislamiento que muchas personas viven hoy en día, y también una forma de practicar herramientas de consentimiento y conocer gente nueva.\n\nTambién organizamos Incubadoras de Amiguis, espacios en los que las personas adultas pueden conocer gente nueva y reaprender a conectar con otrxs desde la ternura, el juego y el consentimiento.\n\nAdemás, impartimos una gran variedad de talleres, como “Cocreando una cultura del consentimiento”, “Apapachos y cuidados más allá de la pareja”, “El arte del amor propio”, “Diversificar nuestros vínculos” y muchos más.\n\nEntre eventos, las personas siguen practicando en Comunidad Tierna, nuestra comunidad en línea de WhatsApp, que Dinorah y yo moderamos. Lxs miembrxs proponen actividades, piden consejos y usan las herramientas que compartimos, y cuatro personas más llevan espacios virtuales, como un Círculo de Lectura mensual y un Círculo de Meditación quincenal.',
    },
    topics: [
      { en: 'Consent and consensus', es: 'Consentimiento y consenso' },
      { en: 'Agreements and boundaries', es: 'Acuerdos y límites' },
      { en: 'Conflict resolution', es: 'Resolución de conflictos' },
      { en: 'Nonviolent communication', es: 'Comunicación no violenta' },
      { en: 'Assertive requests', es: 'Peticiones asertivas' },
      { en: 'Self-care and collective care', es: 'Autocuidado y cuidados colectivos' },
    ],
    highlights: [
      {
        en: 'Our short videos take one social tool at a time and act it out in everyday scenes, like coffee with a friend. Some are games: in “Is it a yes or a no?”, each polite answer freezes and reveals what the person really meant.',
        es: 'Nuestros videos cortos toman una herramienta social a la vez y la actúan en escenas cotidianas, como un café con una amistad. Algunos son juegos: en “¿Es un sí o es un no?”, cada respuesta amable se congela y revela lo que la persona quería decir en realidad.',
      },
      {
        en: 'We’ve built a rich and beautiful community that has been with us throughout these 4 years. We haven’t only watched its members build networks of care among themselves; we’ve also made friendships we treasure with some of the people we’ve met through this project.',
        es: 'Hemos construido una comunidad muy rica y muy bella que nos ha acompañado a lo largo de estos 4 años. No solo hemos visto a sus miembrxs construir redes afectivas entre sí: nosotrxs también hemos hecho amistades que atesoramos con algunas de las personas que conocimos en este proyecto.',
      },
    ],
    links: [
      { label: { en: 'Nectoma on Instagram', es: 'Nectoma en Instagram' }, url: 'https://www.instagram.com/nectoma/' },
    ],
    collaborators: [
      { name: 'Dinorah', role: { en: 'Co-founder, facilitator, workshop leader', es: 'Cofundadora, facilitadora, tallerista' } },
      { name: 'Dan', role: { en: 'Reading circle facilitation', es: 'Facilitación del círculo de lectura' } },
      { name: 'Paula', role: { en: 'Meditation circle facilitation', es: 'Facilitación del círculo de meditación' } },
      { name: 'Ivette', role: { en: 'Meditation circle facilitation', es: 'Facilitación del círculo de meditación' } },
      { name: 'Vero', role: { en: 'Meditation circle facilitation', es: 'Facilitación del círculo de meditación' } },
    ],
  },
  {
    id: 'the-crew',
    group: 'other',
    institution: 'The Crew',
    subject: { en: 'English', es: 'Inglés' },
    start: 2014,
    end: 2016,
    pitch: {
      en: 'Online English classes for business professionals, focused on conversation and business vocabulary.',
      es: 'Clases de inglés en línea para personas del mundo de los negocios, enfocadas en la conversación y el vocabulario de negocios.',
    },
    summary: {
      en: 'I taught **business English** online, helping professionals hold **conversations** and use the **vocabulary** of business and entrepreneurship with confidence.',
      es: 'Impartí **inglés para negocios** en línea, ayudando a profesionales a sostener **conversaciones** y a usar con confianza el **vocabulario** de negocios y emprendimiento.',
    },
    facts: {
      format: { en: 'One-on-one online classes', es: 'Clases individuales en línea' },
    },
    description: {
      en: 'I taught online English classes to business professionals, focusing on conversation and on business and entrepreneurship vocabulary.',
      es: 'Impartí clases de inglés en línea a personas del mundo de los negocios, con énfasis en la conversación y en el vocabulario de negocios y emprendimiento.',
    },
    topics: [
      { en: 'Business English', es: 'Inglés para negocios' },
      { en: 'Conversation', es: 'Conversación' },
      { en: 'Entrepreneurship vocabulary', es: 'Vocabulario de emprendimiento' },
    ],
    links: [
      { label: { en: '', es: '' }, url: '' },
    ],
  },
  {
    id: 'colegio-suizo',
    group: 'other',
    institution: 'Colegio Suizo de México',
    subject: { en: 'Musical direction for theater', es: 'Dirección musical para teatro' },
    start: 2010,
    end: 2013,
    pitch: {
      en: 'Musical direction for three school theater productions: “Play It Again, Sam”, “Cats” and “Chicago”.',
      es: 'Dirección musical de tres montajes de teatro escolar: “Play It Again, Sam”, “Cats” y “Chicago”.',
    },
    summary: {
      en: 'I wrote the **musical arrangements**, directed the **ensemble** and played **piano** and **guitar** in every performance. In rehearsals, I **accompanied the singers** on piano while their acting and voice coach worked with them.',
      es: 'Hice los **arreglos musicales**, dirigí el **ensamble** y toqué el **piano** y la **guitarra** en cada función. En los ensayos, **acompañé al piano** a quienes cantaban mientras su coach de actuación y voz trabajaba con ellxs.',
    },
    facts: {
      level: { en: 'Students aged 15 to 19', es: 'Estudiantes de 15 a 19 años' },
      format: { en: '3 musical theater productions', es: '3 montajes de teatro musical' },
      impact: { en: 'Full houses at every performance', es: 'Llenos en todas las funciones' },
    },
    media: [
      { src: 'chicago.jpg', caption: { en: 'The band for “Chicago”', es: 'La banda de “Chicago”' } },
      { src: 'chicago_dressing_rooms.jpg', caption: { en: 'In the dressing rooms during “Chicago”', es: 'En los camerinos durante “Chicago”' } },
      { src: 'cats.jpg', caption: { en: 'The whole band for “Cats”', es: 'La banda completa de “Cats”' } },
      { src: 'cats_2.jpg', caption: { en: 'The band with some of the students in the cast of “Cats”', es: 'La banda con algunxs de lxs estudiantes del elenco de “Cats”' } },
      { src: 'cats_playing.jpg', caption: { en: 'On stage in “Cats”', es: 'En el escenario de “Cats”' } },
      { src: 'cats_rehearsal_plaza_condesa.jpg', caption: { en: 'Rehearsing “Cats” at Plaza Condesa', es: 'Ensayo de “Cats” en Plaza Condesa' } },
      { src: 'play_it_again_sam_2.jpg', caption: { en: 'The band playing live in “Play It Again, Sam”', es: 'La banda tocando en vivo en “Play It Again, Sam”' } },
      { src: 'play_it_again_sam.jpg', caption: { en: 'Me on guitar, playing with one of the singers in “Play It Again, Sam”', es: 'Yo en la guitarra, tocando con una de las personas que cantaban en “Play It Again, Sam”' } },
      { src: 'play_it_again_sam_rehearsal.jpg', caption: { en: 'Rehearsing “Play It Again, Sam”', es: 'Ensayo de “Play It Again, Sam”' } },
    ],
    description: {
      en: 'I was in charge of the music for 3 musical theater productions: “Play It Again, Sam”, “Cats” and “Chicago”. I wrote the musical arrangements, directed the ensemble and performed on piano and guitar. The cast were students aged 15 to 19, and in rehearsals I accompanied them on piano while their acting and voice coach taught them.',
      es: 'Estuve a cargo de la parte musical de 3 montajes de teatro musical: “Play It Again, Sam”, “Cats” y “Chicago”. Hice los arreglos musicales, dirigí el ensamble y toqué el piano y la guitarra. El elenco eran estudiantes de 15 a 19 años, y en los ensayos lxs acompañé al piano mientras su coach de actuación y voz les daba clase.',
    },
    topics: [
      { en: 'Musical arrangement', es: 'Arreglo musical' },
      { en: 'Ensemble direction', es: 'Dirección de ensamble' },
      { en: 'Performance', es: 'Interpretación' },
      { en: 'Piano accompaniment in rehearsals', es: 'Acompañamiento al piano en ensayos' },
    ],
    highlights: [
      {
        en: 'All 3 productions I worked on played to full houses at every performance, across long runs.',
        es: 'Las 3 obras en las que participé llenaron la sala en todas sus funciones, a lo largo de temporadas largas.',
      },
    ],
    links: [
      { label: 'Colegio Suizo de México', url: 'https://csm.edu.mx/' },
    ],
  },
  {
    id: 'hacemos-musica',
    group: 'other',
    institution: 'Hacemos Música',
    subject: { en: 'Music', es: 'Música' },
    start: 2006,
    end: 2010,
    pitch: {
      en: 'Music lessons for children and teenagers at a music school: instruments, early music education and ensemble.',
      es: 'Clases de música para niñxs y adolescentes en una escuela de música: instrumentos, iniciación musical y ensamble.',
    },
    summary: {
      en: 'I taught individual **bass**, **guitar** and **piano** lessons, group classes in **early music education** and **ensemble**, and helped produce the school’s **annual concerts**.',
      es: 'Di clases individuales de **bajo**, **guitarra** y **piano**, clases grupales de **iniciación musical** y **ensamble**, y participé en la producción de los **conciertos anuales** de la escuela.',
    },
    facts: {
      format: { en: 'Individual instrument lessons · Group classes', es: 'Clases individuales de instrumento · Clases grupales' },
      level: { en: 'Ages 3 to 18', es: 'De 3 a 18 años' },
    },
    description: {
      en: 'I taught bass, guitar, piano, early music education and ensemble to children and teenagers aged 3 to 18. I also helped produce the school’s annual concerts.',
      es: 'Di clases de bajo, guitarra, piano, iniciación musical y ensamble a niñxs y adolescentes de 3 a 18 años. También participé en la producción de los conciertos anuales de la escuela.',
    },
    topics: [
      { en: 'Instrument lessons', es: 'Clases de instrumento' },
      { en: 'Early music education', es: 'Iniciación musical' },
      { en: 'Ensemble', es: 'Ensamble' },
    ],
    links: [
      { label: { en: '', es: '' }, url: '' },
    ],
  },
];
