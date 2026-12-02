function injectPaleoDecor() {
  const crestHost = document.getElementById('paleoCrest');
  if (crestHost) {
    crestHost.innerHTML = `
      <img src="crest.png" alt="Excavación Lingüística Crest"
        style="width:100%; max-width:420px; height:auto; border-radius:12px; border:2px solid #84764f; box-shadow:0 8px 22px rgba(0,0,0,0.65); margin-bottom:6px;" />
    `;
  }

  const navIcons = [
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:3px;"><path d="M14 4l6 6-10 10H4v-6L14 4z"/></svg>Dig Site`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:3px;"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>Games`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:3px;"><circle cx="12" cy="12" r="9"/><path d="M12 12a2 2 0 1 0 2 2 5 5 0 1 0-5-5"/></svg>Codex`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:3px;"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>Drills`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:3px;"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>Studio`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:3px;"><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><path d="M12 16v4M8 20h8"/></svg>Vault`
  ];
  document.querySelectorAll('nav button').forEach((btn, i) => {
    if (navIcons[i]) btn.innerHTML = navIcons[i];
  });

  injectJurassicBackdrop();
  injectHeaderFoliage();
}

function injectJurassicBackdrop() {
  const container = document.querySelector('.container');
  if (!container || document.getElementById('jurassicBackdrop')) return;

  const layer = document.createElement('div');
  layer.id = 'jurassicBackdrop';
  layer.style.cssText = 'position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:0;';

  const watercolorTrack = (x, y, scale, rot, flipX = 1) => `
    <g transform="translate(${x}, ${y}) rotate(${rot}) scale(${scale * flipX}, ${scale})" opacity="0.42">
      <path d="M-12 18 Q-20 -12 -6 -34 Q-13 -12 -8 18 Z" fill="#5e8263" opacity="0.7"/>
      <path d="M10 14 Q22 -14 14 -32 Q16 -12 7 14 Z" fill="#7a9c78" opacity="0.65"/>
      <ellipse cx="0" cy="2" rx="17" ry="23" fill="#d8cbb3" opacity="0.55"/>
      <path d="M-8 16 C-12 8 -16 -4 -14 -14 C-12 -18 -8 -15 -6 -8 C-4 -18 -2 -25 0 -25 C2 -25 4 -18 6 -8 C8 -15 12 -18 14 -14 C16 -4 12 8 8 16 C4 21 -4 21 -8 16 Z" fill="#bfa67a"/>
      <path d="M-5.5 13 C-8.5 6 -11.5 -3 -10.5 -11 C-9.5 -13 -7 -10 -5.5 -4 C-3.5 -13 -1.5 -19 0 -19 C1.5 -19 3.5 -13 5.5 -4 C7 -10 9.5 -13 10.5 -11 C11.5 -3 8.5 6 5.5 13 C2.5 17 -2.5 17 -5.5 13 Z" fill="#6b5638" opacity="0.72"/>
      <path d="M-3 10 C-5 4 -6.5 -2 -6 -7 C-4 -3 -2 -10 0 -13 C2 -10 4 -3 6 -7 C6.5 -2 5 4 3 10 C1.5 13 -1.5 13 -3 10 Z" fill="#9c7c4c" opacity="0.65"/>
      <circle cx="-15" cy="9" r="1.4" fill="#6b5638"/>
      <circle cx="14" cy="-6" r="1.6" fill="#5e8263"/>
      <circle cx="-13" cy="-16" r="1.2" fill="#84764f"/>
      <circle cx="12" cy="14" r="1.3" fill="#6b5638"/>
    </g>`;

  let tracks = '';
  const sizes = [0.68, 0.94, 0.78, 0.98, 0.72, 0.88];
  for (let i = 0; i < 6; i++) {
    const y = 395 + i * 245;
    const s1 = sizes[i % sizes.length];
    const s2 = sizes[(i + 2) % sizes.length];
    tracks += watercolorTrack(17, y, s1, -11, 1);
    tracks += watercolorTrack(35, y + 115, s2, 9, -1);
    tracks += watercolorTrack(785, y + 55, s2, -9, 1);
    tracks += watercolorTrack(803, y + 170, s1, 11, -1);
  }

  layer.innerHTML = `<svg viewBox="0 0 820 1850" preserveAspectRatio="xMidYMin slice" style="width:100%; height:100%;">${tracks}</svg>`;
  container.prepend(layer);
}

