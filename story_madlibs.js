const INLINE_STORIES = [
  {
    title: "1. The Mystery of the Lost Valley (El Misterio del Valle Perdido — 40 Blanks)",
    slots: [
      { label: "1. Day of week", cats: ["📅 Days, Colors & Numbers"] },
      { label: "2. Weather", cats: ["🌦️ Weather & Sky"] },
      { label: "3. Person / Career", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "4. Number / Hour", cats: ["📅 Days, Colors & Numbers"] },
      { label: "5. Emotion", cats: ["🎭 Emotions & Expressions"] },
      { label: "6. Landscape", cats: ["🌋 Landscapes & Terrain"] },
      { label: "7. Color", cats: ["🎨 Pure Colors"] },
      { label: "8. Clothing item", cats: ["👕 Clothing & Accessories"] },
      { label: "9. Tool / Object", cats: ["📦 Everyday Objects", "🏫 School & Supplies"] },
      { label: "10. Number", cats: ["📅 Days, Colors & Numbers"] },
      { label: "11. Food item", cats: ["🍔 Food & Meals"] },
      { label: "12. Number", cats: ["📅 Days, Colors & Numbers"] },
      { label: "13. Adjective", cats: ["🎨 Descriptive Adjectives"] },
      { label: "14. Plant / Tree", cats: ["🌿 Plants, Liquids & Extras"] },
      { label: "15. Animal", cats: ["🦁 Wild Animals", "🐾 Pets & Animals"] },
      { label: "16. Emotion", cats: ["🎭 Emotions & Expressions"] },
      { label: "17. Number", cats: ["📅 Days, Colors & Numbers"] },
      { label: "18. Adjective", cats: ["🎨 Descriptive Adjectives"] },
      { label: "19. Body part", cats: ["🦴 Body Parts"] },
      { label: "20. Adjective", cats: ["🎨 Descriptive Adjectives"] },
      { label: "21. Color", cats: ["🎨 Pure Colors"] },
      { label: "22. Person / Career", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "23. Verb (infinitive)", cats: ["⚡ Infinitive Action Verbs"] },
      { label: "24. Verb (infinitive)", cats: ["⚡ Infinitive Action Verbs"] },
      { label: "25. Color", cats: ["🎨 Pure Colors"] },
      { label: "26. Verb (infinitive)", cats: ["⚡ Infinitive Action Verbs"] },
      { label: "27. Bathroom supply", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "28. Liquid / Drink", cats: ["🌿 Plants, Liquids & Extras"] },
      { label: "29. Color", cats: ["🎨 Pure Colors"] },
      { label: "30. Weather", cats: ["🌦️ Weather & Sky"] },
      { label: "31. Vehicle / Machine", cats: ["🌿 Plants, Liquids & Extras"] },
      { label: "32. Shape / Symbol", cats: ["🌿 Plants, Liquids & Extras"] },
      { label: "33. Body part", cats: ["🦴 Body Parts"] },
      { label: "34. Emotion", cats: ["🎭 Emotions & Expressions"] },
      { label: "35. Adjective", cats: ["🎨 Descriptive Adjectives"] },
      { label: "36. Prehistoric Era", cats: ["🌿 Plants, Liquids & Extras"] },
      { label: "37. Day of week", cats: ["📅 Days, Colors & Numbers"] },
      { label: "38. Place / City", cats: ["🏙️ Outside & Places"] },
      { label: "39. Verb (infinitive)", cats: ["⚡ Infinitive Action Verbs"] },
      { label: "40. Food item", cats: ["🍔 Food & Meals"] }
    ],
    enText: `<h4>The Expedition</h4>
It was a very {1} {0} when the famous {2} arrived at the camp at {3} in the morning. With a/an {4} expression, they looked toward the horizon where a huge {6} {5} rose up. To prepare for the excavation, they put on their favorite {7}, grabbed {8}, and packed {9} {10} in their backpack.
<h4>The Discovery</h4>
After walking for {11} hours, the team heard a {12} sound coming from behind a {13}. Suddenly, a wild {14} jumped out of the dirt! Looking inside the hole it left behind, the team felt great {15}. There, buried beneath {16} layers of {17} rock, was the fossilized {18} of a giant dinosaur. It was so {19} that it shimmered with {20} tones under the sun.
<h4>Action in the Lab</h4>
Without wasting time, the {21} decided to carefully {22} around the fossil. Meanwhile, their assistant began to {23} notes in a {24} notebook and {25} photographs from every angle. To clean off the ancient dust, they used {26} and a little bit of {27}.
<h4>The Unexpected Twist</h4>
Just as they were about to celebrate, the sky turned {28} and {29} began to fall. The ground shook as if {30} were passing underneath. The fossil had a strange mark shaped like {31} next to a stone {32}. Everyone felt very {33} when they realized they had discovered a completely new species: the {34} Saurus from the {35} era.
<h4>The Triumphant Return</h4>
At the end of {36}, they returned to the museum in {37}. To celebrate the historic success, the entire team went to {38} and eat {39} until midnight.`,
    esText: `<h4>La Expedición</h4>
Era un {0} muy {1} cuando {2} famoso llegó al campamento a las {3} de la mañana. Con una expresión {4}, miraron hacia el horizonte donde se alzaba {5} enorme de color {6}. Para prepararse para la excavación, se pusieron {7}, agarraron {8} y empacaron {9} {10} en su mochila.
<h4>El Descubrimiento</h4>
Después de caminar durante {11} horas, el equipo escuchó un sonido {12} detrás de un {13}. ¡De repente, {14} salvaje saltó de la tierra! Al mirar dentro del agujero, el equipo sintió una gran emoción: {15}. Allí, enterrado bajo {16} capas de roca {17}, estaba {18} fosilizado de un dinosaurio gigante. Era tan {19} que brillaba con tonos {20} bajo el sol.
<h4>Acción en el Laboratorio</h4>
Sin perder tiempo, {21} decidió {22} cuidadosamente alrededor del fósil. Mientras tanto, su asistente empezó a {23} notas en un cuaderno {24} y {25} fotografías desde todos los ángulos. Para limpiar el polvo antiguo, usaron {26} y un poco de {27}.
<h4>El Giro Inesperado</h4>
Justo cuando iban a celebrar, el cielo se puso {28} y empezó a caer {29}. El suelo tembló como si {30} pasara por debajo. El fósil tenía una marca extraña con forma de {31} junto a {32} de piedra. Todos se sintieron muy {33} al darse cuenta de que habían descubierto una especie completamente nueva: el {34}saurio de la era {35}.
<h4>El Regreso Triunfal</h4>
Al final del {36}, regresaron al museo en {37}. Para celebrar el éxito histórico, todo el equipo fue a {38} y comer {39} hasta la medianoche.`
  }, 
    ,
  {
    title: "2. The Haunted Museum Night Shift (El Turno de Noche en el Museo)",
    slots: [
      { label: "1. Person / Career", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "2. Day of week", cats: ["📅 Days, Colors & Numbers"] },
      { label: "3. Number", cats: ["📅 Days, Colors & Numbers"] },
      { label: "4. Clothing item", cats: ["👕 Clothing & Accessories"] },
      { label: "5. Bathroom supply", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "6. Adjective", cats: ["🎨 Descriptive Adjectives"] },
      { label: "7. Animal", cats: ["🦁 Wild Animals", "🐾 Pets & Animals"] },
      { label: "8. Body part", cats: ["🦴 Body Parts"] },
      { label: "9. Verb (infinitive)", cats: ["⚡ Infinitive Action Verbs"] },
      { label: "10. Liquid / Drink", cats: ["🌿 Plants, Liquids & Extras"] },
      { label: "11. Color", cats: ["🎨 Pure Colors"] },
      { label: "12. Emotion", cats: ["🎭 Emotions & Expressions"] },
      { label: "13. Place", cats: ["🏙️ Outside & Places"] },
      { label: "14. Food item", cats: ["🍔 Food & Meals"] }
    ],
    enText: `<h4>The Midnight Watch</h4>
On a spooky {1} night at {2} o'clock, {0} started their security shift at the natural history museum. Wearing {3} and carrying {4} for protection, they patrolled the dark dinosaur hall.
<h4>The Awakening</h4>
Suddenly, a {5} {6} skeleton came to life and tapped {0} on the {7}! Instead of screaming, {0} began to {8} and offered the skeleton a cup of {9}.
<h4>The Escape</h4>
The skeleton's eyes glowed bright {10}! Feeling completely {11}, {0} sprinted out of the museum all the way to {12}, where they celebrated surviving the night by eating {13}.`,
    esText: `<h4>La Guardia de Medianoche</h4>
En una noche espeluznante de {1} a las {2} en punto, {0} comenzó su turno de seguridad en el museo de historia natural. Llevando {3} y cargando {4} para protegerse, patrulló la sala oscura de dinosaurios.
<h4>El Despertar</h4>
De repente, un esqueleto {5} de {6} cobró vida y tocó a {0} en {7}. En lugar de gritar, {0} empezó a {8} y le ofreció al esqueleto una taza de {9}.
<h4>El Escape</h4>
¡Los ojos del esqueleto brillaron de color {10} intenso! Sintiéndose completamente {11}, {0} salió corriendo del museo hasta llegar a {12}, donde celebró haber sobrevivido la noche comiendo {13}.`
  },
  {
    title: "3. Cretaceous Volcano Rescue (Rescate en el Volcán Cretácico)",
    slots: [
      { label: "1. Hero / Family", cats: ["👨‍👩‍👧‍👦 Family", "👩‍⚕️ Careers & Jobs"] },
      { label: "2. Vehicle / Machine", cats: ["🌿 Plants, Liquids & Extras"] },
      { label: "3. Landscape", cats: ["🌋 Landscapes & Terrain"] },
      { label: "4. Weather", cats: ["🌦️ Weather & Sky"] },
      { label: "5. Adjective", cats: ["🎨 Descriptive Adjectives"] },
      { label: "6. Animal", cats: ["🦁 Wild Animals", "🐄 Farm Animals"] },
      { label: "7. Tool / Object", cats: ["📦 Everyday Objects", "🏫 School & Supplies"] },
      { label: "8. Color", cats: ["🎨 Pure Colors"] },
      { label: "9. Verb (infinitive)", cats: ["⚡ Infinitive Action Verbs"] },
      { label: "10. Bathroom supply", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "11. Emotion", cats: ["🎭 Emotions & Expressions"] },
      { label: "12. Food item", cats: ["🍔 Food & Meals"] }
    ],
    enText: `<h4>Into the Danger Zone</h4>
{0} piloted {1} straight toward the smoking {2} during a {3} afternoon. A {4} baby Spinosaurus was trapped on a ledge!
<h4>The Rescue</h4>
Using {6} tied to a bright {7} rope, {0} managed to {8} across the rocks alongside a helpful {5}. They even cleaned the volcanic ash off the dinosaur using {9}!
<h4>Victory Feast</h4>
Everyone felt super {10} as the volcano cooled down, and the rescue crew shared a victory dinner of {11}.`,
    esText: `<h4>En la Zona de Peligro</h4>
{0} piloteó {1} directamente hacia {2} humeante durante una tarde {3}. ¡Un espinosaurio bebé {4} estaba atrapado en una roca!
<h4>El Rescate</h4>
Usando {6} atado a una cuerda de color {7} brillante, {0} logró {8} por las rocas junto a {5} muy útil. ¡Incluso limpiaron la ceniza volcánica del dinosaurio usando {9}!
<h4>Banquete de Victoria</h4>
Todos se sintieron súper {10} mientras el volcán se enfriaba, y el equipo de rescate compartió una cena de victoria de {11}.`
  }

];
