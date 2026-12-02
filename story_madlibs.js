const STORY_ACTIONS = [
  { infEn: "dig for fossils", ingEn: "digging for fossils", pastEn: "dug for fossils", infEs: "excavar fósiles", ingEs: "excavando fósiles", pastEs: "excavó fósiles" },
  { infEn: "dance wildly", ingEn: "dancing wildly", pastEn: "danced wildly", infEs: "bailar locamente", ingEs: "bailando locamente", pastEs: "bailó locamente" },
  { infEn: "brush their teeth", ingEn: "brushing their teeth", pastEn: "brushed their teeth", infEs: "cepillarse los dientes", ingEs: "cepillándose los dientes", pastEs: "se cepilló los dientes" },
  { infEn: "scream at the sky", ingEn: "screaming at the sky", pastEn: "screamed at the sky", infEs: "gritar al cielo", ingEs: "gritando al cielo", pastEs: "gritó al cielo" },
  { infEn: "cook breakfast", ingEn: "cooking breakfast", pastEn: "cooked breakfast", infEs: "cocinar el desayuno", ingEs: "cocinando el desayuno", pastEs: "cocinó el desayuno" },
  { infEn: "paint a portrait", ingEn: "painting a portrait", pastEn: "painted a portrait", infEs: "pintar un retrato", ingEs: "pintando un retrato", pastEs: "pintó un retrato" },
  { infEn: "jump up and down", ingEn: "jumping up and down", pastEn: "jumped up and down", infEs: "saltar arriba y abajo", ingEs: "saltando arriba y abajo", pastEs: "saltó arriba y abajo" },
  { infEn: "take a bubble bath", ingEn: "taking a bubble bath", pastEn: "took a bubble bath", infEs: "tomar un baño de burbujas", ingEs: "tomando un baño de burbujas", pastEs: "tomó un baño de burbujas" },
  { infEn: "sing an opera song", ingEn: "singing an opera song", pastEn: "sang an opera song", infEs: "cantar una canción de ópera", ingEs: "cantando una canción de ópera", pastEs: "cantó una canción de ópera" },
  { infEn: "hide behind a rock", ingEn: "hiding behind a rock", pastEn: "hid behind a rock", infEs: "esconderse detrás de una roca", ingEs: "escondiéndose detrás de una roca", pastEs: "se escondió detrás de una roca" }
];

function cap(str) { return str ? str.charAt(0).toUpperCase() + str.slice(1) : ""; }

