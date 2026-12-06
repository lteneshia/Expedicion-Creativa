const EXPERTISE_TIERS = {
  beginner: {
    label: "Tier 1 · Beginner (Foundations & Basics)",
    cats: [
      "Primer Contacto (Essentials & Greetings)",
      "🗣️ Everyday Phrases & Expressions",
      "El Alfabeto y Sonidos (Alphabet & Phonics)",
      "🎨 Pure Colors",
      "🔷 Shapes & Geometry",
      "🔢 Numbers (Los Números)",
      "⏰ Time, Days, Months & Weather",
      "🎉 Holidays & Celebrations"
    ]
  },
  learner: {
    label: "Tier 2 · Learner (Everyday World & Life)",
    cats: [
      "👨‍👩‍👧‍👦 Family",
      "🐾 Pets & Animals",
      "🦁 Wild Animals",
      "🐄 Farm Animals",
      "🍔 Food & Meals",
      "👕 Clothing & Accessories",
      "🏠 Home & Clothing",
      "🏫 School & Supplies",
      "🧍 Parts of the Body",
      "🛁 Bathroom & Hygiene",
      "📦 Everyday Objects",
      "🚗 Vehicles & Transportation",
      "⚽ Things to Do & Hobbies"
    ]
  },
  advanced: {
    label: "Tier 3 · Advanced (Science, Action & Expression)",
    cats: [
      "🦖 Paleontology & Science",
      "👩‍⚕️ Careers & Jobs",
      "🏙️ Outside & Places",
      "🌋 Landscapes & Terrain",
      "Naturaleza y Planeta Tierra (Nature & Earth)",
      "🌦️ Weather & Sky",
      "📍 Prepositions & Locations",
      "🎭 Emotions & Expressions",
      "🎨 Descriptive Adjectives",
      "🧭 Directions & Positions",
      "🚦 Everyday Actions & Commands",
      "⚡ Infinitive Action Verbs",
      "Verbos de Acción (Core Action Verbs)",
      "Formas de Verbos (Conjugations)",
      "Verbos Esenciales (Have, Go, Be, Want)",
      "Ciencia, Tecnología y STEM",
      "Cine, Libros y Narrativa (Story & Film)",
      "✝️ Faith & God",
      "🌿 Plants, Liquids & Extras"
    ]
  }
};


function cleanCatTitle(raw) {
  return raw.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F\u200D]+\s*/gu, '').trim();
}

function getCategorySVG(catName) {
  const low = catName.toLowerCase();
  let path = `<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>`;
  if (low.includes('review') || low.includes('missed'))
    path = `<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>`;
   else if (low.includes('phrase') || low.includes('expression'))
    path = `<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>`;
  else if (low.includes('paleo') || low.includes('dino') || low.includes('ciencia') || low.includes('stem'))
    path = `<path d="M14 4l6 6-10 10H4v-6L14 4z"/><path d="M12 6l6 6"/>`;
  else if (low.includes('animal') || low.includes('pet') || low.includes('farm') || low.includes('wild'))
    path = `<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="4" cy="8" r="2"/><path d="M12 14c-3.5 0-6 2.5-6 5 0 1.5 1.5 2 3 2h6c1.5 0 3-.5 3-2 0-2.5-2.5-5-6-5z"/>`;
  else if (low.includes('food') || low.includes('meal'))
    path = `<path d="M3 11h18M5 11a7 7 0 0 1 14 0M4 15h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>`;
  else if (low.includes('vehicle') || low.includes('transport'))
    path = `<rect x="3" y="8" width="18" height="8" rx="2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M6 8l2-4h8l2 4"/>`;
  else if (low.includes('shape') || low.includes('geom'))
    path = `<polygon points="12 3 21 19 3 19"/>`;
  else if (low.includes('color'))
    path = `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.5"/><circle cx="8.5" cy="13" r="1.5"/><circle cx="15.5" cy="13" r="1.5"/>`;
  else if (low.includes('home') || low.includes('house') || low.includes('bath'))
    path = `<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z"/><path d="M9 21V12h6v9"/>`;
  else if (low.includes('school') || low.includes('alfabeto') || low.includes('contacto'))
    path = `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`;
  else if (low.includes('day') || low.includes('time') || low.includes('holiday') || low.includes('number'))
    path = `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>`;
  else if (low.includes('weather') || low.includes('sky') || low.includes('nature') || low.includes('landscape') || low.includes('plant'))
    path = `<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>`;
  else if (low.includes('verb') || low.includes('action') || low.includes('command'))
    path = `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`;
  else if (low.includes('preposition') || low.includes('direction') || low.includes('place'))
    path = `<path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>`;
  else if (low.includes('family') || low.includes('career') || low.includes('body') || low.includes('emotion'))
    path = `<circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/>`;
  else if (low.includes('cloth'))
    path = `<path d="M6 4l4-2h4l4 2 3 5-3 2v9H6v-9L3 9l3-5z"/>`;
  else if (low.includes('faith') || low.includes('god'))
    path = `<path d="M12 3v18M7 8h10"/>`;

  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px; margin-right:6px; color:#176564; flex-shrink:0;">${path}</svg>`;
}

