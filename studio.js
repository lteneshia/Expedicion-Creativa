const PROP_CHIPS = [
  "🦖 dinosaur", "🦕 triceratops", "🦅 pterodactyl", "🐉 dragon", "🤖 robot",
  "⚔️ knight", "🧟 zombie", "💀 skeleton", "🌋 volcano", "🔬 lab",
  "🌙 night", "⚡ lightning", "🌴 jungle", "⛺ tent", "🛸 ufo",
  "💎 crystal", "🟢 slime", "🦴 fossil", "📸 camera", "🏃 run"
];

let translatedSpanishScene = "";
let currentEnglishScene = "";

function getWordsForCats(catList) {
  const pool = [];
  catList.forEach(c => {
    if (typeof VOCAB_CATEGORIES !== 'undefined' && VOCAB_CATEGORIES[c]) {
      VOCAB_CATEGORIES[c].forEach(item => {
        pool.push({
          en: item.en.split('/').at(0).trim(),
          es: item.es.split('/').at(0).trim().toLowerCase()
        });
      });
    }
  });
  return pool.length ? pool : [{ en: "the dinosaur", es: "el dinosaurio" }];
}

function initStudio() {
  const savedDraft = localStorage.getItem('expedicion_draft') || "";
  const chipsHtml = PROP_CHIPS.map(c => {
    const word = c.split(' ').at(1);
    return `<button type="button" class="btn btn-alt" style="padding:5px 10px; margin:3px; font-size:0.85rem;" onclick="insertWord('${word}')">${c}</button>`;
  }).join('');

  document.getElementById('studio').innerHTML = `
    <h2>🎬 Estudio de Guiones (Director's Studio)</h2>

    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">1. Dynamic Bilingual Story Builder (15 Blueprints)</h3>
      <p style="font-size:0.85rem; color:#484631; margin-top:0;">Pick a story blueprint, fill the blanks from your entire Spanish vocabulary, or tap Randomize!</p>
      <select id="storySelect" class="choice-btn" onchange="renderStorySlots()">
        ${STORY_BLUEPRINTS.map((b, i) => `<option value="${i}">${b.title}</option>`).join('')}
      </select>
      <div id="storySlotsBox" style="margin-top:8px;"></div>
      <div style="text-align:center; margin-top:10px;">
        <button class="btn btn-alt" onclick="randomizeStorySlots()">🎲 Randomize All Blanks</button>
        <button class="btn" onclick="buildMadLibStory()">🎥 Build Spanish Story & Animate</button>
      </div>
    </div>

    <div class="card" style="text-align:left;">
      <button class="btn btn-alt" style="width:100%; margin:0;" onclick="toggleCheatSheet()">📖 Tap to Show/Hide Stage Prop & Cast Triggers</button>
      <div id="cheatSheetBox" style="display:none; margin-top:10px; padding-top:8px; border-top:1px solid #84764f;">
        <div>${chipsHtml}</div>
      </div>
    </div>

    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">2. Free-Write Script & Chapter Notebook</h3>
      <textarea id="notebookBox" rows="4" placeholder="Your generated story appears here—or write your own scene!">${savedDraft}</textarea>
      <div style="text-align:center; margin-top:10px;">
        <button class="btn" onclick="animateCustomNotebook()">🎞️ Animate Notebook</button>
        <button class="btn btn-alt" onclick="openScriptModal()">📖 Script Pop-Up</button>
        <button class="btn btn-alt" onclick="saveSceneToLibrary()">💾 Save</button>
        <button class="btn btn-alt" onclick="clearNotebook()">🗑️ Clear</button>
      </div>
    </div>

    <div id="movieStageWrap" class="card" style="display:none; background:#1c1f1d; text-align:center;">
      <div style="color:#aab192; font-weight:bold; margin-bottom:6px;">🎞️ ANIMATED MOVIE STAGE</div>
      <div id="stageSubtitle" style="display:none;"></div>
      <div id="canvas3dBox" style="display:flex; justify-content:center;"></div>
    </div>

    <div id="scriptOutput" class="card" style="display:none; background:#1c1f1d; color:#f5f1e6; text-align:left;"></div>

    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">📚 Saved Scenes & Chapters</h3>
      <div id="savedScenesList" style="font-size:0.9rem; color:#484631;">No saved scenes yet.</div>
    </div>

    <div id="scriptModal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.78); z-index:9999; align-items:center; justify-content:center; padding:16px;">
      <div style="background:#fcfaf4; border:3px solid #84764f; border-radius:14px; max-width:560px; width:100%; padding:20px; text-align:left; box-shadow:0 20px 50px rgba(0,0,0,0.6);">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #84764f; padding-bottom:8px; margin-bottom:12px;">
          <strong style="font-family:Cinzel,serif; color:#176564; font-size:1.1rem;">📜 BILINGUAL SCRIPT READER</strong>
          <button class="btn btn-alt" style="padding:4px 10px; margin:0;" onclick="closeScriptModal()">✖ Close</button>
        </div>
        <div id="modalBodyContent" style="max-height:55vh; overflow-y:auto; line-height:1.6;"></div>
        <div style="text-align:center; margin-top:14px;">
          <button class="btn" onclick="readNotebook()">🔊 Read Spanish Aloud</button>
        </div>
      </div>
    </div>
  `;
  renderStorySlots();
  renderSavedScenes();
}
function renderStorySlots() {
  const idx = Number(document.getElementById('storySelect').value || 0);
  const bp = STORY_BLUEPRINTS.at(idx);
  const box = document.getElementById('storySlotsBox');

  box.innerHTML = bp.slots.map((slot, sIdx) => {
    const words = getWordsForCats(slot.cats);
    return `
      <div style="margin-bottom:8px;">
        <label style="font-size:0.82rem; font-weight:700; color:#176564;">Blank ${sIdx + 1}: ${slot.label}</label>
        <select id="slotPick_${sIdx}" class="choice-btn" style="margin-top:3px;">
          ${words.map((w, wIdx) => `<option value="${wIdx}">${w.en}  —  (${w.es})</option>`).join('')}
        </select>
      </div>`;
  }).join('');
}

