const STORY_BLUEPRINTS = [
  {
    title: "1. The Erupting Volcano Dig (La Excavación del Volcán)",
    slots: [
      { label: "Hero (Career/Family)", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Dinosaur / Wild Animal", cats: ["🦁 Wild Animals", "🐾 Pets & Animals"] },
      { label: "Everyday Object", cats: ["📦 Everyday Objects", "🏫 School & Supplies"] },
      { label: "Place", cats: ["🏙️ Outside & Places"] }
    ],
    build: s => ({
      en: `Near the fiery volcano, ${s[0].en} discovered a giant ${s[1].en}! Quickly, ${s[0].en} grabbed ${s[2].en} and ran toward ${s[3].en}.`,
      es: `Cerca del volcán ardiente, ${s[0].es} descubrió ${s[1].es} gigante. Rápidamente, ${s[0].es} agarró ${s[2].es} y corrió hacia ${s[3].es}.`
    })
  },
  {
    title: "2. Midnight in the Secret Lab (Medianoche en el Laboratorio)",
    slots: [
      { label: "Scientist / Person", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Object / Tool", cats: ["📦 Everyday Objects", "🏫 School & Supplies"] },
      { label: "Animal Creature", cats: ["🦁 Wild Animals", "🐄 Farm Animals"] },
      { label: "Food / Snack", cats: ["🍔 Food & Meals"] }
    ],
    build: s => ({
      en: `At midnight in the secret lab, ${s[0].en} accidentally scanned ${s[1].en}. Suddenly, a glowing ${s[2].en} appeared and ate ${s[3].en}!`,
      es: `A medianoche en el laboratorio secreto, ${s[0].es} escaneó accidentalmente ${s[1].es}. De repente, apareció ${s[2].es} brillante y se comió ${s[3].es}.`
    })
  },
  {
    title: "3. The Stormy Night Skeleton Chase (Persecución en la Noche Tormentosa)",
    slots: [
      { label: "Explorer", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Place", cats: ["🏙️ Outside & Places"] },
      { label: "Object Used as Shield", cats: ["📦 Everyday Objects", "🏠 Home & Clothing"] },
      { label: "Direction", cats: ["🧭 Directions & Positions"] }
    ],
    build: s => ({
      en: `On a stormy night at ${s[1].en}, ${s[0].en} was chased by an ancient skeleton! ${s[0].en} threw ${s[2].en} and escaped ${s[3].en}.`,
      es: `En una noche tormentosa en ${s[1].es}, ${s[0].es} fue perseguido por un esqueleto antiguo. ${s[0].es} tiró ${s[2].es} y escapó hacia ${s[3].es}.`
    })
  },
  {
    title: "4. Spinosaurus River Expedition (Expedición del Espinosaurio)",
    slots: [
      { label: "Team Leader", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Body Part", cats: ["🦴 Body Parts"] },
      { label: "Everyday Object", cats: ["📦 Everyday Objects"] },
      { label: "Wild Animal", cats: ["🦁 Wild Animals"] }
    ],
    build: s => ({
      en: `By the river, ${s[0].en} found a Spinosaurus footprint bigger than ${s[1].en}! Using ${s[2].en}, they tracked it right past ${s[3].en}.`,
      es: `Junto al río, ${s[0].es} encontró una huella de espinosaurio más grande que ${s[1].es}. Usando ${s[2].es}, la rastrearon justo al lado de ${s[3].es}.`
    })
  },
  {
    title: "5. The UFO Over Camp (El Ovni Sobre el Campamento)",
    slots: [
      { label: "Camper", cats: ["👨‍👩‍👧‍👦 Family", "👩‍⚕️ Careers & Jobs"] },
      { label: "Farm Animal", cats: ["🐄 Farm Animals", "🐾 Pets & Animals"] },
      { label: "Object", cats: ["📦 Everyday Objects"] },
      { label: "Holiday / Celebration", cats: ["🎉 Holidays & Celebrations"] }
    ],
    build: s => ({
      en: `During ${s[3].en}, ${s[0].en} saw a UFO hovering above ${s[1].en} at camp! ${s[0].en} took a photo with ${s[2].en} before it flew away.`,
      es: `Durante ${s[3].es}, ${s[0].es} vio un ovni flotando sobre ${s[1].es} en el campamento. ${s[0].es} tomó una foto con ${s[2].es} antes de que volara.`
    })
  },
  {
    title: "6. The Brave Knight's Fossil Quest (La Misión del Caballero Valiente)",
    slots: [
      { label: "Hero", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Destination", cats: ["🏙️ Outside & Places"] },
      { label: "Treasure Object", cats: ["📦 Everyday Objects", "✝️ Faith & God"] },
      { label: "Creature", cats: ["🦁 Wild Animals"] }
    ],
    build: s => ({
      en: `The brave knight and ${s[0].en} journeyed to ${s[1].en} to protect ${s[2].en} from a giant ${s[3].en}.`,
      es: `El caballero valiente y ${s[0].es} viajaron a ${s[1].es} para proteger ${s[2].es} de ${s[3].es} gigante.`
    })
  },
  {
    title: "7. Dinosaur in the Kitchen (Un Dinosaurio en la Cocina)",
    slots: [
      { label: "Family Member", cats: ["👨‍👩‍👧‍👦 Family"] },
      { label: "Food Item", cats: ["🍔 Food & Meals"] },
      { label: "Home Item", cats: ["🏠 Home & Clothing", "📦 Everyday Objects"] },
      { label: "Action", cats: ["🚦 Everyday Actions & Commands"] }
    ],
    build: s => ({
      en: `${s[0].en} walked into the kitchen and saw a baby Triceratops eating ${s[1].en} on top of ${s[2].en}! Everyone yelled: "${s[3].en}!"`,
      es: `${s[0].es} entró en la cocina y vio un triceratops bebé comiendo ${s[1].es} encima de ${s[2].es}. Todos gritaron: "¡${s[3].es}!"`
    })
  },
  {
    title: "8. The Museum Robot Malfunction (El Robot del Museo)",
    slots: [
      { label: "Worker", cats: ["👩‍⚕️ Careers & Jobs"] },
      { label: "School / Lab Item", cats: ["🏫 School & Supplies", "📦 Everyday Objects"] },
      { label: "Body Part", cats: ["🦴 Body Parts"] },
      { label: "Place", cats: ["🏙️ Outside & Places"] }
    ],
    build: s => ({
      en: `The museum robot dropped ${s[1].en} on ${s[0].en}'s ${s[2].en} and rolled all the way to ${s[3].en}!`,
      es: `El robot del museo dejó caer ${s[1].es} sobre ${s[2].es} de ${s[0].es} y rodó hasta ${s[3].es}.`
    })
  }
    ,
  {
    title: "9. Pterodactyl Sky Rescue (Rescate en el Cielo)",
    slots: [
      { label: "Person", cats: ["👨‍👩‍👧‍👦 Family", "👩‍⚕️ Careers & Jobs"] },
      { label: "Object", cats: ["📦 Everyday Objects"] },
      { label: "Place", cats: ["🏙️ Outside & Places"] },
      { label: "Animal", cats: ["🐾 Pets & Animals", "🦁 Wild Animals"] }
    ],
    build: s => ({
      en: `A giant pterodactyl swooped down, grabbed ${s[1].en} from ${s[0].en}, and flew over ${s[2].en} with ${s[3].en} watching!`,
      es: `Un pterodáctilo gigante bajó volando, agarró ${s[1].es} de ${s[0].es} y voló sobre ${s[2].es} mientras ${s[3].es} miraba.`
    })
  },
  {
    title: "10. The Crystal Cave Discovery (La Cueva de Cristales)",
    slots: [
      { label: "Explorer", cats: ["👩‍⚕️ Careers & Jobs", "👨‍👩‍👧‍👦 Family"] },
      { label: "Faith / Virtue", cats: ["✝️ Faith & God"] },
      { label: "Tool / Object", cats: ["📦 Everyday Objects"] },
      { label: "Wild Animal", cats: ["🦁 Wild Animals"] }
    ],
    build: s => ({
      en: `With ${s[1].en} and ${s[2].en}, ${s[0].en} entered the dark crystal cave and befriended ${s[3].en}.`,
      es: `Con ${s[1].es} y ${s[2].es}, ${s[0].es} entró en la cueva oscura de cristales y se hizo amigo de ${s[3].es}.`
    })
  },
  {
    title: "11. Time-Traveling Lunch Box (La Lonchera Viajera en el Tiempo)",
    slots: [
      { label: "Student / Kid", cats: ["👨‍👩‍👧‍👦 Family", "👩‍⚕️ Careers & Jobs"] },
      { label: "Food", cats: ["🍔 Food & Meals"] },
      { label: "School Item", cats: ["🏫 School & Supplies"] },
      { label: "Place", cats: ["🏙️ Outside & Places"] }
    ],
    build: s => ({
      en: `When ${s[0].en} opened ${s[1].en} at school, ${s[2].en} glowed and teleported everyone straight to ${s[3].en} in the Jurassic era!`,
      es: `Cuando ${s[0].es} abrió ${s[1].es} en la escuela, ${s[2].es} brilló y teletransportó a todos directamente a ${s[3].es} en la era jurásica.`
    })
  },
  {
    title: "12. Farmyard Fossil Surprise (Sorpresa Fósil en la Granja)",
    slots: [
      { label: "Farmer / Person", cats: ["🐄 Farm Animals", "👩‍⚕️ Careers & Jobs"] },
      { label: "Farm Animal", cats: ["🐄 Farm Animals"] },
      { label: "Object", cats: ["📦 Everyday Objects"] },
      { label: "Food", cats: ["🍔 Food & Meals"] }
    ],
    build: s => ({
      en: `While ${s[0].en} was feeding ${s[1].en}, they dug up a dinosaur skull next to ${s[2].en} and celebrated with ${s[3].en}!`,
      es: `Mientras ${s[0].es} alimentaba a ${s[1].es}, desenterraron un cráneo de dinosaurio junto a ${s[2].es} y celebraron con ${s[3].es}.`
    })
  },
  {
    title: "13. Movie Director's Big Scene (La Gran Escena del Director)",
    slots: [
      { label: "Star Actor", cats: ["👩‍⚕️ Careers & Jobs", "🦁 Wild Animals"] },
      { label: "Prop Object", cats: ["📦 Everyday Objects", "🏠 Home & Clothing"] },
      { label: "Place", cats: ["🏙️ Outside & Places"] },
      { label: "Holiday", cats: ["🎉 Holidays & Celebrations"] }
    ],
    build: s => ({
      en: `"Lights, camera, action!" shouted the director as ${s[0].en} held ${s[1].en} at ${s[2].en} for our ${s[3].en} movie!`,
      es: `"¡Luces, cámara, acción!" gritó el director mientras ${s[0].es} sostenía ${s[1].es} en ${s[2].es} para nuestra película de ${s[3].es}.`
    })
  },
  {
    title: "14. Blessing on the Expedition (Bendición en la Expedición)",
    slots: [
      { label: "Family Member", cats: ["👨‍👩‍👧‍👦 Family"] },
      { label: "Faith Word", cats: ["✝️ Faith & God"] },
      { label: "Destination", cats: ["🏙️ Outside & Places"] },
      { label: "Pet / Animal", cats: ["🐾 Pets & Animals"] }
    ],
    build: s => ({
      en: `Before leaving for ${s[2].en}, ${s[0].en} prayed for ${s[1].en} while ${s[3].en} waited happily by the tent.`,
      es: `Antes de salir hacia ${s[2].es}, ${s[0].es} oró pidiendo ${s[1].es} mientras ${s[3].es} esperaba felizmente junto a la tienda.`
    })
  },
  {
    title: "15. The Giant Footprint Mystery (El Misterio de la Huella Gigante)",
    slots: [
      { label: "Detective / Career", cats: ["👩‍⚕️ Careers & Jobs"] },
      { label: "Direction", cats: ["🧭 Directions & Positions"] },
      { label: "Object Clue", cats: ["📦 Everyday Objects"] },
      { label: "Wild Animal", cats: ["🦁 Wild Animals"] }
    ],
    build: s => ({
      en: `${s[0].en} followed the giant tracks ${s[1].en}, found ${s[2].en} on the ground, and came face-to-face with ${s[3].en}!`,
      es: `${s[0].es} siguió las huellas gigantes hacia ${s[1].es}, encontró ${s[2].es} en el suelo y quedó cara a cara con ${s[3].es}.`
    })
  }

];