function buildUnifiedDecks() {
  if (typeof LEVELS !== 'undefined') {
    LEVELS.forEach(lvl => {
      const cleanName = lvl.title.replace(/^Nivel \d+:\s*/, '').trim();
      if (!VOCAB_CATEGORIES[cleanName] && ![1, 3, 5].includes(lvl.id)) {
        VOCAB_CATEGORIES[cleanName] = lvl.words.map(w => ({ es: w.es, en: w.en, hint: w.hint }));
      }
    });
  }
}

function getTierForCategory(catName) {
  if (EXPERTISE_TIERS.beginner.cats.includes(catName)) return "beginner";
  if (EXPERTISE_TIERS.advanced.cats.includes(catName)) return "advanced";
  return "learner";
}

let unifiedCat = "Primer Contacto (Essentials & Greetings)";
let unifiedMode = "study";
let unifiedIdx = 0;
let unifiedFlipped = false;
let unifiedQuizOrder = [];
let unifiedScore = 0;

function setupQuizOrder(modeType) {
  const selEl = document.getElementById('unifiedDeckSelect');
  if (selEl && selEl.value) unifiedCat = selEl.value;
  const sourceList = [...(VOCAB_CATEGORIES[unifiedCat] || [])];
  for (let i = sourceList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [sourceList[i], sourceList[j]] = [sourceList[j], sourceList[i]];
  }
  unifiedQuizOrder = modeType === 'quick' ? sourceList.slice(0, Math.min(10, sourceList.length)) : sourceList;
}
function clearMissedReviewQueue() {
  if (!confirm("Clear all words from your Field Review queue?")) return;
  localStorage.removeItem('expedicion_missed_specimens');
  if (typeof syncMissedReviewCategory === 'function') syncMissedReviewCategory();
  unifiedCat = "Primer Contacto (Essentials & Greetings)";
  initDigSite();
}