function randomizeStorySlots() {
  const idx = Number(document.getElementById('storySelect').value || 0);
  const bp = STORY_BLUEPRINTS.at(idx);
  bp.slots.forEach((_, sIdx) => {
    const sel = document.getElementById(`slotPick_${sIdx}`);
    if (sel && sel.options.length) sel.selectedIndex = Math.floor(Math.random() * sel.options.length);
  });
}

function buildMadLibStory() {
  const idx = Number(document.getElementById('storySelect').value || 0);
  const bp = STORY_BLUEPRINTS.at(idx);
  const chosen = bp.slots.map((slot, sIdx) => {
    const words = getWordsForCats(slot.cats);
    const wIdx = Number(document.getElementById(`slotPick_${sIdx}`).value || 0);
    return words.at(wIdx);
  });

  const story = bp.build(chosen);
  currentEnglishScene = story.en;
  translatedSpanishScene = story.es;

  const box = document.getElementById('notebookBox');
  box.value = story.en;
  localStorage.setItem('expedicion_draft', story.en);

  displayBilingualResult(story.en, story.es);
  if (typeof playAnimatedStage === 'function') playAnimatedStage(story.en, story.es);
}

function displayBilingualResult(enText, esText) {
  const out = document.getElementById('scriptOutput');
  out.style.display = 'block';
  out.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <span style="color:#239dab; font-weight:bold;">🎬 GUIÓN EN ESPAÑOL (100% TRANSLATED)</span>
      <div>
        <button class="btn" style="margin:2px;" onclick="readNotebook()">🔊 Read Spanish</button>
        <button class="btn btn-alt" style="margin:2px;" onclick="openScriptModal()">📖 Pop-Up View</button>
      </div>
    </div>
    <div style="white-space:pre-wrap; line-height:1.65; font-size:1.08rem; color:#f5f1e6;">${esText}</div>
    <hr style="border-color:#484631; margin:12px 0;">
    <div style="color:#aab192; font-size:0.88rem;"><strong>English Story:</strong><br>${enText}</div>
  `;
}

function animateCustomNotebook() {
  const text = document.getElementById('notebookBox').value.trim();
  if (!text) return;
  currentEnglishScene = text;
  if (text !== currentEnglishScene || !translatedSpanishScene) {
    // Keep existing Spanish if matching, otherwise show English alongside prompt to use Story Builder
  }
  if (typeof playAnimatedStage === 'function') playAnimatedStage(text, translatedSpanishScene || text);
  openScriptModal();
}

function openScriptModal() {
  const text = document.getElementById('notebookBox').value.trim();
  if (!text && !translatedSpanishScene) return;
  const esShow = translatedSpanishScene || "Use the Dynamic Story Builder above to generate full, 100% accurate Spanish translations from all your vocabulary words!";
  document.getElementById('modalBodyContent').innerHTML = `
    <div style="background:#eef6f6; border-left:4px solid #176564; padding:12px; border-radius:8px; margin-bottom:12px;">
      <div style="font-size:0.78rem; font-weight:700; color:#176564; text-transform:uppercase;">Español (Spanish Script)</div>
      <div style="font-size:1.1rem; font-weight:600; color:#1c1f1d; margin-top:4px;">${esShow}</div>
    </div>
    <div style="background:#f5f1e6; border-left:4px solid #84764f; padding:12px; border-radius:8px;">
      <div style="font-size:0.78rem; font-weight:700; color:#484631; text-transform:uppercase;">English Original</div>
      <div style="font-size:0.98rem; color:#1c1f1d; margin-top:4px;">${text || currentEnglishScene}</div>
    </div>
  `;
  document.getElementById('scriptModal').style.display = 'flex';
}

function closeScriptModal() { document.getElementById('scriptModal').style.display = 'none'; }
function toggleCheatSheet() { const b = document.getElementById('cheatSheetBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; }
function insertWord(w) { const b = document.getElementById('notebookBox'); b.value = b.value ? `${b.value.trim()} ${w} ` : `${w} `; b.focus(); }

function readNotebook() {
  if (!translatedSpanishScene) return;
  speak(translatedSpanishScene.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim());
}

function saveSceneToLibrary() {
  const text = document.getElementById('notebookBox').value.trim();
  if (!text) return;
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  list.unshift({ id: Date.now(), text, es: translatedSpanishScene });
  localStorage.setItem('expedicion_library', JSON.stringify(list.slice(0, 15)));
  renderSavedScenes();
}

function renderSavedScenes() {
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  const el = document.getElementById('savedScenesList');
  if (!list.length) { el.innerHTML = "No saved scenes yet."; return; }
  el.innerHTML = list.map((item, idx) => `
    <div style="padding:8px; border-bottom:1px solid #84764f; display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <span><strong>Scene ${list.length - idx}:</strong> ${item.text.slice(0, 48)}...</span>
      <button class="btn" style="padding:5px 10px; margin:0;" onclick="loadScene(${item.id})">▶️ Load</button>
    </div>
  `).join('');
}

function loadScene(id) {
  const found = JSON.parse(localStorage.getItem('expedicion_library') || '[]').find(i => i.id === id);
  if (found) {
    document.getElementById('notebookBox').value = found.text;
    translatedSpanishScene = found.es || "";
    displayBilingualResult(found.text, found.es || found.text);
    if (typeof playAnimatedStage === 'function') playAnimatedStage(found.text, found.es || found.text);
  }
}

function clearNotebook() {
  document.getElementById('notebookBox').value = "";
  localStorage.removeItem('expedicion_draft');
  translatedSpanishScene = "";
  document.getElementById('movieStageWrap').style.display = 'none';
  document.getElementById('scriptOutput').style.display = 'none';
  if (typeof fxAnimId !== 'undefined' && fxAnimId) cancelAnimationFrame(fxAnimId);
}
