let fxAnimId = null;

// Upload your generated scene images to GitHub with these exact filenames!
const CUSTOM_SCENES = {
  volcano: "scene_volcano.png",
  fossil: "scene_fossil.png",
  dino: "scene_dino.png",
  lab: "scene_lab.png",
  night: "scene_night.png",
  storm: "scene_storm.png",
  jungle: "scene_jungle.png"
};

function playAnimatedStage(enText, esText) {
  document.getElementById('movieStageWrap').style.display = 'block';
  const low = enText.toLowerCase();
  const isVolc = low.includes('volcan') || low.includes('fire') || low.includes('fiery') || low.includes('lava');

  const sceneFile = isVolc ? CUSTOM_SCENES.volcano :
    low.includes('dino') || low.includes('rex') || low.includes('raptor') || low.includes('spino') ? CUSTOM_SCENES.dino :
    low.includes('bone') || low.includes('fossil') || low.includes('dig') ? CUSTOM_SCENES.fossil :
    low.includes('lab') || low.includes('science') || low.includes('robot') ? CUSTOM_SCENES.lab :
    low.includes('storm') || low.includes('lightning') ? CUSTOM_SCENES.storm :
    low.includes('night') || low.includes('ufo') || low.includes('space') ? CUSTOM_SCENES.night :
    CUSTOM_SCENES.jungle;

  const quoteMatch = esText.match(/["«“](.*?)["»”]/);
  const subText = quoteMatch ? quoteMatch.at(1) : esText.slice(0, 80);
  document.getElementById('stageSubtitle').innerText = `💬 "${subText}"`;

  const box = document.getElementById('canvas3dBox');
  box.innerHTML = `
    <div style="position:relative; width:100%; max-width:660px; height:310px; overflow:hidden; border-radius:12px; border:2px solid #84764f; background:linear-gradient(135deg, #1c1f1d 0%, #176564 100%); box-shadow:0 10px 25px rgba(0,0,0,0.45);">
      <img id="realStagePhoto" src="${sceneFile}" alt="Movie Stage Scene"
        onerror="this.style.display='none'"
        style="width:100%; height:100%; object-fit:cover; transform:scale(1.0); transition:transform 14s ease-out;" />
      <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(28,31,29,0.1) 0%, rgba(28,31,29,0.78) 100%);"></div>
      <canvas id="fxOverlay" width="660" height="310" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>
      <div style="position:absolute; bottom:12px; left:14px; right:14px; background:rgba(28,31,29,0.88); color:#f5f1e6; padding:10px 14px; border-radius:8px; font-size:0.95rem; font-weight:600; border-left:4px solid #239dab; text-align:left;">
        <span style="color:#aab192; font-size:0.75rem; text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom:2px;">Guión en Español</span>
        ${subText}
      </div>
    </div>
  `;

  setTimeout(() => {
    const img = document.getElementById('realStagePhoto');
    if (img) img.style.transform = 'scale(1.14) translate(-1.5%, -1%)';
  }, 50);

  startMovieFX(isVolc);
}

function startMovieFX(isVolcano) {
  const canvas = document.getElementById('fxOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const motes = Array.from({ length: 30 }, () => ({
    x: Math.random() * 660, y: Math.random() * 310,
    r: 1.2 + Math.random() * 2.2,
    vy: isVolcano ? -(0.6 + Math.random() * 1.4) : (0.3 + Math.random() * 0.8),
    vx: (Math.random() - 0.5) * 0.7
  }));

  if (fxAnimId) cancelAnimationFrame(fxAnimId);
  function loop() {
    ctx.clearRect(0, 0, 660, 310);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 310;
      if (m.y > 310) m.y = 0;
      ctx.fillStyle = isVolcano ? 'rgba(234, 88, 12, 0.85)' : 'rgba(245, 241, 230, 0.4)';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    });
    fxAnimId = requestAnimationFrame(loop);
  }
  fxAnimId = requestAnimationFrame(loop);
}
