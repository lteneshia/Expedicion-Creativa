let translatedSpanishScene = "";
let currentEnglishScene = "";
let spanishOnlyDropdowns = false;

function getStoryPool(catList) {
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
  return pool.length ? pool : [{ en: "dinosaur", es: "dinosaurio" }];
}

function initStudio() {
  document.getElementById('studio').innerHTML = `
    <h2>🎬 Estudio de Guiones (Interactive Mad-Libs)</h2>

    <div class="card" style="text-align:left;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <h3 style="margin:0;">1. Choose an Adventure Story</h3>
        <button class="btn btn-alt" style="margin:0; font-size:0.8rem;" onclick="toggleDropdownHintMode()">
          👁️ Dropdowns: <span id="hintModeLabel">Spanish + English Hint</span>
        </button>
      </div>
      <select id="storySelect" class="choice-btn" onchange="renderInlineMadLib()">
        ${INLINE_STORIES.map((s, i) => `<option value="${i}">${s.title}</option>`).join('')}
      </select>
      <div style="text-align:center; margin:10px 0;">
        <button class="btn btn-alt" onclick="randomizeInlineBlanks()">🎲 Randomize All Blanks</button>
        <button class="btn" onclick="translateAndAnimateInline()">🎥 Translate to Spanish & Animate</button>
      </div>

      <div id="inlineStoryBox" style="background:#ffffff; border:1.5px solid #84764f; border-radius:10px; padding:16px; line-height:2.15; font-size:1.02rem; color:#1c1f1d; margin-top:10px;"></div>
    </div>

    <div id="movieStageWrap" class="card" style="display:none; background:#1c1f1d; text-align:center;">
      <div style="color:#aab192; font-weight:bold; margin-bottom:6px;">🎞️ ANIMATED MOVIE STAGE</div>
      <div id="stageSubtitle" style="display:none;"></div>
      <div id="canvas3dBox" style="display:flex; justify-content:center;"></div>
    </div>

    <div id="scriptOutput" class="card" style="display:none; background:#1c1f1d; color:#f5f1e6; text-align:left;"></div>

    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">📚 Saved Bilingual Stories</h3>
      <div id="savedScenesList" style="font-size:0.9rem; color:#484631;">No saved stories yet.</div>
    </div>
  `;
  renderInlineMadLib();
  renderSavedScenes();
}
function toggleDropdownHintMode() {
  spanishOnlyDropdowns = !spanishOnlyDropdowns;
  document.getElementById('hintModeLabel').innerText = spanishOnlyDropdowns ? "Spanish Only (Hard)" : "Spanish + English Hint";
  const savedVals = {};
  document.querySelectorAll('[id^="inlineSlot_"]').forEach(sel => { savedVals[sel.id] = sel.selectedIndex; });
  renderInlineMadLib();
  Object.entries(savedVals).forEach(([id, idx]) => { const el = document.getElementById(id); if (el) el.selectedIndex = idx; });
}

function renderInlineMadLib() {
  const idx = Number(document.getElementById('storySelect').value || 0);
  const story = INLINE_STORIES.at(idx);
  const box = document.getElementById('inlineStoryBox');

  const renderedHtml = story.enText.replace(/\{(\d+)\}/g, (_, numStr) => {
    const sIdx = Number(numStr);
    const slot = story.slots.at(sIdx);
    const pool = getStoryPool(slot.cats);
    const opts = pool.map((w, wIdx) => {
      const label = spanishOnlyDropdowns ? w.es : `${w.es} (${w.en})`;
      return `<option value="${wIdx}">${label}</option>`;
    }).join('');
    return `<select id="inlineSlot_${sIdx}" title="${slot.label}" style="display:inline-block; width:auto; max-width:210px; padding:3px 6px; margin:2px; border:1.5px solid #176564; border-radius:6px; background:#eef6f6; color:#176564; font-weight:700; font-size:0.9rem;">
      <option value="" disabled selected>[${slot.label}]</option>
      ${opts}
    </select>`;
  });

  box.innerHTML = renderedHtml.replace(/\n/g, '<br>');
}

