const DIRECTORS_CUT_STORIES = [
  {
    title: "1. La Expedición del Spinosaurus (Spinosaurus Expedition)",
    scenes: [
      {
        video: "vid_jungle_walk.mp4", tag: "🌿 Jungle Expedition",
        en: "Early in the morning, the {0} explorer walks through the misty jungle.",
        es: "Temprano por la mañana, el explorador {0} camina por la selva brumosa.",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_fossil_dig.mp4", tag: "🦴 Fossil Excavation",
        en: "Near the river, they carefully brush away the dirt and discover a {0} skull!",
        es: "Cerca del río, cepillan con cuidado la tierra y descubren un cráneo {0}!",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_spino.mp4", tag: "🐊 Spinosaurus Encounter",
        en: "Suddenly, a giant Spinosaurus appears beside the water looking very {0}.",
        es: "De repente, un Spinosaurus gigante aparece junto al agua muy {0}.",
        slots: [{ label: "Emotion / State", cats: ["🎭 Emotions & Expressions"] }]
      },
      {
        video: "vid_museum_lab.mp4", tag: "🔬 Museum Laboratory",
        en: "Back at the museum laboratory, the scientists study the {0} specimen.",
        es: "De vuelta en el laboratorio del museo, los científicos estudian el espécimen {0}.",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_celebration.mp4", tag: "🏆 Expedition Triumph",
        en: "Everyone celebrates the {0} discovery with their team!",
        es: "¡Todos celebran el descubrimiento {0} con su equipo!",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      }
    ]
  },
  {
    title: "2. Escape del Volcán Jurásico (Jurassic Volcano Escape)",
    scenes: [
      {
        video: "vid_triceratops.mp4", tag: "🦕 Triceratops Valley",
        en: "In a peaceful green valley, a {0} Triceratops eats ancient plants.",
        es: "En un valle verde y tranquilo, un Triceratops {0} come plantas antiguas.",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_volcano.mp4", tag: "🌋 Volcano Eruption",
        en: "Without warning, the {0} volcano erupts with bright orange lava!",
        es: "Sin aviso, el volcán {0} hace erupción con lava naranja brillante!",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_trex.mp4", tag: "🦖 T-Rex Pursuit",
        en: "A fierce T-Rex roars loudly while the explorer feels {0} behind the rocks.",
        es: "Un T-Rex feroz ruge fuerte mientras el explorador se siente {0} detrás de las rocas.",
        slots: [{ label: "Emotion", cats: ["🎭 Emotions & Expressions"] }]
      },
      {
        video: "vid_pterodactyl.mp4", tag: "🦅 Sky Escape",
        en: "High above the canyon, a {0} Pteranodon soars through the smoky sky.",
        es: "Muy arriba del cañón, un Pteranodon {0} vuela por el cielo lleno de humo.",
        slots: [{ label: "Color / Adjective", cats: ["🎨 Pure Colors", "🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_night_camp.mp4", tag: "🌙 Safe Night Camp",
        en: "At night, the team rests safely beside the {0} campfire under the stars.",
        es: "Por la noche, el equipo descansa a salvo junto a la fogata {0} bajo las estrellas.",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      }
    ]
  },
  {
    title: "3. El Secreto de la Cueva de Cristal (Crystal Cavern Secret)",
    scenes: [
      {
        video: "vid_storm.mp4", tag: "⛈️ Coastal Storm",
        en: "A {0} storm with thunder and lightning hits the prehistoric coast.",
        es: "Una tormenta {0} con truenos y relámpagos golpea la costa prehistórica.",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_crystals.mp4", tag: "💎 Crystal Cavern",
        en: "Seeking shelter, the explorer enters a cavern full of {0} crystals.",
        es: "Buscando refugio, el explorador entra en una cueva llena de cristales {0}.",
        slots: [{ label: "Color", cats: ["🎨 Pure Colors"] }]
      },
      {
        video: "vid_robot.mp4", tag: "🤖 Clockwork Assistant",
        en: "A {0} clockwork robot scans the ancient fossil tracks on the cave floor.",
        es: "Un robot mecánico {0} escanea las huellas fósiles antiguas en el suelo de la cueva.",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_ufo.mp4", tag: "🛸 Golden Time Portal",
        en: "Suddenly, a {0} golden portal opens above the jungle trees!",
        es: "¡De repente, un portal dorado {0} se abre sobre los árboles de la selva!",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      },
      {
        video: "vid_knight.mp4", tag: "🛡️ Ancient Guardian",
        en: "Out steps a {0} knight holding a bronze shield to protect the expedition.",
        es: "De allí sale un caballero {0} con un escudo de bronce para proteger la expedición.",
        slots: [{ label: "Adjective", cats: ["🎨 Descriptive Adjectives"] }]
      }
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
let studioMode = 'directors'; // 'directors' or 'custom4'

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

// Overrides initStudio() in studio.js with the 2-Mode Video Director Suite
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

  if (studioMode === 'directors') {
    renderDirectorsCutEditor();
  } else {
    renderCustomFourClipBuilder();
  }
  if (typeof renderSavedScenes === 'function') renderSavedScenes();
}

function renderDirectorsCutEditor() {
  const ctrl = document.getElementById('studioSubControls');
  ctrl.innerHTML = `
    <select id="dcStorySelect" class="choice-btn" style="margin:0 0 8px;" onchange="renderDirectorsCutBlanks()">
      ${DIRECTORS_CUT_STORIES.map((s, i) => `<option value="${i}">${s.title}</option>`).join('')}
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
      return `<select id="dcSlot_${sIdx}_${slotNum}" style="display:inline-block; width:auto; max-width:190px; padding:2px 8px; margin:2px; border:1px solid #a68a56; border-radius:8px; background:#fdf8ee; color:#176564; font-weight:600; font-size:0.86rem;">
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

function renderCustomFourClipBuilder() {
  document.getElementById('studioSubControls').innerHTML = `
    <p style="margin:0; font-size:0.82rem; color:#5c635e;">Pick any <strong>4 video clips</strong> in order and choose what happens in each scene:</p>
  `;

  const subjects = [
    { es: "El paleontólogo", en: "The paleontologist" },
    { es: "Mi mejor amigo y yo", en: "My best friend and I" },
    { es: "El robot explorador", en: "The explorer robot" },
    { es: "El caballero valiente", en: "The brave knight" }
  ];
  const actions = [
    { es: "explora el lugar con mucha curiosidad.", en: "explores the area with great curiosity." },
    { es: "encuentra un fósil antiguo brillante.", en: "finds a glowing ancient fossil." },
    { es: "corre rápidamente hacia un lugar seguro.", en: "runs quickly toward a safe place." },
    { es: "celebra el gran descubrimiento científico.", en: "celebrates the great scientific discovery." }
  ];

  const box = document.getElementById('inlineStoryBox');
  box.innerHTML = [0, 1, 2, 3].map(i => `
    <div style="background:#faf8f3; border:1px solid rgba(166,138,86,0.35); border-radius:12px; padding:10px; margin-bottom:8px;">
      <div style="font-size:0.74rem; font-weight:700; color:#176564; margin-bottom:4px;">🎬 SCENE ${i + 1}</div>
      <select id="c4Vid_${i}" style="margin:0 0 5px; padding:7px 10px; font-size:0.84rem;">
        ${VIDEO_LIBRARY_CATALOG.map((v, vIdx) => `<option value="${vIdx}" ${vIdx === i ? 'selected' : ''}>${v.label}</option>`).join('')}
      </select>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px;">
        <select id="c4Subj_${i}" style="margin:0; padding:6px 8px; font-size:0.8rem;">
          ${subjects.map((s, sIdx) => `<option value="${sIdx}">${s.es} (${s.en})</option>`).join('')}
        </select>
        <select id="c4Act_${i}" style="margin:0; padding:6px 8px; font-size:0.8rem;">
          ${actions.map((a, aIdx) => `<option value="${aIdx}" ${aIdx === i ? 'selected' : ''}>${a.es}</option>`).join('')}
        </select>
      </div>
    </div>
  `).join('') + `
    <button type="button" class="btn" style="width:100%; margin-top:4px; padding:10px;" onclick="playCustomFourClipMovie()">🎥 Play My 4-Scene Movie</button>
  `;

  window._c4Subjects = subjects;
  window._c4Actions = actions;
}

function playCustomFourClipMovie() {
  const built = [0, 1, 2, 3].map(i => {
    const v = VIDEO_LIBRARY_CATALOG[Number(document.getElementById(`c4Vid_${i}`).value)];
    const s = window._c4Subjects[Number(document.getElementById(`c4Subj_${i}`).value)];
    const a = window._c4Actions[Number(document.getElementById(`c4Act_${i}`).value)];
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
