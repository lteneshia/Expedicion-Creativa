let sfxEnabled = localStorage.getItem('expedicion_sfx_enabled') !== 'false';
let audioCtx = null;

function unlockMobileAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  } catch (e) {}
}
window.addEventListener('touchstart', unlockMobileAudio, { passive: true });
window.addEventListener('click', unlockMobileAudio, { passive: true });

function playSfx(type) {
  if (!sfxEnabled) return;
  try {
    unlockMobileAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'xp' || type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'badge') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      osc.frequency.setValueAtTime(1046.5, now + 0.3);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.start(now);
      osc.stop(now + 0.68);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  } catch (e) {}
}

function toggleSfxMode() {
  sfxEnabled = !sfxEnabled;
  localStorage.setItem('expedicion_sfx_enabled', String(sfxEnabled));
  const pill = document.getElementById('sfxToggleBadge');
  if (pill) pill.innerText = sfxEnabled ? '🔔 SFX' : '🔇 SFX';
  if (sfxEnabled) playSfx('correct');
}

function openExpeditionTourModal() {
  playSfx('tap');
  let modal = document.getElementById('expeditionTourOverlay');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'expeditionTourOverlay';
    modal.style.cssText = 'position:fixed; inset:0; z-index:9998; background:rgba(14,24,23,0.82); backdrop-filter:blur(4px); display:flex; align-items:center; justify-content:center; padding:16px;';
    modal.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div style="background:#faf8f3; border:2px solid #a68a56; border-radius:18px; max-width:440px; width:100%; padding:20px 18px; box-shadow:0 18px 40px rgba(0,0,0,0.55); text-align:left; color:#232624;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <h3 style="margin:0; font-family:'Cinzel', Georgia, serif; color:#176564; font-size:1.2rem;">🧭 Expedition Field Guide</h3>
        <button type="button" class="btn btn-alt" style="margin:0; padding:4px 10px; font-size:0.76rem;" onclick="document.getElementById('expeditionTourOverlay').style.display='none'">✕</button>
      </div>
      <div style="background:#ffffff; border:1px solid rgba(166,138,86,0.35); border-left:4px solid #176564; border-radius:10px; padding:10px 12px; margin-bottom:8px; font-size:0.84rem;">
        <strong style="color:#176564;">1. ⛏️ Excavate Vocabulary (Dig Site & Games)</strong><br>
        Master 1,100+ Spanish words across Beginner, Learner, and Advanced tiers using Flashcards, Mic Pronunciation, Quizzes, and 6 Dino Games.
      </div>
      <div style="background:#ffffff; border:1px solid rgba(166,138,86,0.35); border-left:4px solid #3b6e4c; border-radius:10px; padding:10px 12px; margin-bottom:8px; font-size:0.84rem;">
        <strong style="color:#3b6e4c;">2. 📜 Study Grammar & Translate (Codex, Drills & Index)</strong><br>
        Use the Codex verb charts, practice 6 interactive grammar drills, or translate any English/Spanish sentence live in the Index tab.
      </div>
      <div style="background:#ffffff; border:1px solid rgba(166,138,86,0.35); border-left:4px solid #a68a56; border-radius:10px; padding:10px 12px; margin-bottom:12px; font-size:0.84rem;">
        <strong style="color:#84764f;">3. 🎬 Direct Animated Movies (Studio & Vault)</strong><br>
        Fill in the blanks on 30 video-matched dinosaur stories—or build your own 4-scene film—and print your Official Museum Certificate in the Vault!
      </div>
      <button type="button" class="btn" style="width:100%; margin:0; padding:10px;" onclick="localStorage.setItem('expedicion_tour_seen','1'); document.getElementById('expeditionTourOverlay').style.display='none';">
        🚀 Start Expedition!
      </button>
    </div>
  `;
  modal.style.display = 'flex';
}
function printOfficialCertificate() {
  playSfx('badge');
  const drName = localStorage.getItem('expedicion_dr_name') || 'Junior Paleontologist';
  const streakData = typeof loadStreakState === 'function' ? loadStreakState() : { streak: 1, totalXP: 0 };
  const rank = typeof getStreakRank === 'function' ? getStreakRank(streakData) : { badge: '🌱', name: 'Junior Field Scout' };
  const unlocked = JSON.parse(localStorage.getItem('expedicion_badges') || '[]');
  const totalVocab = typeof getAllEncyclopediaEntries === 'function' ? getAllEncyclopediaEntries().length : 1100;
  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const certWin = window.open('', '_blank', 'width=900,height=680');
  if (!certWin) {
    alert('Please allow pop-ups to open your printable Museum Certificate!');
    return;
  }

  const fontUrl = 'https://' + 'fonts.googleapis.' + 'com/css2?family=Cinzel:wght@700&family=Cormorant+Garamond:ital,wght@0,700;1,700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap';

  certWin.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Official Museum Certificate — ${drName}</title>
      <link href="${fontUrl}" rel="stylesheet">
      <style>
        body { margin:0; padding:24px; background:#181b19; font-family:'Plus Jakarta Sans', sans-serif; display:flex; flex-direction:column; align-items:center; }
        .cert { width:100%; max-width:820px; background:#faf8f3; color:#1c1f1d; border:8px double #84764f; outline:3px solid #176564; outline-offset:-16px; padding:42px 48px; box-sizing:border-box; text-align:center; position:relative; box-shadow:0 20px 50px rgba(0,0,0,0.65); }
        .crest { width:92px; height:92px; object-fit:cover; border-radius:50%; border:2.5px solid #84764f; margin-bottom:10px; }
        .sub { font-size:0.78rem; letter-spacing:3px; text-transform:uppercase; color:#84764f; font-weight:700; }
        h1 { font-family:'Cinzel', serif; font-size:2rem; color:#176564; margin:6px 0 12px; letter-spacing:1.5px; }
        .name { font-family:'Cormorant Garamond', serif; font-size:2.6rem; font-weight:700; font-style:italic; color:#181b19; border-bottom:2px solid #a68a56; display:inline-block; padding:0 28px 4px; margin:8px 0 14px; }
        .desc { font-size:0.98rem; line-height:1.6; max-width:620px; margin:0 auto 20px; color:#2d312e; }
        .stats { display:flex; justify-content:center; gap:18px; flex-wrap:wrap; margin-bottom:24px; }
        .stat-box { background:#ffffff; border:1px solid #a68a56; border-radius:10px; padding:10px 18px; min-width:130px; }
        .stat-val { font-size:1.25rem; font-weight:700; color:#176564; }
        .stat-lbl { font-size:0.72rem; text-transform:uppercase; letter-spacing:1px; color:#5c635e; }
        .footer { display:flex; justify-content:space-between; align-items:flex-end; margin-top:26px; padding-top:14px; border-top:1px solid rgba(166,138,86,0.4); font-size:0.82rem; color:#5c635e; }
        .sig { font-family:'Cormorant Garamond', serif; font-size:1.2rem; font-style:italic; color:#176564; border-top:1px solid #84764f; padding-top:4px; min-width:190px; }
        .no-print { margin-top:18px; }
        .btn-print { background:#176564; color:#faf8f3; border:none; border-radius:999px; padding:11px 26px; font-weight:700; font-size:0.95rem; cursor:pointer; }
        @media print { body { background:#ffffff; padding:0; } .cert { box-shadow:none; } .no-print { display:none; } }
      </style>
    </head>
    <body>
      <div class="cert">
        <img src="crest.png" class="crest" onerror="this.style.display='none'" />
        <div class="sub">Department of Paleontology & World Languages</div>
        <h1>Certificate of Expedition Mastery</h1>
        <p style="margin:0; font-size:0.9rem; color:#5c635e;">This official museum credential is proudly awarded to</p>
        <div class="name">Dr. ${drName}</div>
        <p class="desc">In recognition of outstanding dedication, curiosity, and bilingual scholarship in Spanish vocabulary, grammar, and paleontological field research within <strong>Excavación Lingüística</strong>.</p>
        <div class="stats">
          <div class="stat-box"><div class="stat-val">${rank.badge} ${rank.name}</div><div class="stat-lbl">Current Rank</div></div>
          <div class="stat-box"><div class="stat-val">${streakData.totalXP} XP</div><div class="stat-lbl">Research Experience</div></div>
          <div class="stat-box"><div class="stat-val">${unlocked.length} / 10</div><div class="stat-lbl">Authenticated Specimens</div></div>
          <div class="stat-box"><div class="stat-val">${totalVocab}+</div><div class="stat-lbl">Indexed Words</div></div>
        </div>
        <div class="footer">
          <div>Date Authenticated:<br><strong>${dateStr}</strong></div>
          <div class="sig">Chief Curator, Excavación Lingüística</div>
        </div>
      </div>
      <div class="no-print"><button class="btn-print" onclick="window.print()">🖨️ Print or Save as PDF</button></div>
    </body>
    </html>
  `);
  certWin.document.close();
}
function injectCertificateButton() {
  const host = document.getElementById('fieldReportHost');
  if (!host || document.getElementById('printCertBtn')) return;
  const card = host.querySelector('.card');
  if (card) {
    card.insertAdjacentHTML('beforeend', `
      <div style="text-align:center; margin-top:8px;">
        <button id="printCertBtn" type="button" class="btn" style="width:100%; font-size:0.8rem; padding:8px 14px;" onclick="printOfficialCertificate()">
          📜 Print Official Museum Certificate
        </button>
        <p style="margin:8px 0 0; font-size:0.74rem; color:#5c635e; line-height:1.35;">
          💾 Progress saves automatically on this device—copy your <strong>Save Code</strong> above to back up before clearing browser data or switching devices.
        </p>
      </div>
    `);
  }
}

