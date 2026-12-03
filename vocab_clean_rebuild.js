(function rebuildSingleWordVocab() {
  if (typeof VOCAB_CATEGORIES === 'undefined') return;

  delete VOCAB_CATEGORIES["📅 Days, Colors & Numbers"];
  delete VOCAB_CATEGORIES["⏰ Time, Days & Weather"];
  delete VOCAB_CATEGORIES["El Alfabeto y Sonidos (Alphabet & Phonics)"];
  delete VOCAB_CATEGORIES["🚦 Everyday Actions & Commands"];

  VOCAB_CATEGORIES["El Alfabeto y Sonidos (Alphabet & Phonics)"] = [
    { es: "A (a)", en: "Letter A — sounds like 'ah' (Árbol)" },
    { es: "B (be)", en: "Letter B — sounds like 'beh' (Barco)" },
    { es: "C (ce)", en: "Letter C — 'seh' before e/i, 'keh' before a/o/u" },
    { es: "CH (che)", en: "Digraph CH — sounds like 'cheh' (Chocolate)" },
    { es: "D (de)", en: "Letter D — soft 'deh' (Dinosaurio)" },
    { es: "E (e)", en: "Letter E — sounds like 'eh' (Elefante)" },
    { es: "F (efe)", en: "Letter F — sounds like 'eh-feh' (Fósil)" },
    { es: "G (ge)", en: "Letter G — 'heh' before e/i, hard 'g' before a/o/u" },
    { es: "H (hache)", en: "Letter H — ALWAYS silent! (Hola)" },
    { es: "I (i)", en: "Letter I — sounds like 'ee' (Iguana)" },
    { es: "J (jota)", en: "Letter J — breathy 'h' sound (Jurásico)" },
    { es: "K (ka)", en: "Letter K — sounds like 'kah' (Kilómetro)" },
    { es: "L (ele)", en: "Letter L — sounds like 'eh-leh' (Lápiz)" },
    { es: "LL (elle)", en: "Double L — sounds like 'y' in yes (Llave)" },
    { es: "M (eme)", en: "Letter M — sounds like 'eh-meh' (Montaña)" },
    { es: "N (ene)", en: "Letter N — sounds like 'eh-neh' (Nube)" },
    { es: "Ñ (eñe)", en: "Letter Ñ — sounds like 'ny' in canyon (Niño)" },
    { es: "O (o)", en: "Letter O — sounds like 'oh' (Oso)" },
    { es: "P (pe)", en: "Letter P — sounds like 'peh' (Paleontólogo)" },
    { es: "Q (cu)", en: "Letter Q — always 'qu', sounds like 'k' (Queso)" },
    { es: "R (ere)", en: "Letter R — single tap 'r' (Roca)" },
    { es: "RR (doble erre)", en: "Double R — trilled/rolled 'r' (Tierra)" },
    { es: "S (ese)", en: "Letter S — sounds like 'eh-seh' (Sol)" },
    { es: "T (te)", en: "Letter T — sounds like 'teh' (Tigre)" },
    { es: "U (u)", en: "Letter U — sounds like 'oo' (Universo)" },
    { es: "V (uve)", en: "Letter V — soft 'b/v' sound (Volcán)" },
    { es: "W (uve doble)", en: "Letter W — sounds like 'oo-beh doh-bleh'" },
    { es: "X (equis)", en: "Letter X — sounds like 'eh-kees' (Explorar)" },
    { es: "Y (ye)", en: "Letter Y — sounds like 'yeh' (Yo)" },
    { es: "Z (zeta)", en: "Letter Z — sounds like 's' in Latin America (Zorro)" }
  ];

  VOCAB_CATEGORIES["⏰ Time, Days, Months & Weather"] = [
    { es: "El lunes", en: "Monday" }, { es: "El martes", en: "Tuesday" },
    { es: "El miércoles", en: "Wednesday" }, { es: "El jueves", en: "Thursday" },
    { es: "El viernes", en: "Friday" }, { es: "El sábado", en: "Saturday" },
    { es: "El domingo", en: "Sunday" }, { es: "La semana", en: "The week" },
    { es: "El fin de semana", en: "The weekend" },
    { es: "Enero", en: "January" }, { es: "Febrero", en: "February" },
    { es: "Marzo", en: "March" }, { es: "Abril", en: "April" },
    { es: "Mayo", en: "May" }, { es: "Junio", en: "June" },
    { es: "Julio", en: "July" }, { es: "Agosto", en: "August" },
    { es: "Septiembre", en: "September" }, { es: "Octubre", en: "October" },
    { es: "Noviembre", en: "November" }, { es: "Diciembre", en: "December" },
    { es: "El mes", en: "The month" }, { es: "El año", en: "The year" },
    { es: "El siglo", en: "The century (100 years)" }, { es: "El milenio", en: "The millennium (1,000 years)" },
    { es: "El Triásico", en: "The Triassic period" }, { es: "El Jurásico", en: "The Jurassic period" },
    { es: "El Cretácico", en: "The Cretaceous period" },
    { es: "Hoy", en: "Today" }, { es: "Ayer", en: "Yesterday" }, { es: "Mañana", en: "Tomorrow" },
    { es: "La hora", en: "The hour / time" }, { es: "El minuto", en: "The minute" },
    { es: "El segundo", en: "The second" }, { es: "El reloj", en: "The clock" },
    { es: "En punto", en: "O'clock / on the dot" }, { es: "Y cuarto", en: "Quarter past (:15)" },
    { es: "Y media", en: "Half past (:30)" }, { es: "Menos cuarto", en: "Quarter to (:45)" },
    { es: "La mañana", en: "The morning" }, { es: "El mediodía", en: "Noon / midday" },
    { es: "La tarde", en: "The afternoon" }, { es: "La noche", en: "The night" },
    { es: "La medianoche", en: "Midnight" }, { es: "Temprano", en: "Early" }, { es: "Tarde", en: "Late" },
    { es: "El sol", en: "The sun" }, { es: "Hace sol", en: "It is sunny" },
    { es: "Hace calor", en: "It is hot" }, { es: "La nieve", en: "The snow" },
    { es: "Hace frío", en: "It is cold" }, { es: "La lluvia", en: "The rain" },
    { es: "La tormenta", en: "The storm" }, { es: "El viento", en: "The wind" },
    { es: "La nube", en: "The cloud" }, { es: "El cielo", en: "The sky" }
  ];
  VOCAB_CATEGORIES["🚦 Everyday Actions & Commands"] = [
    { es: "Encontrar", en: "To find" }, { es: "Perder", en: "To lose" },
    { es: "Dar", en: "To give" }, { es: "Tomar", en: "To take" },
    { es: "Dormir", en: "To sleep" }, { es: "Despertarse", en: "To wake up" },
    { es: "Abrir", en: "To open" }, { es: "Cerrar", en: "To close" },
    { es: "Construir", en: "To build" }, { es: "Romper", en: "To break" },
    { es: "Empujar", en: "To push" }, { es: "Jalar / Tirar", en: "To pull" },
    { es: "Sentarse", en: "To sit down" }, { es: "Levantarse", en: "To stand up" },
    { es: "Subir", en: "To go up / climb" }, { es: "Bajar", en: "To go down / descend" },
    { es: "Entrar", en: "To enter" }, { es: "Salir", en: "To leave / exit" },
    { es: "Empezar", en: "To start / begin" }, { es: "Terminar", en: "To finish / end" },
    { es: "Preguntar", en: "To ask" }, { es: "Responder", en: "To answer" },
    { es: "Ayudar", en: "To help" }, { es: "Buscar", en: "To search / look for" },
    { es: "Escuchar", en: "To listen" }, { es: "Mirar", en: "To watch / look at" },
    { es: "Caminar", en: "To walk" }, { es: "Correr", en: "To run" },
    { es: "Saltar", en: "To jump" }, { es: "Nadar", en: "To swim" },
    { es: "Excavar", en: "To excavate / dig" }, { es: "Descubrir", en: "To discover" }
  ];

  // Auto-split any remaining slash-paired entries (spoon/fork/knife, tree/forest, etc.) across all categories
  Object.keys(VOCAB_CATEGORIES).forEach(cat => {
    const expanded = [];
    VOCAB_CATEGORIES[cat].forEach(item => {
      if (item.es.includes('/') && item.en.includes('/')) {
        const esParts = item.es.split('/').map(s => s.trim());
        const enParts = item.en.split('/').map(s => s.trim());
        if (esParts.length === enParts.length) {
          esParts.forEach((e, i) => expanded.push({ es: e, en: enParts[i] }));
          return;
        }
      }
      expanded.push(item);
    });
    VOCAB_CATEGORIES[cat] = expanded;
  });

  if (typeof VERB_CHARTS !== 'undefined' && !VERB_CHARTS.some(v => v.title.includes("La Hora"))) {
    VERB_CHARTS.push({
      title: "14. Telling Time in Spanish (¿Qué hora es? — La Hora)",
      rule: "Use 'Es la una' ONLY for 1:00 (singular). For 2:00 through 12:00, always use 'Son las...' (plural)! Add minutes up to :30 with 'y', and subtract minutes after :30 from the next hour with 'menos'.",
      rows: [
        ["¿Qué hora es?", "What time is it?"],
        ["Es la una en punto", "It is 1:00 sharp (singular 'Es la')"],
        ["Son las tres y diez", "It is 3:10 (plural 'Son las')"],
        ["Son las cinco y cuarto", "It is 5:15 (quarter past)"],
        ["Son las ocho y media", "It is 8:30 (half past)"],
        ["Son las diez menos cuarto", "It is 9:45 (10 minus a quarter)"],
        ["Son las seis de la mañana", "It is 6:00 AM (in the morning)"],
        ["Son las cuatro de la tarde", "It is 4:00 PM (in the afternoon)"],
        ["Son las nueve de la noche", "It is 9:00 PM (at night)"]
      ]
    });
  }
})();
