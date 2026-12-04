let transDir = 'en|es'; // 'en|es' or 'es|en'

function toggleTranslatorDirection() {
  transDir = transDir === 'en|es' ? 'es|en' : 'en|es';
  const lbl = document.getElementById('transDirLabel');
  const inp = document.getElementById('transInputBox');
  if (lbl) lbl.innerText = transDir === 'en|es' ? '🇺🇸 English → 🇪🇸 Spanish' : '🇪🇸 Spanish → 🇺🇸 English';
  if (inp) inp.placeholder = transDir === 'en|es'
    ? 'Type any English word or sentence (e.g., Where is my friend?)'
    : 'Escribe cualquier palabra o frase en español...';
}

function lookupLocalDictionary(query) {
  const q = query.trim().toLowerCase();
  if (!q || typeof VOCAB_CATEGORIES === 'undefined') return null;
  for (const [cat, list] of Object.entries(VOCAB_CATEGORIES)) {
    for (const item of list) {
      const esClean = item.es.toLowerCase().replace(/[¿?¡!]/g, '').trim();
      const enClean = item.en.toLowerCase().replace(/[¿?¡!]/g, '').trim();
      if (transDir === 'en|es' && (enClean === q || enClean === `the ${q}` || enClean === `to ${q}`)) {
        return { source: item.en, target: item.es, cat };
      }
      if (transDir === 'es|en' && (esClean === q || esClean.replace(/^(el|la|los|las)\s+/, '') === q)) {
        return { source: item.es, target: item.en, cat };
      }
    }
  }
  return null;
}

async function runFieldTranslator() {
  const inp = document.getElementById('transInputBox');
  const out = document.getElementById('transResultBox');
  const text = inp ? inp.value.trim() : '';
  if (!text || !out) return;

  out.innerHTML = `<div class="alert-rule" style="margin-top:8px;">⏳ Translating <em>"${text}"</em>...</div>`;

  // 1. Check built-in 1,100+ word Field Encyclopedia first for exact museum match
  const localHit = lookupLocalDictionary(text);
  let translatedText = localHit ? localHit.target : '';
  let sourceNote = localHit ? `Matched in Field Encyclopedia (${typeof cleanCatTitle === 'function' ? cleanCatTitle(localHit.cat) : localHit.cat})` : '';

  // 2. Live Bilingual Translator (CORS-friendly GTX endpoint)
  if (!translatedText) {
    const [sl, tl] = transDir.split('|');
    try {
      const gUrl = 'https://' + 'translate.googleapis.' + `com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(gUrl);
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        translatedText = data[0].map(seg => seg[0]).join('');
        sourceNote = 'Live Bilingual Field Translator';
      }
    } catch (err) {
      translatedText = '';
    }
  }

  // 3. Offline word-by-word fallback if completely offline
  if (!translatedText) {
    const words = text.split(/\s+/);
    const mapped = words.map(w => {
      const hit = lookupLocalDictionary(w.replace(/[¿?¡!.,]/g, ''));
      return hit ? hit.target : w;
    });
    if (mapped.join(' ').toLowerCase() !== text.toLowerCase()) {
      translatedText = mapped.join(' ');
      sourceNote = 'Offline Word-by-Word Field Match';
    }
  }

  if (!translatedText) {
    out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">⚠️ Could not translate "${text}" right now—try searching individual words in the <strong>A–Z Index</strong>!</div>`;
    return;
  }

  const spanishPhrase = transDir === 'en|es' ? translatedText : text;
  const englishPhrase = transDir === 'en|es' ? text : translatedText;
  if (typeof addXP === 'function') addXP(2);

  out.innerHTML = `
    <div class="alert-success" style="margin-top:10px;">
      <div style="font-size:0.72rem; font-weight:700; text-transform:uppercase; opacity:0.8;">${sourceNote}</div>
      <div style="font-size:1.25rem; font-weight:700; color:#176564; margin:6px 0;">${translatedText}</div>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
        <button type="button" class="btn btn-alt" style="padding:5px 12px; font-size:0.78rem;" onclick="speak('${spanishPhrase.replace(/'/g, "\\'")}')">🔊 Hear Spanish</button>
        <button type="button" class="btn" style="padding:5px 12px; font-size:0.78rem;" onclick="saveTranslatedFlashcard('${spanishPhrase.replace(/'/g, "\\'")}', '${englishPhrase.replace(/'/g, "\\'")}')">+ Save to Flashcards</button>
      </div>
      <div id="transSaveConfirm" style="font-size:0.78rem; font-weight:700; margin-top:6px;"></div>
    </div>
  `;
}


function saveTranslatedFlashcard(es, en) {
  const cat = "🗣️ Everyday Phrases & Expressions";
  if (!VOCAB_CATEGORIES[cat]) VOCAB_CATEGORIES[cat] = [];
  VOCAB_CATEGORIES[cat].push({ es, en });

  const stored = JSON.parse(localStorage.getItem('expedicion_custom_vocab') || '{}');
  if (!stored[cat]) stored[cat] = [];
  stored[cat].push({ es, en });
  localStorage.setItem('expedicion_custom_vocab', JSON.stringify(stored));

  const msg = document.getElementById('transSaveConfirm');
  if (msg) msg.innerText = `✅ Saved "${es}" to Everyday Phrases & Expressions!`;
}
