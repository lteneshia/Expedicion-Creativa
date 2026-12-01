const LEVELS_MORE = [
  {
    id: 6, title: "Nivel 6: Verbos de Acción (Core Action Verbs)", badge: "Director de Acción",
    words: [
      { es: "Explorar", en: "To explore", hint: "Searching new territory" },
      { es: "Descubrir", en: "To discover", hint: "Finding something hidden" },
      { es: "Buscar / Encontrar", en: "To search / To find", hint: "Looking for clues" },
      { es: "Escribir / Leer", en: "To write / To read", hint: "Books and scripts" },
      { es: "Crear / Construir", en: "To create / To build", hint: "Making inventions or art" },
      { es: "Observar / Mirar", en: "To observe / To look at", hint: "Studying details" },
      { es: "Escuchar / Hablar", en: "To listen / To speak", hint: "Communication" },
      { es: "Correr / Caminar", en: "To run / To walk", hint: "Moving on foot" },
      { es: "Saltar / Nadar", en: "To jump / To swim", hint: "Active movement" },
      { es: "Abrir / Cerrar", en: "To open / To close", hint: "Doors, books, boxes" },
      { es: "Ayudar / Compartir", en: "To help / To share", hint: "Teamwork" },
      { es: "Pensar / Aprender", en: "To think / To learn", hint: "Using your brain" },
      { es: "Jugar / Ganar", en: "To play / To win", hint: "Games and sports" },
      { es: "Comer / Beber", en: "To eat / To drink", hint: "Food and water" }
    ]
  },
  {
    id: 7, title: "Nivel 7: Formas de Verbos (Conjugations)", badge: "Maestro de Verbos",
    words: [
      { es: "Yo escribo / Tú escribes", en: "I write / You write", hint: "-IR verb: -o (Yo), -es (Tú)" },
      { es: "Él escribe / Nosotros escribimos", en: "He writes / We write", hint: "-e (Él), -imos (Nosotros)" },
      { es: "Yo exploro / Tú exploras", en: "I explore / You explore", hint: "-AR verb: -o (Yo), -as (Tú)" },
      { es: "Ella explora / Ellos exploran", en: "She explores / They explore", hint: "-a (Ella), -an (Ellos)" },
      { es: "Yo como / Tú comes", en: "I eat / You eat", hint: "-ER verb: -o (Yo), -es (Tú)" },
      { es: "Él come / Nosotros comemos", en: "He eats / We eat", hint: "-e (Él), -emos (Nosotros)" },
      { es: "Yo corro / Ellos corren", en: "I run / They run", hint: "Singular -o vs Plural -en" },
      { es: "Yo descubro / Ella descubre", en: "I discover / She discovers", hint: "Present tense" },
      { es: "Yo escribí (Past)", en: "I wrote (Past Tense)", hint: "Completed action (-í)" },
      { es: "Él descubrió (Past)", en: "He discovered (Past Tense)", hint: "Completed action (-ió)" },
      { es: "Nosotros exploramos (Past)", en: "We explored (Past Tense)", hint: "Completed action (-amos)" },
      { es: "Yo voy a crear (Future)", en: "I am going to create", hint: "Easy future with 'Voy a'" },
      { es: "Yo escribiré (Future)", en: "I will write (Future Tense)", hint: "True future ending (-é)" },
      { es: "Ellos descubrirán (Future)", en: "They will discover (Future)", hint: "True future ending (-án)" }
    ]
  },
  {
    id: 8, title: "Nivel 8: Verbos Esenciales (Have, Go, Be, Want)", badge: "Guionista Bilingüe",
    words: [
      { es: "Yo tengo / Tú tienes", en: "I have / You have", hint: "From 'Tener' (to have)" },
      { es: "Él tiene / Nosotros tenemos", en: "He has / We have", hint: "From 'Tener'" },
      { es: "Yo voy / Tú vas", en: "I go / You go", hint: "From 'Ir' (to go)" },
      { es: "Ella va / Nosotros vamos", en: "She goes / We go", hint: "From 'Ir'" },
      { es: "Yo soy / Tú eres / Él es", en: "I am / You are / He is (Identity)", hint: "SER = permanent traits/jobs" },
      { es: "Nosotros somos / Ellos son", en: "We are / They are (Identity)", hint: "SER plural forms" },
      { es: "Yo estoy / Tú estás / Él está", en: "I am / You are / He is (Location/Mood)", hint: "ESTAR = location & feelings" },
      { es: "Nosotros estamos / Ellos están", en: "We are / They are (Location/Mood)", hint: "ESTAR plural forms" },
      { es: "Yo quiero / Él quiere", en: "I want / He wants", hint: "From 'Querer' (to want)" },
      { es: "Yo puedo / Él puede", en: "I can / He can", hint: "From 'Poder' (can / able to)" },
      { es: "Yo necesito / Él necesita", en: "I need / He needs", hint: "From 'Necesitar'" },
      { es: "Yo veo / Él ve", en: "I see / He sees", hint: "From 'Ver' (to see)" },
      { es: "Yo sé / Yo conozco", en: "I know (a fact) / I know (a person/place)", hint: "Saber vs Conocer" },
      { es: "Hay / Había / Habrá", en: "There is / There was / There will be", hint: "Essential storytelling words!" }
    ]
  },
  {
    id: 9, title: "Nivel 9: Ciencia, Tecnología y STEM", badge: "Ingeniero STEM",
    words: [
      { es: "La ciencia / El científico", en: "Science / The scientist", hint: "Scientific study" },
      { es: "El laboratorio / El experimento", en: "The laboratory / The experiment", hint: "Testing ideas" },
      { es: "El microscopio / El telescopio", en: "The microscope / The telescope", hint: "Viewing tiny & distant things" },
      { es: "La energía / La electricidad", en: "Energy / Electricity", hint: "Power sources" },
      { es: "El imán / La gravedad", en: "The magnet / Gravity", hint: "Physics forces" },
      { es: "El átomo / La molécula", en: "The atom / The molecule", hint: "Chemistry building blocks" },
      { es: "La computadora / El código", en: "The computer / The code", hint: "Programming & tech" },
      { es: "El robot / La máquina", en: "The robot / The machine", hint: "Robotics & engineering" },
      { es: "El espacio / El planeta", en: "Space / The planet", hint: "Astronomy" },
      { es: "El cohete / El astronauta", en: "The rocket / The astronaut", hint: "Space exploration" },
      { es: "La hipótesis / La prueba", en: "The hypothesis / The evidence", hint: "Scientific method" },
      { es: "Los datos / El resultado", en: "The data / The result", hint: "Research findings" },
      { es: "La invención / El diseño", en: "The invention / The design", hint: "Engineering process" },
      { es: "El futuro / La tecnología", en: "The future / Technology", hint: "Innovation" }
    ]
  },
  {
    id: 10, title: "Nivel 10: Cine, Libros y Narrativa (Story & Film)", badge: "Director Supremo",
    words: [
      { es: "La película / El cine", en: "The movie / The cinema", hint: "Film production" },
      { es: "El guión / El guionista", en: "The script / The screenwriter", hint: "Writing dialogue" },
      { es: "La escena / El acto", en: "The scene / The act", hint: "Story structure" },
      { es: "El director / La directora", en: "The director", hint: "Leader of the film set" },
      { es: "El actor / La actriz", en: "The actor / The actress", hint: "Cast members" },
      { es: "El personaje / El protagonista", en: "The character / The main hero", hint: "Who the story follows" },
      { es: "El villano / El monstruo", en: "The villain / The monster", hint: "The antagonist" },
      { es: "La cámara / El sonido", en: "The camera / The sound", hint: "Filming equipment" },
      { es: "La historia / El capítulo", en: "The story / The chapter", hint: "Book structure" },
      { es: "El misterio / La aventura", en: "The mystery / The adventure", hint: "Story genres" },
      { es: "La ciencia ficción / La fantasía", en: "Sci-fi / Fantasy", hint: "Imaginative genres" },
      { es: "El principio / El final", en: "The beginning / The ending", hint: "Plot points" },
      { es: "El diálogo / La voz", en: "The dialogue / The voice", hint: "Spoken lines" },
      { es: "¡Luces, cámara, acción!", en: "Lights, camera, action!", hint: "Classic director cue!" }
    ]
  }
];

LEVELS.push(...LEVELS_MORE);
