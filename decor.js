function injectPaleoDecor() {
  const crestHost = document.getElementById('paleoCrest');
  if (crestHost) {
    crestHost.innerHTML = `
      <img src="crest.png" alt="Excavación Lingüística Crest"
        style="width:100%; max-width:420px; height:auto; border-radius:12px; border:2px solid #84764f; box-shadow:0 8px 22px rgba(0,0,0,0.65); margin-bottom:6px; position:relative; z-index:2;" />
    `;
  }

  const navIcons = [
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4l6 6-10 10H4v-6L14 4z"/></svg><span>Dig Site</span>`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg><span>Games</span>`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 12a2 2 0 1 0 2 2 5 5 0 1 0-5-5"/></svg><span>Codex</span>`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg><span>Drills</span>`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg><span>Studio</span>`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><path d="M12 16v4M8 20h8"/></svg><span>Vault</span>`,
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span>Index</span>`
  ];

  document.querySelectorAll('nav button').forEach((btn, i) => {
    if (navIcons[i]) btn.innerHTML = navIcons[i];
  });

  injectJurassicBackdrop();
}

function injectJurassicBackdrop() {
  const container = document.querySelector('.container');
  if (!container) return;

  let layer = document.getElementById('jurassicBackdrop');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'jurassicBackdrop';
    layer.style.cssText = 'position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:0;';
    container.prepend(layer);
  }

  const watercolorTrack = (x, y, scale, rot, flipX = 1) => `
    <g transform="translate(${x}, ${y}) rotate(${rot}) scale(${scale * flipX}, ${scale})" opacity="0.46">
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

  const renderTracks = () => {
    const h = Math.max(container.scrollHeight, window.innerHeight);
    if (Number(layer.dataset.renderedH) === h) return;
    layer.dataset.renderedH = h;

    const sizes = [0.64, 0.86, 0.72, 0.90, 0.68, 0.82];
    const rows = Math.ceil(h / 245) + 1;
    let leftTracks = '', rightTracks = '';

    for (let i = 0; i < rows; i++) {
      const y = 380 + i * 245;
      const s1 = sizes[i % sizes.length];
      const s2 = sizes[(i + 2) % sizes.length];
      leftTracks += watercolorTrack(14, y, s1, -11, 1);
      leftTracks += watercolorTrack(28, y + 115, s2, 9, -1);
      rightTracks += watercolorTrack(16, y + 55, s2, -9, 1);
      rightTracks += watercolorTrack(30, y + 170, s1, 11, -1);
    }

    layer.innerHTML = `
      <svg width="46" height="${h}" viewBox="0 0 46 ${h}" style="position:absolute; left:1px; top:0;">${leftTracks}</svg>
      <svg width="46" height="${h}" viewBox="0 0 46 ${h}" style="position:absolute; right:1px; top:0;">${rightTracks}</svg>
    `;
  };

  renderTracks();
  if (!container._trackObserver) {
    container._trackObserver = new ResizeObserver(renderTracks);
    container._trackObserver.observe(container);
  }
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
