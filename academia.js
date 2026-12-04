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
           <div style="display:flex; gap:5px; justify-content:center;">
        <button type="button" id="btnAcadAlpha" class="btn active-sub" style="flex:1; margin:0; padding:8px 4px; font-size:0.75rem; white-space:nowrap;" onclick="showAcadView('alpha')">🔤 ABC</button>
        <button type="button" id="btnAcadNum" class="btn btn-alt" style="flex:1; margin:0; padding:8px 4px; font-size:0.75rem; white-space:nowrap;" onclick="showAcadView('num')">🔢 123</button>
        <button type="button" id="btnAcadCal" class="btn btn-alt" style="flex:1; margin:0; padding:8px 4px; font-size:0.75rem; white-space:nowrap;" onclick="showAcadView('days')">📅 Calendar</button>
        <button type="button" id="btnAcadVerbs" class="btn btn-alt" style="flex:1; margin:0; padding:8px 4px; font-size:0.75rem; white-space:nowrap;" onclick="showAcadView('verbs')">📊 Verbs</button>
      </div>

    </div>

    <div id="acadChartsView"></div>

    <div id="acadVerbView" style="display:none; text-align:left;">
      <p style="text-align:center; font-size:0.82rem; color:#5c635e; margin:4px 0 10px;">
        Tap any exhibit plate below to open its full conjugation guide:
      </p>
           <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px;">

        ${verbList.length ? verbList.map((v, idx) => {
          const shortTitle = v.title.replace(/^\d+\.\s*/, '').split('(')[0].trim();
          const subTag = (v.title.match(/\(([^)]+)\)/) || ['', 'Grammar Guide'])[1];
          const shortSummary = v.rule.length > 68 ? v.rule.slice(0, 65).trim() + '...' : v.rule;
          return `
            <div class="card" onclick="openVerbModal(${idx})"
              style="margin-top:0; padding:14px 12px; text-align:left; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; transition:transform 0.15s ease;">
              <div>
                <span style="display:inline-block; background:#eef4ef; color:#3b6e4c; padding:2px 8px; border-radius:999px; font-size:0.66rem; font-weight:700; margin-bottom:5px;">
                  Plate ${idx + 1} · ${subTag}
                </span>
                <div style="font-family:'Cormorant Garamond', Georgia, serif; font-size:1.12rem; font-weight:700; color:#176564; line-height:1.2; margin-bottom:5px;">
                  ${shortTitle}
                </div>
                <p style="font-size:0.76rem; color:#5c635e; line-height:1.35; margin:0;">
                  ${shortSummary}
                </p>
              </div>
              <div style="margin-top:8px; font-size:0.72rem; font-weight:700; color:#84764f;">
                Open Guide →
              </div>
            </div>`;
        }).join('') : '<div class="card">Verb charts are loading—please check that verbs_extra.js is uploaded.</div>'}
      </div>
    </div>

    <!-- Smithsonian Modal Pop-Up for Verb Teachings -->
    <div id="verbModalOverlay" onclick="if(event.target===this) closeVerbModal()"
      style="display:none; position:fixed; inset:0; background:rgba(24,27,25,0.72); backdrop-filter:blur(4px); z-index:2000; align-items:center; justify-content:center; padding:16px;">
      <div id="verbModalBox" class="card"
        style="width:100%; max-width:540px; max-height:82vh; overflow-y:auto; margin:0; text-align:left; padding:20px 18px; border-top:4px solid #a68a56; box-shadow:0 20px 50px rgba(0,0,0,0.55);">
      </div>
    </div>
  `;

  if (typeof chartTopic !== 'undefined') chartTopic = 'alpha';
  if (typeof renderChartsLab === 'function') renderChartsLab();
}

function openVerbModal(idx) {
  const v = (typeof VERB_CHARTS !== 'undefined') ? VERB_CHARTS[idx] : null;
  const overlay = document.getElementById('verbModalOverlay');
  const box = document.getElementById('verbModalBox');
  if (!v || !overlay || !box) return;

  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">
      <h3 style="margin:0; color:#176564; font-family:'Cormorant Garamond', Georgia, serif; font-size:1.35rem; line-height:1.2;">
        ${v.title}
      </h3>
      <button type="button" class="btn btn-alt" style="margin:0; padding:4px 10px; font-size:0.78rem; flex-shrink:0;" onclick="closeVerbModal()">✕ Close</button>
    </div>
    <p class="alert-rule" style="margin:8px 0 10px; font-size:0.84rem;">
      💡 ${v.rule}
    </p>
    <div id="verbSpeechResult"></div>
    <table style="width:100%; border-collapse:collapse; font-size:0.86rem;">
      ${v.rows.map(r => `
        <tr style="border-bottom:1px solid rgba(166,138,86,0.22);">
          <td style="padding:8px 4px; font-weight:700; color:#176564; width:50%;">
            <div>${r[0]}</div>
            <div style="margin-top:3px;">
              <button type="button" class="btn btn-alt" style="padding:2px 7px; font-size:0.7rem; margin:0;" onclick="speak('${r[0].replace(/'/g, "\\'")}')">🔊</button>
              <button type="button" class="btn btn-alt" style="padding:2px 7px; font-size:0.7rem; margin:0 0 0 2px;" onclick="if(typeof checkPronunciation==='function') checkPronunciation('${r[0].replace(/'/g, "\\'")}', 'verbSpeechResult')">🎙️</button>
            </div>
          </td>
          <td style="padding:8px 6px; color:#232624;">${r[1]}</td>
        </tr>`).join('')}
    </table>
  `;
  overlay.style.display = 'flex';
}


function closeVerbModal() {
  const overlay = document.getElementById('verbModalOverlay');
  if (overlay) overlay.style.display = 'none';
}

function showAcadView(view) {
  const chartsEl = document.getElementById('acadChartsView');
  const verbsEl = document.getElementById('acadVerbView');
  if (!chartsEl || !verbsEl) return;

  ['btnAcadAlpha', 'btnAcadNum', 'btnAcadCal', 'btnAcadVerbs'].forEach(id => {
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
    const activeId = view === 'alpha'
      ? 'btnAcadAlpha'
      : view === 'num'
        ? 'btnAcadNum'
        : 'btnAcadCal';
    const ab = document.getElementById(activeId);
    if (ab) { ab.classList.add('active-sub'); ab.classList.remove('btn-alt'); }
    if (typeof renderChartsLab === 'function') renderChartsLab();
  }
}


function initDrills() {
  const drillsDiv = document.getElementById('drills');
  if (!drillsDiv) return;
  drillsDiv.innerHTML = `
    <div class="control-card" style="padding:12px 12px;">
      <h2 style="margin:0 0 8px; text-align:center; font-size:1.22rem;">🎯 Grammar Drills</h2>
      <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:5px;">
        <button type="button" class="btn active-sub" style="margin:0; padding:7px 6px; font-size:0.74rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" onclick="runDrill(startBuilderGame)">🧩 Sentence Builder</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:7px 6px; font-size:0.74rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" onclick="runDrill(startConjugationTutor)">🎓 Verb Coach</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:7px 6px; font-size:0.74rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" onclick="runDrill(startGenderAndALab)">⚖️ El vs. La & "a"</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:7px 6px; font-size:0.74rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" onclick="runDrill(startPersonalALab)">👤 Personal "a"</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:7px 6px; font-size:0.74rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" onclick="runDrill(startSerEstarLab)">🏛️ Ser vs. Estar</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:7px 6px; font-size:0.74rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" onclick="runDrill(startLocationMapper)">🧭 Locations</button>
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
