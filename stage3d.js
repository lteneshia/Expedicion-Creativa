let fxAnimId = null;
let storyboardTimer = null;
let storyScenes = [];
let currentSceneIdx = 0;
let isAutoPlayingMovie = true;

const SCENES = {
  volcano: "scene_volcano", fossil: "scene_fossil", dino: "scene_dino",
  lab: "scene_lab", night: "scene_night", storm: "scene_storm", jungle: "scene_jungle"
};

function makeTransparentCutout(imgEl) {
  if (imgEl.dataset.cleaned || !imgEl.naturalWidth) return;
  imgEl.dataset.cleaned = "true";
  try {
    const scale = Math.min(1, 420 / Math.max(imgEl.naturalWidth, imgEl.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(imgEl.naturalWidth * scale);
    c.height = Math.round(imgEl.naturalHeight * scale);
    const ctx = c.getContext('2d');
    ctx.drawImage(imgEl, 0, 0, c.width, c.height);
    const imgData = ctx.getImageData(0, 0, c.width, c.height);
    const d = imgData.data;

    for (let i = 0; i < d.length; i += 4) {
      const minVal = Math.min(d[i], d[i + 1], d[i + 2]);
      if (minVal > 240) d[i + 3] = 0;
      else if (minVal > 218) d[i + 3] = Math.round(((240 - minVal) / 22) * 255);
    }
    ctx.putImageData(imgData, 0, 0);
    imgEl.src = c.toDataURL('image/png');
  } catch (e) {}
}

function smartFallbackImg(img) {
  const step = Number(img.dataset.step || 0);
  const base = img.dataset.base;
  if (!base) { img.style.display = 'none'; return; }
  const tries = [`${base}.jpg`, `${base}.jpeg`, `${base}.PNG`, `${base}.JPG`];
  if (step < tries.length) {
    img.dataset.step = step + 1;
    img.src = tries[step];
  } else {
    img.style.display = 'none';
  }
}

function analyzeSentenceShot(enSent, esSent, idx, globalContext) {
  const localLow = `${enSent} ${esSent}`.toLowerCase();
  const fullLow = `${localLow} ${globalContext}`.toLowerCase();

  const isVolc = /\b(volc[aá]n\w*|fire|fiery|lava|erupt\w*|fuego)\b/.test(localLow);
  const isStorm = /\b(storm\w*|lightning|thunder\w*|rain\w*|lluvia|tormenta)\b/.test(localLow);
  const isNight = /\b(night\w*|camp\w*|tent\w*|moon\w*|noche|luna)\b/.test(localLow);
  const isFossil = /\b(bone\w*|fossil\w*|f[oó]sil\w*|hueso\w*|dig\w*|dug|excavat\w*|skull\w*|cr[aá]neo)\b/.test(localLow);
  const isLab = /\b(lab\w*|scien\w*|cienc\w*|experimen\w*|museum|museo)\b/.test(localLow);

  // Cycle through distinct environments if a sentence doesn't name a specific place
  const fallbackRotation = [SCENES.jungle, SCENES.dino, SCENES.fossil, SCENES.lab, SCENES.night];
  const bgBase = isVolc ? SCENES.volcano :
    isFossil ? SCENES.fossil :
    isLab ? SCENES.lab :
    isStorm ? SCENES.storm :
    isNight ? SCENES.night :
    /\b(dino\w*|spino\w*|rex\w*|raptor\w*|triceratops\w*)\b/.test(localLow) ? SCENES.dino :
    fallbackRotation[idx % fallbackRotation.length];

  const isRobot = /\b(robot\w*|cyborg\w*|android\w*)\b/.test(fullLow);
  const heroBase = isRobot ? "char_robot" :
    /\b(knight\w*|warrior\w*|sword\w*|caballero)\b/.test(fullLow) ? "char_knight" : "char_paleontologist";

  const villainBase = /\b(skeleton\w*|esqueleto|zombie\w*|monster\w*|monstruo|villain\w*)\b/.test(localLow) ? "char_skeleton" : "";

  const dinoBase = /\b(rex\w*|raptor\w*|tyrannosaurus)\b/.test(localLow) ? "dino_trex" :
    /\b(triceratops\w*|horn\w*|cuerno|herbivore\w*)\b/.test(localLow) ? "dino_triceratops" :
    /\b(spino\w*|dino\w*)\b/.test(localLow) ? "dino_spinosaurus" :
    (idx % 2 === 1 ? "dino_spinosaurus" : "");

  const flyerBase = /\b(pterodactyl\w*|pteranodon\w*|bird\w*|p[aá]jaro|fly\w*|flew|flying|soar\w*|dragon\w*)\b/.test(localLow) ? "dino_pterodactyl" :
    /\b(ufo\w*|spaceship\w*|nave|alien\w*|portal\w*)\b/.test(localLow) ? "prop_ufo" : "";

  const propBase = isFossil ? "prop_bones" :
    /\b(crystal\w*|cristal\w*|gem\w*|treasure\w*|tesoro|gold\w*|oro)\b/.test(localLow) ? "prop_crystals" : "";

  const isRun = /\b(run\w*|ran|chase\w*|chasing|escap\w*|flee\w*|fled|sprint\w*|rush\w*|corr\w*)\b/.test(localLow);
  const weatherMode = isVolc ? 'volcano' : isStorm ? 'storm' : isNight ? 'night' : 'dust';

  // Different camera angle per shot so consecutive frames never look identical
  const cameraShots = [
    { start: 'scale(1.0) translate(0px, 0px)', end: 'scale(1.14) translate(-12px, -6px)' },
    { start: 'scale(1.15) translate(16px, -8px)', end: 'scale(1.02) translate(-10px, 0px)' },
    { start: 'scale(1.04) translate(-14px, 4px)', end: 'scale(1.16) translate(12px, -8px)' }
  ];

  return {
    en: enSent,
    es: esSent,
    bgBase,
    heroBase,
    villainBase,
    dinoBase,
    flyerBase,
    propBase,
    isRun,
    flipHero: isRobot || (idx % 3 === 2),
    weatherMode,
    cam: cameraShots[idx % cameraShots.length]
  };
}
function playAnimatedStage(enText, esText) {
  const wrap = document.getElementById('movieStageWrap');
  if (wrap) wrap.style.display = 'block';

  if (storyboardTimer) clearTimeout(storyboardTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();

  const enLines = (enText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  const esLines = (esText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);

  const count = Math.max(enLines.length, esLines.length);
  const globalContext = `${enText} ${esText}`;

  storyScenes = Array.from({ length: count }, (_, i) => {
    const en = enLines[i] || enLines[enLines.length - 1] || "";
    const es = esLines[i] || esLines[esLines.length - 1] || "";
    return analyzeSentenceShot(en, es, i, globalContext);
  });

  currentSceneIdx = 0;
  isAutoPlayingMovie = true;
  renderStoryboardFrame(0);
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
      <div style="position:relative; width:100%; height:335px; overflow:hidden; border-radius:16px; border:2px solid #a68a56; background:linear-gradient(135deg,#181b19,#176564); box-shadow:0 12px 28px rgba(0,0,0,0.45);">
        <div style="position:absolute; top:10px; left:10px; z-index:4; background:rgba(24,27,25,0.78); color:#e6d6b5; border:1px solid rgba(216,199,163,0.45); border-radius:999px; padding:3px 10px; font-size:0.7rem; font-weight:700;">
          🎬 Scene ${currentSceneIdx + 1} of ${storyScenes.length}
        </div>

        <img id="bgLayer" src="${s.bgBase}.png" data-base="${s.bgBase}" onerror="smartFallbackImg(this)"
          style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transform:${s.cam.start}; transition:transform 8s ease-out;" />

        <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.12) 55%, rgba(16,20,18,0.86) 100%); pointer-events:none;"></div>

        ${s.flyerBase ? `<img id="flyLayer" src="${s.flyerBase}.png" data-base="${s.flyerBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; top:22px; left:50px; width:130px; filter:drop-shadow(0 6px 10px rgba(0,0,0,0.5));" />` : ''}
        ${s.propBase ? `<img src="${s.propBase}.png" data-base="${s.propBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:58px; left:36%; width:125px; filter:drop-shadow(0 6px 10px rgba(0,0,0,0.6));" />` : ''}
        <img id="heroLayer" src="${s.heroBase}.png" data-base="${s.heroBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:56px; left:8%; height:152px; filter:drop-shadow(0 8px 12px rgba(0,0,0,0.65));" />
        ${s.villainBase ? `<img id="villainLayer" src="${s.villainBase}.png" data-base="${s.villainBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:56px; right:30%; height:148px; filter:drop-shadow(0 8px 12px rgba(0,0,0,0.65));" />` : ''}
        ${s.dinoBase ? `<img id="dinoLayer" src="${s.dinoBase}.png" data-base="${s.dinoBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:54px; right:4%; height:178px; filter:drop-shadow(0 10px 16px rgba(0,0,0,0.7));" />` : ''}

        <canvas id="fxOverlay" width="660" height="335" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>

        <div style="position:absolute; left:10px; right:10px; bottom:10px; z-index:4; background:rgba(24,27,25,0.84); backdrop-filter:blur(4px); border:1px solid rgba(216,199,163,0.42); border-radius:10px; padding:7px 12px; text-align:center;">
          <div style="color:#f8f5ec; font-weight:700; font-size:0.86rem; line-height:1.32;">${s.es}</div>
          <div style="color:#d8c7a3; font-size:0.74rem; line-height:1.25; margin-top:2px;">${s.en}</div>
        </div>
      </div>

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

  setTimeout(() => {
    const bg = document.getElementById('bgLayer');
    if (bg) bg.style.transform = s.cam.end;
  }, 50);

  animateStageLayers(s.weatherMode, s.isRun, s.flipHero);
  if (isAutoPlayingMovie) narrateAndAdvanceScene(s);
}
function narrateAndAdvanceScene(scene) {
  if (storyboardTimer) clearTimeout(storyboardTimer);
  const wordCount = (scene.es || '').split(/\s+/).length;
  const estDurationMs = Math.max(4000, Math.min(9000, wordCount * 500));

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
      }, 850);
    };
    window.speechSynthesis.speak(u);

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
  if (!isAutoPlayingMovie && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  renderStoryboardFrame(currentSceneIdx);
}

