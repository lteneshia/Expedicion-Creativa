const EXTRA_VOCAB_CATEGORIES = {
  "✝️ Faith & God": [
    { es: "Dios", en: "God" }, { es: "Jesús", en: "Jesus" }, { es: "La Biblia", en: "The Bible" },
    { es: "La iglesia", en: "The church" }, { es: "La oración", en: "The prayer" }, { es: "Orar / Rezar", en: "To pray" },
    { es: "La fe", en: "Faith" }, { es: "El amor", en: "Love" }, { es: "La paz", en: "Peace" },
    { es: "La esperanza", en: "Hope" }, { es: "El cielo", en: "Heaven / Sky" }, { es: "El ángel", en: "The angel" },
    { es: "La cruz", en: "The cross" }, { es: "La bendición", en: "The blessing" }, { es: "La gracia", en: "Grace" },
    { es: "El perdón", en: "Forgiveness" }, { es: "Alabar / Adorar", en: "To praise / worship" }, { es: "El alma", en: "The soul" }
  ],
  "🦁 Wild Animals": [
    { es: "El oso", en: "The bear" }, { es: "El lobo", en: "The wolf" }, { es: "El tigre", en: "The tiger" },
    { es: "El elefante", en: "The elephant" }, { es: "La jirafa", en: "The giraffe" }, { es: "El mono", en: "The monkey" },
    { es: "El gorila", en: "The gorilla" }, { es: "La cebra", en: "The zebra" }, { es: "El cocodrilo", en: "The crocodile" },
    { es: "El águila", en: "The eagle" }, { es: "El búho", en: "The owl" }, { es: "El zorro", en: "The fox" },
    { es: "El ciervo / El venado", en: "The deer" }, { es: "La ballena", en: "The whale" }, { es: "El delfín", en: "The dolphin" },
    { es: "El pulpo", en: "The octopus" }, { es: "El hipopótamo", en: "The hippopotamus" }, { es: "El murciélago", en: "The bat" }
  ],
  "🐄 Farm Animals": [
    { es: "La vaca", en: "The cow" }, { es: "El cerdo", en: "The pig" }, { es: "La gallina", en: "The chicken / hen" },
    { es: "El gallo", en: "The rooster" }, { es: "La oveja", en: "The sheep" }, { es: "La cabra", en: "The goat" },
    { es: "El caballo", en: "The horse" }, { es: "El burro", en: "The donkey" }, { es: "El pato", en: "The duck" },
    { es: "El pavo", en: "The turkey" }, { es: "La granja", en: "The farm" }, { es: "El granjero", en: "The farmer" }
  ],
  "🧭 Directions & Positions": [
    { es: "La derecha / A la derecha", en: "Right / To the right" }, { es: "La izquierda / A la izquierda", en: "Left / To the left" },
    { es: "Arriba", en: "Up / Above" }, { es: "Abajo", en: "Down / Below" }, { es: "Adelante", en: "Forward / Ahead" },
    { es: "Atrás", en: "Backward / Behind" }, { es: "Norte / Sur", en: "North / South" }, { es: "Este / Oeste", en: "East / West" },
    { es: "Adentro / Dentro", en: "Inside" }, { es: "Afuera / Fuera", en: "Outside" }, { es: "Cerca / Lejos", en: "Near / Far" },
    { es: "Aquí / Allí", en: "Here / There" }, { es: "Encima de / Debajo de", en: "On top of / Under" }, { es: "Al lado de", en: "Next to" }
  ],
  "🚦 Everyday Actions & Commands": [
    { es: "¡Para! / Parar", en: "Stop! / To stop" }, { es: "¡Ve! / Ir", en: "Go! / To go" }, { es: "Esperar", en: "To wait" },
    { es: "Mirar", en: "To look / watch" }, { es: "Escuchar", en: "To listen" }, { es: "Abrir / Cerrar", en: "To open / To close" },
    { es: "Empujar / Jalar", en: "To push / To pull" }, { es: "Caminar", en: "To walk" }, { es: "Saltar", en: "To jump" },
    { es: "Sentarse / Levantarse", en: "To sit down / To stand up" }, { es: "Ayudar", en: "To help" }, { es: "Dar / Tomar", en: "To give / To take" },
    { es: "Encontrar / Perder", en: "To find / To lose" }, { es: "Construir / Romper", en: "To build / To break" }, { es: "Dormir / Despertar", en: "To sleep / To wake up" }
  ],
  "📦 Everyday Objects": [
    { es: "La llave", en: "The key" }, { es: "El teléfono / El celular", en: "The phone / cell phone" }, { es: "El reloj", en: "The clock / watch" },
    { es: "La luz / La lámpara", en: "The light / lamp" }, { es: "El dinero", en: "The money" }, { es: "La bolsa", en: "The bag" },
    { es: "La caja", en: "The box" }, { es: "El vaso / La taza", en: "The glass / cup" }, { es: "El plato", en: "The plate" },
    { es: "La cuchara / El tenedor / El cuchillo", en: "Spoon / Fork / Knife" }, { es: "La cobija / La manta", en: "The blanket" },
    { es: "La almohada", en: "The pillow" }, { es: "El espejo", en: "The mirror" }, { es: "El paraguas", en: "The umbrella" },
    { es: "La batería / La pila", en: "The battery" }, { es: "Las herramientas", en: "The tools" }, { es: "La botella", en: "The bottle" }
  ],
  "🎉 Holidays & Celebrations": [
    { es: "La Navidad", en: "Christmas" }, { es: "La Pascua", en: "Easter" }, { es: "El Día de Acción de Gracias", en: "Thanksgiving" },
    { es: "El cumpleaños", en: "Birthday" }, { es: "El Año Nuevo", en: "New Year" }, { es: "El Día de las Madres", en: "Mother's Day" },
    { es: "El Día de los Padres", en: "Father's Day" }, { es: "El Día de la Independencia", en: "Independence Day" },
    { es: "La fiesta", en: "The party" }, { es: "El regalo", en: "The gift / present" }, { es: "La celebración", en: "The celebration" },
    { es: "¡Feliz Navidad!", en: "Merry Christmas!" }, { es: "¡Feliz Cumpleaños!", en: "Happy Birthday!" }
  ]
};

Object.assign(VOCAB_CATEGORIES, EXTRA_VOCAB_CATEGORIES);
