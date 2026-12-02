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

  // Realistic fleshy 3-toed theropod footprint (heel pad + 3 toes + claws)
  const theropodPrint = (x, y, scale, rot, flipX = 1) => `
    <g transform="translate(${x}, ${y}) rotate(${rot}) scale(${scale * flipX}, ${scale})" fill="#84764f" opacity="0.26">
      <ellipse cx="0" cy="8" rx="4.2" ry="5.5"/>
      <path d="M-4.5 4 Q-9 -3 -11 -11 L-12.5 -15 L-9.5 -12 Q-6 -4 -2.5 3 Z"/>
      <path d="M-2 2 Q-1 -7 0 -17 L0 -22 L1.5 -17 Q2 -7 2 2 Z"/>
      <path d="M2.5 3 Q6 -4 9.5 -12 L12.5 -15 L11 -11 Q9 -3 4.5 4 Z"/>
    </g>`;

  // Realistic quadrupedal print pair (large hind foot + smaller crescent front manus beside it)
  const quadPair = (x, y, scale, rot) => `
    <g transform="translate(${x}, ${y}) rotate(${rot}) scale(${scale})" fill="#84764f" opacity="0.24">
      <ellipse cx="0" cy="6" rx="5.5" ry="7.5"/>
      <circle cx="-4.5" cy="-2" r="1.7"/><circle cx="0" cy="-3.5" r="1.9"/><circle cx="4.5" cy="-2" r="1.7"/>
      <path d="M8 -6 C11 -10, 16 -9, 17 -4 C15 -6, 11 -6, 8 -6 Z"/>
    </g>`;

  let tracks = '';
  const sizes = [0.78, 1.05, 0.88, 1.15, 0.82, 0.98];
  for (let i = 0; i < 11; i++) {
    const y = 265 + i * 125;
    const s1 = sizes[i % sizes.length];
    const s2 = sizes[(i + 2) % sizes.length];
    // Left side: Staggered 2-foot bipedal walking gait (left step, then right step beside it)
    tracks += theropodPrint(18, y, s1, -10, 1);
    tracks += theropodPrint(35, y + 58, s2, 8, -1);
    // Right side: Staggered 4-foot quadrupedal gait (hind + front pairs alternating)
    tracks += quadPair(780, y + 20, s2, -8);
    tracks += quadPair(796, y + 80, s1, 10);
  }

  layer.innerHTML = `
    <svg viewBox="0 0 820 1650" preserveAspectRatio="xMidYMin slice" style="width:100%; height:100%;">
      ${tracks}
      <g fill="#3b6e4c" opacity="0.22">
        <path d="M-8 235 Q45 270 115 335 Q55 280 -8 252 Z"/>
        <ellipse cx="26" cy="256" rx="16" ry="4.5" transform="rotate(28 26 256)"/>
        <ellipse cx="48" cy="272" rx="18" ry="4.5" transform="rotate(32 48 272)"/>
        <ellipse cx="70" cy="290" rx="16" ry="4" transform="rotate(35 70 290)"/>
        <ellipse cx="18" cy="274" rx="15" ry="4" transform="rotate(52 18 274)"/>
        <ellipse cx="38" cy="292" rx="16" ry="4" transform="rotate(55 38 292)"/>
      </g>
      <g fill="#3b6e4c" opacity="0.22" transform="translate(820, 0) scale(-1, 1)">
        <path d="M-8 235 Q45 270 115 335 Q55 280 -8 252 Z"/>
        <ellipse cx="26" cy="256" rx="16" ry="4.5" transform="rotate(28 26 256)"/>
        <ellipse cx="48" cy="272" rx="18" ry="4.5" transform="rotate(32 48 272)"/>
        <ellipse cx="70" cy="290" rx="16" ry="4" transform="rotate(35 70 290)"/>
        <ellipse cx="18" cy="274" rx="15" ry="4" transform="rotate(52 18 274)"/>
        <ellipse cx="38" cy="292" rx="16" ry="4" transform="rotate(55 38 292)"/>
      </g>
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