function animateStageLayers(weatherMode, isRun, flipHero) {
  const canvas = document.getElementById('fxOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const count = weatherMode === 'storm' ? 55 : 28;
  const motes = Array.from({ length: count }, () => ({
    x: Math.random() * 660, y: Math.random() * 335,
    r: weatherMode === 'storm' ? 1.5 : (1.2 + Math.random() * 2),
    vy: weatherMode === 'volcano' ? -(0.7 + Math.random() * 1.5) : weatherMode === 'storm' ? (4.5 + Math.random() * 3) : (0.25 + Math.random() * 0.7),
    vx: weatherMode === 'storm' ? -1.4 : (Math.random() - 0.5) * 0.7
  }));

  if (fxAnimId) cancelAnimationFrame(fxAnimId);
  const t0 = performance.now();
  function loop(now) {
    const t = (now - t0) / 1000;
    const hero = document.getElementById('heroLayer');
    const villain = document.getElementById('villainLayer');
    const dino = document.getElementById('dinoLayer');
    const fly = document.getElementById('flyLayer');
    if (hero) hero.style.transform = `translate(${isRun ? Math.sin(t * 2.5) * 42 : 0}px, ${-Math.abs(Math.sin(t * 5)) * 5}px) scaleX(${flipHero ? -1 : 1})`;
    if (villain) villain.style.transform = `translate(${-Math.sin(t * 2) * 16}px, ${-Math.abs(Math.sin(t * 4)) * 4}px) scaleX(-1)`;
    if (dino) dino.style.transform = `translate(${-Math.sin(t * 1.6) * 18}px, ${-Math.abs(Math.sin(t * 3.5)) * 4}px)`;
    if (fly) fly.style.transform = `translate(${(t * 65) % 460}px, ${Math.sin(t * 4) * 12}px)`;

    ctx.clearRect(0, 0, 660, 335);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 335; if (m.y > 335) m.y = 0; if (m.x < 0) m.x = 660;
      if (weatherMode === 'storm') {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - 3, m.y + 10); ctx.stroke();
      } else {
        ctx.fillStyle = weatherMode === 'volcano' ? 'rgba(234, 88, 12, 0.85)' : weatherMode === 'night' ? 'rgba(253, 224, 71, 0.65)' : 'rgba(245, 241, 230, 0.35)';
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
      }
    });
    fxAnimId = requestAnimationFrame(loop);
  }
  fxAnimId = requestAnimationFrame(loop);
}