const STORY_BLUEPRINTS = [
  {
    title: "1. The Jungle Encounter (Encuentro en la Selva)",
    slots: [
      { label: "Day of the Week", type: "vocab", cats: ["📅 Days, Colors & Numbers"] },
      { label: "Person / Career", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Landscape", type: "vocab", cats: ["🌋 Landscapes & Terrain"] },
      { label: "Action (Auto-conjugates!)", type: "action" },
      { label: "Adjective #1", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Adjective #2", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Animal / Dinosaur", type: "vocab", cats: ["🦁 Wild Animals", "🐾 Pets & Animals"] },
      { label: "Clothing Item", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Emotion / Feeling", type: "vocab", cats: ["🎭 Emotions & Expressions"] }
    ],
    build: s => ({
      en: `One hot, sunny ${s[0].en}, ${s[1].en.toLowerCase()} was walking in the jungle. ${cap(s[1].en)} came to ${s[2].en.toLowerCase()} and decided to ${s[3].infEn}. While they were ${s[3].ingEn}, a ${s[4].en.toLowerCase()}, ${s[5].en.toLowerCase()} ${s[6].en.replace(/^the\s+/i, '').toLowerCase()} wearing ${s[7].en.toLowerCase()} quietly approached! As soon as ${s[1].en.toLowerCase()} saw it, they felt super ${s[8].en.toLowerCase()} and ${s[3].pastEn} all the way home!`,
      es: `Un ${s[0].es} caluroso y soleado, ${s[1].es} caminaba por la selva. ${cap(s[1].es)} llegó a ${s[2].es} y decidió ${s[3].infEs}. Mientras estaba ${s[3].ingEs}, un ${s[6].es.replace(/^(el|la)\s+/i, '')} ${s[4].es} y ${s[5].es} que llevaba ${s[7].es} se acercó en silencio. Tan pronto como ${s[1].es} lo vio, se sintió muy ${s[8].es} y ${s[3].pastEs} hasta llegar a casa.`
    })
  },
  {
    title: "2. The Haunted Bathroom Excavation (Excavación en el Baño Embrujado)",
    slots: [
      { label: "Person / Family", type: "vocab", cats: ["👨‍👩‍👧‍👦 Family", "👩‍⚕️ Careers & Jobs"] },
      { label: "Bathroom Supply #1", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Bathroom Supply #2", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Body Part", type: "vocab", cats: ["🦴 Body Parts"] },
      { label: "Wild Animal", type: "vocab", cats: ["🦁 Wild Animals"] },
      { label: "Action", type: "action" },
      { label: "Food Item", type: "vocab", cats: ["🍔 Food & Meals"] }
    ],
    build: s => ({
      en: `Yesterday morning, ${s[0].en.toLowerCase()} went into the bathroom to grab ${s[1].en.toLowerCase()} and ${s[2].en.toLowerCase()}. Suddenly, a ${s[3].en.toLowerCase()} skeleton popped out of the bathtub and poked ${s[0].en.toLowerCase()} right on the ${s[4].en.replace(/^the\s+/i, '').toLowerCase()}! Before ${s[0].en.toLowerCase()} could escape, ${s[5].en.toLowerCase()} burst through the door and started ${s[6].ingEn} while eating ${s[7].en.toLowerCase()}!`,
      es: `Ayer por la mañana, ${s[0].es} entró al baño para agarrar ${s[1].es} y ${s[2].es}. De repente, un esqueleto ${s[3].es} salió de la bañera y tocó a ${s[0].es} justo en ${s[4].es}. Antes de que ${s[0].es} pudiera escapar, ${s[5].es} entró por la puerta y empezó a ${s[6].infEs} mientras comía ${s[7].es}.`
    })
  },
  {
    title: "3. Volcano Fashion Disaster (Desastre de Moda en el Volcán)",
    slots: [
      { label: "Hero Career", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs"] },
      { label: "Clothing #1", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Clothing #2", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Landscape", type: "vocab", cats: ["🌋 Landscapes & Terrain"] },
      { label: "Adjective #1", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Farm Animal", type: "vocab", cats: ["🐄 Farm Animals"] },
      { label: "Bathroom Supply", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Emotion", type: "vocab", cats: ["🎭 Emotions & Expressions"] }
    ],
    build: s => ({
      en: `${cap(s[0].en)} decided to wear ${s[1].en.toLowerCase()} and ${s[2].en.toLowerCase()} to explore ${s[3].en.toLowerCase()}. Halfway up the rocks, a ${s[4].en.toLowerCase()} ${s[5].en.replace(/^the\s+/i, '').toLowerCase()} stole ${s[1].en.toLowerCase()} and traded it for ${s[6].en.toLowerCase()}! ${cap(s[0].en)} looked completely ${s[7].en.toLowerCase()}!`,
      es: `${cap(s[0].es)} decidió ponerse ${s[1].es} y ${s[2].es} para explorar ${s[3].es}. A mitad de las rocas, un ${s[5].es.replace(/^(el|la)\s+/i, '')} ${s[4].es} le robó ${s[1].es} y lo cambió por ${s[6].es}. ¡${cap(s[0].es)} se veía completamente ${s[7].es}!`
    })
  },
  {
    title: "4. Midnight Spinosaurus Chase (Persecución del Espinosaurio)",
    slots: [
      { label: "Explorer", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Number / Time", type: "vocab", cats: ["📅 Days, Colors & Numbers"] },
      { label: "Place", type: "vocab", cats: ["🏙️ Outside & Places"] },
      { label: "Adjective #1", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Adjective #2", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Action", type: "action" },
      { label: "Everyday Object", type: "vocab", cats: ["📦 Everyday Objects"] },
      { label: "Food", type: "vocab", cats: ["🍔 Food & Meals"] }
    ],
    build: s => ({
      en: `At ${s[1].en.toLowerCase()} o'clock near ${s[2].en.toLowerCase()}, ${s[0].en.toLowerCase()} spotted a ${s[3].en.toLowerCase()}, ${s[4].en.toLowerCase()} Spinosaurus! Instead of running, ${s[0].en.toLowerCase()} began ${s[5].ingEn} and threw ${s[6].en.toLowerCase()} plus ${s[7].en.toLowerCase()} at the dinosaur. The Spinosaurus burped and walked away!`,
      es: `A las ${s[1].es} cerca de ${s[2].es}, ${s[0].es} vio un espinosaurio ${s[3].es} y ${s[4].es}. En lugar de correr, ${s[0].es} empezó a ${s[5].infEs} y le lanzó ${s[6].es} más ${s[7].es} al dinosaurio. El espinosaurio eructó y se fue caminando.`
    })
  },
  {
    title: "5. The Mad Scientist's Invention (El Invento del Científico Loco)",
    slots: [
      { label: "Person", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Bathroom Item", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "School Supply", type: "vocab", cats: ["🏫 School & Supplies"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Pet / Animal", type: "vocab", cats: ["🐾 Pets & Animals", "🦁 Wild Animals"] },
      { label: "Clothing", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Emotion", type: "vocab", cats: ["🎭 Emotions & Expressions"] }
    ],
    build: s => ({
      en: `In the secret laboratory, ${s[0].en.toLowerCase()} mixed ${s[1].en.toLowerCase()} with ${s[2].en.toLowerCase()}. BOOM! Out popped a ${s[3].en.toLowerCase()} ${s[4].en.replace(/^the\s+/i, '').toLowerCase()} dressed in ${s[5].en.toLowerCase()}! Everyone in the lab felt ${s[6].en.toLowerCase()}.`,
      es: `En el laboratorio secreto, ${s[0].es} mezcló ${s[1].es} con ${s[2].es}. ¡BUM! De adentro salió un ${s[4].es.replace(/^(el|la)\s+/i, '')} ${s[3].es} vestido con ${s[5].es}. Todos en el laboratorio se sintieron ${s[6].es}.`
    })
  },
  {
    title: "6. UFO Camping Chaos (Caos Ovni en el Campamento)",
    slots: [
      { label: "Family Member", type: "vocab", cats: ["👨‍👩‍👧‍👦 Family"] },
      { label: "Landscape", type: "vocab", cats: ["🌋 Landscapes & Terrain"] },
      { label: "Food", type: "vocab", cats: ["🍔 Food & Meals"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Body Part", type: "vocab", cats: ["🦴 Body Parts"] },
      { label: "Action", type: "action" },
      { label: "Bathroom Item", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] }
    ],
    build: s => ({
      en: `While camping by ${s[1].en.toLowerCase()}, ${s[0].en.toLowerCase()} was roasting ${s[2].en.toLowerCase()} when a ${s[3].en.toLowerCase()} UFO landed! An alien with three ${s[4].en.replace(/^the\s+/i, '').toLowerCase()}s stepped out, started ${s[5].ingEn}, and asked to borrow ${s[6].en.toLowerCase()}.`,
      es: `Mientras acampaba junto a ${s[1].es}, ${s[0].es} asaba ${s[2].es} cuando aterrizó un ovni ${s[3].es}. Salió un extraterrestre con tres ${s[4].es.replace(/^(el|la)\s+/i, '')}s, empezó a ${s[5].infEs} y pidió prestado ${s[6].es}.`
    })
  },
  {
    title: "7. The Brave Knight's Laundry Day (El Día de Lavandería del Caballero)",
    slots: [
      { label: "Day", type: "vocab", cats: ["📅 Days, Colors & Numbers"] },
      { label: "Clothing #1", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Bathroom Supply", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Wild Animal", type: "vocab", cats: ["🦁 Wild Animals"] },
      { label: "Place", type: "vocab", cats: ["🏙️ Outside & Places"] },
      { label: "Emotion", type: "vocab", cats: ["🎭 Emotions & Expressions"] }
    ],
    build: s => ({
      en: `Every ${s[0].en}, the brave knight washes ${s[1].en.toLowerCase()} using ${s[2].en.toLowerCase()}. Unfortunately, a ${s[3].en.toLowerCase()} ${s[4].en.replace(/^the\s+/i, '').toLowerCase()} grabbed the wet armor and ran to ${s[5].en.toLowerCase()}, leaving the knight feeling ${s[6].en.toLowerCase()}!`,
      es: `Cada ${s[0].es}, el caballero valiente lava ${s[1].es} usando ${s[2].es}. Desafortunadamente, un ${s[4].es.replace(/^(el|la)\s+/i, '')} ${s[3].es} agarró la armadura mojada y corrió hacia ${s[5].es}, dejando al caballero sintiéndose ${s[6].es}.`
    })
  },
  {
    title: "8. Pterodactyl School Delivery (Entrega del Pterodáctilo en la Escuela)",
    slots: [
      { label: "Person", type: "vocab", cats: ["👨‍👩‍👧‍👦 Family", "👩‍⚕️ Careers & Jobs"] },
      { label: "School Supply", type: "vocab", cats: ["🏫 School & Supplies"] },
      { label: "Adjective #1", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Adjective #2", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Food", type: "vocab", cats: ["🍔 Food & Meals"] },
      { label: "Action", type: "action" },
      { label: "Clothing", type: "vocab", cats: ["👕 Clothing & Accessories"] }
    ],
    build: s => ({
      en: `${cap(s[0].en)} forgot ${s[1].en.toLowerCase()} at home! Suddenly, a ${s[2].en.toLowerCase()}, ${s[3].en.toLowerCase()} pterodactyl crashed through the classroom window, dropped ${s[4].en.toLowerCase()} on the desk, and began ${s[5].ingEn} while wearing ${s[6].en.toLowerCase()}!`,
      es: `¡${cap(s[0].es)} olvidó ${s[1].es} en casa! De repente, un pterodáctilo ${s[2].es} y ${s[3].es} entró por la ventana del salón, dejó caer ${s[4].es} sobre el escritorio y empezó a ${s[5].infEs} mientras usaba ${s[6].es}.`
    })
  },
  {
    title: "9. Quicksand Rescue Mission (Misión de Rescate en Arenas Movedizas)",
    slots: [
      { label: "Hero", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs"] },
      { label: "Landscape", type: "vocab", cats: ["🌋 Landscapes & Terrain"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Everyday Object", type: "vocab", cats: ["📦 Everyday Objects"] },
      { label: "Animal", type: "vocab", cats: ["🐾 Pets & Animals", "🐄 Farm Animals"] },
      { label: "Body Part", type: "vocab", cats: ["🦴 Body Parts"] },
      { label: "Emotion", type: "vocab", cats: ["🎭 Emotions & Expressions"] }
    ],
    build: s => ({
      en: `While crossing ${s[1].en.toLowerCase()}, ${s[0].en.toLowerCase()} stepped into ${s[2].en.toLowerCase()} quicksand! Using ${s[3].en.toLowerCase()}, a clever ${s[4].en.replace(/^the\s+/i, '').toLowerCase()} pulled ${s[0].en.toLowerCase()} out by the ${s[5].en.replace(/^the\s+/i, '').toLowerCase()}. Everyone felt so ${s[6].en.toLowerCase()}!`,
      es: `Al cruzar ${s[1].es}, ${s[0].es} pisó arenas movedizas ${s[2].es}. Usando ${s[3].es}, un ${s[4].es.replace(/^(el|la)\s+/i, '')} inteligente sacó a ${s[0].es} jalándolo de ${s[5].es}. ¡Todos se sintieron muy ${s[6].es}!`
    })
  },
  {
    title: "10. The Stinky Fossil Mystery (El Misterio del Fósil Apestoso)",
    slots: [
      { label: "Detective / Career", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Bathroom Supply #1", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Bathroom Supply #2", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Wild Animal", type: "vocab", cats: ["🦁 Wild Animals"] },
      { label: "Action", type: "action" },
      { label: "Holiday", type: "vocab", cats: ["🎉 Holidays & Celebrations"] }
    ],
    build: s => ({
      en: `${cap(s[0].en)} dug up a ${s[1].en.toLowerCase()} T-Rex skull that smelled terrible! They scrubbed it with ${s[2].en.toLowerCase()} and sprayed ${s[3].en.toLowerCase()} on it until ${s[4].en.toLowerCase()} walked by and started ${s[5].ingEn} just in time for ${s[6].en.toLowerCase()}!`,
      es: `${cap(s[0].es)} desenterró un cráneo de T-Rex ${s[1].es} que olía terrible. Lo tallaron con ${s[2].es} y le rociaron ${s[3].es} hasta que pasó ${s[4].es} y empezó a ${s[5].infEs} justo a tiempo para ${s[6].es}.`
    })
  },
  {
    title: "11. Robot Chef Gone Wild (El Robot Cocinero Loco)",
    slots: [
      { label: "Family Member", type: "vocab", cats: ["👨‍👩‍👧‍👦 Family"] },
      { label: "Food #1", type: "vocab", cats: ["🍔 Food & Meals"] },
      { label: "Bathroom Item", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Clothing", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Emotion", type: "vocab", cats: ["🎭 Emotions & Expressions"] },
      { label: "Place", type: "vocab", cats: ["🏙️ Outside & Places"] }
    ],
    build: s => ({
      en: `The robot chef tried to cook ${s[1].en.toLowerCase()} for ${s[0].en.toLowerCase()}, but accidentally added ${s[2].en.toLowerCase()}! The ${s[3].en.toLowerCase()} explosion covered ${s[0].en.toLowerCase()}'s ${s[4].en.replace(/^the\s+/i, '').toLowerCase()} and made everyone ${s[5].en.toLowerCase()} all the way to ${s[6].en.toLowerCase()}!`,
      es: `El robot cocinero intentó cocinar ${s[1].es} para ${s[0].es}, pero agregó ${s[2].es} por accidente. La explosión ${s[3].es} cubrió ${s[4].es} de ${s[0].es} y puso a todos ${s[5].es} hasta llegar a ${s[6].es}.`
    })
  },
  {
    title: "12. Glacier Time Capsule (Cápsula del Tiempo en el Glaciar)",
    slots: [
      { label: "Explorer", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs"] },
      { label: "Adjective #1", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Clothing", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Object", type: "vocab", cats: ["📦 Everyday Objects"] },
      { label: "Animal", type: "vocab", cats: ["🦁 Wild Animals", "🐄 Farm Animals"] },
      { label: "Action", type: "action" },
      { label: "Number", type: "vocab", cats: ["📅 Days, Colors & Numbers"] }
    ],
    build: s => ({
      en: `Inside a ${s[1].en.toLowerCase()} glacier, ${s[0].en.toLowerCase()} found a frozen caveman wearing ${s[2].en.toLowerCase()} and holding ${s[3].en.toLowerCase()}! When the ice melted, ${s[4].en.toLowerCase()} jumped out and started ${s[5].ingEn} for ${s[6].en.toLowerCase()} hours!`,
      es: `Dentro de un glaciar ${s[1].es}, ${s[0].es} encontró un cavernícola congelado usando ${s[2].es} y sosteniendo ${s[3].es}. Cuando el hielo se derritió, ${s[4].es} saltó y empezó a ${s[5].infEs} durante ${s[6].es} horas.`
    })
  },
  {
    title: "13. Hollywood Dinosaur Audition (Audición de Dinosaurios en Hollywood)",
    slots: [
      { label: "Director / Person", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Wild Animal", type: "vocab", cats: ["🦁 Wild Animals"] },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Clothing", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Action", type: "action" },
      { label: "Prop Object", type: "vocab", cats: ["📦 Everyday Objects"] },
      { label: "Emotion", type: "vocab", cats: ["🎭 Emotions & Expressions"] }
    ],
    build: s => ({
      en: `${cap(s[0].en)} held auditions for a new dinosaur movie! A ${s[2].en.toLowerCase()} ${s[1].en.replace(/^the\s+/i, '').toLowerCase()} walked on stage wearing ${s[3].en.toLowerCase()}, began ${s[4].ingEn} with ${s[5].en.toLowerCase()}, and left the audience totally ${s[6].en.toLowerCase()}!`,
      es: `${cap(s[0].es)} hizo audiciones para una nueva película de dinosaurios. Un ${s[1].es.replace(/^(el|la)\s+/i, '')} ${s[2].es} subió al escenario usando ${s[3].es}, empezó a ${s[4].infEs} con ${s[5].es} y dejó al público totalmente ${s[6].es}.`
    })
  },
  {
    title: "14. The Giant Crystal Cave (La Cueva de los Cristales Gigantes)",
    slots: [
      { label: "Hero", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Direction", type: "vocab", cats: ["🧭 Directions & Positions"] },
      { label: "Adjective #1", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Adjective #2", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Pet / Animal", type: "vocab", cats: ["🐾 Pets & Animals"] },
      { label: "Food", type: "vocab", cats: ["🍔 Food & Meals"] },
      { label: "Faith / Virtue", type: "vocab", cats: ["✝️ Faith & God"] }
    ],
    build: s => ({
      en: `${cap(s[0].en)} crawled ${s[1].en.toLowerCase()} into a ${s[2].en.toLowerCase()}, ${s[3].en.toLowerCase()} crystal cavern. Inside, ${s[4].en.toLowerCase()} was guarding a pile of ${s[5].en.toLowerCase()}! With ${s[6].en.toLowerCase()}, they shared the feast together.`,
      es: `${cap(s[0].es)} gateó hacia ${s[1].es} dentro de una caverna de cristales ${s[2].es} y ${s[3].es}. Adentro, ${s[4].es} cuidaba un montón de ${s[5].es}. Con ${s[6].es}, compartieron el banquete juntos.`
    })
  },
  {
    title: "15. The Ultimate Expedition Finale (El Gran Final de la Expedición)",
    slots: [
      { label: "Day", type: "vocab", cats: ["📅 Days, Colors & Numbers"] },
      { label: "Hero", type: "vocab", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Landscape", type: "vocab", cats: ["🌋 Landscapes & Terrain"] },
      { label: "Action", type: "action" },
      { label: "Adjective", type: "vocab", cats: ["🎨 Descriptive Adjectives"] },
      { label: "Clothing", type: "vocab", cats: ["👕 Clothing & Accessories"] },
      { label: "Bathroom Item", type: "vocab", cats: ["🛁 Bathroom & Hygiene"] },
      { label: "Emotion", type: "vocab", cats: ["🎭 Emotions & Expressions"] }
    ],
    build: s => ({
      en: `On ${s[0].en}, ${s[1].en.toLowerCase()} stood at the edge of ${s[2].en.toLowerCase()} and decided to ${s[3].infEn}. While ${s[3].ingEn}, a ${s[4].en.toLowerCase()} Spinosaurus wearing ${s[5].en.toLowerCase()} handed ${s[1].en.toLowerCase()} ${s[6].en.toLowerCase()}! ${cap(s[1].en)} felt ${s[7].en.toLowerCase()}—best expedition ever!`,
      es: `El ${s[0].es}, ${s[1].es} estaba al borde de ${s[2].es} y decidió ${s[3].infEs}. Mientras estaba ${s[3].ingEs}, un espinosaurio ${s[4].es} que llevaba ${s[5].es} le entregó ${s[6].es} a ${s[1].es}. ${cap(s[1].es)} se sintió ${s[7].es}: ¡la mejor expedición de todas!`
    })
  }
];
