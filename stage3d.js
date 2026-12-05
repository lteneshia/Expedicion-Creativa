let fxAnimId = null;
let storyboardTimer = null;
let storyScenes = [];
let currentSceneIdx = 0;
let isAutoPlayingMovie = true;

const VIDEO_SHOT_RULES = [
  { file: "vid_volcano.mp4", fallback: "scene_volcano.png", tag: "🌋 Volcano", regex: /\b(volc[aá]n\w*|fire|fiery|lava|erupt\w*|fuego)\b/ },
  { file: "vid_fossil_dig.mp4", fallback: "scene_fossil.png", tag: "🦴 Fossil Dig", regex: /\b(bone\w*|fossil\w*|f[oó]sil\w*|hueso\w*|dig\w*|dug|excavat\w*|skull\w*|cr[aá]neo|brush\w*|brocha)\b/ },
  { file: "vid_trex.mp4", fallback: "scene_dino.png", tag: "🦖 T-Rex / Predator", regex: /\b(rex\w*|raptor\w*|tyrannosaurus|chase\w*|chasing|roar\w*|rug\w*)\b/ },
  { file: "vid_triceratops.mp4", fallback: "scene_dino.png", tag: "🦕 Triceratops", regex: /\b(triceratops\w*|horn\w*|cuerno|herbivore\w*|herb[ií]voro)\b/ },
  { file: "vid_spino.mp4", fallback: "scene_dino.png", tag: "🐊 Spinosaurus", regex: /\b(spino\w*|dino\w*|swamp\w*|river\w*|r[ií]o)\b/ },
  { file: "vid_pterodactyl.mp4", fallback: "scene_jungle.png", tag: "🦅 Sky & Pteranodon", regex: /\b(pterodactyl\w*|pteranodon\w*|bird\w*|p[aá]jaro|fly\w*|flew|flying|soar\w*|dragon\w*|sky|cielo)\b/ },
  { file: "vid_storm.mp4", fallback: "scene_storm.png", tag: "⛈️ Storm", regex: /\b(storm\w*|lightning|thunder\w*|rain\w*|lluvia|tormenta|ocean\w*|oc[eé]ano)\b/ },
  { file: "vid_night_camp.mp4", fallback: "scene_night.png", tag: "🌙 Night Camp", regex: /\b(night\w*|camp\w*|tent\w*|moon\w*|star\w*|noche|luna|estrella\w*)\b/ },
  { file: "vid_museum_lab.mp4", fallback: "scene_lab.png", tag: "🔬 Museum Lab", regex: /\b(lab\w*|scien\w*|cienc\w*|experimen\w*|museum|museo|study|estudi\w*|microscop\w*)\b/ },
  { file: "vid_robot.mp4", fallback: "scene_lab.png", tag: "🤖 Clockwork Robot", regex: /\b(robot\w*|cyborg\w*|android\w*|machine\w*|m[aá]quina)\b/ },
  { file: "vid_knight.mp4", fallback: "scene_jungle.png", tag: "🛡️ Explorer Knight", regex: /\b(knight\w*|warrior\w*|sword\w*|castle\w*|castillo|caballero)\b/ },
  { file: "vid_crystals.mp4", fallback: "scene_fossil.png", tag: "💎 Crystal Cavern", regex: /\b(crystal\w*|cristal\w*|gem\w*|treasure\w*|tesoro|gold\w*|oro|cave\w*|cueva)\b/ },
  { file: "vid_ufo.mp4", fallback: "scene_night.png", tag: "🛸 Time Portal", regex: /\b(ufo\w*|spaceship\w*|nave|alien\w*|portal\w*)\b/ },
  { file: "vid_celebration.mp4", fallback: "scene_lab.png", tag: "🏆 Discovery!", regex: /\b(celebrat\w*|cheer\w*|win\w*|won|friend\w*|amigo\w*|team\w*|equipo|happy|feliz)\b/ },
  { file: "vid_jungle_walk.mp4", fallback: "scene_jungle.png", tag: "🌿 Jungle Expedition", regex: /\b(jungle\w*|selva|forest\w*|bosque|walk\w*|camin\w*|explor\w*)\b/ }
];