function injectHeaderFoliage() {
  const header = document.querySelector('header');
  if (!header || document.getElementById('headerFoliageLayer')) return;
  header.style.position = 'relative';
  header.style.overflow = 'hidden';

  Array.from(header.children).forEach(el => {
    el.style.position = 'relative';
    el.style.zIndex = '2';
  });

  // Tone-on-tone filled botanical silhouettes (no outlines) for a luxury museum wallpaper look
  const botanicalSilhouettes = `
    <g>
      <!-- Back Layer: Large Broad Cycad Palm Frond Silhouette (Deep Tonal Teal) -->
      <path d="M-12 275 Q22 165 98 85 Q65 135 28 195 Q68 158 112 128 Q75 168 35 215 Q76 188 118 168 Q78 202 38 238 Q78 220 115 208 Q68 238 18 275 Z" fill="#103f3e" opacity="0.58"/>
      <path d="M-18 250 Q8 160 55 95 Q38 140 16 185 Q42 148 75 118 Q48 160 22 205 Q52 175 86 152 Q52 188 20 228 Z" fill="#286965" opacity="0.42"/>

      <!-- Mid Layer: Authentic Fan-Shaped Ginkgo Leaf Silhouettes (Wavy Fan Edge, Not Hearts) -->
      <g transform="translate(46, 56) rotate(-22)" fill="#317873" opacity="0.46">
        <path d="M-1.5 34 L-1 14 L1 14 L1.5 34 Z"/>
        <path d="M0 15 C-18 12 -32 0 -34 -14 C-27 -17 -21 -14 -16 -17 C-11 -20 -6 -16 -2 -18 L-0.8 -6 L0.8 -6 L2 -18 C6 -16 11 -20 16 -17 C21 -14 27 -17 34 -14 C32 0 18 12 0 15 Z"/>
      </g>
      <g transform="translate(88, 108) rotate(16) scale(0.75)" fill="#124746" opacity="0.55">
        <path d="M-1.5 34 L-1 14 L1 14 L1.5 34 Z"/>
        <path d="M0 15 C-18 12 -32 0 -34 -14 C-27 -17 -21 -14 -16 -17 C-11 -20 -6 -16 -2 -18 L-0.8 -6 L0.8 -6 L2 -18 C6 -16 11 -20 16 -17 C21 -14 27 -17 34 -14 C32 0 18 12 0 15 Z"/>
      </g>

      <!-- Front Layer: Solid Tapered Fiddlehead Fern Crozier Silhouette -->
      <path d="M6 175 C10 130 22 92 46 90 C64 88 74 104 68 120 C62 134 46 136 40 124 C36 115 43 106 51 109 C55 111 55 117 50 118 C48 118 47 115 49 114 C46 112 43 116 45 120 C48 126 57 125 60 117 C63 107 56 98 45 99 C29 101 21 134 18 175 Z" fill="#8fa893" opacity="0.28"/>
    </g>`;

  const layer = document.createElement('div');
  layer.id = 'headerFoliageLayer';
  layer.style.cssText = 'position:absolute; inset:0; pointer-events:none; z-index:1;';
  layer.innerHTML = `
    <svg width="160" height="280" viewBox="0 0 160 280" style="position:absolute; left:0; top:0; height:100%;">${botanicalSilhouettes}</svg>
    <svg width="160" height="280" viewBox="0 0 160 280" style="position:absolute; right:0; top:0; height:100%; transform:scaleX(-1);">${botanicalSilhouettes}</svg>
  `;
  header.prepend(layer);
}


document.addEventListener('click', e => {
  const btn = e.target.closest('.btn, .btn-alt');
  if (!btn || !btn.parentElement) return;
  const siblings = btn.parentElement.querySelectorAll('.btn, .btn-alt');
  if (siblings.length > 1) {
    siblings.forEach(s => s.classList.remove('active-sub'));
    btn.classList.add('active-sub');
  }
});
