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

  // Build the cinema frame once, then only swap the video src so mobile Safari/Chrome never revokes autoplay!
  if (!document.getElementById('cinemaCardShell')) {
    box.innerHTML = `
      <div id="cinemaCardShell" style="width:100%; max-width:660px; border-radius:16px; border:2px solid #a68a56; overflow:hidden; background:#142827; box-shadow:0 12px 28px rgba(0,0,0,0.45);">
        <div id="cinemaViewport" style="position:relative; width:100%; aspect-ratio:16/9; overflow:hidden; background:radial-gradient(circle at center, #1b3836 0%, #0e1c1b 100%);">
          <video id="activeSceneVideo" autoplay loop muted playsinline webkit-playsinline preload="auto" poster="scene_jungle.png"
            style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;"></video>
          <video id="preloadNextVideo" muted playsinline preload="auto" style="display:none;"></video>
          <img id="fallbackSceneImg" style="display:none; position:absolute; inset:0; width:100%; height:100%; object-fit:cover;" />

          <div id="cinemaSceneBadge" style="position:absolute; top:10px; left:10px; z-index:4; background:rgba(24,27,25,0.8); color:#e6d6b5; border:1px solid rgba(216,199,163,0.45); border-radius:999px; padding:3px 10px; font-size:0.7rem; font-weight:700;"></div>
          <canvas id="fxOverlay" width="660" height="370" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>
        </div>

        <div style="background:#181b19; border-top:1px solid rgba(166,138,86,0.45); padding:10px 14px; text-align:center;">
          <div id="cinemaSubEs" style="color:#f8f5ec; font-weight:700; font-size:0.9rem; line-height:1.35;"></div>
          <div id="cinemaSubEn" style="color:#d8c7a3; font-size:0.76rem; line-height:1.3; margin-top:3px;"></div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; padding:8px 10px; background:#faf8f3; border-top:1px solid rgba(166,138,86,0.38);">
          <button type="button" class="btn btn-alt" style="margin:0; padding:5px 11px; font-size:0.76rem;" onclick="stepStoryScene(-1)">⬅️ Prev</button>
          <div id="cinemaDotsRow" style="display:flex; align-items:center; gap:5px;"></div>
          <div style="display:flex; gap:5px; align-items:center;">
            <button id="cinemaAutoBtn" type="button" class="btn" style="margin:0; padding:5px 10px; font-size:0.74rem;" onclick="toggleMovieAutoPlay()"></button>
            <button type="button" class="btn btn-alt" style="margin:0; padding:5px 11px; font-size:0.76rem;" onclick="stepStoryScene(1)">Next ➡️</button>
          </div>
        </div>
      </div>
    `;
    startDustCanvas();
  }

  // Update badge, subtitles, dots & auto button
  document.getElementById('cinemaSceneBadge').innerText = `🎬 Scene ${currentSceneIdx + 1}/${storyScenes.length} · ${s.tag}`;
  document.getElementById('cinemaSubEs').innerText = s.es;
  document.getElementById('cinemaSubEn').innerText = s.en;
  document.getElementById('cinemaDotsRow').innerHTML = dotsHtml;

  const autoBtn = document.getElementById('cinemaAutoBtn');
  if (autoBtn) {
    autoBtn.className = `btn ${isAutoPlayingMovie ? 'active-sub' : 'btn-alt'}`;
    autoBtn.innerText = isAutoPlayingMovie ? '⏸️ Auto' : '▶️ Auto';
  }

  // Swap source on the persistent video element + show instant fallback poster
  const vidEl = document.getElementById('activeSceneVideo');
  const fbImg = document.getElementById('fallbackSceneImg');
  if (vidEl && fbImg) {
    fbImg.style.display = 'none';
    vidEl.style.display = 'block';
    vidEl.poster = s.fallbackImg || 'scene_jungle.png';
    vidEl.muted = true;
    vidEl.onerror = () => {
      vidEl.style.display = 'none';
      fbImg.src = s.fallbackImg;
      fbImg.style.display = 'block';
    };
    vidEl.src = s.videoFile;
    vidEl.load();
    vidEl.play().catch(() => {});
  }

  // Silently pre-buffer the NEXT scene's .mp4 in the background so transitions are instant!
  const nextScene = storyScenes[(currentSceneIdx + 1) % storyScenes.length];
  const preVid = document.getElementById('preloadNextVideo');
  if (preVid && nextScene && nextScene.videoFile !== s.videoFile) {
    preVid.src = nextScene.videoFile;
    preVid.load();
  }

  if (isAutoPlayingMovie) narrateAndAdvanceScene(s);
}



function narrateAndAdvanceScene(scene) {
  if (storyboardTimer) clearTimeout(storyboardTimer);
  const rate = typeof speechRate !== 'undefined' ? speechRate : 1.0;
  const wordCount = (scene.es || '').split(/\s+/).length;
  const estSpeechMs = Math.max(3800, Math.round((wordCount * 680) / rate));

  let finished = false;
  const goNextScene = () => {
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
    }, 750);
  };

  if ('speechSynthesis' in window && scene.es) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(scene.es);
    u.lang = 'es-MX';
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith('es'));
    if (esVoice) u.voice = esVoice;

    u.onend = goNextScene;
    u.onerror = goNextScene;
    window.speechSynthesis.speak(u);

    // Poll speaking status every 600ms so mobile browsers never stall between scenes
    let elapsed = 0;
    const poll = setInterval(() => {
      elapsed += 600;
      if (finished || !isAutoPlayingMovie) {
        clearInterval(poll);
        return;
      }
      if (elapsed > 1400 && !window.speechSynthesis.speaking) {
        clearInterval(poll);
        goNextScene();
      } else if (elapsed >= estSpeechMs + 2500) {
        clearInterval(poll);
        goNextScene();
      }
    }, 600);
  } else {
    storyboardTimer = setTimeout(goNextScene, estSpeechMs);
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
