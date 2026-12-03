const STREAK_KEY = 'expedicion_streak_v2';

const QUEST_POOL = [
  { id: 'q_quiz', title: 'Complete a Dig Site Quiz (Quick 10 or Full)', xp: 15, hint: 'Head to Dig Site → Quick 10 or Full Quiz' },
  { id: 'q_game', title: 'Win a Round in Dino Games', xp: 15, hint: 'Play Fossil Dig, Chrono-Clock, or Speed Match' },
  { id: 'q_drill', title: 'Practice 3 Grammar Drill Sentences', xp: 15, hint: 'Open Drills → Builder, Coach, or Location Mapper' },
  { id: 'q_story', title: 'Translate & Animate a Story in Studio', xp: 20, hint: 'Open Studio → Auto-Fill or pick words & Animate' },
  { id: 'q_codex', title: 'Study a Chart or Verb Plate in Codex', xp: 10, hint: 'Open Codex → ABC, 123, Calendar, or Verbs' }
];

function getStreakRank(data) {
  if (data.streak >= 14 || data.totalXP >= 750) {
    return { level: 3, name: "Chief Paleontologist", goal: 75, tasks: 3, badge: "🏛️" };
  }
  if (data.streak >= 5 || data.totalXP >= 250) {
    return { level: 2, name: "Senior Excavator", goal: 50, tasks: 2, badge: "🧭" };
  }
  return { level: 1, name: "Junior Field Scout", goal: 30, tasks: 1, badge: "🌱" };
}

function getTodayStr() {
  return new Date().toDateString();
}

function getDateOffsetStr(daysAgo) {
  return new Date(Date.now() - daysAgo * 86400000).toDateString();
}

function loadStreakState() {
  const today = getTodayStr();
  const yesterday = getDateOffsetStr(1);
  const twoDaysAgo = getDateOffsetStr(2);

  let data = JSON.parse(localStorage.getItem(STREAK_KEY) || 'null');
  if (!data) {
    data = {
      streak: 0,
      bestStreak: 0,
      totalXP: 0,
      todayXP: 0,
      todayDate: today,
      lastCompletedDate: "",
      freezes: 1,
      history: [], // Array of completed date strings
      claimedQuests: []
    };
  }

  // Handle day rollover & Amber Freeze protection
  if (data.todayDate !== today) {
    if (data.lastCompletedDate && data.lastCompletedDate !== yesterday) {
      if (data.lastCompletedDate === twoDaysAgo && data.freezes > 0) {
        // Missed 1 day — Amber Freeze automatically protects the streak!
        data.freezes -= 1;
        data.lastCompletedDate = yesterday;
        data.freezeUsedToday = true;
      } else {
        data.streak = 0;
      }
    }
    data.todayXP = 0;
    data.todayDate = today;
    data.claimedQuests = [];
  }

  localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  return data;
}

function getTodaysQuests(count) {
  const daySeed = Math.floor(Date.now() / 86400000);
  const picked = [];
  for (let i = 0; i < count; i++) {
    picked.push(QUEST_POOL[(daySeed + i) % QUEST_POOL.length]);
  }
  return picked;
}

// Overrides initTracker() & addXP() from index.html seamlessly
function initTracker() {
  const data = loadStreakState();
  updateHeaderStreakUI(data);
  renderDrGreeting();
  if (!localStorage.getItem(EXPLORER_NAME_KEY)) {
    openWelcomeFieldPassModal();
  }
}


