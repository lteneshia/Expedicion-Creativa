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
      <h2 style="margin:0 0 8px; text-align:center;">📚 The Codex</h2>
      <div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center;">
        <button class="btn active-sub" onclick="showAcadView('flashcards')">🃏 Flashcards</button>
        <button class="btn btn-alt" onclick="showAcadView('charts')">🔤 Alphabet & Numbers</button>
        <button class="btn btn-alt" onclick="showAcadView('verbs')">📊 Verb Guide</button>
        <button class="btn btn-alt" onclick="showAcadView('addword')">➕ Add Words</button>
      </div>
    </div>

    <div id="acadFlashView">
      <div class="control-card" style="padding:10px 14px;">
        <select id="acadCatSelect" class="choice-btn" style="margin:0;" onchange="changeAcadCat()">
          ${catNames.map(c => `<option value="${c}" ${c === acadCat ? 'selected' : ''}>${c} (${VOCAB_CATEGORIES[c].length} words)</option>`).join('')}
        </select>
      </div>

      <div id="acadCardBox" class="card" style="cursor:pointer;" onclick="flipAcadCard()"></div>

      <div style="text-align:center; margin-top:10px;">
        <button class="btn btn-alt" onclick="moveAcadCard(-1)">⬅️ Prev</button>
        <button class="btn btn-alt" onclick="flipAcadCard()">🔄 Flip Card</button>
        <button class="btn" onclick="moveAcadCard(1)">Next ➡️</button>
      </div>

      <details class="control-card" style="margin-top:14px; text-align:left;" open>
        <summary style="font-weight:700; color:#176564; cursor:pointer; font-size:0.9rem;">📋 Category Specimen Index</summary>
        <div id="acadFullList" style="margin-top:8px; max-height:210px; overflow-y:auto;"></div>
      </details>
    </div>

    <div id="acadChartsView" style="display:none;"></div>

    <div id="acadVerbView" style="display:none; text-align:left;">
      ${VERB_CHARTS.map(v => `
        <div class="card" style="text-align:left; margin-bottom:12px;">
          <h3 style="margin-top:0; color:#176564; font-family:'Cormorant Garamond', Georgia, serif; font-size:1.25rem;">${v.title}</h3>
          <p style="font-size:0.88rem; color:#484631; background:#fdf8ee; border-left:3px solid #a68a56; padding:8px 12px; border-radius:8px;">💡 ${v.rule}</p>
          <table style="width:100%; border-collapse:collapse; font-size:0.88rem;">
            ${v.rows.map(r => `
              <tr style="border-bottom:1px solid rgba(166,138,86,0.22);">
                <td style="padding:8px 6px; font-weight:700; color:#176564; width:40%;">
                  ${r.at(0)} <button class="btn btn-alt" style="padding:2px 7px; font-size:0.72rem;" onclick="speak('${r.at(0).replace(/'/g, "\\'")}')">🔊</button>
                </td>
                <td style="padding:8px 6px; color:#232624;">${r.at(1)}</td>
              </tr>`).join('')}
          </table>
        </div>`).join('')}
    </div>

    <div id="acadAddView" style="display:none; text-align:left;">
      <div class="card" style="text-align:left;">
        <h3 style="margin-top:0; color:#176564;">➕ Add New Codex Specimen</h3>
        <select id="newWordCat" class="choice-btn">
          ${catNames.map(c => `<option value="${c}">${c}</option>`).join('')}
          <option value="NEW">✨ Create a Brand New Category...</option>
        </select>
        <input id="customCatName" type="text" class="choice-btn" placeholder="New category name (optional, e.g., 🎶 Music)" />
        <input id="newEsWord" type="text" class="choice-btn" placeholder="Spanish Word (e.g., La guitarra)" />
        <input id="newEnWord" type="text" class="choice-btn" placeholder="English Meaning (e.g., The guitar)" />
        <div style="text-align:center; margin-top:8px;">
          <button class="btn" onclick="saveNewCustomWord()">💾 Save to Codex</button>
        </div>
        <div id="addWordMsg" style="margin-top:8px; font-weight:bold; color:#3b6e4c; text-align:center;"></div>
      </div>
    </div>
  `;
  renderAcadFlashcard();
}