function initDigSite() {
  if (typeof syncMissedReviewCategory === 'function') syncMissedReviewCategory();
  buildUnifiedDecks();
  if (!VOCAB_CATEGORIES[unifiedCat]) unifiedCat = Object.keys(VOCAB_CATEGORIES)[0];

  const labDiv = document.getElementById('lab');
  if (!labDiv) return;

  const reviewOption = (typeof REVIEW_DECK_NAME !== 'undefined' && VOCAB_CATEGORIES[REVIEW_DECK_NAME])
    ? `<optgroup label="Priority Field Review (Auto-Tracked)">
         <option value="${REVIEW_DECK_NAME}" ${unifiedCat === REVIEW_DECK_NAME ? 'selected' : ''}>Field Review · Missed Specimens (${VOCAB_CATEGORIES[REVIEW_DECK_NAME].length} words)</option>
       </optgroup>`
    : '';

  const groupedOptions = Object.entries(EXPERTISE_TIERS).map(([tierKey, tier]) => {
    const matchingCats = Object.keys(VOCAB_CATEGORIES).filter(c => c !== REVIEW_DECK_NAME && getTierForCategory(c) === tierKey);
    if (!matchingCats.length) return '';
    return `<optgroup label="${tier.label}">
      ${matchingCats.map(c => `<option value="${c}" ${c === unifiedCat ? 'selected' : ''}>${cleanCatTitle(c)} (${VOCAB_CATEGORIES[c].length} words)</option>`).join('')}
    </optgroup>`;
  }).join('');

  labDiv.innerHTML = `
    <div class="control-card">
      <div style="display:flex; flex-wrap:wrap; gap:5px; justify-content:center; margin-bottom:8px;">
        <button type="button" class="btn ${unifiedMode === 'study' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('study')">Flashcards</button>
        <button type="button" class="btn ${unifiedMode === 'quick' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('quick')">Quick 10</button>
        <button type="button" class="btn ${unifiedMode === 'quiz' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('quiz')">Full Quiz</button>
        <button type="button" class="btn ${unifiedMode === 'add' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('add')">+ Add Word</button>
      </div>
      <select id="unifiedDeckSelect" style="display:${unifiedMode === 'add' ? 'none' : 'block'}; margin:0;" onchange="changeUnifiedDeck()">
        ${reviewOption}
        ${groupedOptions}
      </select>
      ${(typeof REVIEW_DECK_NAME !== 'undefined' && unifiedCat === REVIEW_DECK_NAME && unifiedMode !== 'add') ? `
        <div style="text-align:right; margin-top:6px;">
          <button type="button" class="btn btn-alt" style="margin:0; padding:4px 10px; font-size:0.74rem;" onclick="clearMissedReviewQueue()">🗑️ Clear Review Queue</button>
        </div>` : ''}
    </div>

    <div id="gameArea" data-home-id="labStageBox" class="card"></div>

    <details id="unifiedListWrap" class="control-card" style="display:${unifiedMode === 'study' ? 'block' : 'none'}; margin-top:12px; text-align:left;" open>
      <summary style="font-weight:700; color:#176564; cursor:pointer; font-size:0.88rem; display:flex; align-items:center;">
        ${getCategorySVG(unifiedCat)} Complete Deck Word List
      </summary>
      <div id="unifiedFullList" style="margin-top:8px; max-height:210px; overflow-y:auto;"></div>
    </details>
  `;
  renderUnifiedStage();
}

function switchDigMode(m) {
  const selEl = document.getElementById('unifiedDeckSelect');
  if (selEl && selEl.value) unifiedCat = selEl.value;
  unifiedMode = m;
  unifiedIdx = 0;
  unifiedFlipped = false;
  unifiedScore = 0;
  if (m === 'quiz' || m === 'quick') setupQuizOrder(m);
  initDigSite();
}

function changeUnifiedDeck() {
  const selEl = document.getElementById('unifiedDeckSelect');
  if (selEl && selEl.value) unifiedCat = selEl.value;
  unifiedIdx = 0;
  unifiedFlipped = false;
  unifiedScore = 0;
  if (unifiedMode === 'quiz' || unifiedMode === 'quick') setupQuizOrder(unifiedMode);
  initDigSite();
}
function flipUnifiedCard() {
  unifiedFlipped = !unifiedFlipped;
  renderUnifiedStage();
}

function moveUnifiedCard(dir) {
  const list = VOCAB_CATEGORIES[unifiedCat] || [];
  unifiedIdx = (unifiedIdx + dir + list.length) % list.length;
  unifiedFlipped = false;
  if (typeof addXP === 'function') addXP(2);
  renderUnifiedStage();
}

function answerUnifiedQuiz(pickedEn, btnEl) {
  if (document.getElementById('quizNextBtn')) return;
  const item = unifiedQuizOrder[unifiedIdx];
  const isRight = pickedEn === item.en;
  speak(item.es);

  document.querySelectorAll('#gameArea .choice-btn').forEach(b => {
    b.disabled = true;
    if (b.dataset.en === item.en) {
      b.style.background = '#dcfce7';
      b.style.borderColor = '#16a34a';
      b.style.fontWeight = '700';
    } else if (b === btnEl && !isRight) {
      b.style.background = '#fef3c7';
      b.style.borderColor = '#f59e0b';
    }
  });

  if (isRight) {
    unifiedScore++;
    if (typeof addXP === 'function') addXP(8);
    if (typeof recordMasteredCheck === 'function') recordMasteredCheck(item.es);
  } else {
    if (typeof recordMissedSpecimen === 'function') recordMissedSpecimen(item);
  }

  const fb = document.getElementById('digQuizFeedback');
  if (fb) {
    fb.innerHTML = `
      <div class="${isRight ? 'alert-success' : 'alert-warn'}">
        <strong>${isRight ? '✅ Correct! (+8 XP)' : '⚠️ Not quite!'}</strong><br>
        <span><strong>${item.es}</strong> = <strong>${item.en}</strong></span>
        <div style="text-align:center; margin-top:8px;">
          <button type="button" id="quizNextBtn" class="btn" onclick="nextUnifiedQuizQuestion()">Next Question ➡️</button>
        </div>
      </div>`;
  }
}

