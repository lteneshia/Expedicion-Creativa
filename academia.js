const SAVED_CUSTOM_WORDS = JSON.parse(localStorage.getItem('expedicion_custom_vocab') || '{}');
Object.keys(SAVED_CUSTOM_WORDS).forEach(cat => {
  if (!VOCAB_CATEGORIES[cat]) VOCAB_CATEGORIES[cat] = [];
  VOCAB_CATEGORIES[cat].push(...SAVED_CUSTOM_WORDS[cat]);
});

let acadCat = Object.keys(VOCAB_CATEGORIES).at(0);
let acadCardIdx = 0;
let acadFlipped = false;

function initAcademia() {
  const catNames = Object.keys(VOCAB_CATEGORIES);
  const acadDiv = document.getElementById('academia');
  if (!acadDiv) return;

  acadDiv.innerHTML = `
    <div class="control-card">
      <h2 style="margin:0 0 8px; text-align:center;">📚 Academia de Español</h2>
      <div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center;">
        <button class="btn active-sub" onclick="showAcadView('flashcards')">🃏 Flashcards</button>
        <button class="btn btn-alt" onclick="showAcadView('charts')">🔤 Alphabet & Numbers</button>
        <button class="btn btn-alt" onclick="showAcadView('verbs')">📊 Verb Guide</button>
        <button class="btn btn-alt" onclick="showAcadView('practice')">🎯 Grammar Drills</button>
        <button class="btn btn-alt" onclick="showAcadView('addword')">➕ Add Words</button>
      </div>
    </div>


    <div id="acadFlashView">
      <select id="acadCatSelect" class="choice-btn" onchange="changeAcadCat()">
        ${catNames.map(c => `<option value="${c}" ${c === acadCat ? 'selected' : ''}>${c} (${VOCAB_CATEGORIES[c].length} words)</option>`).join('')}
      </select>
      <div id="acadCardBox" class="card" style="cursor:pointer;" onclick="flipAcadCard()"></div>
      <div style="text-align:center; margin-top:8px;">
        <button class="btn btn-alt" onclick="moveAcadCard(-1)">⬅️ Prev</button>
        <button class="btn btn-alt" onclick="flipAcadCard()">🔄 Flip Card</button>
        <button class="btn" onclick="moveAcadCard(1)">Next ➡️</button>
      </div>
      <div id="acadFullList" class="card" style="text-align:left; max-height:220px; overflow-y:auto;"></div>
    </div>
    <div id="acadChartsView" style="display:none;"></div>


    <div id="acadVerbView" style="display:none; text-align:left;">
      ${VERB_CHARTS.map(v => `
        <div class="card" style="text-align:left; margin-bottom:14px;">
          <h3 style="margin-top:0; color:#1b4332;">${v.title}</h3>
          <p style="font-size:0.9rem; color:#475569; background:#e2e8f0; padding:8px; border-radius:6px;">💡 ${v.rule}</p>
          <table style="width:100%; border-collapse:collapse; font-size:0.92rem;">
            ${v.rows.map(r => `
              <tr style="border-bottom:1px solid #cbd5e1;">
                <td style="padding:8px 6px; font-weight:bold; color:#1b4332; width:38%;">
                  ${r.at(0)} <button class="btn btn-alt" style="padding:2px 6px; font-size:0.75rem;" onclick="speak('${r.at(0).replace(/'/g, "\\'")}')">🔊</button>
                </td>
                <td style="padding:8px 6px; color:#334155;">${r.at(1)}</td>
              </tr>`).join('')}
          </table>
        </div>`).join('')}
    </div>

    <div id="acadPracticeView" style="display:none;">
      <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-bottom:10px;">
        <button class="btn" onclick="runAcadDrill(startBuilderGame)">🧩 Sentence Builder</button>
        <button class="btn" onclick="runAcadDrill(startConjugationTutor)">🎓 Conjugation Coach</button>
        <button class="btn" onclick="runAcadDrill(startGenderAndALab)">⚖️ El vs. La & "a"</button>
        <button class="btn" onclick="runAcadDrill(startPersonalALab)">👤 Personal "a"</button>
      </div>
      <div id="acadPracticeBox" class="card">Pick a grammar drill above to start practicing!</div>
    </div>

    <div id="acadAddView" style="display:none; text-align:left;">
      <div class="card" style="text-align:left;">
        <h3 style="margin-top:0;">➕ Add New Spanish & English Words</h3>
        <select id="newWordCat" class="choice-btn">
          ${catNames.map(c => `<option value="${c}">${c}</option>`).join('')}
          <option value="NEW">✨ Create a Brand New Category...</option>
        </select>
        <input id="customCatName" type="text" class="choice-btn" placeholder="New category name (optional, e.g., 🎶 Music)" />
        <input id="newEsWord" type="text" class="choice-btn" placeholder="Spanish Word (e.g., La guitarra)" />
        <input id="newEnWord" type="text" class="choice-btn" placeholder="English Meaning (e.g., The guitar)" />
        <button class="btn" onclick="saveNewCustomWord()">💾 Save Word to Flashcards</button>
        <div id="addWordMsg" style="margin-top:8px; font-weight:bold; color:#15803d;"></div>
      </div>
    </div>
  `;
  renderAcadFlashcard();
}

