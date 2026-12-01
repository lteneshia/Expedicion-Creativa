const STUDIO_DATA = {
  settings: ["a fiery volcano", "a secret laboratory", "a green jungle", "a stormy night castle"],
  heroes: ["The paleontologist", "The scientist robot", "The brave knight", "The movie director"],
  actions: ["discovers giant dinosaur bones", "runs from a T-Rex and a dragon", "scans glowing crystals near a UFO"],
  lines: ["Hello! How are you?", "Wow! Look at this huge fossil!", "I need to grab my camera and take a photo!"]
};

const PROP_CHIPS = [
  "🦖 dinosaur", "🦕 triceratops", "🦅 pterodactyl", "🐉 dragon", "🤖 robot",
  "⚔️ knight", "🧟 zombie", "💀 skeleton", "🌋 volcano", "🔬 lab",
  "🌙 night", "⚡ lightning", "🌴 jungle", "⛺ tent", "🛸 ufo",
  "💎 crystal", "🟢 slime", "🦴 fossil", "📸 camera", "🏃 run"
];

let translatedSpanishScene = "";

function initStudio() {
  const savedDraft = localStorage.getItem('expedicion_draft') || "";
 const chipsHtml = PROP_CHIPS.map(c => {
  const word = c.split(' ').at(1);
  return `<button type="button" class="btn btn-alt" style="padding:5px 10px; margin:3px; font-size:0.85rem;" onclick="insertWord('${word}')">${c}</button>`;
}).join('');


  document.getElementById('studio').innerHTML = `
    <h2>🎬 Estudio de Guiones (Director's Studio)</h2>
    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">1. Scene Starter Template (Generador Rápido)</h3>
      <select id="selSetting" class="choice-btn">${STUDIO_DATA.settings.map(s => `<option>${s}</option>`).join('')}</select>
      <select id="selHero" class="choice-btn">${STUDIO_DATA.heroes.map(h => `<option>${h}</option>`).join('')}</select>
      <select id="selAction" class="choice-btn">${STUDIO_DATA.actions.map(a => `<option>${a}</option>`).join('')}</select>
      <select id="selLine" class="choice-btn">${STUDIO_DATA.lines.map(l => `<option>${l}</option>`).join('')}</select>
      <button class="btn btn-alt" onclick="fillTemplate()">⬇️ Add Template to Notebook</button>
    </div>

    <div class="card" style="text-align:left;">
      <button class="btn btn-alt" style="width:100%; margin:0;" onclick="toggleCheatSheet()">📖 Tap to Show/Hide Prop & Cast Word Bank</button>
      <div id="cheatSheetBox" style="display:none; margin-top:10px; padding-top:8px; border-top:1px solid #cbd5e1;">
        <div>${chipsHtml}</div>
      </div>
    </div>

    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">2. Free-Write Script & Book Notebook</h3>
      <textarea id="notebookBox" rows="5" style="width:100%; box-sizing:border-box; padding:10px; border-radius:8px; border:1px solid #94a3b8; font-family:inherit; font-size:1rem;" placeholder="Write your scene or add a template above...">${savedDraft}</textarea>
      <div style="text-align:center; margin-top:10px;">
                <button class="btn" onclick="createCustomScene()">🎥 Translate & Animate</button>
        <button class="btn btn-alt" onclick="readNotebook()">🔊 Read Spanish</button>
        <button class="btn btn-alt" onclick="saveSceneToLibrary()">💾 Save Scene</button>
        <button class="btn btn-alt" onclick="clearNotebook()">🗑️ Clear</button>

      </div>
    </div>

    <div id="movieStageWrap" class="card" style="display:none; background:#0f172a; text-align:center;">
      <div style="color:#fbbf24; font-weight:bold; margin-bottom:6px;">🎞️ ANIMATED MOVIE STAGE</div>
      <div id="stageSubtitle" style="color:#38bdf8; font-weight:bold; margin-bottom:8px;"></div>
      <div id="canvas3dBox" style="display:flex; justify-content:center;"></div>
    </div>

    <div id="scriptOutput" class="card" style="display:none; background:#1e293b; color:#f8fafc; font-family:monospace; text-align:left;"></div>

    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">📚 Saved Scenes & Chapters</h3>
      <div id="savedScenesList" style="font-size:0.9rem; color:#475569;">No saved scenes yet.</div>
    </div>
  `;
  renderSavedScenes();
}

