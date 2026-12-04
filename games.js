let gameStreak = Number(localStorage.getItem('expedicion_game_streak') || 0);

function updateGameStreak(won) {
  gameStreak = won ? gameStreak + 1 : 0;
  localStorage.setItem('expedicion_game_streak', String(gameStreak));
  const badge = document.getElementById('gameStreakBadge');
  if (badge) badge.innerText = `🔥 Game Streak: ${gameStreak}`;
  if (won && typeof completeDailyQuest === 'function') {
    completeDailyQuest('q_game');
  }
}


function initGamesTab() {
  const gamesDiv = document.getElementById('games');
  if (!gamesDiv) return;
  gamesDiv.innerHTML = `
    <div class="control-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
        <h2 style="margin:0; font-size:1.3rem;">🕹️ Dino Games</h2>
        <span id="gameStreakBadge" style="background:#fdf8ee; color:#84764f; border:1px solid #a68a56; padding:3px 12px; border-radius:999px; font-size:0.78rem; font-weight:700;">
          🔥 Game Streak: ${gameStreak}
        </span>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center;">
        <button class="btn active-sub" onclick="launchGame(startFossilDig)">🦴 Fossil Dig</button>
        <button class="btn btn-alt" onclick="launchGame(startDinoSprint)">🦕 Dino Sprint</button>
        <button class="btn btn-alt" onclick="launchGame(startSonarEcho)">🎧 Sonar Echo</button>
        <button class="btn btn-alt" onclick="launchGame(startEndlessSpeedMatch)">⚡ Speed Match</button>
        <button type="button" class="btn btn-alt" onclick="launchGame(startChronoClock)">🕰️ Chrono-Clock</button>
        <button type="button" class="btn btn-alt" onclick="launchGame(startCategoryDetective)">🦖 Odd-One-Out</button>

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

// GAME 1: FOSSIL DIG (With Skip & Streak)
let digWord = null, digGuessed = new Set(), digWrong = 0;

let digWord = null, digGuessed = new Set(), digWrong = 0, digHintText = "";

function startFossilDig() {
  digWord = pickRandomVocab(1);
  digGuessed = new Set();
  digWrong = 0;
  digHintText = "";
  renderFossilDig();
}

function skipFossilDig() {
  updateGameStreak(false);
  startFossilDig();
}

function useDigHint() {
  const unguessed = digWord.es.split('').filter(ch => /[a-záéíóúüñ]/i.test(ch) && !digGuessed.has(normChar(ch)));
  if (unguessed.length > 0) {
    const reveal = unguessed[0];
    digGuessed.add(normChar(reveal));
    const words = digWord.es.trim().split(/\s+/);
    const articleHint = /^(el|la|los|las)$/i.test(words[0])
      ? `Starts with the article <strong>"${words[0]}"</strong> and has ${words.length} words.`
      : `Starts with the letter <strong>"${digWord.es[0].toUpperCase()}"</strong> (${digWord.es.length} characters).`;
    digHintText = `💡 Clue: Revealed <strong>"${reveal.toUpperCase()}"</strong>! ${articleHint}`;
  }
  renderFossilDig();
}

function renderFossilDig() {
  const area = document.getElementById('gameArea');
  const maxBrushes = 6;
  const letters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split('');

  let solved = true;
  const wordBlocks = digWord.es.split(' ').map(word => {
    const chars = word.split('').map(ch => {
      if (!/[a-záéíóúüñ]/i.test(ch)) return ch;
      if (digGuessed.has(normChar(ch))) return ch;
      solved = false;
      return "_";
    }).join(' ');
    return `<span style="display:inline-block; margin:3px 10px; max-width:100%; overflow-wrap:break-word;">${chars}</span>`;
  }).join('');

  const lost = digWrong >= maxBrushes;
  if (solved) {
    updateGameStreak(true);
    if (typeof addXP === 'function') addXP(8);
    speak(digWord.es);
  } else if (lost) {
    updateGameStreak(false);
  }

  area.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
      <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">🦴 Fossil Dig · ${digWord.cat}</span>
      <span style="font-size:0.82rem; font-weight:700; color:#84764f;">Brushes: ${"🖌️".repeat(Math.max(0, maxBrushes - digWrong)) || "💔"}</span>
    </div>
    <p style="color:#5c635e; margin:4px 0; font-size:0.88rem;">Unearth the Spanish term for:</p>
    <h3 style="color:#176564; font-size:1.25rem; margin:4px 0 10px;">"${digWord.en}"</h3>
    <div style="font-family:'Cormorant Garamond', Georgia, serif; font-size:clamp(1.25rem, 5vw, 1.8rem); font-weight:700; letter-spacing:2px; color:#232624; margin:10px 0; padding:12px 8px; background:#faf8f3; border-radius:12px; border:1px dashed rgba(166,138,86,0.5); max-width:100%; box-sizing:border-box; overflow-wrap:break-word;">
      ${lost ? digWord.es : wordBlocks}
    </div>
    ${digHintText ? `<div class="alert-rule" style="margin:8px 0; padding:8px 10px; font-size:0.82rem;">${digHintText}</div>` : ''}
    ${(solved || lost) ? `
      <div class="${solved ? 'alert-success' : 'alert-warn'}" style="text-align:center;">
        <strong>${solved ? '🎉 Specimen Unearthed! (+8 XP)' : `🪨 Out of brushes! It was "${digWord.es}"`}</strong><br>
        <div style="margin-top:6px;">
          <button type="button" class="btn btn-alt" onclick="speak('${digWord.es.replace(/'/g, "\\'")}')">🔊 Listen</button>
          <button type="button" class="btn" onclick="startFossilDig()">Dig Next Fossil ➡️</button>
        </div>
      </div>
    ` : `
      <div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center; margin-top:8px;">
        ${letters.map(l => {
          const used = digGuessed.has(normChar(l));
          return `<button type="button" class="btn btn-alt" style="padding:5px 9px; margin:2px; min-width:33px; opacity:${used ? '0.35' : '1'};" ${used ? 'disabled' : ''} onclick="guessDigLetter('${l}')">${l}</button>`;
        }).join('')}
      </div>
      <div style="margin-top:10px; display:flex; gap:6px; justify-content:center;">
        <button type="button" class="btn btn-alt" style="font-size:0.76rem; padding:5px 14px;" onclick="useDigHint()">💡 Reveal Clue</button>
        <button type="button" class="btn btn-alt" style="font-size:0.76rem; padding:5px 14px;" onclick="skipFossilDig()">⏭️ Skip Specimen</button>
      </div>
    `}
  `;
}