function showAcadView(view) {
  ['acadFlashView', 'acadChartsView', 'acadVerbView', 'acadPracticeView', 'acadAddView'].forEach(id => {
    document.getElementById(id).style.display = 'none';
  });
  const map = { flashcards: 'acadFlashView', charts: 'acadChartsView', verbs: 'acadVerbView', practice: 'acadPracticeView', addword: 'acadAddView' };
  document.getElementById(map[view]).style.display = 'block';
  if (view === 'charts' && typeof renderChartsLab === 'function') renderChartsLab();
}


function runAcadDrill(fn) {
  const labArea = document.querySelector('#lab #gameArea') || document.getElementById('tempLabHolder');
  const acadBox = document.getElementById('acadPracticeBox') || document.querySelector('#acadPracticeView #gameArea');
  if (labArea) labArea.id = 'tempLabHolder';
  if (acadBox) acadBox.id = 'gameArea';
  fn();
}




function saveNewCustomWord() {
  let cat = document.getElementById('newWordCat').value;
  const customCat = document.getElementById('customCatName').value.trim();
  const es = document.getElementById('newEsWord').value.trim();
  const en = document.getElementById('newEnWord').value.trim();
  if (!es || !en) return;
  if (cat === 'NEW' && customCat) cat = customCat;
  if (!VOCAB_CATEGORIES[cat]) VOCAB_CATEGORIES[cat] = [];
  VOCAB_CATEGORIES[cat].push({ es, en });
  const stored = JSON.parse(localStorage.getItem('expedicion_custom_vocab') || '{}');
  if (!stored[cat]) stored[cat] = [];
  stored[cat].push({ es, en });
  localStorage.setItem('expedicion_custom_vocab', JSON.stringify(stored));
  acadCat = cat;
  acadCardIdx = VOCAB_CATEGORIES[cat].length - 1;
  initAcademia();
  showAcadView('addword');
  document.getElementById('addWordMsg').innerText = `✅ Added "${es} (${en})" to ${cat}!`;
}

function changeAcadCat() { acadCat = document.getElementById('acadCatSelect').value; acadCardIdx = 0; acadFlipped = false; renderAcadFlashcard(); }
function flipAcadCard() { acadFlipped = !acadFlipped; renderAcadFlashcard(); }
function moveAcadCard(dir) {
  const list = VOCAB_CATEGORIES[acadCat];
  acadCardIdx = (acadCardIdx + dir + list.length) % list.length;
  acadFlipped = false;
  if (typeof addXP === 'function') addXP(2);
  renderAcadFlashcard();
}

function renderAcadFlashcard() {
  const list = VOCAB_CATEGORIES[acadCat];
  const item = list.at(acadCardIdx);
  document.getElementById('acadCardBox').innerHTML = `
    <p style="color:#64748b; margin:0;">Flashcard ${acadCardIdx + 1} of ${list.length} (Tap card to flip)</p>
    <div class="es-word">${acadFlipped ? item.en : item.es}</div>
    <p style="color:#475569;">${acadFlipped ? 'English Meaning' : 'Spanish Term'}</p>
    <button class="btn btn-alt" onclick="event.stopPropagation(); speak('${item.es.replace(/'/g, "\\'")}')">🔊 Hear Spanish</button>
  `;
  document.getElementById('acadFullList').innerHTML = `
    <strong>📋 Complete ${acadCat} Word List:</strong>
    <div style="margin-top:8px; display:grid; grid-template-columns:1fr 1fr; gap:6px;">
      ${list.map(w => `<div style="padding:4px; border-bottom:1px solid #e2e8f0;"><strong>${w.es}</strong> — ${w.en}</div>`).join('')}
    </div>
  `;
}
