// Easy-to-update Expertise Tier Map (Add new category names to any array anytime!)
const EXPERTISE_TIERS = {
  beginner: {
    label: "🌱 Tier 1: Beginner (Foundations & Basics)",
    cats: [
      "Primer Contacto (Essentials & Greetings)",
      "El Alfabeto y Sonidos (Alphabet & Phonics)",
      "🎨 Pure Colors",
      "📅 Days, Colors & Numbers",
      "⏰ Time, Days & Weather",
      "🎉 Holidays & Celebrations", 
      "🔷 Shapes & Geometry"
    ]
  },
  learner: {
    label: "🧭 Tier 2: Learner (Everyday World & Life)",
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
      "⚽ Things to Do & Hobbies",
      "🚗 Vehicles & Transportation"
    ]
  },
  advanced: {
    label: "🏛️ Tier 3: Advanced (Science, Action & Expression)",
    cats: [
      "👩‍⚕️ Careers & Jobs",
      "🏙️ Outside & Places",
      "🌋 Landscapes & Terrain",
      "Naturaleza y Planeta Tierra (Nature & Earth)",
      "🌦️ Weather & Sky",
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
      "🌿 Plants, Liquids & Extras",
      "🦖 Paleontology & Science",
      "📍 Prepositions & Locations"
    ]
  }
};

// Merge unique Level decks into VOCAB_CATEGORIES so every single word lives in one place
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
  return "learner"; // Any brand-new custom category automatically appears in Learner!
}
let unifiedCat = "Primer Contacto (Essentials & Greetings)";
let unifiedMode = "study"; // 'study' | 'quiz' | 'add'
let unifiedIdx = 0;
let unifiedFlipped = false;
let unifiedQuizOrder = [];
let unifiedScore = 0;

function initDigSite() {
  buildUnifiedDecks();
  if (!VOCAB_CATEGORIES[unifiedCat]) unifiedCat = Object.keys(VOCAB_CATEGORIES)[0];

  const labDiv = document.getElementById('lab');
  if (!labDiv) return;

  const groupedOptions = Object.entries(EXPERTISE_TIERS).map(([tierKey, tier]) => {
    const matchingCats = Object.keys(VOCAB_CATEGORIES).filter(c => getTierForCategory(c) === tierKey);
    if (!matchingCats.length) return '';
    return `<optgroup label="${tier.label}">
      ${matchingCats.map(c => `<option value="${c}" ${c === unifiedCat ? 'selected' : ''}>${c} (${VOCAB_CATEGORIES[c].length} words)</option>`).join('')}
    </optgroup>`;
  }).join('');

  labDiv.innerHTML = `
    <div class="control-card">
         <div style="display:flex; flex-wrap:wrap; gap:5px; justify-content:center; margin-bottom:8px;">
        <button class="btn ${unifiedMode === 'study' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('study')">🃏 Flashcards</button>
        <button class="btn ${unifiedMode === 'quick' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('quick')">⚡ Quick 10 Quiz</button>
        <button class="btn ${unifiedMode === 'quiz' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('quiz')">🎯 Full-Deck Quiz</button>
        <button class="btn ${unifiedMode === 'add' ? 'active-sub' : 'btn-alt'}" onclick="switchDigMode('add')">➕ Add Word</button>
      </div>

      <select id="unifiedDeckSelect" style="display:${unifiedMode === 'add' ? 'none' : 'block'}; margin:0;" onchange="changeUnifiedDeck()">
        ${groupedOptions}
      </select>
    </div>

    <div id="gameArea" data-home-id="labStageBox" class="card"></div>

    <details id="unifiedListWrap" class="control-card" style="display:${unifiedMode === 'study' ? 'block' : 'none'}; margin-top:12px; text-align:left;" open>
      <summary style="font-weight:700; color:#176564; cursor:pointer; font-size:0.9rem;">📋 Complete Deck Word List</summary>
      <div id="unifiedFullList" style="margin-top:8px; max-height:210px; overflow-y:auto;"></div>
    </details>
  `;
  renderUnifiedStage();
}

