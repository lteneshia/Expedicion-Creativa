const DIRECTORS_CUT_STORIES = [
  {
    tier: 1, title: "1. La Expedición del Spinosaurus (Spinosaurus Expedition)",
    scenes: [
      { video: "vid_jungle_walk.mp4", tag: "🌿 Jungle Expedition", en: "Early in the morning, the {0} explorer walks through the misty jungle.", es: "Temprano por la mañana, el explorador {0} camina por la selva brumosa.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_fossil_dig.mp4", tag: "🦴 Fossil Excavation", en: "Near the river, they carefully brush away the dirt and discover a {0} skull!", es: "Cerca del río, cepillan con cuidado la tierra y descubren un cráneo {0}!", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_spino.mp4", tag: "🐊 Spinosaurus Encounter", en: "Suddenly, a giant Spinosaurus appears beside the water looking very {0}.", es: "De repente, un Spinosaurus gigante aparece junto al agua muy {0}.", slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }] },
      { video: "vid_museum_lab.mp4", tag: "🔬 Museum Laboratory", en: "Back at the museum laboratory, the scientists study the {0} specimen.", es: "De vuelta en el laboratorio del museo, los científicos estudian el espécimen {0}.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_celebration.mp4", tag: "🏆 Expedition Triumph", en: "Everyone celebrates the {0} discovery with their team!", es: "¡Todos celebran el descubrimiento {0} con su equipo!", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] }
    ]
  },
  {
    tier: 1, title: "2. Escape del Volcán Jurásico (Jurassic Volcano Escape)",
    scenes: [
      { video: "vid_triceratops.mp4", tag: "🦕 Triceratops Valley", en: "In a peaceful green valley, a {0} Triceratops eats ancient plants.", es: "En un valle verde y tranquilo, un Triceratops {0} come plantas antiguas.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_volcano.mp4", tag: "🌋 Volcano Eruption", en: "Without warning, the {0} volcano erupts with bright orange lava!", es: "Sin aviso, el volcán {0} hace erupción con lava naranja brillante!", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_trex.mp4", tag: "🦖 T-Rex Pursuit", en: "A fierce T-Rex roars loudly while the explorer feels {0} behind the rocks.", es: "Un T-Rex feroz ruge fuerte mientras el explorador se siente {0} detrás de las rocas.", slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }] },
      { video: "vid_pterodactyl.mp4", tag: "🦅 Sky Escape", en: "High above the canyon, a {0} Pteranodon soars through the smoky sky.", es: "Muy arriba del cañón, un Pteranodon {0} vuela por el cielo lleno de humo.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] },
      { video: "vid_night_camp.mp4", tag: "🌙 Safe Night Camp", en: "At night, the team rests safely beside the {0} campfire under the stars.", es: "Por la noche, el equipo descansa a salvo junto a la fogata {0} bajo las estrellas.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] }
    ]
  },
  {
    tier: 1, title: "3. El Secreto de la Cueva de Cristal (Crystal Cavern Secret)",
    scenes: [
      { video: "vid_storm.mp4", tag: "⛈️ Coastal Storm", en: "A {0} storm with thunder and lightning hits the prehistoric coast.", es: "Una tormenta {0} con truenos y relámpagos golpea la costa prehistórica.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_crystals.mp4", tag: "💎 Crystal Cavern", en: "Seeking shelter, the explorer enters a cavern full of {0} crystals.", es: "Buscando refugio, el explorador entra en una cueva llena de cristales {0}.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] },
      { video: "vid_robot.mp4", tag: "🤖 Clockwork Assistant", en: "A {0} clockwork robot scans the ancient fossil tracks on the cave floor.", es: "Un robot mecánico {0} escanea las huellas fósiles antiguas en el suelo de la cueva.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_ufo.mp4", tag: "🛸 Golden Time Portal", en: "Suddenly, a {0} golden portal opens above the jungle trees!", es: "¡De repente, un portal dorado {0} se abre sobre los árboles de la selva!", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_knight.mp4", tag: "🛡️ Ancient Guardian", en: "Out steps a {0} knight holding a bronze shield to protect the expedition.", es: "De allí sale un caballero {0} con un escudo de bronce para proteger la expedición.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] }
    ]
  },
  {
    tier: 1, title: "4. El Misterio del Hueso Dorado (Mystery of the Golden Bone)",
    scenes: [
      { video: "vid_museum_lab.mp4", tag: "🔬 Museum Lab", en: "Inside the museum lab, Dr. Maya examines a {0} map on the table.", es: "Dentro del laboratorio del museo, la Dra. Maya examina un mapa {0} en la mesa.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_jungle_walk.mp4", tag: "🌿 Jungle Trail", en: "With a backpack and compass, she hikes through the {0} forest.", es: "Con una mochila y una brújula, ella camina por el bosque {0}.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_fossil_dig.mp4", tag: "🦴 Dig Site", en: "Using a wooden brush, she uncovers a {0} fossil in the rock.", es: "Usando una brocha de madera, descubre un fósil {0} en la roca.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] },
      { video: "vid_triceratops.mp4", tag: "🦕 Gentle Giant", en: "Nearby, a {0} Triceratops watches quietly from the tall grass.", es: "Cerca de allí, un Triceratops {0} observa en silencio desde la hierba alta.", slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }] },
      { video: "vid_celebration.mp4", tag: "🏆 Basecamp", en: "The whole team feels {0} when the specimen arrives safely at camp.", es: "Todo el equipo se siente {0} cuando el espécimen llega a salvo al campamento.", slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }] }
    ]
  },
  {
    tier: 1, title: "5. Vuelo Sobre el Cañón Perdido (Flight Over the Lost Canyon)",
    scenes: [
      { video: "vid_night_camp.mp4", tag: "🌙 Dawn Camp", en: "Before sunrise, the camp is {0} under a sky full of stars.", es: "Antes del amanecer, el campamento está {0} bajo un cielo lleno de estrellas.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_pterodactyl.mp4", tag: "🦅 Canyon Flight", en: "At dawn, a {0} Pteranodon glides high above the misty river.", es: "Al amanecer, un Pteranodon {0} planea muy arriba del río brumoso.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_spino.mp4", tag: "🐊 River Bank", en: "Down below, a Spinosaurus catches a {0} fish in the shallow water.", es: "Abajo, un Spinosaurus atrapa un pez {0} en el agua poco profunda.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_crystals.mp4", tag: "💎 Hidden Cave", en: "The explorers find a {0} crystal glowing inside a cliffside cave.", es: "Los exploradores encuentran un cristal {0} brillando dentro de una cueva en el acantilado.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] },
      { video: "vid_museum_lab.mp4", tag: "🔬 Final Analysis", en: "In the laboratory, everyone writes notes in their {0} field notebooks.", es: "En el laboratorio, todos escriben notas en sus cuadernos de campo {0}.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] }
    ]
  },
  {
    tier: 1, title: "6. El Robot Paleontólogo (The Robot Paleontologist)",
    scenes: [
      { video: "vid_robot.mp4", tag: "🤖 Clockwork Bot", en: "A {0} brass robot walks carefully between ancient ferns.", es: "Un robot de bronce {0} camina con cuidado entre los helechos antiguos.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_fossil_dig.mp4", tag: "🦴 Deep Excavation", en: "Its sensors detect a {0} dinosaur tooth buried under the sand.", es: "Sus sensores detectan un diente de dinosaurio {0} enterrado bajo la arena.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_trex.mp4", tag: "🦖 Sudden Roar", en: "A {0} T-Rex steps out of the shadows and lets out a mighty roar.", es: "Un T-Rex {0} sale de las sombras y suelta un rugido poderoso.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_storm.mp4", tag: "⛈️ Rain & Thunder", en: "Heavy rain falls during a {0} storm over the rocky cliffs.", es: "Cae lluvia fuerte durante una tormenta {0} sobre los acantilados rocosos.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_celebration.mp4", tag: "🏆 Mission Complete", en: "The human crew and the robot are {0} after saving the fossil.", es: "La tripulación humana y el robot están {0} después de salvar el fósil.", slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }] }
    ]
  },
  {
    tier: 1, title: "7. Guardián del Portal Temporal (Guardian of the Time Portal)",
    scenes: [
      { video: "vid_ufo.mp4", tag: "🛸 Time Portal", en: "A {0} portal of golden light spins silently in the jungle clearing.", es: "Un portal {0} de luz dorada gira en silencio en el claro de la selva.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_knight.mp4", tag: "🛡️ Brave Knight", en: "A {0} knight arrives from the past to help the museum team.", es: "Un caballero {0} llega del pasado para ayudar al equipo del museo.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_volcano.mp4", tag: "🌋 Lava Ridge", en: "Together they cross a {0} mountain near an active volcano.", es: "Juntos cruzan una montaña {0} cerca de un volcán activo.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_triceratops.mp4", tag: "🦕 Herd Crossing", en: "They pause to admire a {0} Triceratops grazing in the sunlight.", es: "Se detienen para admirar un Triceratops {0} pastando bajo la luz del sol.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_night_camp.mp4", tag: "🌙 Campfire Stories", en: "Around the fire at night, everyone feels {0} and ready for tomorrow.", es: "Alrededor del fuego por la noche, todos se sienten {0} y listos para mañana.", slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }] }
    ]
  },
  {
    tier: 1, title: "8. Tormenta en la Costa Cretácica (Storm on the Cretaceous Coast)",
    scenes: [
      { video: "vid_jungle_walk.mp4", tag: "🌿 Coastal Forest", en: "Two friends explore a {0} trail leading toward the ocean.", es: "Dos amigos exploran un sendero {0} que lleva hacia el océano.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_storm.mp4", tag: "⛈️ Ocean Lightning", en: "Dark clouds bring a {0} wind and bright lightning over the waves.", es: "Las nubes oscuras traen un viento {0} y relámpagos brillantes sobre las olas.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_crystals.mp4", tag: "💎 Shelter Cave", en: "Inside a dry cave, they find a {0} lantern and shining crystals.", es: "Dentro de una cueva seca, encuentran una linterna {0} y cristales brillantes.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] },
      { video: "vid_pterodactyl.mp4", tag: "🦅 Clearing Skies", en: "After the rain, a {0} Pteranodon flies above the sunlit canyon.", es: "Después de la lluvia, un Pteranodon {0} vuela sobre el cañón soleado.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] },
      { video: "vid_celebration.mp4", tag: "🏆 Safe Return", en: "Back at basecamp, the explorers receive a {0} golden badge.", es: "De vuelta en el campamento base, los exploradores reciben una insignia dorada {0}.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] }
    ]
  },
  {
    tier: 1, title: "9. La Huella del Tiranosaurio (Footprint of the Tyrannosaurus)",
    scenes: [
      { video: "vid_fossil_dig.mp4", tag: "🦴 Trackway Dig", en: "In the morning sun, the team measures a {0} footprint in the mud.", es: "Bajo el sol de la mañana, el equipo mide una huella {0} en el barro.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_trex.mp4", tag: "🦖 Valley Predator", en: "Across the valley, a {0} T-Rex watches from behind the boulders.", es: "Al otro lado del valle, un T-Rex {0} observa detrás de las rocas.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_spino.mp4", tag: "🐊 River Crossing", en: "Near the river, a Spinosaurus moves through the {0} water.", es: "Cerca del río, un Spinosaurus se mueve por el agua {0}.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_museum_lab.mp4", tag: "🔬 Fossil Cast", en: "In the lab, scientists clean a {0} bone with precision tools.", es: "En el laboratorio, los científicos limpian un hueso {0} con herramientas de precisión.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_night_camp.mp4", tag: "🌙 Quiet Night", en: "Under the crescent moon, the camp is peaceful and {0}.", es: "Bajo la luna creciente, el campamento está tranquilo y {0}.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] }
    ]
  },
  {
    tier: 1, title: "10. Aventura en el Museo Nocturno (Night at the Museum Lab)",
    scenes: [
      { video: "vid_museum_lab.mp4", tag: "🔬 Evening Lab", en: "Late in the afternoon, the museum lab looks {0} in the golden light.", es: "Al final de la tarde, el laboratorio del museo se ve {0} bajo la luz dorada.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_robot.mp4", tag: "🤖 Lab Helper", en: "The {0} robot organizes glass jars of amber on the wooden shelf.", es: "El robot {0} organiza frascos de vidrio con ámbar en el estante de madera.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_ufo.mp4", tag: "🛸 Portal Flash", en: "A {0} light flashes outside the window near the garden.", es: "Una luz {0} destella fuera de la ventana cerca del jardín.", slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }] },
      { video: "vid_knight.mp4", tag: "🛡️ Museum Watch", en: "A {0} knight stands guard beside the ancient stone arch.", es: "Un caballero {0} hace guardia junto al antiguo arco de piedra.", slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }] },
      { video: "vid_celebration.mp4", tag: "🏆 Morning Toast", en: "By morning, the whole team feels {0} about their new exhibit.", es: "Por la mañana, todo el equipo se siente {0} por su nueva exhibición.", slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }] }
    ]
  }
];
const VIDEO_LIBRARY_CATALOG = [
  { file: "vid_jungle_walk.mp4", label: "🌿 Jungle Expedition" },
  { file: "vid_fossil_dig.mp4", label: "🦴 Fossil Excavation" },
  { file: "vid_spino.mp4", label: "🐊 Spinosaurus River" },
  { file: "vid_trex.mp4", label: "🦖 T-Rex Valley" },
  { file: "vid_triceratops.mp4", label: "🦕 Triceratops Meadow" },
  { file: "vid_pterodactyl.mp4", label: "🦅 Pteranodon Canyon" },
  { file: "vid_volcano.mp4", label: "🌋 Volcano Eruption" },
  { file: "vid_storm.mp4", label: "⛈️ Coastal Storm" },
  { file: "vid_night_camp.mp4", label: "🌙 Starry Night Camp" },
  { file: "vid_museum_lab.mp4", label: "🔬 Museum Laboratory" },
  { file: "vid_robot.mp4", label: "🤖 Clockwork Robot" },
  { file: "vid_knight.mp4", label: "🛡️ Explorer Knight" },
  { file: "vid_crystals.mp4", label: "💎 Crystal Cavern" },
  { file: "vid_ufo.mp4", label: "🛸 Golden Time Portal" },
  { file: "vid_celebration.mp4", label: "🏆 Basecamp Celebration" }
];

