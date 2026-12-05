let fxAnimId = null;
let captionTimer = null;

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

function playAnimatedStage(enText, esText) {
  document.getElementById('movieStageWrap').style.display = 'block';
  const combo = `${enText} ${esText}`.toLowerCase();

  const isVolc = /\b(volc[aá]n\w*|fire|fiery|lava|erupt\w*|fuego)\b/.test(combo);
  const isStorm = /\b(storm\w*|lightning|thunder\w*|rain\w*|lluvia|tormenta)\b/.test(combo);
  const isNight = /\b(night\w*|camp\w*|tent\w*|moon\w*|noche|luna)\b/.test(combo);
  const isRun = /\b(run\w*|ran|chase\w*|chasing|escap\w*|flee\w*|fled|sprint\w*|rush\w*|corr\w*)\b/.test(combo);

  const bgBase = isVolc ? SCENES.volcano :
    /\b(bone\w*|fossil\w*|f[oó]sil\w*|hueso\w*|dig\w*|dug|excavat\w*|skull\w*|cr[aá]neo)\b/.test(combo) ? SCENES.fossil :
    /\b(lab\w*|scien\w*|cienc\w*|experimen\w*)\b/.test(combo) ? SCENES.lab :
    isStorm ? SCENES.storm :
    isNight ? SCENES.night :
    /\b(dino\w*|spino\w*|rex\w*|raptor\w*|triceratops\w*)\b/.test(combo) ? SCENES.dino : SCENES.jungle;

  const isRobot = /\b(robot\w*|cyborg\w*|android\w*)\b/.test(combo);
  const heroBase = isRobot ? "char_robot" :
    /\b(knight\w*|warrior\w*|sword\w*|caballero)\b/.test(combo) ? "char_knight" : "char_paleontologist";

  const villainBase = /\b(skeleton\w*|esqueleto|zombie\w*|monster\w*|monstruo|villain\w*)\b/.test(combo) ? "char_skeleton" : "";

  const dinoBase = /\b(rex\w*|raptor\w*|tyrannosaurus)\b/.test(combo) ? "dino_trex" :
    /\b(triceratops\w*|horn\w*|cuerno|herbivore\w*)\b/.test(combo) ? "dino_triceratops" :
    /\b(spino\w*|dino\w*)\b/.test(combo) ? "dino_spinosaurus" : "";

  const flyerBase = /\b(pterodactyl\w*|pteranodon\w*|bird\w*|p[aá]jaro|fly\w*|flew|flying|soar\w*|dragon\w*)\b/.test(combo) ? "dino_pterodactyl" :
    /\b(ufo\w*|spaceship\w*|nave|alien\w*|portal\w*)\b/.test(combo) ? "prop_ufo" : "";

  const propBase = /\b(bone\w*|fossil\w*|f[oó]sil\w*|hueso\w*|dig\w*|dug|skull\w*)\b/.test(combo) ? "prop_bones" :
    /\b(crystal\w*|cristal\w*|gem\w*|treasure\w*|tesoro|gold\w*|oro)\b/.test(combo) ? "prop_crystals" : "";

  const esCleanLines = (esText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).filter(Boolean);
  const enCleanLines = (enText || '').replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+/).filter(Boolean);

  const box = document.getElementById('canvas3dBox');
  box.innerHTML = `
    <div style="position:relative; width:100%; max-width:660px; height:335px; overflow:hidden; border-radius:16px; border:2px solid #a68a56; background:linear-gradient(135deg,#181b19,#176564); box-shadow:0 12px 28px rgba(0,0,0,0.45);">
      <img id="bgLayer" src="${bgBase}.png" data-base="${bgBase}" onerror="smartFallbackImg(this)" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:transform 14s ease-out;" />
      <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.58) 100%);"></div>

      <button type="button" onclick="playAnimatedStage(currentEnglishScene, translatedSpanishScene)"
        style="position:absolute; top:10px; right:10px; z-index:5; background:rgba(24,27,25,0.78); color:#e6d6b5; border:1px solid #a68a56; border-radius:999px; padding:4px 11px; font-size:0.72rem; font-weight:700; cursor:pointer;">
        🔄 Replay
      </button>

      ${flyerBase ? `<img id="flyLayer" src="${flyerBase}.png" data-base="${flyerBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; top:20px; left:60px; width:135px; filter:drop-shadow(0 6px 10px rgba(0,0,0,0.5));" />` : ''}
      ${propBase ? `<img src="${propBase}.png" data-base="${propBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:56px; left:34%; width:125px; filter:drop-shadow(0 6px 10px rgba(0,0,0,0.6));" />` : ''}
      <img id="heroLayer" src="${heroBase}.png" data-base="${heroBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:54px; left:8%; height:155px; filter:drop-shadow(0 8px 12px rgba(0,0,0,0.65));" />
      ${villainBase ? `<img id="villainLayer" src="${villainBase}.png" data-base="${villainBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:54px; right:30%; height:150px; filter:drop-shadow(0 8px 12px rgba(0,0,0,0.65));" />` : ''}
      ${dinoBase ? `<img id="dinoLayer" src="${dinoBase}.png" data-base="${dinoBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:52px; right:4%; height:180px; filter:drop-shadow(0 10px 16px rgba(0,0,0,0.7));" />` : ''}
      <canvas id="fxOverlay" width="660" height="335" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>

      <!-- Synced Bilingual Cinema Caption Bar -->
      <div id="cinemaCaptionBar" style="position:absolute; left:10px; right:10px; bottom:10px; z-index:4; background:rgba(24,27,25,0.84); backdrop-filter:blur(4px); border:1px solid rgba(216,199,163,0.45); border-radius:10px; padding:6px 12px; text-align:center;">
        <div id="capEsLine" style="color:#f8f5ec; font-weight:700; font-size:0.84rem; line-height:1.3;">${esCleanLines[0] || ''}</div>
        <div id="capEnLine" style="color:#d8c7a3; font-size:0.74rem; line-height:1.25; margin-top:2px;">${enCleanLines[0] || ''}</div>
      </div>
    </div>
  `;

  if (captionTimer) clearInterval(captionTimer);
  if (esCleanLines.length > 1) {
    let capIdx = 0;
    captionTimer = setInterval(() => {
      capIdx = (capIdx + 1) % esCleanLines.length;
      const esEl = document.getElementById('capEsLine');
      const enEl = document.getElementById('capEnLine');
      if (esEl) esEl.innerText = esCleanLines[capIdx] || '';
      if (enEl) enEl.innerText = enCleanLines[capIdx] || '';
    }, 3400);
  }

  setTimeout(() => { const bg = document.getElementById('bgLayer'); if (bg) bg.style.transform = 'scale(1.12)'; }, 50);
  const weatherMode = isVolc ? 'volcano' : isStorm ? 'storm' : isNight ? 'night' : 'dust';
  animateStageLayers(weatherMode, isRun, isRobot);
}

function animateStageLayers(weatherMode, isRun, flipHero) {
  const canvas = document.getElementById('fxOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const count = weatherMode === 'storm' ? 55 : 30;
  const motes = Array.from({ length: count }, () => ({
    x: Math.random() * 660,
    y: Math.random() * 335,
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
    if (hero) hero.style.transform = `translate(${isRun ? Math.sin(t * 2.5) * 40 : 0}px, ${-Math.abs(Math.sin(t * 5)) * 5}px) scaleX(${flipHero ? -1 : 1})`;
    if (villain) villain.style.transform = `translate(${-Math.sin(t * 2) * 16}px, ${-Math.abs(Math.sin(t * 4)) * 4}px) scaleX(-1)`;
    if (dino) dino.style.transform = `translate(${-Math.sin(t * 1.6) * 18}px, ${-Math.abs(Math.sin(t * 3.5)) * 4}px)`;
    if (fly) fly.style.transform = `translate(${(t * 65) % 460}px, ${Math.sin(t * 4) * 12}px)`;

    ctx.clearRect(0, 0, 660, 335);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 335;
      if (m.y > 335) m.y = 0;
      if (m.x < 0) m.x = 660;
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