function setupQuizOrder(modeType) {
  const shuffled = [...(VOCAB_CATEGORIES[unifiedCat] || [])].sort(() => Math.random() - 0.5);
  unifiedQuizOrder = modeType === 'quick' ? shuffled.slice(0, 10) : shuffled;
}

function switchDigMode(m) {
  unifiedMode = m;
  unifiedIdx = 0;
  unifiedFlipped = false;
  unifiedScore = 0;
  if (m === 'quiz' || m === 'quick') {
    setupQuizOrder(m);
  }
  initDigSite();
}

function changeUnifiedDeck() {
  unifiedCat = document.getElementById('unifiedDeckSelect').value;
  unifiedIdx = 0;
  unifiedFlipped = false;
  unifiedScore = 0;
  if (unifiedMode === 'quiz' || unifiedMode === 'quick') {
    setupQuizOrder(unifiedMode);
  }
  renderUnifiedStage();
}


function flipUnifiedCard() { unifiedFlipped = !unifiedFlipped; renderUnifiedStage(); }
function moveUnifiedCard(dir) {
  const list = VOCAB_CATEGORIES[unifiedCat] || [];
  unifiedIdx = (unifiedIdx + dir + list.length) % list.length;
  unifiedFlipped = false;
  if (typeof addXP === 'function') addXP(2);
  renderUnifiedStage();
}

function answerUnifiedQuiz(pickedEn) {
  const item = unifiedQuizOrder[unifiedIdx];
  if (pickedEn === item.en) {
    unifiedScore++;
    if (typeof addXP === 'function') addXP(8);
  }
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
  document.getElementById('addWordMsg').innerText = `✅ Added "${es} (${en})" to ${cat}!`;
}

