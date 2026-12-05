let fxAnimId = null;
let storyboardTimer = null;
let storyScenes = [];
let currentSceneIdx = 0;
let isAutoPlayingMovie = true;

const MUSEUM_STYLE_PROMPT =
  "cinematic painterly illustration, Smithsonian natural history museum expedition art style, lush deep emerald jungle and warm golden amber light, ultra detailed realistic dinosaurs and young explorer, dramatic depth, no text, no words, no watermarks";

function buildSceneImageUrl(enSentence, seedNum) {
  const cleanPrompt = `${enSentence.replace(/[^a-zA-Z0-9\s,.-]/g, '').trim()}, ${MUSEUM_STYLE_PROMPT}`;
  const base = 'https://' + 'image.pollinations.' + 'ai/prompt/';
  return `${base}${encodeURIComponent(cleanPrompt)}?width=800&height=450&nologo=true&seed=${seedNum}`;
}

function getFallbackSceneBg(enSentence) {
  const low = (enSentence || '').toLowerCase();
  if (/\b(volcan\w*|fire|lava|erupt\w*)\b/.test(low)) return 'scene_volcano.png';
  if (/\b(bone\w*|fossil\w*|dig\w*|dug|excavat\w*|skull\w*)\b/.test(low)) return 'scene_fossil.png';
  if (/\b(lab\w*|scien\w*|experimen\w*)\b/.test(low)) return 'scene_lab.png';
  if (/\b(storm\w*|lightning|thunder\w*|rain\w*)\b/.test(low)) return 'scene_storm.png';
  if (/\b(night\w*|camp\w*|tent\w*|moon\w*)\b/.test(low)) return 'scene_night.png';
  if (/\b(dino\w*|spino\w*|rex\w*|raptor\w*|triceratops\w*)\b/.test(low)) return 'scene_dino.png';
  return 'scene_jungle.png';
}

