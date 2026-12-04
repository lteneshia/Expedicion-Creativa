// GAME 5: CHRONO-CLOCK (Interactive Time-Telling Challenge)
const CLOCK_POOL = [
  { time: "1:00", es: "Es la una en punto", hint: "1:00 uses singular 'Es la una'" },
  { time: "1:15", es: "Es la una y cuarto", hint: "1:15 = una y cuarto" },
  { time: "1:30", es: "Es la una y media", hint: "1:30 = una y media" },
  { time: "2:00", es: "Son las dos en punto", hint: "2:00+ uses plural 'Son las'" },
  { time: "3:10", es: "Son las tres y diez", hint: "Add minutes up to :30 with 'y'" },
  { time: "4:15", es: "Son las cuatro y cuarto", hint: ":15 = y cuarto" },
  { time: "5:20", es: "Son las cinco y veinte", hint: "5:20 = cinco y veinte" },
  { time: "6:30", es: "Son las seis y media", hint: ":30 = y media" },
  { time: "7:45", es: "Son las ocho menos cuarto", hint: ":45 subtracts 15 from the NEXT hour (8)" },
  { time: "8:50", es: "Son las nueve menos diez", hint: ":50 = next hour (9) menos diez" },
  { time: "9:30", es: "Son las nueve y media", hint: "9:30 = nueve y media" },
  { time: "10:15", es: "Son las diez y cuarto", hint: "10:15 = diez y cuarto" },
  { time: "11:45", es: "Son las doce menos cuarto", hint: "11:45 = 12 minus a quarter" },
  { time: "12:00", es: "Es el mediodía", hint: "12:00 PM = Noon (mediodía)" }
];

let currentClockQ = null;

