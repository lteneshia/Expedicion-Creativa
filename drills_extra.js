// DRILL 5: SER VS. ESTAR LAB (DOCTOR vs. PLACE)
const SER_ESTAR_BANK = [
  { es: "El T-Rex ___ muy grande.", en: "The T-Rex is very big.", ans: "es", why: "Permanent size/description (Characteristic) → use SER (es)." },
  { es: "El fósil ___ debajo de la roca.", en: "The fossil is under the rock.", ans: "está", why: "Physical location/position → always use ESTAR (está)." },
  { es: "Mi tío ___ paleontólogo.", en: "My uncle is a paleontologist.", ans: "es", why: "Occupation / profession → always use SER (es)." },
  { es: "Nosotros ___ en el museo hoy.", en: "We are at the museum today.", ans: "estamos", why: "Where someone is located right now → use ESTAR (estamos)." },
  { es: "Hoy ___ lunes.", en: "Today is Monday.", ans: "es", why: "Days, dates, and clock time → always use SER (es)." },
  { es: "Los exploradores ___ muy emocionados.", en: "The explorers are very excited.", ans: "están", why: "Temporary emotion / feeling → always use ESTAR (están)." },
  { es: "El cielo ___ nublado hoy.", en: "The sky is cloudy today.", ans: "está", why: "Temporary weather condition → use ESTAR (está)." },
  { es: "La mochila ___ verde y dorada.", en: "The backpack is green and golden.", ans: "es", why: "Color / permanent trait → use SER (es)." },
  { es: "Yo ___ cansado después de excavar.", en: "I am tired after digging.", ans: "estoy", why: "Temporary physical state/feeling → use ESTAR (estoy)." },
  { es: "Tú ___ un estudiante inteligente.", en: "You are an intelligent student.", ans: "eres", why: "Personality / identity trait → use SER (eres)." }
];

let currentSerQ = null;

function startSerEstarLab() {
  currentSerQ = SER_ESTAR_BANK[Math.floor(Math.random() * SER_ESTAR_BANK.length)];
  const opts = ["es", "está", "eres", "estoy", "estamos", "están"];
  const distractors = opts.filter(o => o !== currentSerQ.ans).sort(() => Math.random() - 0.5).slice(0, 2);
  const choices = [currentSerQ.ans, ...distractors].sort(() => Math.random() - 0.5);

  document.getElementById('gameArea').innerHTML = `
    <div class="alert-rule">
      <strong style="color:#176564;">⚖️ Ser vs. Estar Quick Rule:</strong><br>
      • <strong>SER</strong> = Permanent traits, Identity, Jobs, Origin, Time/Days.<br>
      • <strong>ESTAR</strong> = Location (where something is) & Temporary Feelings/Conditions.
    </div>
    <p style="color:#5c635e; font-size:0.86rem; margin:4px 0;">"${currentSerQ.en}"</p>
    <div class="es-word" style="font-size:1.55rem; margin:10px 0;">${currentSerQ.es}</div>
    ${choices.map(c => `
      <div style="display:flex; gap:6px; align-items:center; margin:6px 0;">
        <button type="button" class="choice-btn" style="margin:0; flex:1;" onclick="checkSerEstar('${c}')">${c}</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:10px 12px; flex-shrink:0;" onclick="speak('${c}')">🔊</button>
      </div>`).join('')}
    <div style="margin-top:8px;">
      <button type="button" class="btn btn-alt" style="font-size:0.76rem;" onclick="startSerEstarLab()">⏭️ Skip Sentence</button>
    </div>
    <div id="serFeedback"></div>
  `;
}


function checkSerEstar(picked) {
  if (document.getElementById('nextSerBtn')) return;
  const isRight = picked === currentSerQ.ans;
  const full = currentSerQ.es.replace("___", currentSerQ.ans);
  if (isRight) {
    if (typeof addXP === 'function') addXP(6);
    if (typeof recordDrillWin === 'function') recordDrillWin();
  }
  speak(full);

  document.getElementById('serFeedback').innerHTML = `
    <div class="${isRight ? 'alert-success' : 'alert-warn'}">
      <strong>${isRight ? '✅ ¡Correcto! (+6 XP)' : `⚠️ Correct form: "${currentSerQ.ans}"`}</strong><br>
      <p style="margin:4px 0;"><strong>${full}</strong></p>
      <p style="margin:4px 0; font-size:0.82rem;">💡 ${currentSerQ.why}</p>
      <div style="text-align:center; margin-top:6px;">
        <button type="button" id="nextSerBtn" class="btn" onclick="startSerEstarLab()">Next Sentence ➡️</button>
      </div>
    </div>
  `;
}


