const MISSED_DECK_KEY = 'expedicion_missed_specimens';
const REVIEW_DECK_NAME = "🩹 Field Review (Missed Specimens)";

function getMissedSpecimensMap() {
  return JSON.parse(localStorage.getItem(MISSED_DECK_KEY) || '{}');
}

function recordMissedSpecimen(item) {
  if (!item || !item.es || !item.en) return;
  const map = getMissedSpecimensMap();
  map[item.es] = { es: item.es, en: item.en, hint: item.hint || '', streak: 0 };
  localStorage.setItem(MISSED_DECK_KEY, JSON.stringify(map));
  syncMissedReviewCategory();
}

function recordMasteredCheck(esWord) {
  const map = getMissedSpecimensMap();
  if (!map[esWord]) return;
  map[esWord].streak = (map[esWord].streak || 0) + 1;
  if (map[esWord].streak >= 2) {
    delete map[esWord]; // Graduated after 2 correct answers!
  }
  localStorage.setItem(MISSED_DECK_KEY, JSON.stringify(map));
  syncMissedReviewCategory();
}

function syncMissedReviewCategory() {
  if (typeof VOCAB_CATEGORIES === 'undefined') return;
  const items = Object.values(getMissedSpecimensMap());
  if (items.length > 0) {
    VOCAB_CATEGORIES[REVIEW_DECK_NAME] = items.map(i => ({
      es: i.es,
      en: i.en,
      hint: `Missed specimen · Get right ${2 - (i.streak || 0)} more time(s) to graduate!`
    }));
  } else {
    delete VOCAB_CATEGORIES[REVIEW_DECK_NAME];
  }
}

// Run immediately on load so Field Review appears if missed words exist
syncMissedReviewCategory();

// Interactive Spanish Speech Recognition ("Say It Aloud")
function cleanSpeechText(str) {
  return (str || '')
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:()]/g, "")
    .replace(/^(el|la|los|las|un|una)\s+/i, "")
    .trim();
}

function checkPronunciation(targetEs, outputElId = 'speechCheckResult') {
  const out = document.getElementById(outputElId);
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRec) {
    if (out) {
      out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">🎙️ Voice check isn't supported in this browser—use <strong>🔊 Hear Word</strong> and repeat aloud!</div>`;
    }
    return;
  }

  if (out) {
    out.innerHTML = `<div class="alert-rule" style="margin-top:8px; margin-bottom:0;">🎙️ <strong>Listening...</strong> Say <em>"${targetEs}"</em> clearly in Spanish!</div>`;
  }

  const rec = new SpeechRec();
  rec.lang = 'es-MX';
  rec.interimResults = false;
  rec.maxAlternatives = 3;

  rec.onresult = (event) => {
    const transcripts = Array.from(event.results[0]).map(r => r.transcript);
    const targetClean = cleanSpeechText(targetEs.split('/')[0]);
    const matched = transcripts.some(t => {
      const heardClean = cleanSpeechText(t);
      return heardClean === targetClean || heardClean.includes(targetClean) || targetClean.includes(heardClean);
    });

    if (matched) {
      if (typeof addXP === 'function') addXP(5);
      if (out) {
        out.innerHTML = `<div class="alert-success" style="margin-top:8px;">✅ <strong>¡Excelente pronunciación! (+5 XP)</strong><br>Heard: <em>"${transcripts[0]}"</em></div>`;
      }
    } else {
      if (out) {
        out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">⚠️ Heard: <em>"${transcripts[0]}"</em> — Tap <strong>🔊 Hear Word</strong> to listen closely and try again!</div>`;
      }
    }
  };

  rec.onerror = () => {
    if (out) {
      out.innerHTML = `<div class="alert-warn" style="margin-top:8px;">🎙️ Could not hear clearly—check microphone permission and tap <strong>Say It Aloud</strong> again.</div>`;
    }
  };

  rec.start();
}
