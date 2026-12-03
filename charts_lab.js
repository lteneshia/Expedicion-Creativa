const ALPHA_CHART = [
  { key: "A", ans: "a", hint: "ah (Árbol)" }, { key: "B", ans: "be", hint: "beh (Barco)" },
  { key: "C", ans: "ce", hint: "seh (Casa)" }, { key: "CH", ans: "che", hint: "cheh (Chocolate)" },
  { key: "D", ans: "de", hint: "deh (Dinosaurio)" }, { key: "E", ans: "e", hint: "eh (Elefante)" },
  { key: "F", ans: "efe", hint: "eh-feh (Fósil)" }, { key: "G", ans: "ge", hint: "heh (Gato)" },
  { key: "H", ans: "hache", hint: "ah-cheh — silent! (Hola)" }, { key: "I", ans: "i", hint: "ee (Iguana)" },
  { key: "J", ans: "jota", hint: "hoh-tah (Jurásico)" }, { key: "K", ans: "ka", hint: "kah (Kilómetro)" },
  { key: "L", ans: "ele", hint: "eh-leh (Lápiz)" }, { key: "LL", ans: "elle", hint: "eh-yeh (Llave)" },
  { key: "M", ans: "eme", hint: "eh-meh (Montaña)" }, { key: "N", ans: "ene", hint: "eh-neh (Nube)" },
  { key: "Ñ", ans: "eñe", hint: "eh-nyeh (Niño)" }, { key: "O", ans: "o", hint: "oh (Oso)" },
  { key: "P", ans: "pe", hint: "peh (Paleontólogo)" }, { key: "Q", ans: "cu", hint: "koo (Queso)" },
  { key: "R", ans: "ere", hint: "eh-reh (Roca)" }, { key: "RR", ans: "doble erre", hint: "rolled R (Tierra)" },
  { key: "S", ans: "ese", hint: "eh-seh (Sol)" }, { key: "T", ans: "te", hint: "teh (Tigre)" },
  { key: "U", ans: "u", hint: "oo (Universo)" }, { key: "V", ans: "uve", hint: "oo-beh (Volcán)" },
  { key: "W", ans: "uve doble", hint: "oo-beh doh-bleh" }, { key: "X", ans: "equis", hint: "eh-kees (Explorar)" },
  { key: "Y", ans: "ye", hint: "yeh (Yo)" }, { key: "Z", ans: "zeta", hint: "seh-tah (Zorro)" }
];

const NUM_CHART = [
  { key: "0", ans: "cero", hint: "0" }, { key: "1", ans: "uno", hint: "1" },
  { key: "2", ans: "dos", hint: "2" }, { key: "3", ans: "tres", hint: "3" },
  { key: "4", ans: "cuatro", hint: "4" }, { key: "5", ans: "cinco", hint: "5" },
  { key: "6", ans: "seis", hint: "6" }, { key: "7", ans: "siete", hint: "7" },
  { key: "8", ans: "ocho", hint: "8" }, { key: "9", ans: "nueve", hint: "9" },
  { key: "10", ans: "diez", hint: "10" }, { key: "11", ans: "once", hint: "11" },
  { key: "12", ans: "doce", hint: "12" }, { key: "13", ans: "trece", hint: "13" },
  { key: "14", ans: "catorce", hint: "14" }, { key: "15", ans: "quince", hint: "15" },
  { key: "16", ans: "dieciséis", hint: "16" }, { key: "17", ans: "diecisiete", hint: "17" },
  { key: "18", ans: "dieciocho", hint: "18" }, { key: "19", ans: "diecinueve", hint: "19" },
  { key: "20", ans: "veinte", hint: "20" }, { key: "21", ans: "veintiuno", hint: "21 (one word!)" },
  { key: "25", ans: "veinticinco", hint: "25" }, { key: "30", ans: "treinta", hint: "30" },
  { key: "35", ans: "treinta y cinco", hint: "35 (30 + y + 5)" }, { key: "40", ans: "cuarenta", hint: "40" },
  { key: "50", ans: "cincuenta", hint: "50" }, { key: "60", ans: "sesenta", hint: "60" },
  { key: "70", ans: "setenta", hint: "70" }, { key: "80", ans: "ochenta", hint: "80" },
  { key: "90", ans: "noventa", hint: "90" }, { key: "100", ans: "cien", hint: "100" },
  { key: "500", ans: "quinientos", hint: "500" }, { key: "1,000", ans: "mil", hint: "One thousand" },
  { key: "1,000,000", ans: "un millón", hint: "One million" }, { key: "Dozen (12)", ans: "una docena", hint: "12 items" },
  { key: "Century (100y)", ans: "un siglo", hint: "100 years" }, { key: "Millennium (1000y)", ans: "un milenio", hint: "1,000 years" }
];

