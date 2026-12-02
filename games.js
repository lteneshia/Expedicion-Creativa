function initGamesTab() {
  const gamesDiv = document.getElementById('games');
  if (!gamesDiv) return;
  gamesDiv.innerHTML = `
    <div class="control-card">
      <h2 style="margin:0 0 8px; text-align:center;">🕹️ Dino Games</h2>
      <div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center;">
        <button class="btn active-sub" onclick="launchGame(startFossilDig)">🦴 Fossil Dig</button>
        <button class="btn btn-alt" onclick="launchGame(startDinoSprint)">🦕 Dino Sprint</button>
        <button class="btn btn-alt" onclick="launchGame(startSonarEcho)">🎧 Sonar Echo</button>
        <button class="btn btn-alt" onclick="launchGame(startEndlessSpeedMatch)">⚡ Speed Match</button>
      </div>
    </div>
    <div id="gamesStageBox" data-home-id="gamesStageBox" class="card"></div>
  `;
  launchGame(startFossilDig);
}

function launchGame(fn) {
  if (typeof sprintTimer !== 'undefined' && sprintTimer) clearInterval(sprintTimer);
  activateStageBox('games', 'gamesStageBox');
  fn();
}

function startEndlessSpeedMatch() {
  matchSelectedEs = null;
  matchSolved = 0;
  const sample = pickRandomVocab(5);
  const leftCol = [...sample].sort(() => Math.random() - 0.5);
  const rightCol = [...sample].sort(() => Math.random() - 0.5);

  document.getElementById('gameArea').innerHTML = `
    <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">⚡ Endless Speed Match · All Categories</span>
    <p style="font-size:0.85rem; color:#5c635e; margin:8px 0;">Tap a Spanish word on the left to hear it, then tap its English match:</p>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px;">
      <div>${leftCol.map(w => `<button class="choice-btn match-es" data-en="${w.en.replace(/"/g, '&quot;')}" onclick="pickMatchEs(this, '${w.es.replace(/'/g, "\\'")}')">🔊 ${w.es}</button>`).join('')}</div>
      <div>${rightCol.map(w => `<button class="choice-btn match-en" data-en="${w.en.replace(/"/g, '&quot;')}" onclick="pickMatchEn(this)">${w.en}</button>`).join('')}</div>
    </div>
    <div id="matchMsg" style="margin-top:10px; font-weight:700;"></div>
  `;
}

function getMasterVocabPool() {
  const pool = [];
  if (typeof VOCAB_CATEGORIES !== 'undefined') {
    Object.entries(VOCAB_CATEGORIES).forEach(([cat, list]) => {
      list.forEach(item => {
        const es = item.es.split('/').at(0).trim();
        const en = item.en.split('/').at(0).trim();
        if (es.length >= 2 && es.length <= 22) pool.push({ es, en, cat });
      });
    });
  }
  return pool.length ? pool : [{ es: "El dinosaurio", en: "The dinosaur", cat: "Paleontology" }];
}

function pickRandomVocab(count = 1) {
  const pool = [...getMasterVocabPool()].sort(() => Math.random() - 0.5);
  return count === 1 ? pool[0] : pool.slice(0, count);
}

function normChar(ch) {
  return ch.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// GAME 1: FOSSIL DIG (Dynamic Word Decipher)
let digWord = null, digGuessed = new Set(), digWrong = 0;

function startFossilDig() {
  digWord = pickRandomVocab(1);
  digGuessed = new Set();
  digWrong = 0;
  renderFossilDig();
}

function renderFossilDig() {
  const area = document.getElementById('gameArea');
  const maxBrushes = 6;
  const letters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split('');

  let solved = true;
  const display = digWord.es.split('').map(ch => {
    if (!/[a-záéíóúüñ]/i.test(ch)) return ch;
    if (digGuessed.has(normChar(ch))) return ch;
    solved = false;
    return "_";
  }).join(' ');

  const lost = digWrong >= maxBrushes;
  if (solved) {
    if (typeof addXP === 'function') addXP(8);
    speak(digWord.es);
  }

  area.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
      <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">🦴 Fossil Dig · ${digWord.cat}</span>
      <span style="font-size:0.82rem; font-weight:700; color:#84764f;">Brushes Left: ${"🖌️".repeat(Math.max(0, maxBrushes - digWrong)) || "💔"}</span>
    </div>
    <p style="color:#5c635e; margin:4px 0; font-size:0.88rem;">Unearth the Spanish term for:</p>
    <h3 style="color:#176564; font-size:1.25rem; margin:4px 0 12px;">"${digWord.en}"</h3>
    <div style="font-family:'Cormorant Garamond', Georgia, serif; font-size:2rem; font-weight:700; letter-spacing:4px; color:#232624; margin:12px 0; padding:12px; background:#faf8f3; border-radius:12px; border:1px dashed rgba(166,138,86,0.5);">
      ${lost ? digWord.es : display}
    </div>
    ${(solved || lost) ? `
      <div style="padding:10px; border-radius:12px; background:${solved ? '#eef4ef' : '#fdf8ee'}; border:1px solid #a68a56; margin:10px 0;">
        <strong>${solved ? '🎉 Specimen Unearthed! (+8 XP)' : `🪨 Out of brushes! The specimen was "${digWord.es}"`}</strong><br>
        <button class="btn btn-alt" onclick="speak('${digWord.es.replace(/'/g, "\\'")}')">🔊 Listen</button>
        <button class="btn" onclick="startFossilDig()">Dig Next Fossil ➡️</button>
      </div>
    ` : `
      <div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center; margin-top:10px;">
        ${letters.map(l => {
          const used = digGuessed.has(normChar(l));
          return `<button class="btn btn-alt" style="padding:6px 10px; margin:2px; min-width:34px; opacity:${used ? '0.35' : '1'};" ${used ? 'disabled' : ''} onclick="guessDigLetter('${l}')">${l}</button>`;
        }).join('')}
      </div>
    `}
  `;
}

