const VERB_CHARTS = [
  {
    title: "1. How Spanish Pronouns & Verb Endings Work",
    rule: "Basic Spanish verbs end in -AR, -ER, or -IR. Drop that ending and add a new one based on WHO is doing the action!",
    rows: [
      ["Yo (I)", "Used when talking about yourself"],
      ["Tú (You - casual)", "Used with friends, siblings, or kids"],
      ["Él / Ella / Usted (He / She / You formal)", "Used for one person or respectful adult"],
      ["Nosotros / Nosotras (We)", "Used for yourself + others"],
      ["Vosotros / Vosotras (You all - Spain)", "Used for a group in Spain"],
      ["Ellos / Ellas / Ustedes (They / You all)", "Used for groups of people or things"]
    ]
  },
  {
    title: "2. IR — To Go (Present Tense)",
    rule: "Irregular verb used for places you go or future plans ('Voy a + verb' = I am going to...).",
    rows: [
      ["Yo voy", "I go — Yo voy a la escuela. (I go to school.)"],
      ["Tú vas", "You go — Tú vas al parque. (You go to the park.)"],
      ["Usted / Él / Ella va", "He/She goes — Ella va al cine. (She goes to the movie theater.)"],
      ["Nosotros / Nosotras vamos", "We go — Nosotros vamos a patinar. (We go skating.)"],
      ["Vosotros / Vosotras vais", "You all go (Spain) — Vosotros vais a casa."],
      ["Ustedes / Ellos / Ellas van", "They/You all go — Ellos van al gimnasio. (They go to the gym.)"]
    ]
  },
  {
    title: "3. COMER — To Eat (Present Tense -ER Pattern)",
    rule: "Drop -ER to get 'COM-', then add: -o, -es, -e, -emos, -éis, -en.",
    rows: [
      ["Yo como", "I eat — Yo como una hamburguesa. (I eat a hamburger.)"],
      ["Tú comes", "You eat — Tú comes el desayuno. (You eat breakfast.)"],
      ["Usted / Él / Ella come", "He/She eats — Él come queso. (He eats cheese.)"],
      ["Nosotros / Nosotras comemos", "We eat — Nosotros comemos el almuerzo."],
      ["Vosotros / Vosotras coméis", "You all eat (Spain) — Vosotros coméis fruta."],
      ["Ustedes / Ellos / Ellas comen", "They eat — Ellos comen la cena. (They eat dinner.)"]
    ]
  }
];