function addXP(pts) {
  const data = loadStreakState();
  const rankBefore = getStreakRank(data);
  const today = getTodayStr();

  data.todayXP += pts;
  data.totalXP += pts;

  // Check if daily XP target was just reached for today!
  if (data.todayXP >= rankBefore.goal && data.lastCompletedDate !== today) {
    data.streak += 1;
    data.lastCompletedDate = today;
    if (!data.history.includes(today)) data.history.push(today);
    if (data.streak > data.bestStreak) data.bestStreak = data.streak;
    // Earn +1 Amber Freeze every 5 streak days (max 2)
    if (data.streak % 5 === 0 && data.freezes < 2) data.freezes += 1;
  }

  localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  updateHeaderStreakUI(data);
}
function updateHeaderStreakUI(data) {
  const rank = getStreakRank(data);
  const doneToday = data.lastCompletedDate === getTodayStr();
  const sBadge = document.getElementById('streakBadge');
  const xBadge = document.getElementById('xpBadge');

  if (sBadge) {
    sBadge.style.cursor = 'pointer';
    sBadge.title = 'Tap to view Daily Streak & Field Quests';
    sBadge.onclick = openStreakModal;
    sBadge.innerHTML = `${doneToday ? '🔥' : '🕯️'} Streak: ${data.streak}d ▾`;
  }
  if (xBadge) {
    xBadge.style.cursor = 'pointer';
    xBadge.onclick = openStreakModal;
    xBadge.innerHTML = `${rank.badge} ${data.todayXP}/${rank.goal} XP`;
  }
}

function claimDailyQuest(questId, xpReward) {
  const data = loadStreakState();
  if (data.claimedQuests.includes(questId)) return;
  data.claimedQuests.push(questId);
  localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  addXP(xpReward);
  openStreakModal();
}