let chartTopic = 'alpha';
let chartDifficulty = 'study';
let hiddenIndices = new Set();

function renderChartsLab() {
  const box = document.getElementById('acadChartsView');
  if (!box) return;
  const data = chartTopic === 'alpha' ? ALPHA_CHART : NUM_CHART;

  hiddenIndices.clear();
  if (chartDifficulty === 'some') {
    data.forEach((_, i) => { if (Math.random() < 0.45) hiddenIndices.add(i); });
  } else if (chartDifficulty === 'empty') {
    data.forEach((_, i) => hiddenIndices.add(i));
  }

  box.innerHTML = `
    <div class="card" style="padding:16px 14px;">
      <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-bottom:10px;">
        <button class="btn ${chartDifficulty === 'study' ? 'active-sub' : 'btn-alt'}" onclick="chartDifficulty='study'; renderChartsLab()">👀 Study</button>
        <button class="btn ${chartDifficulty === 'some' ? 'active-sub' : 'btn-alt'}" onclick="chartDifficulty='some'; renderChartsLab()">🧩 Practice</button>
        <button class="btn ${chartDifficulty === 'empty' ? 'active-sub' : 'btn-alt'}" onclick="chartDifficulty='empty'; renderChartsLab()">🏆 Fluency</button>
      </div>
      <p style="font-size:0.84rem; color:#5c635e; margin:0 0 12px;">
        ${chartDifficulty === 'study' ? 'Tap 🔊 on any tile to hear its Spanish pronunciation!' : 'Type the Spanish spelling for the hidden tiles (accents optional!), then tap Check Answers:'}
      </p>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(130px, 1fr)); gap:8px; text-align:left;">
        ${data.map((item, i) => {
          const isHidden = hiddenIndices.has(i);
          return `
            <div id="cell_${i}" style="padding:8px 10px; border:1px solid rgba(166,138,86,0.35); border-radius:12px; background:#faf8f3;">
              <div style="font-weight:700; color:#176564; font-size:1.05rem;">${item.key}</div>
              ${isHidden ? `
                <input id="inp_${i}" type="text" placeholder="Type Spanish..." style="width:100%; box-sizing:border-box; margin-top:4px; padding:5px 8px; border:1px solid #a68a56; border-radius:8px; font-size:0.86rem;" />
                <div id="res_${i}" style="font-size:0.78rem; margin-top:4px; font-weight:700;"></div>
              ` : `
                <div style="font-size:0.94rem; font-weight:600; color:#232624; margin-top:2px;">${item.ans}
                  <button class="btn btn-alt" style="padding:2px 6px; font-size:0.72rem; margin:0 0 0 4px;" onclick="speak('${item.ans.replace(/'/g, "\\'")}')">🔊</button>
                </div>
                <div style="font-size:0.74rem; color:#6b706c;">${item.hint}</div>
              `}
            </div>`;
        }).join('')}
      </div>
      ${chartDifficulty !== 'study' ? `<div style="margin-top:14px;"><button class="btn" onclick="gradeChartInputs()">✅ Check Answers</button></div>` : ''}
      <div id="chartSummary" style="margin-top:10px; font-weight:700; color:#176564;"></div>
    </div>
  `;
}

function normalizeEs(str) {
  return str.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function gradeChartInputs() {
  const data = chartTopic === 'alpha' ? ALPHA_CHART : NUM_CHART;
  let right = 0, total = hiddenIndices.size;

  hiddenIndices.forEach(i => {
    const item = data.at(i);
    const val = normalizeEs(document.getElementById(`inp_${i}`).value);
    const target = normalizeEs(item.ans);
    const resEl = document.getElementById(`res_${i}`);
    const cellEl = document.getElementById(`cell_${i}`);

    if (val === target) {
      right++;
      cellEl.style.background = '#eef4ef';
      cellEl.style.borderColor = '#3b6e4c';
      resEl.style.color = '#3b6e4c';
      resEl.innerText = `✅ Correct! (${item.ans})`;
    } else {
      cellEl.style.background = '#fdf8ee';
      cellEl.style.borderColor = '#a68a56';
      resEl.style.color = '#84764f';
      resEl.innerHTML = `❌ Answer: <strong>${item.ans}</strong>`;
    }
  });

  if (right > 0 && typeof addXP === 'function') addXP(right * 2);
  document.getElementById('chartSummary').innerText = `Score: ${right} / ${total} (${right === total ? '🎉 Mastered!' : 'Review the highlighted boxes above to see the right answers!'})`;
}