function fillTemplate() {
  const s = document.getElementById('selSetting').value;
  const h = document.getElementById('selHero').value;
  const a = document.getElementById('selAction').value;
  const l = document.getElementById('selLine').value;
  const box = document.getElementById('notebookBox');
  const line = `SCENE: In ${s}, ${h} ${a} and says "${l}"`;
  box.value = box.value ? box.value + "\n\n" + line : line;
  createCustomScene();
}

function toggleCheatSheet() {
  const box = document.getElementById('cheatSheetBox');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

function insertWord(w) {
  const box = document.getElementById('notebookBox');
  box.value = box.value ? `${box.value.trim()} ${w} ` : `${w} `;
  box.focus();
}

async function translateFullSentence(rawText) {
  // Normalize casual English ("get chased" -> "gets chased") so the neural translator conjugates cleanly
  const normalized = rawText
    .replace(/\bget chased\b/gi, "gets chased")
    .replace(/\bgot chased\b/gi, "was chased");

  // Split into sentences so long multi-paragraph stories translate accurately without hitting character limits
  const parts = normalized.match(/[^.!?\n]+[.!?\n]*/g) || [normalized];
  const translatedParts = [];

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) { translatedParts.push(part); continue; }

    try {
      const url = `https://translated.net{encodeURIComponent(trimmed)}&langpair=en|es`;
      const res = await fetch(url);
      const data = await res.json();
      const es = data?.responseData?.translatedText;

      if (es && !es.toUpperCase().includes("MYMEMORY WARNING")) {
        translatedParts.push(es);
        continue;
      }
    } catch (e) {}

    // Secondary free neural fallback (Lingva) if MyMemory is busy
    try {
      const lRes = await fetch(`https://thedaviddelta.com{encodeURIComponent(trimmed)}`);
      const lData = await lRes.json();
      if (lData?.translation) {
        translatedParts.push(lData.translation);
        continue;
      }
    } catch (e2) {}

    translatedParts.push(trimmed);
  }

  return translatedParts.join(' ').replace(/\s+([.!?,])/g, '$1');
}


async function createCustomScene() {
  const text = document.getElementById('notebookBox').value.trim();
  if (!text) return;
  localStorage.setItem('expedicion_draft', text);

  const out = document.getElementById('scriptOutput');
  out.style.display = 'block';
  out.innerHTML = `<div style="color:#239dab;">⏳ Translating full story & verb tenses into Spanish...</div>`;

  translatedSpanishScene = await translateFullSentence(text);

  out.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <span style="color:#239dab; font-weight:bold;">🎬 GUIÓN EN ESPAÑOL (SPANISH SCRIPT)</span>
      <button class="btn" style="margin:0;" onclick="readNotebook()">🔊 Read Spanish Script</button>
    </div>
    <div style="white-space:pre-wrap; line-height:1.65; font-size:1.08rem; color:#f5f1e6;">${translatedSpanishScene}</div>
    <hr style="border-color:#484631; margin:12px 0;">
    <div style="color:#aab192; font-size:0.85rem;"><strong>Original English:</strong><br>${text}</div>
  `;
  playAnimatedStage(text, translatedSpanishScene);
}





function readNotebook() {
  if (!translatedSpanishScene) return;
  const cleanSpeech = translatedSpanishScene.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
  speak(cleanSpeech);
}


function saveSceneToLibrary() {
  const text = document.getElementById('notebookBox').value.trim();
  if (!text) return;
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  list.unshift({ id: Date.now(), text });
  localStorage.setItem('expedicion_library', JSON.stringify(list.slice(0, 15)));
  renderSavedScenes();
}

function renderSavedScenes() {
  const list = JSON.parse(localStorage.getItem('expedicion_library') || '[]');
  const el = document.getElementById('savedScenesList');
  if (!list.length) { el.innerHTML = "No saved scenes yet."; return; }
  el.innerHTML = list.map((item, idx) => `
    <div style="padding:8px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <span><strong>Scene ${list.length - idx}:</strong> ${item.text.slice(0, 52)}...</span>
      <button class="btn" style="padding:5px 10px; margin:0;" onclick="loadScene(${item.id})">▶️ Load</button>
    </div>
  `).join('');
}

function loadScene(id) {
  const found = JSON.parse(localStorage.getItem('expedicion_library') || '[]').find(i => i.id === id);
  if (found) { document.getElementById('notebookBox').value = found.text; createCustomScene(); }
}
function clearNotebook() {
  document.getElementById('notebookBox').value = "";
  localStorage.removeItem('expedicion_draft');
  translatedSpanishScene = "";
  document.getElementById('movieStageWrap').style.display = 'none';
  document.getElementById('scriptOutput').style.display = 'none';
  if (fxAnimId) cancelAnimationFrame(fxAnimId);
}
