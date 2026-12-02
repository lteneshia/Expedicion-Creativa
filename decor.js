function injectPaleoDecor() {
  const crestHost = document.getElementById('paleoCrest');
  if (crestHost) {
    crestHost.innerHTML = `
      <img src="crest.png" alt="Excavación Lingüística Crest"
        style="width:100%; max-width:420px; height:auto; border-radius:12px; border:2px solid #84764f; box-shadow:0 8px 22px rgba(0,0,0,0.65); margin-bottom:6px;" />
    `;
  }

  // Etched SVG Icons for the 4 Bottom Expedition Dock Tabs
  const navIcons = [
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:5px;"><path d="M14 4l6 6-10 10H4v-6L14 4z"/><path d="M12 6l6 6"/></svg>Dig Site`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:5px;"><circle cx="12" cy="12" r="9"/><path d="M12 12a2 2 0 1 0 2 2 5 5 0 1 0-5-5"/></svg>Codex`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:5px;"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M7 6l3 4M14 6l3 4"/></svg>Studio`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:5px;"><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><path d="M12 16v4M8 20h8"/></svg>Vault`
  ];
  document.querySelectorAll('nav button').forEach((btn, i) => {
    if (navIcons[i]) btn.innerHTML = navIcons[i];
  });

  injectJurassicBackdrop();
}

function injectJurassicBackdrop() {
  const container = document.querySelector('.container');
  if (!container || document.getElementById('jurassicBackdrop')) return;

  const layer = document.createElement('div');
  layer.id = 'jurassicBackdrop';
  layer.style.cssText = 'position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:0;';

  // Layered watercolor dinosaur track inspired by your field-guide & fossil photos
  const watercolorTrack = (x, y, scale, rot, flipX = 1) => `
    <g transform="translate(${x}, ${y}) rotate(${rot}) scale(${scale * flipX}, ${scale})" opacity="0.42">
      <!-- Sweeping Jurassic Grass Blades Behind Print -->
      <path d="M-12 18 Q-20 -12 -6 -34 Q-13 -12 -8 18 Z" fill="#5e8263" opacity="0.7"/>
      <path d="M10 14 Q22 -14 14 -32 Q16 -12 7 14 Z" fill="#7a9c78" opacity="0.65"/>
      <!-- Soft Watercolor Wash Halo -->
      <ellipse cx="0" cy="2" rx="17" ry="23" fill="#d8cbb3" opacity="0.55"/>
      <!-- Outer Sandstone Impression Rim -->
      <path d="M-8 16 C-12 8 -16 -4 -14 -14 C-12 -18 -8 -15 -6 -8 C-4 -18 -2 -25 0 -25 C2 -25 4 -18 6 -8 C8 -15 12 -18 14 -14 C16 -4 12 8 8 16 C4 21 -4 21 -8 16 Z" fill="#bfa67a"/>
      <!-- Inner Umber Fossil Shadow Depth -->
      <path d="M-5.5 13 C-8.5 6 -11.5 -3 -10.5 -11 C-9.5 -13 -7 -10 -5.5 -4 C-3.5 -13 -1.5 -19 0 -19 C1.5 -19 3.5 -13 5.5 -4 C7 -10 9.5 -13 10.5 -11 C11.5 -3 8.5 6 5.5 13 C2.5 17 -2.5 17 -5.5 13 Z" fill="#6b5638" opacity="0.72"/>
      <!-- Warm Ochre Center Basin -->
      <path d="M-3 10 C-5 4 -6.5 -2 -6 -7 C-4 -3 -2 -10 0 -13 C2 -10 4 -3 6 -7 C6.5 -2 5 4 3 10 C1.5 13 -1.5 13 -3 10 Z" fill="#9c7c4c" opacity="0.65"/>
      <!-- Scattered Sediment Pebbles -->
      <circle cx="-15" cy="9" r="1.4" fill="#6b5638"/>
      <circle cx="14" cy="-6" r="1.6" fill="#5e8263"/>
      <circle cx="-13" cy="-16" r="1.2" fill="#84764f"/>
      <circle cx="12" cy="14" r="1.3" fill="#6b5638"/>
    </g>`;

  let tracks = '';
  const sizes = [0.68, 0.92, 0.76, 0.98, 0.72, 0.86];
  for (let i = 0; i < 10; i++) {
    const y = 265 + i * 135;
    const s1 = sizes[i % sizes.length];
    const s2 = sizes[(i + 2) % sizes.length];
    // Left margin: alternating 2-foot stride (left step + right step beside it)
    tracks += watercolorTrack(18, y, s1, -12, 1);
    tracks += watercolorTrack(34, y + 62, s2, 10, -1);
    // Right margin: alternating 2-foot stride (left step + right step beside it)
    tracks += watercolorTrack(786, y + 25, s2, -10, 1);
    tracks += watercolorTrack(802, y + 88, s1, 12, -1);
  }

  layer.innerHTML = `
    <svg viewBox="0 0 820 1650" preserveAspectRatio="xMidYMin slice" style="width:100%; height:100%;">
      ${tracks}
    </svg>
  `;
  container.prepend(layer);
}



// Automatically highlights any sub-tab button (.btn / .btn-alt) when clicked
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn, .btn-alt');
  if (!btn || !btn.parentElement) return;
  const siblings = btn.parentElement.querySelectorAll('.btn, .btn-alt');
  if (siblings.length > 1) {
    siblings.forEach(s => s.classList.remove('active-sub'));
    btn.classList.add('active-sub');
  }
});


// Automatically highlights any sub-tab button (.btn / .btn-alt) when clicked
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn, .btn-alt');
  if (!btn || !btn.parentElement) return;
  const siblings = btn.parentElement.querySelectorAll('.btn, .btn-alt');
  if (siblings.length > 1) {
    siblings.forEach(s => s.classList.remove('active-sub'));
    btn.classList.add('active-sub');
  }
});