function renderUnifiedStage() {
  const area = document.getElementById('gameArea');
  if (!area) return;
  const list = VOCAB_CATEGORIES[unifiedCat] || [];

  if (unifiedMode === 'add') {
    const catNames = Object.keys(VOCAB_CATEGORIES);
    area.innerHTML = `
      <div style="text-align:left;">
        <h3 style="margin-top:0; color:#176564;">➕ Add New Flashcard Specimen</h3>
        <select id="newWordCat" class="choice-btn">
          ${catNames.map(c => `<option value="${c}">${c}</option>`).join('')}
          <option value="NEW">✨ Create a Brand New Category...</option>
        </select>
        <input id="customCatName" type="text" class="choice-btn" placeholder="New category name (if creating new, e.g., 🎶 Music)" />
        <select id="newCatTier" class="choice-btn">
          <option value="beginner">🌱 Tier 1: Beginner</option>
          <option value="learner" selected>🧭 Tier 2: Learner</option>
          <option value="advanced">🏛️ Tier 3: Advanced</option>
        </select>
        <input id="newEsWord" type="text" class="choice-btn" placeholder="Spanish Word (e.g., La guitarra)" />
        <input id="newEnWord" type="text" class="choice-btn" placeholder="English Meaning (e.g., The guitar)" />
        <div style="text-align:center; margin-top:8px;">
          <button class="btn" onclick="saveUnifiedCustomWord()">💾 Save to Flashcards</button>
        </div>
        <div id="addWordMsg" style="margin-top:8px; font-weight:bold; color:#3b6e4c; text-align:center;"></div>
      </div>`;
    return;
  }

  if (unifiedMode === 'study') {
    const item = list[unifiedIdx];
    area.innerHTML = `
      <div style="cursor:pointer;" onclick="flipUnifiedCard()">
        <span style="display:inline-block; background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">
          Specimen ${unifiedIdx + 1} of ${list.length} · Tap card to flip
        </span>
        <div class="es-word" style="margin:14px 0 6px;">${unifiedFlipped ? item.en : item.es}</div>
        <p style="color:#5c635e; font-size:0.84rem; margin:0 0 10px;">${unifiedFlipped ? 'English Translation' : 'Spanish Term'}</p>
        ${item.hint ? `<p style="color:#84764f; font-size:0.82rem; margin:0 0 10px;">💡 ${item.hint}</p>` : ''}
        <button class="btn btn-alt" onclick="event.stopPropagation(); speak('${item.es.replace(/'/g, "\\'")}')">🔊 Hear Word</button>
      </div>
      <div style="margin-top:12px;">
        <button class="btn btn-alt" onclick="moveUnifiedCard(-1)">⬅️ Prev</button>
        <button class="btn btn-alt" onclick="flipUnifiedCard()">🔄 Flip</button>
        <button class="btn" onclick="moveUnifiedCard(1)">Next ➡️</button>
      </div>`;

    const fullBox = document.getElementById('unifiedFullList');
    if (fullBox) {
      fullBox.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:6px; font-size:0.85rem;">
          ${list.map(w => `<div style="padding:6px 8px; background:#faf8f3; border-radius:8px; border:1px solid rgba(166,138,86,0.2);"><strong style="color:#176564;">${w.es}</strong> — ${w.en}</div>`).join('')}
        </div>`;
    }
    return;
  }

  // FULL-DECK QUIZ MODE (Tests every single word in the selected deck!)
  // QUIZ ENGINE (Handles both 'quick' 10-word burst & 'quiz' full-deck)
  const isFullQuiz = unifiedMode === 'quiz';
  if (unifiedIdx >= unifiedQuizOrder.length) {
    const passed = unifiedScore === unifiedQuizOrder.length;
    const matchedLvl = typeof LEVELS !== 'undefined' ? LEVELS.find(l => l.title.includes(unifiedCat)) : null;
    if (isFullQuiz && passed && matchedLvl && !badges.includes(matchedLvl.badge)) {
      badges.push(matchedLvl.badge);
      localStorage.setItem('expedicion_badges', JSON.stringify(badges));
      if (typeof renderBadges === 'function') renderBadges();
    }
    const endMsg = !passed
      ? 'Review the flashcards and try for 100%!'
      : !isFullQuiz
        ? '⚡ 10/10 Quick Burst Mastered! Take the Full-Deck Quiz for 100% to unlock a Vault badge.'
        : (matchedLvl ? '🎉 Badge Unlocked: ' + matchedLvl.badge : '🎉 100% Full-Deck Mastery Achieved!');

    area.innerHTML = `
      <h3 style="color:#176564; font-size:1.3rem;">${isFullQuiz ? '🎯 Full-Deck Quiz' : '⚡ Quick 10 Quiz'} Complete!</h3>
      <p style="font-size:1.05rem; font-weight:600;">Score: ${unifiedScore} / ${unifiedQuizOrder.length} words</p>
      <p style="color:#5c635e; font-size:0.9rem;">${endMsg}</p>
      <button class="btn btn-alt" onclick="switchDigMode('study')">🃏 Back to Flashcards</button>
      <button class="btn" onclick="switchDigMode('${unifiedMode}')">🔄 Retake Quiz</button>`;
    return;
  }

  const current = unifiedQuizOrder[unifiedIdx];
  const pool = typeof getMasterVocabPool === 'function' ? getMasterVocabPool() : list;
  const distractors = [...pool].filter(w => w.en !== current.en).sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [current, ...distractors].sort(() => Math.random() - 0.5);

  area.innerHTML = `
    <span style="display:inline-block; background:#fdf8ee; color:#84764f; border:1px solid #a68a56; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">
      ${isFullQuiz ? '🎯 Full-Deck Quiz' : '⚡ Quick 10 Quiz'} · Question ${unifiedIdx + 1} of ${unifiedQuizOrder.length}
    </span>
    <div class="es-word" style="margin:12px 0;">${current.es}</div>
    <button class="btn btn-alt" style="margin-bottom:8px;" onclick="speak('${current.es.replace(/'/g, "\\'")}')">🔊 Hear Word</button>
    ${options.map(o => `<button class="choice-btn" onclick="answerUnifiedQuiz('${o.en.replace(/'/g, "\\'")}')">${o.en}</button>`).join('')}
  `;
}