function startChronoClock() {
  const shuffled = [...CLOCK_POOL].sort(() => Math.random() - 0.5);
  currentClockQ = shuffled[0];
  const options = shuffled.slice(0, 4).sort(() => Math.random() - 0.5);

  document.getElementById('gameArea').innerHTML = `
    <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.74rem; font-weight:700;">🕰️ Chrono-Clock · Expedition Time</span>
    <p style="color:#5c635e; font-size:0.86rem; margin:8px 0 4px;">What time is shown on the dig-site chronometer?</p>
    <div style="display:inline-block; margin:8px auto 12px; padding:12px 28px; background:#181b19; color:#e6d6b5; border:2px solid #a68a56; border-radius:16px; font-family:'Cinzel', Georgia, serif; font-size:2.1rem; font-weight:700; letter-spacing:3px; box-shadow:0 6px 18px rgba(0,0,0,0.25);">
      ${currentClockQ.time}
    </div>
    <div style="margin-bottom:8px;">
      <button type="button" class="btn btn-alt" style="font-size:0.76rem; padding:5px 14px;" onclick="if(typeof updateGameStreak==='function') updateGameStreak(false); startChronoClock();">⏭️ Skip Time</button>
    </div>
    ${options.map(o => `<button type="button" class="choice-btn" onclick="checkChronoClock('${o.es.replace(/'/g, "\\'")}')">${o.es}</button>`).join('')}
    <div id="clockFeedback" style="margin-top:10px;"></div>
  `;
}

function checkChronoClock(pickedEs) {
  if (document.getElementById('nextClockBtn')) return;
  const isRight = pickedEs === currentClockQ.es;
  if (typeof updateGameStreak === 'function') updateGameStreak(isRight);
  if (isRight && typeof addXP === 'function') addXP(7);
  speak(currentClockQ.es);

  document.getElementById('clockFeedback').innerHTML = `
    <div style="padding:10px 12px; border-radius:12px; background:${isRight ? '#eef4ef' : '#fdf8ee'}; border:1px solid ${isRight ? '#3b6e4c' : '#a68a56'}; text-align:left; font-size:0.86rem;">
      <strong>${isRight ? '✅ Exact Time! (+7 XP)' : '❌ Not quite!'}</strong><br>
      <span style="color:#176564;"><strong>${currentClockQ.time}</strong> = <strong>${currentClockQ.es}</strong></span><br>
      <span style="color:#5c635e; font-size:0.8rem;">💡 ${currentClockQ.hint}</span>
      <div style="text-align:center; margin-top:8px;">
        <button type="button" id="nextClockBtn" class="btn" onclick="startChronoClock()">Next Clock ➡️</button>
      </div>
    </div>
  `;
}

// GAME 6: CATEGORY DETECTIVE (Spot the Odd-One-Out Specimen)
let detectiveTarget = null;

let detectiveTarget = null;
let detectiveBoard = [];

function startCategoryDetective() {
  const cats = Object.keys(VOCAB_CATEGORIES || {}).filter(c => VOCAB_CATEGORIES[c].length >= 5);
  const shuffledCats = [...cats].sort(() => Math.random() - 0.5);
  const mainCat = shuffledCats[0];
  const intruderCat = shuffledCats[1];

  const mainWords = [...VOCAB_CATEGORIES[mainCat]].sort(() => Math.random() - 0.5).slice(0, 3);
  const intruder = [...VOCAB_CATEGORIES[intruderCat]].sort(() => Math.random() - 0.5)[0];

  const cleanMain = typeof cleanCatTitle === 'function' ? cleanCatTitle(mainCat) : mainCat;
  const cleanIntruder = typeof cleanCatTitle === 'function' ? cleanCatTitle(intruderCat) : intruderCat;

  detectiveTarget = { ...intruder, mainCat: cleanMain, intruderCat: cleanIntruder };
  detectiveBoard = [
    ...mainWords.map(w => ({ ...w, isIntruder: false, catLabel: cleanMain })),
    { ...intruder, isIntruder: true, catLabel: cleanIntruder }
  ].sort(() => Math.random() - 0.5);

  document.getElementById('gameArea').innerHTML = `
    <span style="background:#fdf8ee; color:#84764f; border:1px solid #a68a56; padding:3px 12px; border-radius:999px; font-size:0.74rem; font-weight:700;">🦖 Category Detective · Odd-One-Out</span>
    <p style="color:#5c635e; font-size:0.86rem; margin:8px 0;">Three specimens belong together. Tap the <strong>1 intruder</strong> that does not belong:</p>
    <div style="margin-bottom:8px;">
      <button type="button" class="btn btn-alt" style="font-size:0.76rem; padding:5px 14px;" onclick="if(typeof updateGameStreak==='function') updateGameStreak(false); startCategoryDetective();">⏭️ Skip Case</button>
    </div>
    ${detectiveBoard.map((item, idx) => `
      <button type="button" class="choice-btn" onclick="checkDetective(${idx})">
        <strong>${item.es}</strong> <span style="float:right; font-size:0.78rem; color:#84764f;">🔊</span>
      </button>`).join('')}
    <div id="detectiveFeedback" style="margin-top:10px;"></div>
  `;
}

function checkDetective(pickedIdx) {
  const picked = detectiveBoard[pickedIdx];
  if (!picked) return;
  speak(picked.es);
  if (document.getElementById('nextDetectiveBtn')) return;

  const isRight = picked.isIntruder;
  if (typeof updateGameStreak === 'function') updateGameStreak(isRight);
  if (isRight && typeof addXP === 'function') addXP(7);

  const translationsList = detectiveBoard.map(b =>
    `<div style="padding:3px 0; border-bottom:1px dashed rgba(0,0,0,0.12);">
      <strong>${b.es}</strong> = ${b.en} <span style="font-size:0.74rem; opacity:0.8;">(${b.catLabel}${b.isIntruder ? ' · Intruder' : ''})</span>
    </div>`
  ).join('');

  document.getElementById('detectiveFeedback').innerHTML = `
    <div class="${isRight ? 'alert-success' : 'alert-warn'}">
      <strong>${isRight ? '✅ Case Solved! (+7 XP)' : `⚠️ "${picked.es}" (${picked.en}) belongs to ${picked.catLabel}!`}</strong><br>
      <p style="margin:5px 0;">The intruder was <strong>${detectiveTarget.es}</strong> (${detectiveTarget.en}) from <em>${detectiveTarget.intruderCat}</em>—the other three belong to <em>${detectiveTarget.mainCat}</em>.</p>
      <div style="background:rgba(255,255,255,0.65); border-radius:8px; padding:6px 9px; margin:6px 0; font-size:0.82rem;">
        <strong>📖 All 4 Translations:</strong>
        ${translationsList}
      </div>
      <div style="text-align:center; margin-top:8px;">
        <button type="button" id="nextDetectiveBtn" class="btn" onclick="startCategoryDetective()">Next Case ➡️</button>
      </div>
    </div>
  `;
}
