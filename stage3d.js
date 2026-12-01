let fxAnimId = null;

function playAnimatedStage(enText, esText) {
  document.getElementById('movieStageWrap').style.display = 'block';
  const low = enText.toLowerCase();
  const isVolc = low.includes('volcan') || low.includes('fire') || low.includes('fiery') || low.includes('lava');

  const quoteMatch = esText.match(/["«“](.*?)["»”]/);
  const subText = quoteMatch ? quoteMatch.at(1) : esText.slice(0, 75);
  document.getElementById('stageSubtitle').innerText = `💬 "${subText}"`;

  const scenePrompt = encodeURIComponent(
    `cinematic realistic National Geographic adventure film still, photorealistic lighting, rich textures, ${enText.slice(0, 200)}, dramatic atmosphere, 8k film grain`
  );
  const aiImgUrl = `https://pollinations.ai{scenePrompt}?width=720&height=340&nologo=true&seed=${Date.now()}`;

  const box = document.getElementById('canvas3dBox');
  box.innerHTML = `
    <div style="position:relative; width:100%; max-width:640px; height:300px; overflow:hidden; border-radius:10px; border:2px solid #84764f; background:#1c1f1d;">
      <div id="aiLoader" style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#aab192; font-weight:bold; z-index:2; background:rgba(28,31,29,0.92);">
        <div style="font-size:1.6rem; margin-bottom:6px;">🎞️</div>
        <div>Generating Realistic Film Frame...</div>
      </div>
      <img id="aiSceneImg" src="${aiImgUrl}" alt="Cinematic Scene"
        style="width:100%; height:100%; object-fit:cover; transform-origin:center; transition:transform 14s ease-out;"
        onload="onRealisticLoaded()" onerror="onRealisticFallback('${low.replace(/'/g, '')}')" />
      <canvas id="fxOverlay" width="640" height="300" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:3;"></canvas>
      <div style="position:absolute; bottom:10px; left:12px; right:12px; background:rgba(28,31,29,0.86); color:#f3efe6; padding:8px 14px; border-radius:6px; font-size:0.95rem; font-weight:600; z-index:4; border-left:4px solid #239dab;">
        ${subText}
      </div>
    </div>
  `;

  startMovieFX(isVolc);
}

function onRealisticLoaded() {
  const loader = document.getElementById('aiLoader');
  const img = document.getElementById('aiSceneImg');
  if (loader) loader.style.display = 'none';
  if (img) setTimeout(() => { img.style.transform = 'scale(1.14) translate(-1.5%, -1%)'; }, 50);
}

function onRealisticFallback(low) {
  const loader = document.getElementById('aiLoader');
  const box = document.getElementById('canvas3dBox');
  if (loader) loader.style.display = 'none';
  if (box && typeof buildSceneSVG === 'function') {
    box.innerHTML = `<div style="width:100%; max-width:640px; height:300px; border-radius:10px; overflow:hidden; border:2px solid #84764f;">${buildSceneSVG(low)}</div>`;
  }
}

function startMovieFX(isVolcano) {
  const canvas = document.getElementById('fxOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const motes = Array.from({ length: 28 }, () => ({
    x: Math.random() * 640, y: Math.random() * 300,
    r: 1.2 + Math.random() * 2.2,
    vy: isVolcano ? -(0.6 + Math.random() * 1.4) : (0.3 + Math.random() * 0.8),
    vx: (Math.random() - 0.5) * 0.7
  }));

  if (fxAnimId) cancelAnimationFrame(fxAnimId);
  function loop() {
    ctx.clearRect(0, 0, 640, 300);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 300;
      if (m.y > 300) m.y = 0;
      ctx.fillStyle = isVolcano ? 'rgba(234, 88, 12, 0.8)' : 'rgba(243, 239, 230, 0.35)';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    });
    fxAnimId = requestAnimationFrame(loop);
  }
  fxAnimId = requestAnimationFrame(loop);
}