function shareExpeditionApp() {
  playSfx('tap');
  const shareData = {
    title: 'Excavación Lingüística',
    text: 'Learn 1,100+ Spanish words, play Dino Games, and direct bilingual dinosaur movies!',
    url: window.location.href
  };
  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href);
    alert('🔗 Expedition link copied to clipboard!');
  }
}


function setupLaunchPolish() {
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar && !document.getElementById('sfxToggleBadge')) {
    // Allow clean wrapping and compact mobile spacing so all 6 pills (including Share) fit comfortably!
    statsBar.style.cssText += '; display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:5px 7px; font-size:0.74rem; padding:6px 10px;';
    statsBar.insertAdjacentHTML('beforeend', `
      <span>|</span>
      <span id="sfxToggleBadge" onclick="toggleSfxMode()" style="cursor:pointer;" title="Toggle sound effects">${sfxEnabled ? '🔔 SFX' : '🔇 SFX'}</span>
      <span>|</span>
      <span onclick="openExpeditionTourModal()" style="cursor:pointer;" title="Open Quick Start Guide">❓ Guide</span>
      <span>|</span>
      <span onclick="shareExpeditionApp()" style="cursor:pointer;" title="Share this app">📤 Share</span>
    `);
  }

  if (typeof window.addXP === 'function' && !window.addXP._sfxHooked) {
    const origAddXP = window.addXP;
    window.addXP = function(pts) {
      if (pts > 0) playSfx('xp');
      return origAddXP(pts);
    };
    window.addXP._sfxHooked = true;
  }

  if (typeof window.renderFieldReportCard === 'function' && !window.renderFieldReportCard._certHooked) {
    const origReport = window.renderFieldReportCard;
    window.renderFieldReportCard = function() {
      origReport();
      injectCertificateButton();
    };
    window.renderFieldReportCard._certHooked = true;
  }
  injectCertificateButton();

  // Force full-viewport fixed dino tracks AFTER bootExpeditionApp finishes so they never stop halfway down!
  applyFullViewportDinoTracks();
  setTimeout(applyFullViewportDinoTracks, 400);

  if (!localStorage.getItem('expedicion_tour_seen')) {
    setTimeout(openExpeditionTourModal, 2800);
  }
}

