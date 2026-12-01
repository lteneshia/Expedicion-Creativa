let fxAnimId = null;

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
  const low = enText.toLowerCase();
  const isVolc = low.includes('volcan') || low.includes('fire') || low.includes('fiery') || low.includes('lava');
  const isRun = low.includes('run') || low.includes('chase');

  const bgBase = isVolc ? SCENES.volcano :
    low.includes('bone') || low.includes('fossil') || low.includes('dig') ? SCENES.fossil :
    low.includes('lab') || low.includes('science') ? SCENES.lab :
    low.includes('storm') || low.includes('lightning') ? SCENES.storm :
    low.includes('night') || low.includes('camp') ? SCENES.night :
    low.includes('dino') || low.includes('spino') ? SCENES.dino : SCENES.jungle;

  const isRobot = low.includes('robot');
  const heroBase = isRobot ? "char_robot" :
    low.includes('knight') || low.includes('sword') ? "char_knight" : "char_paleontologist";

  const villainBase = (low.includes('skeleton') || low.includes('zombie') || low.includes('monster')) ? "char_skeleton" : "";

  const dinoBase = low.includes('rex') || low.includes('raptor') ? "dino_trex" :
    low.includes('triceratops') || low.includes('horn') ? "dino_triceratops" :
    low.includes('spino') || low.includes('dino') ? "dino_spinosaurus" : "";

  const flyerBase = (low.includes('pterodactyl') || low.includes('fly') || low.includes('dragon')) ? "dino_pterodactyl" :
    (low.includes('ufo') || low.includes('spaceship') || low.includes('alien')) ? "prop_ufo" : "";

  const propBase = (low.includes('bone') || low.includes('fossil') || low.includes('dig')) ? "prop_bones" :
    (low.includes('crystal') || low.includes('gem') || low.includes('treasure')) ? "prop_crystals" : "";

  const quoteMatch = esText.match(/["«“](.*?)["»”]/);
  const subText = quoteMatch ? quoteMatch.at(1) : esText.slice(0, 80);
  document.getElementById('stageSubtitle').innerText = `💬 "${subText}"`;

  const box = document.getElementById('canvas3dBox');
  box.innerHTML = `
    <div style="position:relative; width:100%; max-width:660px; height:320px; overflow:hidden; border-radius:12px; border:2px solid #84764f; background:linear-gradient(135deg,#1c1f1d,#176564); box-shadow:0 10px 25px rgba(0,0,0,0.45);">
      <img id="bgLayer" src="${bgBase}.png" data-base="${bgBase}" onerror="smartFallbackImg(this)" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:transform 14s ease-out;" />
      <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.68) 100%);"></div>
      ${flyerBase ? `<img id="flyLayer" src="${flyerBase}.png" data-base="${flyerBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; top:22px; left:60px; width:135px; filter:drop-shadow(0 6px 10px rgba(0,0,0,0.5));" />` : ''}
      ${propBase ? `<img src="${propBase}.png" data-base="${propBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:58px; left:34%; width:125px; filter:drop-shadow(0 6px 10px rgba(0,0,0,0.6));" />` : ''}
      <img id="heroLayer" src="${heroBase}.png" data-base="${heroBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:56px; left:8%; height:155px; filter:drop-shadow(0 8px 12px rgba(0,0,0,0.65));" />
      ${villainBase ? `<img id="villainLayer" src="${villainBase}.png" data-base="${villainBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:56px; right:30%; height:150px; filter:drop-shadow(0 8px 12px rgba(0,0,0,0.65));" />` : ''}
      ${dinoBase ? `<img id="dinoLayer" src="${dinoBase}.png" data-base="${dinoBase}" onload="makeTransparentCutout(this)" onerror="smartFallbackImg(this)" style="position:absolute; bottom:54px; right:4%; height:185px; filter:drop-shadow(0 10px 16px rgba(0,0,0,0.7));" />` : ''}
      <canvas id="fxOverlay" width="660" height="320" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>
      <div style="position:absolute; bottom:10px; left:12px; right:12px; background:rgba(28,31,29,0.9); color:#f5f1e6; padding:9px 14px; border-radius:8px; font-size:0.95rem; font-weight:600; border-left:4px solid #239dab; text-align:left;">
        <span style="color:#aab192; font-size:0.72rem; text-transform:uppercase; letter-spacing:1px; display:block;">Guión en Español</span>
        ${subText}
      </div>
    </div>
  `;

  setTimeout(() => { const bg = document.getElementById('bgLayer'); if (bg) bg.style.transform = 'scale(1.12)'; }, 50);
  animateStageLayers(isVolc, isRun, isRobot);
}

function animateStageLayers(isVolcano, isRun, flipHero) {
  const canvas = document.getElementById('fxOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const motes = Array.from({ length: 28 }, () => ({
    x: Math.random() * 660, y: Math.random() * 320, r: 1.2 + Math.random() * 2,
    vy: isVolcano ? -(0.6 + Math.random() * 1.4) : (0.3 + Math.random() * 0.8), vx: (Math.random() - 0.5) * 0.7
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

    ctx.clearRect(0, 0, 660, 320);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 320; if (m.y > 320) m.y = 0;
      ctx.fillStyle = isVolcano ? 'rgba(234, 88, 12, 0.85)' : 'rgba(245, 241, 230, 0.35)';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    });
    fxAnimId = requestAnimationFrame(loop);
  }
  fxAnimId = requestAnimationFrame(loop);
}