function nextUnifiedQuizQuestion() {
  unifiedIdx++;
  renderUnifiedStage();
}

function saveUnifiedCustomWord() {
  let cat = document.getElementById('newWordCat').value;
  const customCat = document.getElementById('customCatName').value.trim();
  const tierChoice = document.getElementById('newCatTier').value;
  const es = document.getElementById('newEsWord').value.trim();
  const en = document.getElementById('newEnWord').value.trim();
  if (!es || !en) return;

  if (cat === 'NEW' && customCat) {
    cat = customCat;
    if (EXPERTISE_TIERS[tierChoice] && !EXPERTISE_TIERS[tierChoice].cats.includes(cat)) {
      EXPERTISE_TIERS[tierChoice].cats.push(cat);
    }
  }
  if (!VOCAB_CATEGORIES[cat]) VOCAB_CATEGORIES[cat] = [];
  VOCAB_CATEGORIES[cat].push({ es, en });

  const stored = JSON.parse(localStorage.getItem('expedicion_custom_vocab') || '{}');
  if (!stored[cat]) stored[cat] = [];
  stored[cat].push({ es, en });
  localStorage.setItem('expedicion_custom_vocab', JSON.stringify(stored));

  unifiedCat = cat;
  initDigSite();
  document.getElementById('addWordMsg').innerText = `✅ Added "${es} (${en})" to ${cleanCatTitle(cat)}!`;
}