function randomizeInlineBlanks() {
  document.querySelectorAll('[id^="inlineSlot_"]').forEach(sel => {
    if (sel.options.length > 1) {
      sel.selectedIndex = 1 + Math.floor(Math.random() * (sel.options.length - 1));
    }
  });
}

function translateAndAnimateInline() {
  const idx = Number(document.getElementById('storySelect').value || 0);
  const story = INLINE_STORIES.at(idx);

  const chosen = story.slots.map((slot, sIdx) => {
    const pool = getStoryPool(slot.cats);
    const sel = document.getElementById(`inlineSlot_${sIdx}`);
    const pickIdx = (sel && sel.value !== "") ? Number(sel.value) : Math.floor(Math.random() * pool.length);
    if (sel && sel.value === "") sel.selectedIndex = pickIdx + 1;
    return pool.at(pickIdx);
  });

  currentEnglishScene = story.enText.replace(/\{(\d+)\}/g, (_, n) => chosen.at(Number(n)).en.toLowerCase());
  translatedSpanishScene = story.esText.replace(/\{(\d+)\}/g, (_, n) => chosen.at(Number(n)).es);

  const out = document.getElementById('scriptOutput');
  out.style.display = 'block';
  out.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <span style="color:#239dab; font-weight:bold;">🎬 HISTORIA COMPLETA EN ESPAÑOL</span>
      <div>
        <button class="btn" style="margin:2px;" onclick="readNotebook()">🔊 Listen to Story</button>
        <button class="btn btn-alt" style="margin:2px;" onclick="saveSceneToLibrary()">💾 Save Story</button>
      </div>
    </div>
    <div style="line-height:1.7; font-size:1.05rem; color:#f5f1e6;">${translatedSpanishScene.replace(/\n/g, '<br>')}</div>
  `;

  if (typeof playAnimatedStage === 'function') {
    playAnimatedStage(currentEnglishScene, translatedSpanishScene);
  }
  out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function readNotebook() {
  if (!translatedSpanishScene) return;
  const plainText = translatedSpanishScene.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  speak(plainText);
}

function saveSceneToLibrary() {
  if (!translatedSpanishScene) return;
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  const title = INLINE_STORIES.at(Number(document.getElementById('storySelect').value || 0)).title;
  list.unshift({ id: Date.now(), title, es: translatedSpanishScene, en: currentEnglishScene });
  localStorage.setItem('expedicion_library', JSON.stringify(list.slice(0, 15)));
  renderSavedScenes();
}

function renderSavedScenes() {
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  const el = document.getElementById('savedScenesList');
  if (!list.length) { el.innerHTML = "No saved stories yet."; return; }
  el.innerHTML = list.map(item => `
    <div style="padding:8px; border-bottom:1px solid #84764f; display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <span><strong>${item.title || 'Saved Story'}</strong></span>
      <button class="btn" style="padding:5px 10px; margin:0;" onclick="loadScene(${item.id})">▶️ Read & Listen</button>
    </div>
  `).join('');
}

function loadScene(id) {
  const found = JSON.parse(localStorage.getItem('expedicion_library') || '[]').find(i => i.id === id);
  if (!found) return;
  translatedSpanishScene = found.es;
  currentEnglishScene = found.en;
  const out = document.getElementById('scriptOutput');
  out.style.display = 'block';
  out.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
      <span style="color:#239dab; font-weight:bold;">🎬 ${found.title}</span>
      <button class="btn" style="margin:0;" onclick="readNotebook()">🔊 Listen to Story</button>
    </div>
    <div style="line-height:1.7; font-size:1.05rem; color:#f5f1e6;">${found.es.replace(/\n/g, '<br>')}</div>
  `;
  if (typeof playAnimatedStage === 'function') playAnimatedStage(found.en, found.es);
}
