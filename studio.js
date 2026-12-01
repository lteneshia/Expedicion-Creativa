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

const STORY_PHRASES = [
  [/\bat the camp site\b/gi, "en el campamento"], [/\bat the campsite\b/gi, "en el campamento"],
  [/\bin a stormy night\b/gi, "en una noche tormentosa"], [/\bon a stormy night\b/gi, "en una noche tormentosa"],
  [/\blunch box\b/gi, "lonchera"], [/\bran away\b/gi, "huyó"], [/\brun away\b/gi, "huye"],
  [/\bget chased by\b/gi, "es perseguido por"], [/\bgets chased by\b/gi, "es perseguido por"],
  [/\bgot chased by\b/gi, "fue perseguido por"], [/\bwas chased by\b/gi, "fue perseguido por"],
  [/\bjumped at\b/gi, "saltó hacia"], [/\bjumps at\b/gi, "salta hacia"],
  [/\bthrew his\b/gi, "tiró su"], [/\bthrew her\b/gi, "tiró su"],
  [/\bat the\b/gi, "al"], [/\bin the\b/gi, "en el"], [/\bto the\b/gi, "al"], [/\bfrom the\b/gi, "del"]
];

const STORY_WORDS = {
  "the": "el", "a": "un", "an": "un", "in": "en", "on": "en", "at": "en", "and": "y", "or": "o",
  "it": "este", "he": "él", "she": "ella", "they": "ellos", "we": "nosotros", "i": "yo", "you": "tú",
  "his": "su", "her": "su", "my": "mi", "your": "tu", "their": "su", "with": "con", "from": "de", "by": "por",
  "hyena": "hiena", "animal": "animal", "knight": "caballero", "paleontologist": "paleontólogo",
  "robot": "robot", "skeleton": "esqueleto", "zombie": "zombi", "monster": "monstruo",
  "dinosaur": "dinosaurio", "spinosaurus": "espinosaurio", "triceratops": "triceratops",
  "pterodactyl": "pterodáctilo", "dragon": "dragón", "volcano": "volcán", "lava": "lava",
  "jungle": "selva", "forest": "bosque", "lab": "laboratorio", "laboratory": "laboratorio",
  "night": "noche", "storm": "tormenta", "stormy": "tormentosa", "lightning": "relámpago",
  "tent": "tienda", "fossil": "fósil", "bones": "huesos", "crystal": "cristal", "crystals": "cristales",
  "ufo": "ovni", "spaceship": "nave espacial", "camera": "cámara", "photo": "foto", "slime": "baba",
  "jumped": "saltó", "jump": "salta", "threw": "tiró", "throw": "tira", "ran": "corrió", "runs": "corre",
  "discovered": "descubrió", "discovers": "descubre", "found": "encontró", "finds": "encuentra",
  "explored": "exploró", "explores": "explora", "saw": "vio", "sees": "ve", "looked": "miró",
  "walked": "caminó", "flew": "voló", "ate": "comió", "went": "fue", "said": "dijo", "says": "dice",
  "was": "estaba", "were": "estaban", "giant": "gigante", "huge": "enorme", "glowing": "brillante"
};

