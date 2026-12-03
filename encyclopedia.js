let encyViewMode = 'cat'; // 'cat' | 'az'
let encySearchTerm = '';
let encyLetterFilter = 'ALL';

function getAllEncyclopediaEntries() {
  const all = [];
  if (typeof VOCAB_CATEGORIES !== 'undefined') {
    Object.entries(VOCAB_CATEGORIES).forEach(([cat, list]) => {
      const tier = typeof getTierForCategory === 'function' ? getTierForCategory(cat) : 'learner';
      list.forEach(item => {
        const cleanEs = item.es.replace(/^(El|La|Los|Las)\s+/i, '').trim();
        all.push({
          es: item.es,
          en: item.en,
          cat,
          tier,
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
        <h2 style="margin:0; font-size:1.3rem;">📖 Field Encyclopedia</h2>
        <span style="background:#eef4ef; color:#3b6e4c; padding:3px 12px; border-radius:999px; font-size:0.75rem; font-weight:700;">
          ${totalWords} Indexed Entries
        </span>
      </div>
      <input id="encySearchInput" type="text" placeholder="🔍 Search any Spanish or English word..." value="${encySearchTerm}"
        oninput="encySearchTerm = this.value; renderEncyclopediaBody();" style="margin:0 0 8px;" />
      <div style="display:flex; gap:6px; justify-content:center;">
        <button type="button" class="btn ${encyViewMode === 'cat' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0;" onclick="encyViewMode='cat'; initEncyclopedia();">🗂️ By Category</button>
        <button type="button" class="btn ${encyViewMode === 'az' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0;" onclick="encyViewMode='az'; initEncyclopedia();">🔤 A–Z Index</button>
      </div>
    </div>
    <div id="encyBodyArea"></div>
  `;
  renderEncyclopediaBody();
}

function renderEncyclopediaBody() {
  const body = document.getElementById('encyBodyArea');
  if (!body) return;
  const q = encySearchTerm.trim().toLowerCase();

  if (encyViewMode === 'cat') {
    const cats = Object.keys(VOCAB_CATEGORIES || {});
    const blocks = cats.map(cat => {
      const filtered = VOCAB_CATEGORIES[cat].filter(w =>
        !q || w.es.toLowerCase().includes(q) || w.en.toLowerCase().includes(q) || cat.toLowerCase().includes(q)
      );
      if (!filtered.length) return '';
      const sorted = [...filtered].sort((a, b) =>
        a.es.replace(/^(El|La|Los|Las)\s+/i, '').localeCompare(b.es.replace(/^(El|La|Los|Las)\s+/i, ''))
      );
      return `
        <details class="card" style="text-align:left; margin-top:10px; padding:14px 16px;" ${q ? 'open' : ''}>
          <summary style="font-family:'Cormorant Garamond', Georgia, serif; font-size:1.18rem; font-weight:700; color:#176564; cursor:pointer;">
            ${cat} <span style="font-family:'Plus Jakarta Sans', sans-serif; font-size:0.74rem; color:#84764f; font-weight:600;">(${sorted.length})</span>
          </summary>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:6px; margin-top:10px;">
            ${sorted.map(w => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:6px 10px; background:#faf8f3; border:1px solid rgba(166,138,86,0.25); border-radius:10px; font-size:0.86rem;">
                <div><strong style="color:#176564;">${w.es}</strong><br><span style="color:#5c635e; font-size:0.8rem;">${w.en}</span></div>
                <button type="button" class="btn btn-alt" style="padding:3px 8px; margin:0; font-size:0.74rem; flex-shrink:0;" onclick="speak('${w.es.replace(/'/g, "\\'")}')">🔊</button>
              </div>`).join('')}
          </div>
        </details>`;
    }).join('');
    body.innerHTML = blocks || `<div class="card">No encyclopedia entries match "${encySearchTerm}".</div>`;
    return;
  }

  // A-Z Alphabetical Mode
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');
  const entries = getAllEncyclopediaEntries().filter(e => {
    const matchesQuery = !q || e.es.toLowerCase().includes(q) || e.en.toLowerCase().includes(q);
    const matchesLetter = encyLetterFilter === 'ALL' || e.sortKey.startsWith(encyLetterFilter.toLowerCase());
    return matchesQuery && matchesLetter;
  });

  body.innerHTML = `
    <div class="control-card" style="padding:8px 10px; text-align:center;">
      <button type="button" class="btn ${encyLetterFilter === 'ALL' ? 'active-sub' : 'btn-alt'}" style="padding:3px 9px; margin:2px; font-size:0.72rem;" onclick="encyLetterFilter='ALL'; renderEncyclopediaBody();">All</button>
      ${letters.map(l => `<button type="button" class="btn ${encyLetterFilter === l ? 'active-sub' : 'btn-alt'}" style="padding:3px 7px; margin:1.5px; font-size:0.72rem;" onclick="encyLetterFilter='${l}'; renderEncyclopediaBody();">${l}</button>`).join('')}
    </div>
    <div class="card" style="text-align:left; padding:14px 16px;">
      <div style="font-size:0.8rem; color:#5c635e; margin-bottom:8px;">Showing <strong>${entries.length}</strong> alphabetical entries:</div>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(230px, 1fr)); gap:6px; max-height:460px; overflow-y:auto;">
        ${entries.map(e => `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:7px 10px; background:#faf8f3; border:1px solid rgba(166,138,86,0.25); border-radius:10px; font-size:0.86rem;">
            <div>
              <strong style="color:#176564;">${e.es}</strong> — <span style="color:#232624;">${e.en}</span>
              <div style="font-size:0.68rem; color:#84764f;">${e.cat}</div>
            </div>
            <button type="button" class="btn btn-alt" style="padding:3px 8px; margin:0; font-size:0.74rem; flex-shrink:0;" onclick="speak('${e.es.replace(/'/g, "\\'")}')">🔊</button>
          </div>`).join('')}
      </div>
    </div>
  `;
}
