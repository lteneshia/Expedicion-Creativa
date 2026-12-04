const MEGA_CONVERSATION_PACK = {
  "Naturaleza y Planeta Tierra (Nature & Earth)": [
    { es: "El mundo", en: "The world" },
    { es: "Todo el mundo", en: "Everyone / The whole world" },
    { es: "La tierra", en: "The earth / land" },
    { es: "El planeta", en: "The planet" },
    { es: "El país", en: "The country" },
    { es: "El lugar", en: "The place" },
    { es: "La vida", en: "Life" },
    { es: "La naturaleza", en: "Nature" },
    { es: "El medio ambiente", en: "The environment" },
    { es: "El espacio", en: "Space" }
  ],
  "🏫 School & Supplies": [
    { es: "La clase", en: "The class" }, { es: "La materia", en: "The school subject" },
    { es: "Las matemáticas", en: "Math" }, { es: "La historia", en: "History" },
    { es: "La ciencia", en: "Science" }, { es: "El arte", en: "Art" },
    { es: "La música", en: "Music" }, { es: "El proyecto", en: "The project" },
    { es: "La pregunta", en: "The question" }, { es: "La respuesta", en: "The answer" },
    { es: "El ejemplo", en: "The example" }, { es: "La palabra", en: "The word" },
    { es: "La oración", en: "The sentence" }, { es: "La página", en: "The page" },
    { es: "La nota", en: "The grade / note" }, { es: "El recreo", en: "Recess / break" },
    { es: "El maestro", en: "The teacher (m)" }, { es: "La maestra", en: "The teacher (f)" },
    { es: "El estudiante", en: "The student" }, { es: "El compañero de clase", en: "The classmate" }
  ],
  "👩‍⚕️ Careers & Jobs": [
    { es: "El trabajo", en: "The job / work" }, { es: "La empresa", en: "The company" },
    { es: "El jefe", en: "The boss (m)" }, { es: "La jefa", en: "The boss (f)" },
    { es: "El compañero de trabajo", en: "The coworker" }, { es: "La reunión", en: "The meeting" },
    { es: "El horario", en: "The schedule" }, { es: "El dinero", en: "Money" },
    { es: "El proyecto", en: "The project" }, { es: "El problema", en: "The problem" },
    { es: "La solución", en: "The solution" }, { es: "La meta", en: "The goal" },
    { es: "El éxito", en: "Success" }, { es: "El esfuerzo", en: "Effort" }
  ],
  "🗣️ Everyday Phrases & Expressions": [
    { es: "A propósito", en: "By the way" }, { es: "En serio", en: "Seriously" },
    { es: "Por fin", en: "Finally" }, { es: "De repente", en: "Suddenly" },
    { es: "Por lo menos", en: "At least" }, { es: "En seguida", en: "Right away" },
    { es: "Con mucho gusto", en: "Gladly / With pleasure" }, { es: "No te preocupes", en: "Don't worry" },
    { es: "Qué lástima", en: "What a shame / Too bad" }, { es: "¡Qué buena idea!", en: "What a good idea!" },
    { es: "¿Qué opinas?", en: "What do you think?" }, { es: "Me parece bien", en: "Sounds good to me" },
    { es: "Tienes razón", en: "You are right" }, { es: "No es justo", en: "It's not fair" },
    { es: "Vale la pena", en: "It's worth it" }, { es: "Cada día", en: "Every day" },
    { es: "Todo el tiempo", en: "All the time" }, { es: "Al mismo tiempo", en: "At the same time" },
    { es: "Más o menos", en: "More or less" }, { es: "Por supuesto que no", en: "Of course not" }
  ],
  "📦 Everyday Objects": [
    { es: "La cosa", en: "The thing" }, { es: "El regalo", en: "The gift / present" },
    { es: "La sorpresa", en: "The surprise" }, { es: "El juguete", en: "The toy" },
    { es: "El juego", en: "The game" }, { es: "La pelota", en: "The ball" },
    { es: "La foto", en: "The photo" }, { es: "El video", en: "The video" },
    { es: "La canción", en: "The song" }, { es: "La película", en: "The movie" },
    { es: "La historia", en: "The story" }, { es: "La noticia", en: "The news" },
    { es: "El mensaje", en: "The message" }, { es: "La llamada", en: "The phone call" },
    { es: "La dirección", en: "The address" }, { es: "El número de teléfono", en: "The phone number" }
  ]
};

Object.entries(MEGA_CONVERSATION_PACK).forEach(([cat, items]) => {
  if (!VOCAB_CATEGORIES[cat]) VOCAB_CATEGORIES[cat] = [];
  const existing = new Set(VOCAB_CATEGORIES[cat].map(w => w.es.toLowerCase().trim()));
  items.forEach(item => {
    if (!existing.has(item.es.toLowerCase().trim())) {
      VOCAB_CATEGORIES[cat].push(item);
      existing.add(item.es.toLowerCase().trim());
    }
  });
});
