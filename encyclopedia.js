let encyViewMode = 'cat';
let encySearchTerm = '';
let encyLetterFilter = 'ALL';

function getAllEncyclopediaEntries() {
  const all = [];
  if (typeof VOCAB_CATEGORIES !== 'undefined') {
    Object.entries(VOCAB_CATEGORIES).forEach(([cat, list]) => {
      const label = typeof cleanCatTitle === 'function' ? cleanCatTitle(cat) : cat;
      list.forEach(item => {
        const cleanEs = item.es.replace(/^(El|La|Los|Las)\s+/i, '').trim();
        all.push({
          es: item.es,
          en: item.en,
          cat,
          catLabel: label,
          sortKey: cleanEs.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        });
      });
    });
  }
  return all.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
}

function initEncyclopedia() {
  const host = document.getElementById('encyclopedia');
  if (!host) return;
  const totalWords = getAllEncyclopediaEntries().length;

  host.innerHTML = `
    <div class="control-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
        <h2 style="margin:0; font-size:1.25rem; font-family:'Plus Jakarta Sans', sans-serif; font-weight:700; letter-spacing:-0.2px;">Field Encyclopedia</h2>
        <span style="background:#eef4ef; color:#3b6e4c; padding:3px 10px; border-radius:999px; font-size:0.72rem; font-weight:600;">
          ${totalWords} Entries
        </span>
      </div>
      <input id="encySearchInput" type="text" placeholder="Search Spanish or English..." value="${encySearchTerm}"
        oninput="encySearchTerm = this.value; renderEncyclopediaBody();" style="margin:0 0 8px; padding:9px 12px; font-size:0.86rem;" />
      <div style="display:flex; gap:6px; justify-content:center;">
        <button type="button" class="btn ${encyViewMode === 'cat' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0; padding:7px 10px; font-size:0.78rem;" onclick="encyViewMode='cat'; initEncyclopedia();">By Category</button>
        <button type="button" class="btn ${encyViewMode === 'az' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0; padding:7px 10px; font-size:0.78rem;" onclick="encyViewMode='az'; initEncyclopedia();">A–Z Index</button>
        <button type="button" class="btn ${encyViewMode === 'trans' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0; padding:7px 8px; font-size:0.76rem;" onclick="encyViewMode='trans'; initEncyclopedia();">🌐 Translator</button>

      </div>
    </div>
    <div id="encyBodyArea"></div>
  `;
  renderEncyclopediaBody();
}

