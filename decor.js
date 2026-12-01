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