function openStreakModal() {
  const data = loadStreakState();
  const rank = getStreakRank(data);
  const pct = Math.min(100, Math.round((data.todayXP / rank.goal) * 100));
  const quests = getTodaysQuests(rank.tasks);

  // Build Sun–Sat Weekly Stamp Strip
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sun
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weekHtml = dayNames.map((label, idx) => {
    const dStr = new Date(now.getTime() - (dayOfWeek - idx) * 86400000).toDateString();
    const stamped = data.history.includes(dStr);
    const isToday = dStr === getTodayStr();
    return `
      <div style="flex:1; text-align:center; padding:6px 2px; border-radius:10px; background:${stamped ? '#eef4ef' : '#faf8f3'}; border:1.5px solid ${isToday ? '#a68a56' : (stamped ? '#3b6e4c' : 'rgba(166,138,86,0.25)')};">
        <div style="font-size:0.66rem; font-weight:700; color:#5c635e;">${label}</div>
        <div style="font-size:1.1rem; margin-top:2px;">${stamped ? '🦖' : (isToday ? '⏳' : '·')}</div>
      </div>`;
  }).join('');

  let overlay = document.getElementById('streakModalOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'streakModalOverlay';
    overlay.onclick = e => { if (e.target === overlay) overlay.style.display = 'none'; };
    overlay.style.cssText = 'display:flex; position:fixed; inset:0; background:rgba(24,27,25,0.72); backdrop-filter:blur(4px); z-index:2100; align-items:center; justify-content:center; padding:16px;';
    document.body.appendChild(overlay);
  }

  overlay.style.display = 'flex';
  overlay.innerHTML = `
    <div class="card" style="width:100%; max-width:480px; max-height:85vh; overflow-y:auto; margin:0; text-align:left; padding:18px 16px; border-top:4px solid #a68a56;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <h3 style="margin:0; color:#176564; font-family:'Cormorant Garamond', Georgia, serif; font-size:1.35rem;">🔥 Expedition Streak & Quests</h3>
        <button type="button" class="btn btn-alt" style="margin:0; padding:4px 10px; font-size:0.76rem;" onclick="document.getElementById('streakModalOverlay').style.display='none'">✕ Close</button>
      </div>

      ${data.freezeUsedToday ? `<div style="background:#eef4ef; border:1px solid #3b6e4c; color:#3b6e4c; padding:7px 10px; border-radius:10px; font-size:0.78rem; margin-bottom:8px;">🧊 <strong>Amber Freeze Activated!</strong> Your streak was saved while you were away.</div>` : ''}

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; text-align:center; margin-bottom:10px;">
        <div style="background:#fdf8ee; border:1px solid rgba(166,138,86,0.4); border-radius:10px; padding:8px 4px;">
          <div style="font-size:1.25rem; font-weight:700; color:#176564;">${data.streak} Days</div>
          <div style="font-size:0.68rem; color:#5c635e;">Current Streak</div>
        </div>
        <div style="background:#fdf8ee; border:1px solid rgba(166,138,86,0.4); border-radius:10px; padding:8px 4px;">
          <div style="font-size:1.25rem; font-weight:700; color:#84764f;">${data.bestStreak} Days</div>
          <div style="font-size:0.68rem; color:#5c635e;">Best Streak</div>
        </div>
        <div style="background:#fdf8ee; border:1px solid rgba(166,138,86,0.4); border-radius:10px; padding:8px 4px;">
          <div style="font-size:1.25rem; font-weight:700; color:#3b6e4c;">🧊 ${data.freezes}</div>
          <div style="font-size:0.68rem; color:#5c635e;">Amber Freezes</div>
        </div>
      </div>

      <div style="background:#faf8f3; border:1px solid rgba(166,138,86,0.35); border-radius:12px; padding:10px 12px; margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700; color:#176564; margin-bottom:5px;">
          <span>${rank.badge} Rank ${rank.level}: ${rank.name}</span>
          <span>${data.todayXP} / ${rank.goal} XP</span>
        </div>
        <div style="width:100%; height:9px; background:#e5e2d9; border-radius:999px; overflow:hidden;">
          <div style="width:${pct}%; height:100%; background:linear-gradient(90deg, #176564, #3b6e4c); transition:width 0.3s ease;"></div>
        </div>
        <div style="font-size:0.72rem; color:#5c635e; margin-top:5px;">
          ${rank.level === 1 ? 'Next Rank at 5-Day Streak or 250 Total XP → Goal rises to 50 XP + 2 Daily Tasks!' : rank.level === 2 ? 'Next Rank at 14-Day Streak or 750 Total XP → Goal rises to 75 XP + 3 Daily Tasks!' : 'Maximum Paleontologist Rank Achieved! (75 XP + 3 Daily Tasks)'}
        </div>
      </div>

      <div style="font-size:0.76rem; font-weight:700; color:#176564; margin-bottom:5px;">This Week's Dig Stamps</div>
      <div style="display:flex; gap:4px; margin-bottom:12px;">${weekHtml}</div>

      <div style="font-size:0.76rem; font-weight:700; color:#176564; margin-bottom:5px;">
        Today's Field Tasks (${rank.tasks} Active for Rank ${rank.level})
      </div>
      ${quests.map(q => {
        const claimed = data.claimedQuests.includes(q.id);
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; background:${claimed ? '#eef4ef' : '#ffffff'}; border:1px solid rgba(166,138,86,0.35); border-radius:10px; margin-bottom:6px; font-size:0.82rem;">
            <div>
              <strong style="color:#232624;">${q.title}</strong>
              <div style="font-size:0.72rem; color:#5c635e;">${q.hint}</div>
            </div>
            <button type="button" class="btn ${claimed ? 'btn-alt' : ''}" style="margin:0; padding:5px 10px; font-size:0.74rem; white-space:nowrap;" ${claimed ? 'disabled' : ''} onclick="claimDailyQuest('${q.id}', ${q.xp})">
              ${claimed ? '✅ Done' : `+${q.xp} XP`}
            </button>
          </div>`;
      }).join('')}
    </div>
  `;
}
const EXPLORER_NAME_KEY = 'expedicion_dr_name';

function getTimeGreeting() {
  const hr = new Date().getHours();
  if (hr >= 5 && hr < 12) return { es: "Buenos días", en: "Good Morning", icon: "☀️" };
  if (hr >= 12 && hr < 18) return { es: "Buenas tardes", en: "Good Afternoon", icon: "🌤️" };
  return { es: "Buenas noches", en: "Good Evening", icon: "🌙" };
}

function renderDrGreeting() {
  const host = document.getElementById('drGreeting');
  if (!host) return;
  const rawName = (localStorage.getItem(EXPLORER_NAME_KEY) || '').trim();
  if (!rawName) {
    host.innerHTML = '';
    return;
  }
  const drTitle = rawName.toLowerCase().startsWith('dr.') ? rawName : `Dr. ${rawName}`;
  const g = getTimeGreeting();
  host.innerHTML = `
    <div onclick="openWelcomeFieldPassModal()" title="Tap to edit Field Pass name"
      style="display:inline-block; cursor:pointer; background:rgba(24,27,25,0.68); border:1px solid rgba(216,199,163,0.45); border-radius:999px; padding:4px 14px; font-size:0.8rem; color:#f8f5ec;">
      ${g.icon} <strong style="color:#e6d6b5;">${g.es}, ${drTitle}</strong>
      <span style="color:#aab192; font-size:0.74rem;"> · ${g.en}, ${drTitle}</span>
    </div>
  `;
}

function saveExplorerFieldPass() {
  const inp = document.getElementById('fieldPassNameInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) {
    if (inp) inp.focus();
    return;
  }
  localStorage.setItem(EXPLORER_NAME_KEY, val);
  const modal = document.getElementById('welcomePassOverlay');
  if (modal) modal.style.display = 'none';
  renderDrGreeting();
  if (typeof speak === 'function') speak(`¡Bienvenido, Doctor ${val}!`);
}

function openWelcomeFieldPassModal() {
  const existingName = localStorage.getItem(EXPLORER_NAME_KEY) || '';
  let overlay = document.getElementById('welcomePassOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'welcomePassOverlay';
    overlay.style.cssText = 'display:flex; position:fixed; inset:0; background:rgba(24,27,25,0.82); backdrop-filter:blur(6px); z-index:2500; align-items:center; justify-content:center; padding:16px;';
    document.body.appendChild(overlay);
  }

  overlay.style.display = 'flex';
  overlay.innerHTML = `
    <div class="card" style="width:100%; max-width:440px; margin:0; padding:22px 18px; border-top:4px solid #a68a56; text-align:center; box-shadow:0 24px 60px rgba(0,0,0,0.6);">
      <div style="display:inline-block; background:#eef4ef; color:#3b6e4c; border:1px solid #a68a56; padding:3px 12px; border-radius:999px; font-size:0.72rem; font-weight:700; letter-spacing:0.6px; margin-bottom:8px;">
        🏛️ OFFICIAL EXPEDITION CREDENTIAL
      </div>
      <h2 style="margin:0 0 8px; font-size:1.38rem; color:#176564; line-height:1.25;">
        ¡Bienvenidos Explorer al sitio de excavación!
      </h2>
      <p style="font-size:0.88rem; color:#232624; line-height:1.5; margin:0 0 14px;">
        Grab your brush and shovel—it’s time to dig up ancient vocabulary and unearth your Spanish skills. Before we issue your official Field Pass, what should we write on your badge? <strong>(¿Cómo te llamas?)</strong>
      </p>
      <div style="display:flex; align-items:center; gap:6px; background:#fdf8ee; border:1.5px solid #a68a56; border-radius:12px; padding:4px 12px; margin-bottom:12px;">
        <span style="font-family:'Cormorant Garamond', Georgia, serif; font-size:1.15rem; font-weight:700; color:#176564;">Dr.</span>
        <input id="fieldPassNameInput" type="text" value="${existingName}" placeholder="Enter your name..."
          onkeydown="if(event.key==='Enter') saveExplorerFieldPass()"
          style="border:none; background:transparent; margin:0; padding:8px 4px; font-size:0.95rem; font-weight:600; color:#181b19; box-shadow:none;" />
      </div>
      <button type="button" class="btn" style="width:100%; padding:10px 16px; font-size:0.9rem;" onclick="saveExplorerFieldPass()">
        🪪 Issue Official Field Pass
      </button>
    </div>
  `;
  setTimeout(() => {
    const inp = document.getElementById('fieldPassNameInput');
    if (inp) inp.focus();
  }, 60);
}