function renderUnifiedStage() {
  const area = document.getElementById('gameArea');
  if (!area) return;
  const list = VOCAB_CATEGORIES[unifiedCat] || [];
  const cleanTitle = cleanCatTitle(unifiedCat);
  const iconSvg = getCategorySVG(unifiedCat);

  if (unifiedMode === 'add') {
    const catNames = Object.keys(VOCAB_CATEGORIES).filter(c => c !== REVIEW_DECK_NAME);
    area.innerHTML = `
      <div style="text-align:left;">
        <h3 style="margin-top:0; color:#176564;">Add New Flashcard Specimen</h3>
        <select id="newWordCat" class="choice-btn">
          ${catNames.map(c => `<option value="${c}">${cleanCatTitle(c)}</option>`).join('')}
          <option value="NEW">Create a Brand New Category...</option>
        </select>
        <input id="customCatName" type="text" class="choice-btn" placeholder="New category name (if creating new)" />
        <select id="newCatTier" class="choice-btn">
          <option value="beginner">Tier 1 · Beginner</option>
          <option value="learner" selected>Tier 2 · Learner</option>
          <option value="advanced">Tier 3 · Advanced</option>
        </select>
        <input id="newEsWord" type="text" class="choice-btn" placeholder="Spanish Word (e.g., La guitarra)" />
        <input id="newEnWord" type="text" class="choice-btn" placeholder="English Meaning (e.g., The guitar)" />
        <div style="text-align:center; margin-top:8px;">
          <button type="button" class="btn" onclick="saveUnifiedCustomWord()">Save to Flashcards</button>
        </div>
        <div id="addWordMsg" style="margin-top:8px; font-weight:700; color:#3b6e4c; text-align:center;"></div>
      </div>`;
    return;
  }

  if (unifiedMode === 'study') {
    const item = list[unifiedIdx] || list[0];
    if (!item) return;
    area.innerHTML = `
      <div style="cursor:pointer;" onclick="flipUnifiedCard()">
        <span style="display:inline-flex; align-items:center; background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.74rem; font-weight:700;">
          ${iconSvg} ${cleanTitle} · ${unifiedIdx + 1} of ${list.length}
        </span>
        <div class="es-word" style="margin:14px 0 6px;">${unifiedFlipped ? item.en : item.es}</div>
        <p style="color:#5c635e; font-size:0.82rem; margin:0 0 10px;">${unifiedFlipped ? 'English Translation · Tap to flip' : 'Spanish Term · Tap to flip'}</p>
        ${item.hint ? `<p style="color:#84764f; font-size:0.82rem; margin:0 0 10px;">💡 ${item.hint}</p>` : ''}
        <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="btn btn-alt" onclick="event.stopPropagation(); speak('${item.es.replace(/'/g, "\\'")}')">🔊 Hear Word</button>
          <button type="button" class="btn btn-alt" onclick="event.stopPropagation(); checkPronunciation('${item.es.replace(/'/g, "\\'")}')">🎙️ Say It Aloud</button>
        </div>
        <div id="speechCheckResult" onclick="event.stopPropagation()"></div>
      </div>
      <div style="margin-top:12px;">
        <button type="button" class="btn btn-alt" onclick="moveUnifiedCard(-1)">⬅️ Prev</button>
        <button type="button" class="btn btn-alt" onclick="flipUnifiedCard()">🔄 Flip</button>
        <button type="button" class="btn" onclick="moveUnifiedCard(1)">Next ➡️</button>
      </div>`;

    const fullBox = document.getElementById('unifiedFullList');
    if (fullBox) {
      fullBox.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:6px; font-size:0.84rem;">
          ${list.map(w => `<div style="padding:6px 8px; background:#faf8f3; border-radius:8px; border:1px solid rgba(166,138,86,0.2);"><strong style="color:#176564;">${w.es}</strong> — ${w.en}</div>`).join('')}
        </div>`;
    }
    return;
  }

  const isFullQuiz = unifiedMode === 'quiz';
  if (unifiedIdx >= unifiedQuizOrder.length) {
    const passed = unifiedScore === unifiedQuizOrder.length;
    if ((unifiedScore / unifiedQuizOrder.length) >= 0.7 && typeof completeDailyQuest === 'function') {
      completeDailyQuest('q_quiz');
    }
    const matchedLvl = typeof LEVELS !== 'undefined' ? LEVELS.find(l => l.title.includes(unifiedCat)) : null;
    if (isFullQuiz && passed && matchedLvl && !badges.includes(matchedLvl.badge)) {
      badges.push(matchedLvl.badge);
      localStorage.setItem('expedicion_badges', JSON.stringify(badges));
      if (typeof renderBadges === 'function') renderBadges();
    }
    const endMsg = !passed
      ? 'Missed words have been saved to Field Review! Practice them and try for 100%.'
      : !isFullQuiz
        ? '10/10 Quick Burst Mastered! Complete the Full Quiz with 100% to unlock a Vault badge.'
        : (matchedLvl ? 'Badge Unlocked: ' + matchedLvl.badge : '100% Full-Deck Mastery Achieved!');

    area.innerHTML = `
      <h3 style="color:#176564; font-size:1.25rem;">${isFullQuiz ? 'Full-Deck Quiz' : 'Quick 10 Quiz'} Complete!</h3>
      <p style="font-size:1.05rem; font-weight:600;">Score: ${unifiedScore} / ${unifiedQuizOrder.length} words</p>
      <p style="color:#5c635e; font-size:0.88rem;">${endMsg}</p>
      <button type="button" class="btn btn-alt" onclick="switchDigMode('study')">Back to Flashcards</button>
      <button type="button" class="btn" onclick="switchDigMode('${unifiedMode}')">Retake Quiz</button>`;
    return;
  }

  const current = unifiedQuizOrder[unifiedIdx];
  const pool = typeof getMasterVocabPool === 'function' ? getMasterVocabPool() : list;
  const distractors = [...pool].filter(w => w.en !== current.en).sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [current, ...distractors].sort(() => Math.random() - 0.5);

  area.innerHTML = `
    <span style="display:inline-flex; align-items:center; background:#fdf8ee; color:#84764f; border:1px solid #a68a56; padding:3px 12px; border-radius:999px; font-size:0.74rem; font-weight:700;">
      ${iconSvg} ${isFullQuiz ? 'Full Quiz' : 'Quick 10'} · ${unifiedIdx + 1} of ${unifiedQuizOrder.length}
    </span>
    <div class="es-word" style="margin:12px 0;">${current.es}</div>
    <button type="button" class="btn btn-alt" style="margin-bottom:8px;" onclick="speak('${current.es.replace(/'/g, "\\'")}')">🔊 Hear Word</button>
    ${options.map(o => `<button type="button" class="choice-btn" data-en="${o.en.replace(/"/g, '&quot;')}" onclick="answerUnifiedQuiz('${o.en.replace(/'/g, "\\'")}', this)">${o.en}</button>`).join('')}
    <div id="digQuizFeedback"></div>
  `;
}