const VOCAB_CATEGORIES = {
  "🧍 Parts of the Body": [
    { es: "La cabeza", en: "The head" }, { es: "El cerebro", en: "The brain" }, { es: "El pelo / El cabello", en: "The hair" },
    { es: "La cara", en: "The face" }, { es: "Los ojos", en: "The eyes" }, { es: "La nariz", en: "The nose" },
    { es: "La boca", en: "The mouth" }, { es: "Los labios", en: "The lips" }, { es: "Los dientes", en: "The teeth" },
    { es: "La lengua", en: "The tongue" }, { es: "Las orejas", en: "The ears" }, { es: "El cuello", en: "The neck" },
    { es: "Los hombros", en: "The shoulders" }, { es: "El pecho", en: "The chest" }, { es: "El corazón", en: "The heart" },
    { es: "El estómago", en: "The stomach" }, { es: "La espalda", en: "The back" }, { es: "Los brazos", en: "The arms" },
    { es: "El codo", en: "The elbow" }, { es: "La muñeca", en: "The wrist" }, { es: "Las manos", en: "The hands" },
    { es: "Los dedos", en: "The fingers" }, { es: "Las piernas", en: "The legs" }, { es: "La rodilla", en: "The knee" },
    { es: "El tobillo", en: "The ankle" }, { es: "Los pies", en: "The feet" }, { es: "Los dedos del pie", en: "The toes" },
    { es: "Los huesos", en: "The bones" }, { es: "La piel", en: "The skin" }, { es: "La sangre", en: "The blood" }
  ],
  "⚽ Things to Do & Hobbies": [
    { es: "Patinar", en: "To skate (skating)" }, { es: "Jugar a los bolos", en: "To go bowling" }, { es: "Jugar al baloncesto", en: "To play basketball" },
    { es: "Jugar al fútbol", en: "To play soccer" }, { es: "Jugar al fútbol americano", en: "To play football" }, { es: "Jugar videojuegos", en: "To play video games" }, { es: "Jugar juegos de mesa", en: "To play board games" },
    { es: "Hacer manualidades", en: "To do arts and crafts" }, { es: "Pintar", en: "To paint" }, { es: "Dibujar", en: "To draw" },
    { es: "Ver películas", en: "To watch movies" }, { es: "Ver la televisión", en: "To watch TV" }, { es: "Andar en bicicleta", en: "To ride a bike" },
    { es: "Nadar", en: "To swim" }, { es: "Leer libros", en: "To read books" }, { es: "Escribir historias", en: "To write stories" },
    { es: "Escuchar música", en: "To listen to music" }, { es: "Cocinar", en: "To cook" }, { es: "Acampar", en: "To go camping" },
    { es: "Correr", en: "To run" }, { es: "Bailar", en: "To dance" }, { es: "Cantar", en: "To sing" }, { es: "Tomar fotos", en: "To take photos" }
  ],
  "🏠 Home & Clothing": [
    { es: "La casa", en: "The house" }, { es: "La cama", en: "The bed" }, { es: "La cocina", en: "The kitchen" },
    { es: "La mesa", en: "The table" }, { es: "La silla", en: "The chair" }, { es: "El sofá", en: "The sofa / couch" },
    { es: "El dormitorio", en: "The bedroom" }, { es: "El baño", en: "The bathroom" }, { es: "La puerta", en: "The door" },
    { es: "La ventana", en: "The window" }, { es: "La camisa", en: "The shirt" }, { es: "Los pantalones", en: "The pants" },
    { es: "Los zapatos", en: "The shoes" }, { es: "La chaqueta", en: "The jacket" }, { es: "Los calcetines", en: "The socks" }
  ],
  "🏫 School & Supplies": [
    { es: "La escuela", en: "The school" }, { es: "El libro", en: "The book" }, { es: "El lápiz", en: "The pencil" },
    { es: "La pluma / El bolígrafo", en: "The pen" }, { es: "El cuaderno", en: "The notebook" }, { es: "El escritorio", en: "The desk" },
    { es: "El estudiante", en: "The student" }, { es: "El maestro / La maestra", en: "The teacher" }, { es: "La mochila", en: "The backpack" },
    { es: "El proyecto", en: "The project" }, { es: "La tarea", en: "The homework" }, { es: "La computadora", en: "The computer" },
    { es: "La clase", en: "The class" }, { es: "El examen", en: "The test / exam" }, { es: "La biblioteca", en: "The library" }
  ],
  "🏙️ Outside & Places": [
    { es: "El restaurante", en: "The restaurant" }, { es: "El carro / El coche", en: "The car" }, { es: "El garaje", en: "The garage" },
    { es: "El supermercado", en: "The grocery store" }, { es: "El gimnasio", en: "The gym" }, { es: "El parque", en: "The park" },
    { es: "El museo", en: "The museum" }, { es: "El hospital", en: "The hospital" }, { es: "El cine", en: "The movie theater" },
    { es: "La calle", en: "The street" }, { es: "La ciudad", en: "The city" }, { es: "El zoológico", en: "The zoo" },
    { es: "La playa", en: "The beach" }, { es: "La montaña", en: "The mountain" }, { es: "El bosque", en: "The forest" }
  ],
  "🍔 Food & Meals": [
    { es: "El desayuno", en: "Breakfast" }, { es: "El almuerzo", en: "Lunch" }, { es: "La cena", en: "Dinner" },
    { es: "La merienda", en: "The snack" }, { es: "La leche", en: "Milk" }, { es: "El queso", en: "Cheese" },
    { es: "La hamburguesa", en: "The hamburger" }, { es: "El pan", en: "Bread" }, { es: "El agua", en: "Water" },
    { es: "El pollo", en: "Chicken" }, { es: "El arroz", en: "Rice" }, { es: "La manzana", en: "Apple" },
    { es: "El huevo", en: "Egg" }, { es: "La pizza", en: "Pizza" }, { es: "El helado", en: "Ice cream" },
    { es: "Las papas fritas", en: "French fries" }, { es: "El jugo", en: "Juice" }, { es: "La fruta", en: "Fruit" }
  ],
  "🐾 Pets & Animals": [
    { es: "El perro", en: "The dog" }, { es: "El gato", en: "The cat" }, { es: "El reptil", en: "The reptile" },
    { es: "La serpiente", en: "The snake" }, { es: "El pájaro", en: "The bird" }, { es: "El pez", en: "The fish" },
    { es: "La tortuga", en: "The turtle" }, { es: "El conejo", en: "The rabbit" }, { es: "El hámster", en: "The hamster" },
    { es: "El lagarto", en: "The lizard" }, { es: "La rana", en: "The frog" }, { es: "El caballo", en: "The horse" },
    { es: "El león", en: "The lion" }, { es: "El tiburón", en: "The shark" }, { es: "El dinosaurio", en: "The dinosaur" }
  ],
  "👨‍👩‍👧‍👦 Family": [
    { es: "La familia", en: "The family" }, { es: "La madre / La mamá", en: "Mother / Mom" }, { es: "El padre / El papá", en: "Father / Dad" },
    { es: "El hermano", en: "Brother" }, { es: "La hermana", en: "Sister" }, { es: "La tía", en: "Aunt" },
    { es: "El tío", en: "Uncle" }, { es: "La abuela", en: "Grandmother" }, { es: "El abuelo", en: "Grandfather" },
    { es: "El primo / La prima", en: "Cousin" }, { es: "El hijo / La hija", en: "Son / Daughter" }, { es: "El bebé", en: "The baby" }
  ],
  "👩‍⚕️ Careers & Jobs": [
    { es: "El paleontólogo", en: "Paleontologist" }, { es: "El astronauta", en: "Astronaut" }, { es: "El dentista", en: "Dentist" },
    { es: "El cocinero / El chef", en: "Cook / Chef" }, { es: "El panadero", en: "Baker" }, { es: "El doctor / El médico", en: "Doctor" },
    { es: "El maestro / El profesor", en: "Teacher / Professor" }, { es: "El cartero", en: "Postman / Mail carrier" },
    { es: "El científico", en: "Scientist" }, { es: "El ingeniero", en: "Engineer" }, { es: "El director de cine", en: "Movie director" },
    { es: "El escritor", en: "Writer / Author" }, { es: "El bombero", en: "Firefighter" }, { es: "El policía", en: "Police officer" }
  ],
  "⏰ Time, Days & Weather": [
    { es: "Hoy", en: "Today" }, { es: "Mañana", en: "Tomorrow" }, { es: "Ayer", en: "Yesterday" },
    { es: "Lunes / Martes / Miércoles", en: "Monday / Tuesday / Wednesday" }, { es: "Jueves / Viernes", en: "Thursday / Friday" },
    { es: "Sábado / Domingo", en: "Saturday / Sunday" }, { es: "El sol / Hace calor", en: "The sun / It's hot" },
    { es: "La lluvia / Llueve", en: "The rain / It's raining" }, { es: "La nieve / Hace frío", en: "The snow / It's cold" }
  ]
};
