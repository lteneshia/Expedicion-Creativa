const MISSED_DECK_KEY = 'expedicion_missed_specimens';
const REVIEW_DECK_NAME = "🩹 Field Review (Missed Specimens)";

function getMissedSpecimensMap() {
  return JSON.parse(localStorage.getItem(MISSED_DECK_KEY) || '{}');
}

function recordMissedSpecimen(item) {
  if (!item || !item.es || !item.en) return;
  const map = getMissedSpecimensMap();
  map[item.es] = { es: item.es, en: item.en, hint: item.hint || '', streak: 0 };
  localStorage.setItem(MISSED_DECK_KEY, JSON.stringify(map));
  syncMissedReviewCategory();
}

function recordMasteredCheck(esWord) {
  const map = getMissedSpecimensMap();
  if (!map[esWord]) return;
  map[esWord].streak = (map[esWord].streak || 0) + 1;
  if (map[esWord].streak >= 2) {
    delete map[esWord]; // Graduated after 2 correct answers!
  }
  localStorage.setItem(MISSED_DECK_KEY, JSON.stringify(map));
  syncMissedReviewCategory();
}

function syncMissedReviewCategory() {
  if (typeof VOCAB_CATEGORIES === 'undefined') return;
  const items = Object.values(getMissedSpecimensMap());
  if (items.length > 0) {
    VOCAB_CATEGORIES[REVIEW_DECK_NAME] = items.map(i => ({
      es: i.es,
      en: i.en,
      hint: `Missed specimen · Get right ${2 - (i.streak || 0)} more time(s) to graduate!`
    }));
  } else {
    delete VOCAB_CATEGORIES[REVIEW_DECK_NAME];
  }
}

// Run immediately on load so Field Review appears if missed words exist
syncMissedReviewCategory();

// Interactive Spanish Speech Recognition ("Say It Aloud")
function cleanSpeechText(str) {
  return (str || '')
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:()]/g, "")
    .replace(/^(el|la|los|las|un|una)\s+/i, "")
    .trim();
}

