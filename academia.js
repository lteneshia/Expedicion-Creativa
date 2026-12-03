const SAVED_CUSTOM_WORDS = JSON.parse(localStorage.getItem('expedicion_custom_vocab') || '{}');
Object.keys(SAVED_CUSTOM_WORDS).forEach(cat => {
  if (!VOCAB_CATEGORIES[cat]) VOCAB_CATEGORIES[cat] = [];
  VOCAB_CATEGORIES[cat].push(...SAVED_CUSTOM_WORDS[cat]);
});

function initAcademia() {
  const acadDiv = document.getElementById('academia');
  if (!acadDiv) return;

  const verbList = typeof VERB_CHARTS !== 'undefined' ? VERB_CHARTS : [];

  acadDiv.innerHTML = `
    <div class="control-card">
      <h2 style="margin:0 0 8px; text-align:center;">📚 The Codex · Reference Guide</h2>
      <div style="display:flex; gap:6px; justify-content:center;">
        <button type="button" id="btnAcadAlpha" class="btn active-sub" style="flex:1; margin:0; padding:8px 6px; white-space:nowrap;" onclick="showAcadView('alpha')">🔤 ABC</button>
        <button type="button" id="btnAcadNum" class="btn btn-alt" style="flex:1; margin:0; padding:8px 6px; white-space:nowrap;" onclick="showAcadView('num')">🔢 123</button>
        <button type="button" id="btnAcadVerbs" class="btn btn-alt" style="flex:1; margin:0; padding:8px 6px; white-space:nowrap;" onclick="showAcadView('verbs')">📊 Verbs</button>
      </div>
    </div>

    <div id="acadChartsView"></div>

    <div id="acadVerbView" style="display:none; text-align:left;">
      ${verbList.length ? verbList.map(v => `
        <div class="card" style="text-align:left; margin-bottom:12px;">
          <h3 style="margin-top:0; color:#176564; font-family:'Cormorant Garamond', Georgia, serif; font-size:1.25rem;">${v.title}</h3>
          <p style="font-size:0.86rem; color:#484631; background:#fdf8ee; border-left:3px solid #a68a56; padding:8px 12px; border-radius:8px;">💡 ${v.rule}</p>
          <table style="width:100%; border-collapse:collapse; font-size:0.86rem;">
            ${v.rows.map(r => `
              <tr style="border-bottom:1px solid rgba(166,138,86,0.22);">
                <td style="padding:8px 6px; font-weight:700; color:#176564; width:40%;">
                  ${r[0]} <button type="button" class="btn btn-alt" style="padding:2px 7px; font-size:0.72rem;" onclick="speak('${r[0].replace(/'/g, "\\'")}')">🔊</button>
                </td>
                <td style="padding:8px 6px; color:#232624;">${r[1]}</td>
              </tr>`).join('')}
          </table>
        </div>`).join('') : '<div class="card">Verb charts are loading—please check that verbs_extra.js is uploaded.</div>'}
    </div>
  `;

  if (typeof chartTopic !== 'undefined') chartTopic = 'alpha';
  if (typeof renderChartsLab === 'function') renderChartsLab();
}

function showAcadView(view) {
  const chartsEl = document.getElementById('acadChartsView');
  const verbsEl = document.getElementById('acadVerbView');
  if (!chartsEl || !verbsEl) return;

  ['btnAcadAlpha', 'btnAcadNum', 'btnAcadVerbs'].forEach(id => {
    const b = document.getElementById(id);
    if (b) { b.classList.remove('active-sub'); b.classList.add('btn-alt'); }
  });

  if (view === 'verbs') {
    chartsEl.style.display = 'none';
    verbsEl.style.display = 'block';
    const vb = document.getElementById('btnAcadVerbs');
    if (vb) { vb.classList.add('active-sub'); vb.classList.remove('btn-alt'); }
  } else {
    verbsEl.style.display = 'none';
    chartsEl.style.display = 'block';
    if (typeof chartTopic !== 'undefined') chartTopic = view;
    const ab = document.getElementById(view === 'alpha' ? 'btnAcadAlpha' : 'btnAcadNum');
    if (ab) { ab.classList.add('active-sub'); ab.classList.remove('btn-alt'); }
    if (typeof renderChartsLab === 'function') renderChartsLab();
  }
}

function initDrills() {
  const drillsDiv = document.getElementById('drills');
  if (!drillsDiv) return;
  drillsDiv.innerHTML = `
    <div class="control-card">
      <h2 style="margin:0 0 8px; text-align:center;">🎯 Grammar Drills</h2>
      <div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center;">
        <button type="button" class="btn active-sub" onclick="runDrill(startBuilderGame)">🧩 Sentence Builder</button>
        <button type="button" class="btn btn-alt" onclick="runDrill(startConjugationTutor)">🎓 Conjugation Coach</button>
        <button type="button" class="btn btn-alt" onclick="runDrill(startGenderAndALab)">⚖️ El vs. La & "a"</button>
        <button type="button" class="btn btn-alt" onclick="runDrill(startPersonalALab)">👤 Personal "a"</button>
      </div>
    </div>
    <div id="drillStageBox" data-home-id="drillStageBox" class="card">Select a grammar drill above to start practicing!</div>
  `;
  runDrill(startBuilderGame);
}

function runDrill(fn) {
  if (typeof activateStageBox === 'function') {
    activateStageBox('drills', 'drillStageBox');
  }
  if (typeof fn === 'function') fn();
}