function renderEncyclopediaBody() {
  const body = document.getElementById('encyBodyArea');
  if (!body) return;

  if (encyViewMode === 'trans') {
    body.innerHTML = `
      <div class="card" style="text-align:left; padding:16px 14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          <span id="transDirLabel" style="font-weight:700; color:#176564; font-size:0.9rem;">
            ${transDir === 'en|es' ? '🇺🇸 English → 🇪🇸 Spanish' : '🇪🇸 Spanish → 🇺🇸 English'}
          </span>
          <button type="button" class="btn btn-alt" style="margin:0; padding:5px 12px; font-size:0.76rem;" onclick="toggleTranslatorDirection()">⇄ Swap Languages</button>
        </div>
        <textarea id="transInputBox" rows="2" placeholder="Type any English word or sentence (e.g., Where is my friend?)"
          onkeydown="if(event.key==='Enter' && !event.shiftKey){ event.preventDefault(); runFieldTranslator(); }"
          style="width:100%; box-sizing:border-box; padding:10px 12px; border:1.5px solid #a68a56; border-radius:12px; font-family:'Plus Jakarta Sans', sans-serif; font-size:0.9rem; background:#faf8f3;"></textarea>
        <button type="button" class="btn" style="width:100%; margin-top:8px; padding:10px;" onclick="runFieldTranslator()">🌐 Translate Now</button>
        <div id="transResultBox"></div>
      </div>`;
    return;
  }

  const q = encySearchTerm.trim().toLowerCase();

  if (encyViewMode === 'cat') {
    const cats = Object.keys(VOCAB_CATEGORIES || {});
    const blocks = cats.map(cat => {
      const label = typeof cleanCatTitle === 'function' ? cleanCatTitle(cat) : cat;
      const iconSvg = typeof getCategorySVG === 'function' ? getCategorySVG(cat) : '';
      const filtered = VOCAB_CATEGORIES[cat].filter(w =>
        !q || w.es.toLowerCase().includes(q) || w.en.toLowerCase().includes(q) || label.toLowerCase().includes(q)
      );
      if (!filtered.length) return '';
      const sorted = [...filtered].sort((a, b) =>
        a.es.replace(/^(El|La|Los|Las)\s+/i, '').localeCompare(b.es.replace(/^(El|La|Los|Las)\s+/i, ''))
      );
      return `
        <details style="background:#ffffff; border:1px solid rgba(166,138,86,0.34); border-radius:12px; margin-top:7px; padding:10px 13px; text-align:left;" ${q ? 'open' : ''}>
          <summary style="font-family:'Plus Jakarta Sans', sans-serif; font-size:0.88rem; font-weight:600; color:#176564; cursor:pointer; display:flex; align-items:center; justify-content:space-between; list-style:none;">
            <span style="display:flex; align-items:center;">${iconSvg}<span>${label}</span></span>
            <span style="font-size:0.72rem; color:#84764f; font-weight:500;">${sorted.length}</span>
          </summary>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(210px, 1fr)); gap:5px; margin-top:9px; padding-top:8px; border-top:1px solid rgba(166,138,86,0.18);">
            ${sorted.map(w => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:5px 9px; background:#faf8f3; border-radius:8px; font-size:0.82rem; line-height:1.3;">
                <div><span style="font-weight:600; color:#176564;">${w.es}</span> <span style="color:#5c635e;">· ${w.en}</span></div>
                <button type="button" class="btn btn-alt" style="padding:2px 6px; margin:0; font-size:0.68rem; flex-shrink:0;" onclick="speak('${w.es.replace(/'/g, "\\'")}')">🔊</button>
              </div>`).join('')}
          </div>
        </details>`;
    }).join('');
    body.innerHTML = blocks || `<div class="card" style="font-size:0.86rem;">No entries match "${encySearchTerm}".</div>`;
    return;
  }

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');
  const entries = getAllEncyclopediaEntries().filter(e => {
    const matchesQuery = !q || e.es.toLowerCase().includes(q) || e.en.toLowerCase().includes(q);
    const matchesLetter = encyLetterFilter === 'ALL' || e.sortKey.startsWith(encyLetterFilter.toLowerCase());
    return matchesQuery && matchesLetter;
  });

  body.innerHTML = `
    <div class="control-card" style="padding:7px 8px; text-align:center;">
      <button type="button" class="btn ${encyLetterFilter === 'ALL' ? 'active-sub' : 'btn-alt'}" style="padding:2px 8px; margin:1.5px; font-size:0.68rem;" onclick="encyLetterFilter='ALL'; renderEncyclopediaBody();">All</button>
      ${letters.map(l => `<button type="button" class="btn ${encyLetterFilter === l ? 'active-sub' : 'btn-alt'}" style="padding:2px 6px; margin:1px; font-size:0.68rem;" onclick="encyLetterFilter='${l}'; renderEncyclopediaBody();">${l}</button>`).join('')}
    </div>
    <div style="background:#ffffff; border:1px solid rgba(166,138,86,0.34); border-radius:14px; padding:12px 14px; text-align:left;">
      <div style="font-size:0.75rem; color:#5c635e; margin-bottom:8px;">Showing <strong>${entries.length}</strong> alphabetical entries</div>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:5px; max-height:460px; overflow-y:auto;">
        ${entries.map(e => `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:6px 9px; background:#faf8f3; border-radius:8px; font-size:0.82rem; line-height:1.3;">
            <div>
              <span style="font-weight:600; color:#176564;">${e.es}</span> <span style="color:#232624;">· ${e.en}</span>
              <div style="font-size:0.66rem; color:#84764f;">${e.catLabel}</div>
            </div>
            <button type="button" class="btn btn-alt" style="padding:2px 6px; margin:0; font-size:0.68rem; flex-shrink:0;" onclick="speak('${e.es.replace(/'/g, "\\'")}')">🔊</button>
          </div>`).join('')}
      </div>
    </div>
  `;
}