function checkPronunciation(targetEs, outputElId = 'speechCheckResult') {
  const out = document.getElementById(outputElId);
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRec) {
    if (out) {
      out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">🎙️ Voice check isn't supported in this browser—use <strong>🔊 Hear Word</strong> and repeat aloud!</div>`;
    }
    return;
  }

  if (out) {
    out.innerHTML = `<div class="alert-rule" style="margin-top:8px; margin-bottom:0;">🎙️ <strong>Listening...</strong> Say <em>"${targetEs}"</em> clearly in Spanish!</div>`;
  }

  const rec = new SpeechRec();
  rec.lang = 'es-MX';
  rec.interimResults = false;
  rec.maxAlternatives = 3;

  rec.onresult = (event) => {
    const transcripts = Array.from(event.results[0]).map(r => r.transcript);
    const targetClean = cleanSpeechText(targetEs.split('/')[0]);
    const matched = transcripts.some(t => {
      const heardClean = cleanSpeechText(t);
      return heardClean === targetClean || heardClean.includes(targetClean) || targetClean.includes(heardClean);
    });

    if (matched) {
      if (typeof addXP === 'function') addXP(5);
      if (out) {
        out.innerHTML = `<div class="alert-success" style="margin-top:8px;">✅ <strong>¡Excelente pronunciación! (+5 XP)</strong><br>Heard: <em>"${transcripts[0]}"</em></div>`;
      }
    } else {
      if (out) {
        out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">⚠️ Heard: <em>"${transcripts[0]}"</em> — Tap <strong>🔊 Hear Word</strong> to listen closely and try again!</div>`;
      }
    }
  };

  rec.onerror = () => {
    if (out) {
      out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">🎙️ Could not hear clearly—check microphone permission and tap <strong>Say It Aloud</strong> again.</div>`;
    }
  };

  rec.start();
}
// 1. Expedition Launch Splash Screen
// 1. Expedition Launch Splash Screen with Animated Sand Fill
// 1. Expedition Launch Splash Screen (Waits for image load before filling sand!)
function showExpeditionSplash() {
  if (sessionStorage.getItem('expedicion_splash_shown')) return;
  sessionStorage.setItem('expedicion_splash_shown', '1');

  const splash = document.createElement('div');
  splash.id = 'expeditionSplash';
  splash.style.cssText = `
    position:fixed; inset:0; z-index:9999; display:flex;
    align-items:center; justify-content:center;
    background:#0d2322; transition:opacity 0.55s ease; overflow:hidden;
  `;

  splash.innerHTML = `
    <div style="position:relative; width:100%; max-width:960px; aspect-ratio:16/9;">
      <img id="splashBgImg" src="splash_bg.png" alt="Excavando..."
        style="width:100%; height:100%; object-fit:contain; display:block;" />
      <div style="position:absolute; left:21.2%; top:69.2%; width:57.6%; height:9.2%; border-radius:999px; overflow:hidden; background:rgba(10,24,23,0.45); box-shadow:inset 0 2px 6px rgba(0,0,0,0.8);">
        <div id="sandFillBar" style="width:0%; height:100%; border-radius:999px;
          background:linear-gradient(90deg, #8c6a2b 0%, #d4af5a 45%, #f5df96 75%, #c79c42 100%);
          box-shadow:0 0 12px rgba(245,223,150,0.75);
          transition:width 2.2s cubic-bezier(0.22, 1, 0.36, 1);">
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(splash);

  let started = false;
  function beginSandFill() {
    if (started) return;
    started = true;
    requestAnimationFrame(() => {
      setTimeout(() => {
        const bar = document.getElementById('sandFillBar');
        if (bar) bar.style.width = '100%';
      }, 120);
    });
    setTimeout(() => {
      splash.style.opacity = '0';
      setTimeout(() => splash.remove(), 560);
    }, 2600);
  }

  const img = document.getElementById('splashBgImg');
  if (img && img.complete) {
    beginSandFill();
  } else if (img) {
    img.onload = beginSandFill;
    img.onerror = beginSandFill;
  }
  setTimeout(beginSandFill, 1500); // Safety fallback
}
window.addEventListener('DOMContentLoaded', showExpeditionSplash);


// 2. Expedition Field Report & Cross-Device Save Code (Renders inside Vault tab)
function renderFieldReportCard() {
  const trophiesSec = document.getElementById('trophies');
  if (!trophiesSec) return;

  let host = document.getElementById('fieldReportHost');
  if (!host) {
    host = document.createElement('div');
    host.id = 'fieldReportHost';
    trophiesSec.insertBefore(host, trophiesSec.children[1] || null);
  }

  const streakData = typeof loadStreakState === 'function' ? loadStreakState() : { streak: 0, bestStreak: 0, totalXP: 0 };
  const rank = typeof getStreakRank === 'function' ? getStreakRank(streakData) : { badge: '🌱', name: 'Junior Field Scout' };
  const missedCount = Object.keys(getMissedSpecimensMap()).length;
  const totalVocab = typeof getAllEncyclopediaEntries === 'function' ? getAllEncyclopediaEntries().length : 0;

  host.innerHTML = `
    <div class="card" style="text-align:left; margin-top:10px; padding:14px 16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
        <h3 style="margin:0; font-size:1.15rem; color:#176564;">📋 Official Field Report</h3>
        <span style="background:#eef4ef; color:#3b6e4c; padding:3px 10px; border-radius:999px; font-size:0.72rem; font-weight:700;">
          ${rank.badge} ${rank.name}
        </span>
      </div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; text-align:center; margin-bottom:10px;">
        <div style="background:#faf8f3; border:1px solid rgba(166,138,86,0.3); border-radius:10px; padding:7px 4px;">
          <div style="font-weight:700; color:#176564; font-size:1.05rem;">${streakData.totalXP}</div>
          <div style="font-size:0.68rem; color:#5c635e;">Total XP</div>
        </div>
        <div style="background:#faf8f3; border:1px solid rgba(166,138,86,0.3); border-radius:10px; padding:7px 4px;">
          <div style="font-weight:700; color:#84764f; font-size:1.05rem;">${totalVocab}</div>
          <div style="font-size:0.68rem; color:#5c635e;">Indexed Words</div>
        </div>
        <div style="background:#faf8f3; border:1px solid rgba(166,138,86,0.3); border-radius:10px; padding:7px 4px;">
          <div style="font-weight:700; color:#3b6e4c; font-size:1.05rem;">${missedCount}</div>
          <div style="font-size:0.68rem; color:#5c635e;">Review Queue</div>
        </div>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:center;">
        <button type="button" class="btn btn-alt" style="font-size:0.76rem; padding:6px 12px;" onclick="exportFieldPassCode()">📤 Copy Save Code</button>
        <button type="button" class="btn btn-alt" style="font-size:0.76rem; padding:6px 12px;" onclick="importFieldPassCode()">📥 Restore Save Code</button>
      </div>
      <div id="backupStatusMsg" style="font-size:0.76rem; color:#3b6e4c; font-weight:600; text-align:center; margin-top:6px;"></div>
    </div>
  `;
}

function exportFieldPassCode() {
  const payload = {
    name: localStorage.getItem('expedicion_dr_name') || '',
    streak: localStorage.getItem('expedicion_streak_v2') || '',
    badges: localStorage.getItem('expedicion_badges') || '[]',
    missed: localStorage.getItem('expedicion_missed_specimens') || '{}',
    custom: localStorage.getItem('expedicion_custom_vocab') || '{}'
  };
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  if (navigator.clipboard) navigator.clipboard.writeText(code);
  const msg = document.getElementById('backupStatusMsg');
  if (msg) msg.innerText = '✅ Field Pass Save Code copied to clipboard! Paste it on any device to sync progress.';
}

function importFieldPassCode() {
  const code = prompt("Paste your Field Pass Save Code here:");
  if (!code) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    if (parsed.name) localStorage.setItem('expedicion_dr_name', parsed.name);
    if (parsed.streak) localStorage.setItem('expedicion_streak_v2', parsed.streak);
    if (parsed.badges) localStorage.setItem('expedicion_badges', parsed.badges);
    if (parsed.missed) localStorage.setItem('expedicion_missed_specimens', parsed.missed);
    if (parsed.custom) localStorage.setItem('expedicion_custom_vocab', parsed.custom);
    alert("✅ Field Pass restored! Reloading your expedition...");
    location.reload();
  } catch (e) {
    alert("⚠️ That save code was invalid—please make sure you copied the entire code.");
  }
}