function guessDigLetter(letter) {
  const n = normChar(letter);
  digGuessed.add(n);
  const targetNorm = normChar(digWord.es);
  if (!targetNorm.includes(n)) digWrong++;
  renderFossilDig();
}
// GAME 2: DINO SPRINT (45-Second Endless Vocab Blitz)
let sprintTimer = null, sprintTime = 45, sprintScore = 0, sprintStreak = 0, sprintCurrent = null;

function startDinoSprint() {
  if (sprintTimer) clearInterval(sprintTimer);
  sprintTime = 45; sprintScore = 0; sprintStreak = 0;
  nextSprintRound();
  sprintTimer = setInterval(() => {
    sprintTime--;
    const clock = document.getElementById('sprintClock');
    if (clock) clock.innerText = `⏱️ ${sprintTime}s`;
    if (sprintTime <= 0) {
      clearInterval(sprintTimer);
      endDinoSprint();
    }
  }, 1000);
}

function nextSprintRound() {
  const choices = pickRandomVocab(4);
  sprintCurrent = choices[0];
  const shuffled = [...choices].sort(() => Math.random() - 0.5);
  const area = document.getElementById('gameArea');
  if (!area) return;

  area.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
      <span id="sprintClock" style="background:#fdf8ee; color:#84764f; border:1px solid #a68a56; padding:4px 12px; border-radius:999px; font-weight:700; font-size:0.82rem;">⏱️ ${sprintTime}s</span>
      <span style="font-weight:700; color:#176564; font-size:0.85rem;">🦕 Score: ${sprintScore} · Streak: ${sprintStreak}🔥</span>
    </div>
    <div class="es-word" style="margin:10px 0;">${sprintCurrent.es}</div>
    <button class="btn btn-alt" style="padding:4px 12px; font-size:0.76rem; margin-bottom:8px;" onclick="speak('${sprintCurrent.es.replace(/'/g, "\\'")}')">🔊 Hear</button>
    ${shuffled.map(c => `<button class="choice-btn" onclick="answerSprint('${c.en.replace(/'/g, "\\'")}')">${c.en}</button>`).join('')}
  `;
}

function answerSprint(pickedEn) {
  if (pickedEn === sprintCurrent.en) {
    sprintStreak++;
    const bonus = sprintStreak >= 3 ? 2 : 1;
    sprintScore += bonus;
    if (typeof addXP === 'function') addXP(bonus * 2);
  } else {
    sprintStreak = 0;
  }
  nextSprintRound();
}

function endDinoSprint() {
  const area = document.getElementById('gameArea');
  if (!area) return;
  area.innerHTML = `
    <h3 style="color:#176564; font-size:1.35rem;">🦕 Dino Sprint Complete!</h3>
    <p style="font-size:1.05rem; font-weight:600;">Final Score: ${sprintScore} specimens identified!</p>
    <button class="btn" onclick="startDinoSprint()">🔄 Sprint Again</button>
  `;
}

// GAME 3: SONAR ECHO (Audio Listening Challenge)
let sonarTarget = null;

function startSonarEcho() {
  const choices = pickRandomVocab(4);
  sonarTarget = choices[0];
  const shuffled = [...choices].sort(() => Math.random() - 0.5);
  speak(sonarTarget.es);

  document.getElementById('gameArea').innerHTML = `
    <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">🎧 Sonar Echo · Audio Challenge</span>
    <p style="color:#5c635e; margin:10px 0 6px; font-size:0.9rem;">Listen carefully to the field radio and pick the matching specimen:</p>
    <button class="btn" style="padding:10px 22px; font-size:0.95rem; margin-bottom:10px;" onclick="speak('${sonarTarget.es.replace(/'/g, "\\'")}')">🔊 Replay Audio</button>
    ${shuffled.map(c => `<button class="choice-btn" onclick="checkSonar('${c.en.replace(/'/g, "\\'")}')">${c.en}</button>`).join('')}
    <div id="sonarFeedback" style="margin-top:10px;"></div>
  `;
}

function checkSonar(pickedEn) {
  const isRight = pickedEn === sonarTarget.en;
  if (isRight && typeof addXP === 'function') addXP(6);
  document.getElementById('sonarFeedback').innerHTML = `
    <div style="padding:10px; border-radius:12px; background:${isRight ? '#eef4ef' : '#fdf8ee'}; border:1px solid #a68a56;">
      <strong>${isRight ? '✅ Direct Hit! (+6 XP)' : '📡 Signal Missed!'}</strong>
      <p style="margin:4px 0; color:#176564;"><strong>${sonarTarget.es}</strong> = ${sonarTarget.en}</p>
      <button class="btn" onclick="startSonarEcho()">Next Signal ➡️</button>
    </div>
  `;
}