const CUSTOM_CHARACTERS = [
  { es: "El paleontólogo", en: "The paleontologist" },
  { es: "La científica", en: "The scientist (f)" },
  { es: "Mi mejor amigo y yo", en: "My best friend and I" },
  { es: "El equipo de exploradores", en: "The team of explorers" },
  { es: "El robot de bronce", en: "The brass robot" },
  { es: "El caballero valiente", en: "The brave knight" },
  { es: "El estudiante curioso", en: "The curious student" },
  { es: "Mi hermano mayor", en: "My older brother" },
  { es: "Mi hermana menor", en: "My younger sister" },
  { es: "El profesor de ciencias", en: "The science professor" },
  { es: "El Spinosaurus gigante", en: "The giant Spinosaurus" },
  { es: "El T-Rex feroz", en: "The fierce T-Rex" },
  { es: "El Triceratops tranquilo", en: "The peaceful Triceratops" },
  { es: "El Pteranodon veloz", en: "The fast Pteranodon" },
  { es: "El perro fiel", en: "The loyal dog" },
  { es: "El viajero del tiempo", en: "The time traveler" }
];

const CUSTOM_ACTIONS = [
  { es: "explora el lugar con una lupa y una brújula.", en: "explores the area with a magnifying glass and compass." },
  { es: "descubre un fósil antiguo brillante en la roca.", en: "discovers a glowing ancient fossil in the rock." },
  { es: "cepilla con cuidado un cráneo de dinosaurio.", en: "carefully brushes a dinosaur skull." },
  { es: "escribe notas importantes en su cuaderno de campo.", en: "writes important notes in their field notebook." },
  { es: "corre rápidamente hacia un lugar seguro.", en: "runs quickly toward a safe place." },
  { es: "observa el horizonte con mucha curiosidad.", en: "watches the horizon with great curiosity." },
  { es: "escucha un rugido fuerte en la distancia.", en: "hears a loud roar in the distance." },
  { es: "busca refugio de la tormenta y los relámpagos.", en: "looks for shelter from the storm and lightning." },
  { es: "encuentra cristales brillantes de color esmeralda.", en: "finds glowing emerald crystals." },
  { es: "cruza el río brumoso con mucho cuidado.", en: "crosses the misty river very carefully." },
  { es: "vuela muy alto sobre el cañón dorado.", en: "flies very high above the golden canyon." },
  { es: "estudia las huellas antiguas en el barro.", en: "studies the ancient footprints in the mud." },
  { es: "abre un portal misterioso de luz dorada.", en: "opens a mysterious portal of golden light." },
  { es: "protege al equipo con un escudo antiguo.", en: "protects the team with an ancient shield." },
  { es: "descansa junto a la fogata bajo las estrellas.", en: "rests beside the campfire under the stars." },
  { es: "toma fotos increíbles del descubrimiento.", en: "takes incredible photos of the discovery." },
  { es: "ayuda a su amigo a subir la montaña rocosa.", en: "helps their friend climb the rocky mountain." },
  { es: "celebra el gran éxito con todo el equipo.", en: "celebrates the great success with the whole team." }
];
let studioMode = 'directors';

