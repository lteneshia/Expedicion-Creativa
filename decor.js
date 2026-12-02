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

  let leftTracks = '', rightTracks = '';
  for (let y = 265; y < 1600; y += 135) {
    leftTracks += `<path d="M18 ${y+22} L10 ${y+4} L14 ${y+2} L20 ${y+17} L23 ${y-2} L27 ${y-2} L26 ${y+17} L34 ${y+4} L37 ${y+6} L27 ${y+23} Q22 ${y+28} 18 ${y+22} Z" fill="#84764f" opacity="0.24" transform="rotate(-14 23 ${y+12})"/>`;
    rightTracks += `<path d="M786 ${y+55} L778 ${y+37} L782 ${y+35} L788 ${y+50} L791 ${y+31} L795 ${y+31} L794 ${y+50} L802 ${y+37} L805 ${y+39} L795 ${y+56} Q790 ${y+61} 786 ${y+55} Z" fill="#84764f" opacity="0.24" transform="rotate(14 791 ${y+45})"/>`;
  }

  layer.innerHTML = `
    <svg viewBox="0 0 820 1600" preserveAspectRatio="xMidYMin slice" style="width:100%; height:100%;">
      ${leftTracks}
      ${rightTracks}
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
