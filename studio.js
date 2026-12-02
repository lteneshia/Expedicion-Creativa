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
