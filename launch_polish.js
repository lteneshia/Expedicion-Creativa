let sfxEnabled = localStorage.getItem('expedicion_sfx_enabled') !== 'false';
let audioCtx = null;

function playSfx(type) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'xp' || type === 'correct') {
      // Warm ascending museum chime (C5 -> E5 -> G5)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now);
      osc.stop(now + 0.37);
    } else if (type === 'badge') {
      // Triumphant brass/bell chord arpeggio
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      osc.frequency.setValueAtTime(1046.5, now + 0.3);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.start(now);
      osc.stop(now + 0.66);
    } else {
      // Subtle soft wooden click
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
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

// Hook into addXP() so every XP gain triggers a crisp chime automatically
(function hookXpSound() {
  const origAddXP = window.addXP;
  if (typeof origAddXP === 'function') {
    window.addXP = function(pts) {
      if (pts > 0) playSfx('xp');
      return origAddXP(pts);
    };
  }
})();

function openExpeditionTourModal() {
  let modal = document.getElementById('expeditionTourOverlay');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'expeditionTourOverlay';
    modal.style.cssText = `
      position:fixed; inset:0; z-index:9998; background:rgba(14,24,23,0.82);
      backdrop-filter:blur(4px); display:flex; align-items:center; justify-content:center; padding:16px;
    `;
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

  certWin.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Official Museum Certificate — ${drName}</title>
      <link href="https://googleapis.com" rel="stylesheet">
      <style>
        body { margin:0; padding:24px; background:#181b19; font-family:'Plus Jakarta Sans', sans-serif; display:flex; flex-direction:column; align-items:center; }
        .cert {
          width:100%; max-width:820px; background:#faf8f3; color:#1c1f1d;
          border:8px double #84764f; outline:3px solid #176564; outline-offset:-16px;
          padding:42px 48px; box-sizing:border-box; text-align:center; position:relative;
          box-shadow:0 20px 50px rgba(0,0,0,0.65);
        }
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
        <p class="desc">
          In recognition of outstanding dedication, curiosity, and bilingual scholarship in Spanish vocabulary, grammar, and paleontological field research within <strong>Excavación Lingüística</strong>.
        </p>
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
      <div class="no-print">
        <button class="btn-print" onclick="window.print()">🖨️ Print or Save as PDF</button>
      </div>
    </body>
    </html>
  `);
  certWin.document.close();
}

// Enhance header stats bar with SFX toggle + Quick Guide button, and add Certificate button to Vault
(function initLaunchPolish() {
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar && !document.getElementById('sfxToggleBadge')) {
    statsBar.insertAdjacentHTML('beforeend', `
      <span>|</span>
      <span id="sfxToggleBadge" onclick="toggleSfxMode()" style="cursor:pointer;" title="Toggle sound effects">${sfxEnabled ? '🔔 SFX' : '🔇 SFX'}</span>
      <span>|</span>
      <span onclick="openExpeditionTourModal()" style="cursor:pointer;" title="Open Quick Start Guide">❓ Guide</span>
    `);
  }

  // Wrap renderFieldReportCard so the Print Certificate button appears automatically in the Vault
  const origReport = window.renderFieldReportCard;
  if (typeof origReport === 'function') {
    window.renderFieldReportCard = function() {
      origReport();
      const host = document.getElementById('fieldReportHost');
      if (host && !document.getElementById('printCertBtn')) {
        const btnRow = host.querySelector('div[style*="justify-content:center"]');
        if (btnRow) {
          btnRow.insertAdjacentHTML('beforeend', `
            <button id="printCertBtn" type="button" class="btn" style="font-size:0.76rem; padding:6px 12px;" onclick="printOfficialCertificate()">📜 Print Certificate</button>
          `);
        }
      }
    };
  }

  // Show welcome tour once for brand-new visitors
  if (!localStorage.getItem('expedicion_tour_seen')) {
    setTimeout(openExpeditionTourModal, 2800);
  }
})();