function applyFullViewportDinoTracks() {
  document.querySelectorAll('.paleo-track-layer, #paleoDecorLayer, #paleo-decor, .dino-tracks, .dino-track').forEach(el => el.remove());

  if (getComputedStyle(document.body).position === 'static') {
    document.body.style.position = 'relative';
  }

  document.querySelectorAll('header, .container, .bottom-nav, nav').forEach(el => {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.style.zIndex = (el.tagName === 'NAV' || el.classList.contains('bottom-nav')) ? '100' : '2';
  });

  const layer = document.createElement('div');
  layer.id = 'paleoDecorLayer';
  layer.style.cssText = 'position:absolute; top:190px; left:0; width:100%; pointer-events:none; z-index:1; overflow:hidden;';
  document.body.appendChild(layer);

  const trackSvg = `<svg viewBox="0 0 64 64" width="36" height="36" fill="rgba(132,118,79,0.18)">
    <path d="M32 6 C29 6 27 14 28 28 L20 18 C18 16 15 18 16 21 L24 35 C21 38 21 44 25 48 L28 56 L36 56 L39 48 C43 44 43 38 40 35 L48 21 C49 18 46 16 44 18 L36 28 C37 14 35 6 32 6 Z"/>
  </svg>`;

  function fillTracksToFullPageHeight() {
    const fullH = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      window.innerHeight
    );
    const usableH = Math.max(300, fullH - 250);
    layer.style.height = usableH + 'px';

    const stepPx = 115;
    const count = Math.ceil(usableH / stepPx);
    let html = '';
    for (let i = 0; i < count; i++) {
      const topPx = 12 + i * stepPx;
      const isLeft = i % 2 === 0;
      const side = isLeft ? 'left:2px;' : 'right:2px;';
      const rot = isLeft ? 'rotate(14deg)' : 'rotate(-14deg)';
      html += `<div style="position:absolute; top:${topPx}px; ${side} transform:${rot};">${trackSvg}</div>`;
    }
    layer.innerHTML = html;
  }

  fillTracksToFullPageHeight();
  if (window._trackResizeObs) window._trackResizeObs.disconnect();
  if ('ResizeObserver' in window) {
    window._trackResizeObs = new ResizeObserver(fillTracksToFullPageHeight);
    window._trackResizeObs.observe(document.body);
  }
}



// Clean 1px bottom underlay seam in Video Cinema Studio
(function cleanCinemaViewportSeam() {
  const origRender = window.renderStoryboardFrame;
  if (typeof origRender !== 'function') return;
  window.renderStoryboardFrame = function(idx) {
    origRender(idx);
    const vp = document.getElementById('cinemaViewport');
    if (vp) {
      vp.style.background = '#142827';
      const bgUnderlay = vp.querySelector('img[src="scene_jungle.png"]');
      if (bgUnderlay) bgUnderlay.remove();
    }
    document.querySelectorAll('[id^="sceneVid_"]').forEach(v => {
      v.style.transform = 'scale(1.02)';
    });
  };
})();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupLaunchPolish);
} else {
  setupLaunchPolish();
}