function guessDigLetter(letter) {
  const n = normChar(letter);
  digGuessed.add(n);
  if (!normChar(digWord.es).includes(n)) digWrong++;
  renderFossilDig();
}

// GAME 2: DINO SPRINT (With Skip & Streak)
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

function skipSprintWord() {
  sprintStreak = 0;
  updateGameStreak(false);
  nextSprintRound();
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
      <span style="font-weight:700; color:#176564; font-size:0.85rem;">🦕 Score: ${sprintScore} · Round Streak: ${sprintStreak}🔥</span>
    </div>
    <div class="es-word" style="margin:10px 0;">${sprintCurrent.es}</div>
    <div style="margin-bottom:8px;">
      <button class="btn btn-alt" style="padding:4px 12px; font-size:0.76rem;" onclick="speak('${sprintCurrent.es.replace(/'/g, "\\'")}')">🔊 Hear</button>
      <button class="btn btn-alt" style="padding:4px 12px; font-size:0.76rem;" onclick="skipSprintWord()">⏭️ Skip</button>
    </div>
    ${shuffled.map(c => `<button class="choice-btn" onclick="answerSprint('${c.en.replace(/'/g, "\\'")}')">${c.en}</button>`).join('')}
  `;
}

function answerSprint(pickedEn) {
  if (pickedEn === sprintCurrent.en) {
    sprintStreak++;
    updateGameStreak(true);
    const bonus = sprintStreak >= 3 ? 2 : 1;
    sprintScore += bonus;
    if (typeof addXP === 'function') addXP(bonus * 2);
  } else {
    sprintStreak = 0;
    updateGameStreak(false);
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

// GAME 3: SONAR ECHO (With Skip & Streak)
let sonarTarget = null;

function startSonarEcho() {
  const choices = pickRandomVocab(4);
  sonarTarget = choices[0];
  const shuffled = [...choices].sort(() => Math.random() - 0.5);
  speak(sonarTarget.es);

  document.getElementById('gameArea').innerHTML = `
    <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">🎧 Sonar Echo · Audio Challenge</span>
    <p style="color:#5c635e; margin:10px 0 6px; font-size:0.9rem;">Listen carefully to the field radio and pick the matching specimen:</p>
    <div style="margin-bottom:10px;">
      <button class="btn" style="padding:8px 18px; font-size:0.88rem;" onclick="speak('${sonarTarget.es.replace(/'/g, "\\'")}')">🔊 Replay Audio</button>
      <button class="btn btn-alt" style="padding:8px 14px; font-size:0.84rem;" onclick="skipSonarEcho()">⏭️ Skip</button>
    </div>
    ${shuffled.map(c => `<button class="choice-btn" onclick="checkSonar('${c.en.replace(/'/g, "\\'")}')">${c.en}</button>`).join('')}
    <div id="sonarFeedback" style="margin-top:10px;"></div>
  `;
}

function skipSonarEcho() {
  updateGameStreak(false);
  startSonarEcho();
}

function checkSonar(pickedEn) {
  const isRight = pickedEn === sonarTarget.en;
  updateGameStreak(isRight);
  if (isRight && typeof addXP === 'function') addXP(6);
  document.getElementById('sonarFeedback').innerHTML = `
    <div style="padding:10px; border-radius:12px; background:${isRight ? '#eef4ef' : '#fdf8ee'}; border:1px solid #a68a56;">
      <strong>${isRight ? '✅ Direct Hit! (+6 XP)' : '📡 Signal Missed!'}</strong>
      <p style="margin:4px 0; color:#176564;"><strong>${sonarTarget.es}</strong> = ${sonarTarget.en}</p>
      <button class="btn" onclick="startSonarEcho()">Next Signal ➡️</button>
    </div>
  `;
}