function matchSceneClip(enSent, esSent, idx) {
  const combo = `${enSent} ${esSent}`.toLowerCase();
  for (const rule of VIDEO_SHOT_RULES) {
    if (rule.regex.test(combo)) {
      return { en: enSent, es: esSent, videoFile: rule.file, fallbackImg: rule.fallback, tag: rule.tag };
    }
  }
  const defaults = [
    { file: "vid_jungle_walk.mp4", fallback: "scene_jungle.png", tag: "🌿 Jungle Expedition" },
    { file: "vid_fossil_dig.mp4", fallback: "scene_fossil.png", tag: "🦴 Fossil Dig" },
    { file: "vid_spino.mp4", fallback: "scene_dino.png", tag: "🐊 Spinosaurus" },
    { file: "vid_museum_lab.mp4", fallback: "scene_lab.png", tag: "🔬 Museum Lab" }
  ];
  const pick = defaults[idx % defaults.length];
  return { en: enSent, es: esSent, videoFile: pick.file, fallbackImg: pick.fallback, tag: pick.tag };
}
function playAnimatedStage(enText, esText) {
  const wrap = document.getElementById('movieStageWrap');
  if (wrap) wrap.style.display = 'block';

  if (storyboardTimer) clearTimeout(storyboardTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();

  const enLines = (enText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  const esLines = (esText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);

  const count = Math.max(enLines.length, esLines.length);
  storyScenes = Array.from({ length: count }, (_, i) => {
    const en = enLines[i] || enLines[enLines.length - 1] || "";
    const es = esLines[i] || esLines[esLines.length - 1] || "";
    return matchSceneClip(en, es, i);
  });

  currentSceneIdx = 0;
  isAutoPlayingMovie = true;
  renderStoryboardFrame(0);
}

function handleSceneVideoFallback(videoEl, fallbackSrc) {
  const host = videoEl.parentElement;
  if (!host) return;
  videoEl.remove();
  const img = document.createElement('img');
  img.src = fallbackSrc;
  img.style.cssText = 'position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transform:scale(1.0); transition:transform 8s ease-out;';
  host.insertBefore(img, host.firstChild);
  setTimeout(() => { img.style.transform = 'scale(1.14)'; }, 50);
}

function renderStoryboardFrame(idx) {
  if (!storyScenes.length) return;
  if (storyboardTimer) clearTimeout(storyboardTimer);

  currentSceneIdx = (idx + storyScenes.length) % storyScenes.length;
  const s = storyScenes[currentSceneIdx];

  const box = document.getElementById('canvas3dBox');
  if (!box) return;

  const dotsHtml = storyScenes.map((_, i) => `
    <span onclick="manualJumpScene(${i})" style="display:inline-block; width:${i === currentSceneIdx ? '18px' : '7px'}; height:7px; border-radius:999px; background:${i === currentSceneIdx ? '#176564' : 'rgba(166,138,86,0.45)'}; cursor:pointer; transition:all 0.25s ease;"></span>
  `).join('');

  box.innerHTML = `
    <div style="width:100%; max-width:660px;">
      <!-- Main Museum Cinema Frame (Supports 1:1 Square & 16:9 Widescreen Videos Cleanly) -->
      <div style="position:relative; width:100%; height:345px; overflow:hidden; border-radius:16px; border:2px solid #a68a56; background:radial-gradient(circle at center, #1b3836 0%, #0e1c1b 100%); box-shadow:0 12px 28px rgba(0,0,0,0.45);">
        <video src="${s.videoFile}" autoplay loop muted playsinline
          onerror="handleSceneVideoFallback(this, '${s.fallbackImg}')"
          style="position:absolute; inset:0; width:100%; height:100%; object-fit:contain;"></video>

        <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.0) 55%, rgba(16,20,18,0.88) 100%); pointer-events:none;"></div>

        <div style="position:absolute; top:10px; left:10px; z-index:4; background:rgba(24,27,25,0.8); color:#e6d6b5; border:1px solid rgba(216,199,163,0.45); border-radius:999px; padding:3px 10px; font-size:0.7rem; font-weight:700;">
          🎬 Scene ${currentSceneIdx + 1}/${storyScenes.length} · ${s.tag}
        </div>

        <canvas id="fxOverlay" width="660" height="345" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>

        <!-- Synced Bilingual Subtitle Caption -->
        <div style="position:absolute; left:10px; right:10px; bottom:10px; z-index:4; background:rgba(24,27,25,0.85); backdrop-filter:blur(4px); border:1px solid rgba(216,199,163,0.42); border-radius:10px; padding:7px 12px; text-align:center;">
          <div style="color:#f8f5ec; font-weight:700; font-size:0.86rem; line-height:1.32;">${s.es}</div>
          <div style="color:#d8c7a3; font-size:0.74rem; line-height:1.25; margin-top:2px;">${s.en}</div>
        </div>
      </div>

      <!-- Filmstrip Transport Controls (Prev / Auto-Play / Next) -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-top:8px; padding:6px 10px; background:#faf8f3; border:1px solid rgba(166,138,86,0.38); border-radius:12px;">
        <button type="button" class="btn btn-alt" style="margin:0; padding:5px 11px; font-size:0.76rem;" onclick="stepStoryScene(-1)">⬅️ Prev</button>
        <div style="display:flex; align-items:center; gap:5px;">${dotsHtml}</div>
        <div style="display:flex; gap:5px; align-items:center;">
          <button type="button" class="btn ${isAutoPlayingMovie ? 'active-sub' : 'btn-alt'}" style="margin:0; padding:5px 10px; font-size:0.74rem;" onclick="toggleMovieAutoPlay()">
            ${isAutoPlayingMovie ? '⏸️ Auto' : '▶️ Auto'}
          </button>
          <button type="button" class="btn btn-alt" style="margin:0; padding:5px 11px; font-size:0.76rem;" onclick="stepStoryScene(1)">Next ➡️</button>
        </div>
      </div>
    </div>
  `;

  startDustCanvas();
  if (isAutoPlayingMovie) narrateAndAdvanceScene(s);
}

function narrateAndAdvanceScene(scene) {
  if (storyboardTimer) clearTimeout(storyboardTimer);
  const rate = typeof speechRate !== 'undefined' ? speechRate : 1.0;
  const wordCount = (scene.es || '').split(/\s+/).length;
  // Generous fallback duration scaled by speech rate (only used if browser lacks speechSynthesis)
  const fallbackMs = Math.max(5500, Math.round((wordCount * 750) / rate));

  if ('speechSynthesis' in window && scene.es) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(scene.es);
    u.lang = 'es-MX';
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith('es'));
    if (esVoice) u.voice = esVoice;

    let finished = false;
    const advanceAfterSpeech = () => {
      if (finished || !isAutoPlayingMovie) return;
      finished = true;
      storyboardTimer = setTimeout(() => {
        if (!isAutoPlayingMovie) return;
        if (currentSceneIdx < storyScenes.length - 1) {
          renderStoryboardFrame(currentSceneIdx + 1);
        } else {
          isAutoPlayingMovie = false;
          renderStoryboardFrame(currentSceneIdx);
        }
      }, 950);
    };

    u.onend = advanceAfterSpeech;
    u.onerror = advanceAfterSpeech;

    // Keep speechSynthesis alive on mobile browsers for longer sentences
    const keepAlive = setInterval(() => {
      if (!window.speechSynthesis.speaking || finished) {
        clearInterval(keepAlive);
      } else {
        window.speechSynthesis.resume();
      }
    }, 3000);

    window.speechSynthesis.speak(u);

    // Extended safety net (only triggers if speech completely stalls past ~2.5x normal speaking time)
    storyboardTimer = setTimeout(() => {
      if (!window.speechSynthesis.speaking && !finished) {
        advanceAfterSpeech();
      }
    }, fallbackMs * 2.2);
  } else {
    storyboardTimer = setTimeout(() => {
      if (isAutoPlayingMovie && currentSceneIdx < storyScenes.length - 1) {
        renderStoryboardFrame(currentSceneIdx + 1);
      }
    }, fallbackMs);
  }
}


function stepStoryScene(dir) {
  isAutoPlayingMovie = false;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  renderStoryboardFrame(currentSceneIdx + dir);
}

function manualJumpScene(idx) {
  isAutoPlayingMovie = false;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  renderStoryboardFrame(idx);
}

function toggleMovieAutoPlay() {
  isAutoPlayingMovie = !isAutoPlayingMovie;
  if (!isAutoPlayingMovie && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  renderStoryboardFrame(currentSceneIdx);
}

function startDustCanvas() {
  const canvas = document.getElementById('fxOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const motes = Array.from({ length: 22 }, () => ({
    x: Math.random() * 660, y: Math.random() * 345, r: 1 + Math.random() * 1.7,
    vy: -(0.2 + Math.random() * 0.45), vx: (Math.random() - 0.5) * 0.4
  }));

  if (fxAnimId) cancelAnimationFrame(fxAnimId);
  function loop() {
    ctx.clearRect(0, 0, 660, 345);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 345; if (m.x < 0) m.x = 660; if (m.x > 660) m.x = 0;
      ctx.fillStyle = 'rgba(245, 223, 150, 0.34)';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    });
    fxAnimId = requestAnimationFrame(loop);
  }
  fxAnimId = requestAnimationFrame(loop);
}