// DRILL 6: VISUAL LOCATION & PREPOSITION MAPPER
const LOCATION_SCENES = [
  {
    en: "The fossil is UNDER the rock.",
    esPrefix: "El fósil está", esSuffix: "la roca.",
    ans: "debajo de",
    svg: `<rect x="60" y="22" width="100" height="36" rx="14" fill="#84764f"/><text x="110" y="45" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">ROCA</text><circle cx="110" cy="78" r="14" fill="#176564"/><text x="110" y="82" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">🦴</text>`
  },
  {
    en: "The fossil is ON TOP OF the table.",
    esPrefix: "El fósil está", esSuffix: "la mesa.",
    ans: "encima de",
    svg: `<circle cx="110" cy="26" r="14" fill="#176564"/><text x="110" y="30" text-anchor="middle" fill="#fff" font-size="9">🦴</text><rect x="55" y="44" width="110" height="14" rx="4" fill="#84764f"/><rect x="68" y="58" width="10" height="32" fill="#84764f"/><rect x="142" y="58" width="10" height="32" fill="#84764f"/>`
  },
  {
    en: "The fossil is INSIDE the box.",
    esPrefix: "El fósil está", esSuffix: "la caja.",
    ans: "dentro de",
    svg: `<rect x="65" y="25" width="90" height="62" rx="8" fill="none" stroke="#84764f" stroke-width="4"/><circle cx="110" cy="56" r="15" fill="#176564"/><text x="110" y="60" text-anchor="middle" fill="#fff" font-size="10">🦴</text>`
  },
  {
    en: "The fossil is NEXT TO the cactus.",
    esPrefix: "El fósil está", esSuffix: "el cactus.",
    ans: "al lado de",
    svg: `<rect x="62" y="26" width="16" height="60" rx="8" fill="#3b6e4c"/><circle cx="132" cy="64" r="15" fill="#176564"/><text x="132" y="68" text-anchor="middle" fill="#fff" font-size="10">🦴</text>`
  },
  {
    en: "The fossil is BETWEEN the two rocks.",
    esPrefix: "El fósil está", esSuffix: "las dos rocas.",
    ans: "entre",
    svg: `<rect x="24" y="36" width="48" height="44" rx="12" fill="#84764f"/><circle cx="110" cy="60" r="15" fill="#176564"/><text x="110" y="64" text-anchor="middle" fill="#fff" font-size="10">🦴</text><rect x="148" y="36" width="48" height="44" rx="12" fill="#84764f"/>`
  }
];

let currentLocQ = null;

function startLocationMapper() {
  currentLocQ = LOCATION_SCENES[Math.floor(Math.random() * LOCATION_SCENES.length)];
  const allPreps = ["debajo de", "encima de", "dentro de", "al lado de", "entre", "detrás de", "lejos de"];
  const distractors = allPreps.filter(p => p !== currentLocQ.ans).sort(() => Math.random() - 0.5).slice(0, 3);
  const choices = [currentLocQ.ans, ...distractors].sort(() => Math.random() - 0.5);

  document.getElementById('gameArea').innerHTML = `
    <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.74rem; font-weight:700;">🧭 Location Mapper · Prepositions</span>
    <p style="color:#5c635e; font-size:0.86rem; margin:8px 0 4px;">Look at the dig-site diagram: <strong>"${currentLocQ.en}"</strong></p>
    <div style="background:#faf8f3; border:1px solid rgba(166,138,86,0.4); border-radius:14px; padding:8px; margin:6px auto 10px; max-width:260px;">
      <svg viewBox="0 0 220 100" style="width:100%; height:95px;">${currentLocQ.svg}</svg>
    </div>
    <div style="font-size:1.15rem; font-weight:700; color:#176564; margin-bottom:10px;">
      ${currentLocQ.esPrefix} <span style="border-bottom:2px dashed #a68a56; padding:0 14px;">_____</span> ${currentLocQ.esSuffix}
    </div>
    ${choices.map(c => `
      <div style="display:flex; gap:6px; align-items:center; margin:6px 0;">
        <button type="button" class="choice-btn" style="margin:0; flex:1;" onclick="checkLocationMapper('${c}')">${c}</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:10px 12px; flex-shrink:0;" onclick="speak('${c}')">🔊</button>
      </div>`).join('')}
    <div style="margin-top:8px;">
      <button type="button" class="btn btn-alt" style="font-size:0.76rem;" onclick="startLocationMapper()">⏭️ Skip Diagram</button>
    </div>
    <div id="locFeedback" style="margin-top:10px;"></div>
  `;
}

function checkLocationMapper(picked) {
  if (document.getElementById('nextLocBtn')) return;
  const isRight = picked === currentLocQ.ans;
  const full = `${currentLocQ.esPrefix} ${currentLocQ.ans} ${currentLocQ.esSuffix}`.replace(/\bde el\b/g, "del");
  if (isRight) {
    if (typeof addXP === 'function') addXP(6);
    if (typeof recordDrillWin === 'function') recordDrillWin();
  }
  speak(full);

  document.getElementById('locFeedback').innerHTML = `
    <div class="${isRight ? 'alert-success' : 'alert-warn'}">
      <strong>${isRight ? '✅ Exact Spot! (+6 XP)' : `⚠️ Correct preposition: "${currentLocQ.ans}"`}</strong><br>
      <span><strong>${full}</strong></span>
      <div style="text-align:center; margin-top:6px;">
        <button type="button" id="nextLocBtn" class="btn" onclick="startLocationMapper()">Next Diagram ➡️</button>
      </div>
    </div>
  `;
}
