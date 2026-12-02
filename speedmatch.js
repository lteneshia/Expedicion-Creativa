let matchSelectedEs = null;
let matchSolved = 0;

function startSpeedMatch() {
  matchSelectedEs = null;
  matchSolved = 0;
  const lvl = LEVELS.at(lvlIdx);
  const sample = [...lvl.words].sort(() => Math.random() - 0.5).slice(0, 5);
  const leftCol = [...sample].sort(() => Math.random() - 0.5);
  const rightCol = [...sample].sort(() => Math.random() - 0.5);

  document.getElementById('gameArea').innerHTML = `
    <p><strong>⚡ Speed Match — ${lvl.title}</strong></p>
    <p style="font-size:0.85rem; color:#475569;">Tap a Spanish word on the left (you'll hear it spoken!), then tap its English match on the right:</p>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:10px;">
      <div>
        ${leftCol.map(w => `<button class="choice-btn match-es" data-en="${w.en.replace(/"/g, '&quot;')}" onclick="pickMatchEs(this, '${w.es.replace(/'/g, "\\'")}')">🔊 ${w.es}</button>`).join('')}
      </div>
      <div>
        ${rightCol.map(w => `<button class="choice-btn match-en" data-en="${w.en.replace(/"/g, '&quot;')}" onclick="pickMatchEn(this)">${w.en}</button>`).join('')}
      </div>
    </div>
    <div id="matchMsg" style="margin-top:10px; font-weight:bold;"></div>
  `;
}

function pickMatchEs(btn, esText) {
  speak(esText);
  document.querySelectorAll('.match-es').forEach(b => b.style.borderColor = '#94a3b8');
  btn.style.borderColor = '#2563eb';
  btn.style.background = '#eff6ff';
  matchSelectedEs = btn;
}

function pickMatchEn(btn) {
  const msg = document.getElementById('matchMsg');
  if (!matchSelectedEs) { msg.innerText = "👈 First tap a Spanish word on the left!"; return; }

  if (matchSelectedEs.dataset.en === btn.dataset.en) {
    matchSelectedEs.disabled = true; btn.disabled = true;
    matchSelectedEs.style.background = '#dcfce7'; btn.style.background = '#dcfce7';
    matchSelectedEs.style.opacity = '0.5'; btn.style.opacity = '0.5';
    matchSelectedEs = null;
    matchSolved++;
    if (typeof addXP === 'function') addXP(3);
    if (matchSolved === 5 && typeof updateGameStreak === 'function') {
      updateGameStreak(true);
    }
    msg.style.color = '#15803d';
    msg.innerHTML = matchSolved === 5
      ? `🎉 Round Complete! <button class="btn" onclick="startEndlessSpeedMatch()">🔄 Next 5 Words</button>`
      : `✅ Match! (${matchSolved}/5)`;
  } else {
    msg.style.color = '#dc2626';
    msg.innerText = "❌ Not a match—listen again and try another pair!";
  }
}