if (typeof VOCAB_CATEGORIES !== 'undefined') {
  Object.values(VOCAB_CATEGORIES).forEach(list => list.forEach(item => {
    const enK = item.en.split('/').at(0).replace(/^(the|to|a|an)\s+/i, '').trim().toLowerCase();
    const esV = item.es.split('/').at(0).replace(/^(el|la|los|las)\s+/i, '').trim().toLowerCase();
    if (enK && esV && !STORY_WORDS[enK]) STORY_WORDS[enK] = esV;
  }));
}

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
      <div id="cheatSheetBox" style="display:none; margin-top:10px; padding-top:8px; border-top:1px solid #84764f;">
        <div>${chipsHtml}</div>
      </div>
    </div>

    <div class="card" style="text-align:left;">
      <h3 style="margin-top:0;">2. Free-Write Script & Book Notebook</h3>
      <textarea id="notebookBox" rows="5" placeholder="Write your scene or add a template above...">${savedDraft}</textarea>
      <div style="text-align:center; margin-top:10px;">
        <button class="btn" onclick="Scene()">🎥 Translate & Animate</button>
        <button class="btn btn-alt" onclick="readNotebook()">🔊 Read Spanish</button>
        <button class="btn btn-alt" onclick="saveSceneToLibrary()">💾 Save Scene</button>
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
  `;
  renderSavedScenes();
}
function fillTemplate() {
  const line = `SCENE: In ${document.getElementById('selSetting').value}, ${document.getElementById('selHero').value} ${document.getElementById('selAction').value} and says "${document.getElementById('selLine').value}"`;
  const box = document.getElementById('notebookBox');
  box.value = box.value ? box.value + "\n\n" + line : line;
  Scene();
}

function toggleCheatSheet() { const b = document.getElementById('cheatSheetBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; }
function insertWord(w) { const b = document.getElementById('notebookBox'); b.value = b.value ? `${b.value.trim()} ${w} ` : `${w} `; b.focus(); }

function offlineStoryTranslate(rawText) {
  let out = rawText.replace(/^SCENE:\s*/i, "ESCENA: ");
  STORY_PHRASES.forEach(([rx, es]) => { out = out.replace(rx, es); });
  out = out.replace(/\b[a-zA-Z]+\b/g, w => {
    const rep = STORY_WORDS[w.toLowerCase()];
    if (!rep) return w;
    return w.at(0) === w.at(0).toUpperCase() ? rep.at(0).toUpperCase() + rep.slice(1) : rep;
  });
  return out.replace(/\bun\s+(hiena|lonchera|noche|selva|tormenta|tienda|cámara|foto|historia|escena)\b/gi, "una $1")
            .replace(/\bel\s+(hiena|lonchera|noche|selva|tormenta|tienda|cámara|foto|historia|escena)\b/gi, "la $1");
}


function openGoogleTranslate() {
  const text = document.getElementById('notebookBox').value.trim();
  if (!text) return;
  const url = "https://google.com" + encodeURIComponent(text) + "&op=translate";
  window.open(url, "_blank", "noopener");
}

async function createCustomScene() {
  const text = document.getElementById('notebookBox').value.trim();
  if (!text) return;
  localStorage.setItem('expedicion_draft', text);

  const out = document.getElementById('scriptOutput');
  out.style.display = 'block';
  out.innerHTML = '<div style="color:#239dab;">⏳ Translating full story into Spanish...</div>';

  let liveEs = "";
  const encoded = encodeURIComponent(text);
  const googleApi = "https://googleapis.com" + encoded;

  // 1. Try direct MyMemory neural translation
  try {
    const res = await fetch("https://translated.net" + encoded + "&langpair=en|es&de=excavacion.app@gmail.com");
    const data = await res.json();
    const t = data && data.responseData && data.responseData.translatedText;
    if (t && !t.toUpperCase().includes("MYMEMORY") && t.toLowerCase() !== text.toLowerCase()) {
      liveEs = t;
    }
  } catch (e) {}

  // 2. Try Google Neural Translate via open CORS relay
  if (!liveEs) {
    try {
      const pRes = await fetch("https://allorigins.win" + encodeURIComponent(googleApi));
      const gData = await pRes.json();
      if (Array.isArray(gData) && Array.isArray(gData.at(0))) {
        liveEs = gData.at(0).map(function(part) { return part.at(0); }).join('');
      }
    } catch (e2) {}
  }

  translatedSpanishScene = liveEs || "";
  const gTransUrl = "https://google.com" + encoded + "&op=translate";

  let html = '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">';
  html += '<span style="color:#239dab; font-weight:bold;">🎬 GUIÓN EN ESPAÑOL (SPANISH SCRIPT)</span><div>';
  if (liveEs) {
    html += '<button class="btn" style="margin:2px;" onclick="readNotebook()">🔊 Read Spanish</button>';
  }
  html += '<a href="' + gTransUrl + '" target="_blank" rel="noopener" class="btn btn-alt" style="margin:2px; text-decoration:none; display:inline-block;">🌐 Open in Google Translate</a>';
  html += '</div></div>';

  if (liveEs) {
    html += '<div style="white-space:pre-wrap; line-height:1.65; font-size:1.08rem; color:#f5f1e6;">' + liveEs + '</div>';
  } else {
    html += '<div style="color:#fbbf24; font-size:0.95rem; line-height:1.5;">⚠️ Live auto-translation is blocked on this network. Tap <strong>🌐 Open in Google Translate</strong> above to see and hear the full Spanish translation!</div>';
  }

  html += '<hr style="border-color:#484631; margin:12px 0;">';
  html += '<div style="color:#aab192; font-size:0.85rem;"><strong>Original English:</strong><br>' + text + '</div>';
  out.innerHTML = html;

  playAnimatedStage(text, liveEs || text);
}


function readNotebook() {
  if (!translatedSpanishScene) return;
  speak(translatedSpanishScene.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim());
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
    <div style="padding:8px; border-bottom:1px solid #84764f; display:flex; justify-content:space-between; align-items:center; gap:8px;">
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
