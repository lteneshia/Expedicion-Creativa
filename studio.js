let translatedSpanishScene = "";
let currentEnglishScene = "";
let spanishOnlyDropdowns = false;

function getStoryPool(catList) {
  const pool = [];
  if (typeof VOCAB_CATEGORIES !== 'undefined') {
    const allKeys = Object.keys(VOCAB_CATEGORIES);
    catList.forEach(wanted => {
      const cleanWords = wanted.replace(/[^\w\s]/g, '').toLowerCase().split(/\s+/).filter(w => w.length > 2);
      allKeys.forEach(realKey => {
        if (cleanWords.some(kw => realKey.toLowerCase().includes(kw))) {
          VOCAB_CATEGORIES[realKey].forEach(item => {
            pool.push({
              en: item.en.split('/').at(0).trim(),
              es: item.es.split('/').at(0).trim().toLowerCase()
            });
          });
        }
      });
    });
  }
  return pool.length ? pool : [{ en: "dinosaur", es: "dinosaurio" }];
}

function buildGroupedStoryOptions() {
  const groups = {
    easy: { label: "🌱 Tier 1: Quick Field Notes (11–14 Blanks · Beginner)", items: [] },
    med: { label: "🧭 Tier 2: Expedition Logs (18 Blanks · Intermediate)", items: [] },
    hard: { label: "🏆 Tier 3: Epic Chronicles (26–40 Blanks · Challenge)", items: [] }
  };
  INLINE_STORIES.forEach((s, idx) => {
    const count = s.slots.length;
    const cleanTitle = s.title.replace(/^\d+\.\s*/, '');
    const opt = `<option value="${idx}">${cleanTitle}</option>`;
    if (count <= 15) groups.easy.items.push(opt);
    else if (count <= 20) groups.med.items.push(opt);
    else groups.hard.items.push(opt);
  });
  return Object.values(groups)
    .filter(g => g.items.length)
    .map(g => `<optgroup label="${g.label}">${g.items.join('')}</optgroup>`)
    .join('');
}