function playLockedVideoScenes(sceneList) {
  const wrap = document.getElementById('movieStageWrap');
  if (wrap) wrap.style.display = 'block';
  if (typeof storyboardTimer !== 'undefined' && storyboardTimer) clearTimeout(storyboardTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();

  storyScenes = sceneList.map(s => ({
    en: s.en,
    es: s.es,
    videoFile: s.video,
    fallbackImg: "scene_jungle.png",
    tag: s.tag
  }));

  currentSceneIdx = 0;
  isAutoPlayingMovie = true;
  if (typeof renderStoryboardFrame === 'function') renderStoryboardFrame(0);
}

function initStudio() {
  const host = document.getElementById('studio');
  if (!host) return;

  host.innerHTML = `
    <div class="control-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
        <h2 style="margin:0; font-size:1.28rem;">🎬 Video Cinema Studio</h2>
        <div style="display:flex; gap:5px;">
          <button type="button" class="btn ${studioMode === 'directors' ? 'active-sub' : 'btn-alt'}" style="margin:0; padding:6px 11px; font-size:0.75rem;" onclick="studioMode='directors'; initStudio();">🎬 Director's Cut</button>
          <button type="button" class="btn ${studioMode === 'custom4' ? 'active-sub' : 'btn-alt'}" style="margin:0; padding:6px 11px; font-size:0.75rem;" onclick="studioMode='custom4'; initStudio();">🎞️ Make Your Own</button>
        </div>
      </div>
      <div id="studioSubControls"></div>
    </div>

    <div id="inlineStoryBox" style="background:#ffffff; border:1px solid rgba(166,138,86,0.38); border-top:3px solid #3b6e4c; border-radius:16px; padding:16px 14px; line-height:2.0; font-size:0.96rem; color:#232624; box-shadow:0 8px 22px rgba(24,27,25,0.05);"></div>

    <div id="movieStageWrap" style="display:none; margin-top:14px; text-align:center;">
      <div id="stageSubtitle" style="display:none;"></div>
      <div id="canvas3dBox" style="display:flex; justify-content:center;"></div>
    </div>

    <div id="scriptOutput" style="display:none; margin-top:14px;"></div>

    <details class="control-card" style="margin-top:14px; margin-bottom:0;">
      <summary style="font-weight:700; color:#176564; cursor:pointer; font-size:0.88rem;">📚 Saved Bilingual Stories</summary>
      <div id="savedScenesList" style="margin-top:8px; font-size:0.85rem; color:#5c635e;">No saved stories yet.</div>
    </details>
  `;

  if (studioMode === 'directors') renderDirectorsCutEditor();
  else renderCustomFourClipBuilder();
  if (typeof renderSavedScenes === 'function') renderSavedScenes();
}

function buildGroupedDirectorOptions() {
  const tiers = [
    { level: 1, label: "🌱 Tier 1 · Field Expeditions (Beginner · 5 Scenes)" },
    { level: 2, label: "🧭 Tier 2 · Advanced Chronicles (Intermediate · 6 Scenes)" },
    { level: 3, label: "🏆 Tier 3 · Master Sagas (Challenge · 7 Scenes)" }
  ];
  return tiers.map(t => {
    const matching = DIRECTORS_CUT_STORIES
      .map((s, idx) => ({ s, idx }))
      .filter(item => (item.s.tier || 1) === t.level);
    if (!matching.length) return '';
    return `<optgroup label="${t.label}">
      ${matching.map(item => `<option value="${item.idx}">${item.s.title}</option>`).join('')}
    </optgroup>`;
  }).join('');
}

function renderDirectorsCutEditor() {
  const ctrl = document.getElementById('studioSubControls');
  ctrl.innerHTML = `
    <select id="dcStorySelect" class="choice-btn" style="margin:0 0 8px;" onchange="renderDirectorsCutBlanks()">
      ${buildGroupedDirectorOptions()}
    </select>
    <div style="display:flex; gap:8px;">
      <button type="button" class="btn btn-alt" style="flex:1; margin:0;" onclick="autoFillDirectorsCut()">🎲 Auto-Fill Words</button>
      <button type="button" class="btn" style="flex:1.4; margin:0;" onclick="launchDirectorsCutMovie()">🎥 Play Video Story</button>
    </div>
  `;
  renderDirectorsCutBlanks();
}

function renderDirectorsCutBlanks() {
  const idx = Number(document.getElementById('dcStorySelect').value || 0);
  const story = DIRECTORS_CUT_STORIES[idx];
  const box = document.getElementById('inlineStoryBox');

  const linesHtml = story.scenes.map((sc, sIdx) => {
    const line = sc.en.replace(/\{(\d+)\}/g, (_, slotNum) => {
      const slot = sc.slots[Number(slotNum)];
      const pool = typeof getStoryPool === 'function' ? getStoryPool(slot.cats) : [{ es: "grande", en: "big" }];
      const opts = pool.map((w, wIdx) => `<option value="${wIdx}">${w.es} (${w.en})</option>`).join('');
      return `<select id="dcSlot_${sIdx}_${slotNum}" style="display:inline-block; width:auto; max-width:195px; padding:2px 8px; margin:2px; border:1px solid #a68a56; border-radius:8px; background:#fdf8ee; color:#176564; font-weight:600; font-size:0.85rem;">
        <option value="" disabled selected>${slot.label}</option>
        ${opts}
      </select>`;
    });
    return `<div style="margin-bottom:8px; padding-bottom:6px; border-bottom:1px dashed rgba(166,138,86,0.25);">
      <span style="font-size:0.7rem; font-weight:700; color:#84764f; text-transform:uppercase; display:block; line-height:1.2;">${sc.tag}</span>
      ${line}
    </div>`;
  }).join('');

  box.innerHTML = `
    ${linesHtml}
    <button type="button" class="btn" style="width:100%; margin-top:8px; padding:10px;" onclick="launchDirectorsCutMovie()">🎥 Play Video Story</button>
  `;
}
function autoFillDirectorsCut() {
  document.querySelectorAll('[id^="dcSlot_"]').forEach(sel => {
    if (sel.options.length > 1) sel.selectedIndex = 1 + Math.floor(Math.random() * (sel.options.length - 1));
  });
}

function launchDirectorsCutMovie() {
  const idx = Number(document.getElementById('dcStorySelect').value || 0);
  const story = DIRECTORS_CUT_STORIES[idx];

  const builtScenes = story.scenes.map((sc, sIdx) => {
    const chosen = sc.slots.map((slot, slotNum) => {
      const pool = typeof getStoryPool === 'function' ? getStoryPool(slot.cats) : [{ es: "grande", en: "big" }];
      const sel = document.getElementById(`dcSlot_${sIdx}_${slotNum}`);
      const pickIdx = (sel && sel.value !== "") ? Number(sel.value) : Math.floor(Math.random() * pool.length);
      if (sel && sel.value === "") sel.selectedIndex = pickIdx + 1;
      return pool[pickIdx];
    });
    return {
      video: sc.video,
      tag: sc.tag,
      en: sc.en.replace(/\{(\d+)\}/g, (_, n) => chosen[Number(n)].en.toLowerCase()),
      es: sc.es.replace(/\{(\d+)\}/g, (_, n) => chosen[Number(n)].es)
    };
  });

  currentEnglishScene = builtScenes.map(s => s.en).join(' ');
  translatedSpanishScene = builtScenes.map(s => s.es).join(' ');

  if (typeof renderBilingualPanels === 'function') {
    renderBilingualPanels(story.title, currentEnglishScene, translatedSpanishScene, true);
  }
  if (typeof completeDailyQuest === 'function') completeDailyQuest('q_story');
  playLockedVideoScenes(builtScenes);
  document.getElementById('movieStageWrap').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function randomizeCustomFourClips() {
  Array.from({ length: 4 }, (_, i) => {
    const vEl = document.getElementById(`c4Vid_${i}`);
    const sEl = document.getElementById(`c4Subj_${i}`);
    const aEl = document.getElementById(`c4Act_${i}`);
    if (vEl) vEl.selectedIndex = Math.floor(Math.random() * VIDEO_LIBRARY_CATALOG.length);
    if (sEl) sEl.selectedIndex = Math.floor(Math.random() * CUSTOM_CHARACTERS.length);
    if (aEl) aEl.selectedIndex = Math.floor(Math.random() * CUSTOM_ACTIONS.length);
  });
}

function renderCustomFourClipBuilder() {
  document.getElementById('studioSubControls').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
      <span style="font-size:0.8rem; color:#5c635e;">Direct your own <strong>4-scene film</strong>:</span>
      <button type="button" class="btn btn-alt" style="margin:0; padding:5px 11px; font-size:0.74rem;" onclick="randomizeCustomFourClips()">🎲 Randomize Film</button>
    </div>
  `;

  const box = document.getElementById('inlineStoryBox');
  box.innerHTML = Array.from({ length: 4 }, (_, i) => `
    <div style="background:#faf8f3; border:1px solid rgba(166,138,86,0.35); border-radius:12px; padding:10px; margin-bottom:8px;">
      <div style="font-size:0.74rem; font-weight:700; color:#176564; margin-bottom:4px;">🎬 SCENE ${i + 1} · VIDEO CLIP</div>
      <select id="c4Vid_${i}" style="margin:0 0 6px; padding:7px 10px; font-size:0.84rem; font-weight:600; color:#176564;">
        ${VIDEO_LIBRARY_CATALOG.map((v, vIdx) => `<option value="${vIdx}" ${vIdx === i ? 'selected' : ''}>${v.label}</option>`).join('')}
      </select>
      <div style="font-size:0.7rem; font-weight:700; color:#84764f; margin-bottom:2px;">WHO (CHARACTER):</div>
      <select id="c4Subj_${i}" style="margin:0 0 6px; padding:6px 8px; font-size:0.8rem;">
        ${CUSTOM_CHARACTERS.map((s, sIdx) => `<option value="${sIdx}" ${sIdx === i ? 'selected' : ''}>${s.es} (${s.en})</option>`).join('')}
      </select>
      <div style="font-size:0.7rem; font-weight:700; color:#84764f; margin-bottom:2px;">WHAT HAPPENS (ACTION):</div>
      <select id="c4Act_${i}" style="margin:0; padding:6px 8px; font-size:0.8rem;">
        ${CUSTOM_ACTIONS.map((a, aIdx) => `<option value="${aIdx}" ${aIdx === i ? 'selected' : ''}>${a.es} (${a.en})</option>`).join('')}
      </select>
    </div>
  `).join('') + `
    <button type="button" class="btn" style="width:100%; margin-top:4px; padding:10px;" onclick="playCustomFourClipMovie()">🎥 Play My 4-Scene Movie</button>
  `;
}

function playCustomFourClipMovie() {
  const built = Array.from({ length: 4 }, (_, i) => {
    const v = VIDEO_LIBRARY_CATALOG[Number(document.getElementById(`c4Vid_${i}`).value)];
    const s = CUSTOM_CHARACTERS[Number(document.getElementById(`c4Subj_${i}`).value)];
    const a = CUSTOM_ACTIONS[Number(document.getElementById(`c4Act_${i}`).value)];
    return {
      video: v.file,
      tag: v.label,
      es: `${s.es} ${a.es}`,
      en: `${s.en} ${a.en}`
    };
  });

  currentEnglishScene = built.map(b => b.en).join(' ');
  translatedSpanishScene = built.map(b => b.es).join(' ');

  if (typeof renderBilingualPanels === 'function') {
    renderBilingualPanels("My Custom 4-Scene Movie", currentEnglishScene, translatedSpanishScene, true);
  }
  if (typeof completeDailyQuest === 'function') completeDailyQuest('q_story');
  playLockedVideoScenes(built);
  document.getElementById('movieStageWrap').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