function playAnimatedStage(enText, esText) {
  const wrap = document.getElementById('movieStageWrap');
  if (wrap) wrap.style.display = 'block';

  if (storyboardTimer) clearTimeout(storyboardTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();

  const enLines = (enText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  const esLines = (esText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);

  const count = Math.max(enLines.length, esLines.length);
  const baseSeed = Math.floor(Math.random() * 9000) + 1000;

  storyScenes = Array.from({ length: count }, (_, i) => {
    const en = enLines[i] || enLines[enLines.length - 1] || "Dinosaur expedition in the jungle.";
    const es = esLines[i] || esLines[esLines.length - 1] || "";
    return {
      idx: i,
      en,
      es,
      imgUrl: buildSceneImageUrl(en, baseSeed + i * 17),
      fallbackUrl: getFallbackSceneBg(en)
    };
  });

  currentSceneIdx = 0;
  isAutoPlayingMovie = true;
  renderStoryboardFrame(0);
}
function renderStoryboardFrame(idx) {
  if (!storyScenes.length) return;
  if (storyboardTimer) clearTimeout(storyboardTimer);

  currentSceneIdx = (idx + storyScenes.length) % storyScenes.length;
  const scene = storyScenes[currentSceneIdx];
  const nextScene = storyScenes[(currentSceneIdx + 1) % storyScenes.length];

  // Preload next scene image in background
  if (nextScene && nextScene.imgUrl) {
    const pre = new Image();
    pre.src = nextScene.imgUrl;
  }

  const box = document.getElementById('canvas3dBox');
  if (!box) return;

  const dotsHtml = storyScenes.map((_, i) => `
    <span onclick="manualJumpScene(${i})" style="display:inline-block; width:${i === currentSceneIdx ? '18px' : '7px'}; height:7px; border-radius:999px; background:${i === currentSceneIdx ? '#e6d6b5' : 'rgba(230,214,181,0.38)'}; cursor:pointer; transition:all 0.25s ease;"></span>
  `).join('');

  box.innerHTML = `
    <div style="width:100%; max-width:660px;">
      <!-- Main 16:9 Museum Cinema Viewport -->
      <div style="position:relative; width:100%; aspect-ratio:16/9; min-height:240px; overflow:hidden; border-radius:16px; border:2px solid #a68a56; background:#142827; box-shadow:0 12px 28px rgba(0,0,0,0.45);">
        <div id="sceneLoadingBadge" style="position:absolute; top:10px; left:10px; z-index:4; background:rgba(24,27,25,0.78); color:#e6d6b5; border:1px solid rgba(216,199,163,0.45); border-radius:999px; padding:3px 10px; font-size:0.7rem; font-weight:700;">
          🎨 Painting Scene ${currentSceneIdx + 1}/${storyScenes.length}...
        </div>

        <img id="storyFrameImg" src="${scene.imgUrl}"
          onload="const b=document.getElementById('sceneLoadingBadge'); if(b) b.innerText='🎬 Scene ${currentSceneIdx + 1} of ${storyScenes.length}'; this.style.opacity='1'; this.style.transform='scale(1.12)';"
          onerror="this.onerror=null; this.src='${scene.fallbackUrl}'; const b=document.getElementById('sceneLoadingBadge'); if(b) b.innerText='🎬 Scene ${currentSceneIdx + 1} of ${storyScenes.length}'; this.style.opacity='1';"
          style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:0.15; transform:scale(1.0); transition:opacity 0.65s ease, transform 9s ease-out;" />

        <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.05) 55%, rgba(16,20,18,0.86) 100%); pointer-events:none;"></div>
        <canvas id="fxOverlay" width="660" height="370" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>

        <!-- Synced Bilingual Subtitle Caption -->
        <div style="position:absolute; left:10px; right:10px; bottom:10px; z-index:4; background:rgba(24,27,25,0.82); backdrop-filter:blur(4px); border:1px solid rgba(216,199,163,0.42); border-radius:10px; padding:7px 12px; text-align:center;">
          <div style="color:#f8f5ec; font-weight:700; font-size:0.86rem; line-height:1.32;">${scene.es}</div>
          <div style="color:#d8c7a3; font-size:0.74rem; line-height:1.25; margin-top:2px;">${scene.en}</div>
        </div>
      </div>

      <!-- Filmstrip Transport Controls (Prev / Auto-Play / Next / Replay) -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-top:8px; padding:6px 10px; background:#faf8f3; border:1px solid rgba(166,138,86,0.38); border-radius:12px;">
        <button type="button" class="btn btn-alt" style="margin:0; padding:5px 11px; font-size:0.76rem;" onclick="stepStoryScene(-1)">⬅️ Prev</button>

        <div style="display:flex; align-items:center; gap:5px;">
          ${dotsHtml}
        </div>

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

  if (isAutoPlayingMovie) {
    narrateAndAdvanceScene(scene);
  }
}

function narrateAndAdvanceScene(scene) {
  if (storyboardTimer) clearTimeout(storyboardTimer);
  const wordCount = (scene.es || '').split(/\s+/).length;
  const estDurationMs = Math.max(4200, Math.min(9500, wordCount * 520));

  if ('speechSynthesis' in window && scene.es) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(scene.es);
    u.lang = 'es-MX';
    u.rate = typeof speechRate !== 'undefined' ? speechRate : 1.0;
    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith('es'));
    if (esVoice) u.voice = esVoice;

    u.onend = () => {
      if (!isAutoPlayingMovie) return;
      storyboardTimer = setTimeout(() => {
        if (currentSceneIdx < storyScenes.length - 1) {
          renderStoryboardFrame(currentSceneIdx + 1);
        } else {
          isAutoPlayingMovie = false;
          renderStoryboardFrame(currentSceneIdx);
        }
      }, 900);
    };
    window.speechSynthesis.speak(u);

    // Backup timer in case mobile Safari skips onend
    storyboardTimer = setTimeout(() => {
      if (isAutoPlayingMovie && currentSceneIdx < storyScenes.length - 1) {
        renderStoryboardFrame(currentSceneIdx + 1);
      }
    }, estDurationMs + 1500);
  } else {
    storyboardTimer = setTimeout(() => {
      if (isAutoPlayingMovie && currentSceneIdx < storyScenes.length - 1) {
        renderStoryboardFrame(currentSceneIdx + 1);
      }
    }, estDurationMs);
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
  if (!isAutoPlayingMovie && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  renderStoryboardFrame(currentSceneIdx);
}

function startDustCanvas() {
  const canvas = document.getElementById('fxOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const motes = Array.from({ length: 24 }, () => ({
    x: Math.random() * 660,
    y: Math.random() * 370,
    r: 1 + Math.random() * 1.8,
    vy: -(0.2 + Math.random() * 0.5),
    vx: (Math.random() - 0.5) * 0.45
  }));

  if (fxAnimId) cancelAnimationFrame(fxAnimId);
  function loop() {
    ctx.clearRect(0, 0, 660, 370);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 370;
      if (m.x < 0) m.x = 660;
      if (m.x > 660) m.x = 0;
      ctx.fillStyle = 'rgba(245, 223, 150, 0.36)';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    });
    fxAnimId = requestAnimationFrame(loop);
  }
  fxAnimId = requestAnimationFrame(loop);
}