function initStudio() {
  document.getElementById('studio').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <h2 style="margin:0; font-size:1.25rem; color:#176564;">🎬 Story Studio</h2>
      <button class="btn btn-alt" style="margin:0; padding:6px 12px; font-size:0.78rem; border-radius:999px;" onclick="toggleDropdownHintMode()">
        👁️ <span id="hintModeLabel">Spanish + English</span>
      </button>
    </div>

    <select id="storySelect" class="choice-btn" style="border-radius:12px; background:#fff; margin-bottom:10px;" onchange="renderInlineMadLib()">
      ${buildGroupedStoryOptions()}
    </select>

    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
      <button class="btn btn-alt" style="flex:1; margin:0; border-radius:10px;" onclick="randomizeInlineBlanks()">🎲 Auto-Fill Blanks</button>
      <button class="btn" style="flex:1.4; margin:0; border-radius:10px;" onclick="translateAndAnimateInline()">🎥 Translate & Animate</button>
    </div>

    <div id="inlineStoryBox" style="background:#ffffff; border:1px solid rgba(132,118,79,0.4); border-radius:14px; padding:18px 16px; line-height:2.25; font-size:1.02rem; color:#1c1f1d; box-shadow:0 4px 14px rgba(0,0,0,0.04);"></div>

    <div id="movieStageWrap" style="display:none; margin-top:16px; text-align:center;">
      <div id="stageSubtitle" style="display:none;"></div>
      <div id="canvas3dBox" style="display:flex; justify-content:center;"></div>
    </div>

    <div id="scriptOutput" style="display:none; margin-top:16px;"></div>

    <details style="margin-top:18px; background:rgba(255,255,255,0.65); border:1px solid rgba(132,118,79,0.35); border-radius:12px; padding:10px 14px;">
      <summary style="font-weight:700; color:#176564; cursor:pointer; font-size:0.92rem;">📚 Saved Bilingual Stories</summary>
      <div id="savedScenesList" style="margin-top:8px; font-size:0.88rem; color:#484631;">No saved stories yet.</div>
    </details>
  `;
  renderInlineMadLib();
  renderSavedScenes();
}
function toggleDropdownHintMode() {
  spanishOnlyDropdowns = !spanishOnlyDropdowns;
  document.getElementById('hintModeLabel').innerText = spanishOnlyDropdowns ? "Spanish Only" : "Spanish + English";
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
    return `<select id="inlineSlot_${sIdx}" title="${slot.label}" style="display:inline-block; width:auto; max-width:200px; padding:2px 8px; margin:2px; border:1px solid #239dab; border-radius:8px; background:#f0f9f9; color:#176564; font-weight:600; font-size:0.88rem;">
      <option value="" disabled selected>${slot.label}</option>
      ${opts}
    </select>`;
  });
  box.innerHTML = renderedHtml.replace(/\n/g, '<br>');
}

function randomizeInlineBlanks() {
  document.querySelectorAll('[id^="inlineSlot_"]').forEach(sel => {
    if (sel.options.length > 1) sel.selectedIndex = 1 + Math.floor(Math.random() * (sel.options.length - 1));
  });
}

function renderBilingualPanels(title, en, es, showSave) {
  const out = document.getElementById('scriptOutput');
  out.style.display = 'block';
  out.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <span style="color:#176564; font-weight:700; font-size:0.95rem;">✨ ${title}</span>
      <div>
        <button class="btn" style="margin:2px; padding:6px 12px; font-size:0.8rem;" onclick="readNotebook()">🔊 Listen</button>
        ${showSave ? `<button class="btn btn-alt" style="margin:2px; padding:6px 12px; font-size:0.8rem;" onclick="saveSceneToLibrary()">💾 Save</button>` : ''}
      </div>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:12px;">
      <div style="background:#fcfaf4; border:1px solid rgba(132,118,79,0.4); border-top:3px solid #84764f; padding:14px; border-radius:12px; line-height:1.7; font-size:0.95rem; color:#2b2a22;">
        <div style="color:#84764f; font-size:0.72rem; font-weight:700; letter-spacing:0.5px; margin-bottom:6px;">🇺🇸 ENGLISH</div>
        ${en.replace(/\n/g, '<br>')}
      </div>
      <div style="background:#f2f9f9; border:1px solid rgba(35,157,171,0.35); border-top:3px solid #239dab; padding:14px; border-radius:12px; line-height:1.75; font-size:0.98rem; color:#1c1f1d;">
        <div style="color:#176564; font-size:0.72rem; font-weight:700; letter-spacing:0.5px; margin-bottom:6px;">🇪🇸 ESPAÑOL</div>
        ${es.replace(/\n/g, '<br>')}
      </div>
    </div>
  `;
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
  renderBilingualPanels("Bilingual Story", currentEnglishScene, translatedSpanishScene, true);
  if (typeof playAnimatedStage === 'function') playAnimatedStage(currentEnglishScene, translatedSpanishScene);
  document.getElementById('scriptOutput').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function readNotebook() {
  if (!translatedSpanishScene) return;
  speak(translatedSpanishScene.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
}

function saveSceneToLibrary() {
  if (!translatedSpanishScene) return;
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  const title = INLINE_STORIES.at(Number(document.getElementById('storySelect').value || 0)).title.replace(/^\d+\.\s*/, '');
  list.unshift({ id: Date.now(), title, es: translatedSpanishScene, en: currentEnglishScene });
  localStorage.setItem('expedicion_library', JSON.stringify(list.slice(0, 15)));
  renderSavedScenes();
}

function renderSavedScenes() {
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  const el = document.getElementById('savedScenesList');
  if (!list.length) { el.innerHTML = "No saved stories yet."; return; }
  el.innerHTML = list.map(item => `
    <div style="padding:8px 0; border-bottom:1px solid rgba(132,118,79,0.25); display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <span><strong>${item.title || 'Saved Story'}</strong></span>
      <button class="btn" style="padding:4px 10px; margin:0; font-size:0.78rem;" onclick="loadScene(${item.id})">▶️ Read</button>
    </div>
  `).join('');
}

function loadScene(id) {
  const found = JSON.parse(localStorage.getItem('expedicion_library') || '[]').find(i => i.id === id);
  if (!found) return;
  translatedSpanishScene = found.es;
  currentEnglishScene = found.en;
  renderBilingualPanels(found.title, found.en, found.es, false);
  if (typeof playAnimatedStage === 'function') playAnimatedStage(found.en, found.es);
}
