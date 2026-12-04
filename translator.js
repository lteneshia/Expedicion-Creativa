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

  // 2. If full sentence or not in local index, query live bilingual translator API
  if (!translatedText) {
    try {
            const res = await fetch('https://translated.net' + encodeURIComponent(text) + '&langpair=' + transDir);

      const data = await res.json();
      if (data && data.responseData && data.responseData.translatedText) {
        translatedText = data.responseData.translatedText;
        sourceNote = 'Live Bilingual Field Translator';
      }
    } catch (err) {
      translatedText = '';
    }
  }

  if (!translatedText) {
    out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">⚠️ Could not connect to live translation right now—check your internet connection or search the <strong>A–Z Index</strong>!</div>`;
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
