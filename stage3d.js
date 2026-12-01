let fxAnimId = null;

function playAnimatedStage(enText, esText) {
  document.getElementById('movieStageWrap').style.display = 'block';
  const low = enText.toLowerCase();
  const isVolc = low.includes('volcan') || low.includes('fire') || low.includes('fiery') || low.includes('lava');
  const isRun = low.includes('run') || low.includes('chase');

  const quoteMatch = esText.match(/["«“](.*?)["»”]/);
  const subText = quoteMatch ? quoteMatch : esText.slice(0, 75);
  document.getElementById('stageSubtitle').innerText = `💬 "${subText}"`;

  const box = document.getElementById('canvas3dBox');
  box.innerHTML = `
    <div style="position:relative; width:100%; max-width:600px; height:280px; overflow:hidden; border-radius:12px; border:2px solid #38bdf8; background:#0f172a;">
      ${buildSceneSVG(low)}
      <canvas id="fxOverlay" width="600" height="280" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></canvas>
      <div style="position:absolute; bottom:10px; left:12px; right:12px; background:rgba(15,23,42,0.85); color:#f8fafc; padding:8px 12px; border-radius:8px; font-size:0.95rem; font-weight:600; border:1px solid rgba(56,189,248,0.4);">
        🎬 ${subText}
      </div>
    </div>
  `;

  const ctx = document.getElementById('fxOverlay').getContext('2d');
  const motes = Array.from({ length: 32 }, () => ({
    x: Math.random() * 600, y: Math.random() * 280, r: 1.5 + Math.random() * 2.5,
    vy: isVolc ? -(0.8 + Math.random() * 1.8) : (0.5 + Math.random() * 1.2),
    vx: (Math.random() - 0.5) * 1.1
  }));

  if (fxAnimId) cancelAnimationFrame(fxAnimId);
  const t0 = performance.now();

  function animate(now) {
    const t = (now - t0) / 1000;
    const hero = document.getElementById('heroRig');
    const arm = document.getElementById('heroArm');
    const flash = document.getElementById('camFlash');
    const dino = document.getElementById('dinoRig');
    const jaw = document.getElementById('dinoJaw');
    const flyer = document.getElementById('flyerRig');
    const ufo = document.getElementById('ufoRig');
    const villain = document.getElementById('villainRig');
    const bolt = document.getElementById('boltFx');
    const s1 = document.getElementById('smoke1');
    const s2 = document.getElementById('smoke2');

    if (hero) {
      const hx = isRun ? 125 + Math.sin(t * 2.5) * 55 : 135;
      const hy = 134 - Math.abs(Math.sin(t * 5)) * 4;
      hero.setAttribute('transform', `translate(${hx}, ${hy})`);
    }
    if (arm) arm.setAttribute('transform', `translate(24, 24) rotate(${Math.sin(t * 6) * 18})`);
    if (flash) flash.setAttribute('opacity', (Math.floor(t * 2) % 4 === 0) ? '0.85' : '0');
    if (dino) dino.setAttribute('transform', `translate(${425 - Math.sin(t * 1.5) * 18}, ${122 - Math.abs(Math.sin(t * 4)) * 5})`);
    if (jaw) jaw.setAttribute('transform', `rotate(${Math.abs(Math.sin(t * 3.5)) * 12}, 15, 36)`);
    if (flyer) flyer.setAttribute('transform', `translate(${100 + ((t * 95) % 460)}, ${48 + Math.sin(t * 5) * 10})`);
    if (ufo) ufo.setAttribute('transform', `translate(${290 + Math.sin(t * 2) * 80}, ${48 + Math.cos(t * 3) * 8})`);
    if (villain) villain.setAttribute('transform', `translate(${335 - Math.sin(t * 2) * 25}, 138)`);
    if (bolt) bolt.setAttribute('opacity', (Math.floor(t * 5) % 7 === 0) ? '0.95' : '0');
    if (s1) s1.setAttribute('cy', 40 - ((t * 18) % 35));
    if (s2) s2.setAttribute('cy', 25 - ((t * 24) % 40));

    ctx.clearRect(0, 0, 600, 280);
    motes.forEach(m => {
      m.x += m.vx; m.y += m.vy;
      if (m.y < 0) m.y = 280;
      if (m.y > 280) m.y = 0;
      ctx.fillStyle = isVolc ? 'rgba(251, 191, 36, 0.85)' : 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    });

    fxAnimId = requestAnimationFrame(animate);
  }
  fxAnimId = requestAnimationFrame(animate);
}
