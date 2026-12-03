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
  { key: "20", ans: "veinte", hint: "20" }, { key: "21", ans: "veintiuno", hint: "21 (1 merged word!)" },
  { key: "22", ans: "veintidós", hint: "22 (1 merged word!)" }, { key: "25", ans: "veinticinco", hint: "25 (1 merged word!)" },
  { key: "30", ans: "treinta", hint: "30" }, { key: "35", ans: "treinta y cinco", hint: "35 (3 words: 30 + y + 5)" },
  { key: "40", ans: "cuarenta", hint: "40" }, { key: "42", ans: "cuarenta y dos", hint: "42 (3 words: 40 + y + 2)" },
  { key: "50", ans: "cincuenta", hint: "50" }, { key: "60", ans: "sesenta", hint: "60" },
  { key: "70", ans: "setenta", hint: "70" }, { key: "80", ans: "ochenta", hint: "80" },
  { key: "90", ans: "noventa", hint: "90" }, { key: "100", ans: "cien", hint: "100" },
  { key: "500", ans: "quinientos", hint: "500" }, { key: "1,000", ans: "mil", hint: "One thousand" },
  { key: "1,000,000", ans: "un millón", hint: "One million" }, { key: "Dozen (12)", ans: "una docena", hint: "12 items" },
  { key: "Century (100y)", ans: "un siglo", hint: "100 years" }, { key: "Millennium (1000y)", ans: "un milenio", hint: "1,000 years" }
];
const DAYS_CHART = [
  { key: "Monday", ans: "lunes", hint: "el lunes (lowercase in Spanish!)" },
  { key: "Tuesday", ans: "martes", hint: "el martes" },
  { key: "Wednesday", ans: "miércoles", hint: "el miércoles (accent on é)" },
  { key: "Thursday", ans: "jueves", hint: "el jueves" },
  { key: "Friday", ans: "viernes", hint: "el viernes" },
  { key: "Saturday", ans: "sábado", hint: "el sábado (accent on á)" },
  { key: "Sunday", ans: "domingo", hint: "el domingo" },
  { key: "Today", ans: "hoy", hint: "silent H" },
  { key: "Yesterday", ans: "ayer", hint: "ah-yehr" },
  { key: "Tomorrow", ans: "mañana", hint: "mah-nyah-nah" },
  { key: "The week", ans: "la semana", hint: "7 days" },
  { key: "The weekend", ans: "el fin de semana", hint: "Saturday & Sunday" }
];

const MONTHS_CHART = [
  { key: "January", ans: "enero", hint: "Month 1 (lowercase!)" },
  { key: "February", ans: "febrero", hint: "Month 2" },
  { key: "March", ans: "marzo", hint: "Month 3" },
  { key: "April", ans: "abril", hint: "Month 4" },
  { key: "May", ans: "mayo", hint: "Month 5" },
  { key: "June", ans: "junio", hint: "Month 6" },
  { key: "July", ans: "julio", hint: "Month 7" },
  { key: "August", ans: "agosto", hint: "Month 8" },
  { key: "September", ans: "septiembre", hint: "Month 9" },
  { key: "October", ans: "octubre", hint: "Month 10" },
  { key: "November", ans: "noviembre", hint: "Month 11" },
  { key: "December", ans: "diciembre", hint: "Month 12" }
];

const WEATHER_CHART = [
  { key: "It's sunny", ans: "hace sol", hint: "Uses 'hacer' (to make)" },
  { key: "It's hot", ans: "hace calor", hint: "Uses 'hacer'" },
  { key: "It's cold", ans: "hace frío", hint: "Uses 'hacer'" },
  { key: "It's windy", ans: "hace viento", hint: "Uses 'hacer'" },
  { key: "Good weather", ans: "hace buen tiempo", hint: "Nice day" },
  { key: "Bad weather", ans: "hace mal tiempo", hint: "Rough weather" },
  { key: "It's raining", ans: "llueve", hint: "From 'llover' (la lluvia = rain)" },
  { key: "It's snowing", ans: "nieva", hint: "From 'nevar' (la nieve = snow)" },
  { key: "It's cloudy", ans: "está nublado", hint: "Uses 'estar' (la nube = cloud)" },
  { key: "The storm", ans: "la tormenta", hint: "Thunder & lightning" },
  { key: "The sky", ans: "el cielo", hint: "syeh-loh" },
  { key: "The rainbow", ans: "el arcoíris", hint: "After the rain" }
];


let chartTopic = 'alpha';
let chartDifficulty = 'study';
let hiddenIndices = new Set();

function getActiveChartData() {
  if (chartTopic === 'num') return NUM_CHART;
  if (chartTopic === 'days') return DAYS_CHART;
  if (chartTopic === 'months') return MONTHS_CHART;
  if (chartTopic === 'weather') return WEATHER_CHART;
  return ALPHA_CHART;
}

function renderChartsLab() {
  const box = document.getElementById('acadChartsView');
  if (!box) return;
  const data = getActiveChartData();

  hiddenIndices.clear();
  if (chartDifficulty === 'some') {
    data.forEach((_, i) => { if (Math.random() < 0.45) hiddenIndices.add(i); });
  } else if (chartDifficulty === 'empty') {
    data.forEach((_, i) => hiddenIndices.add(i));
  }

  const isCalendarGroup = ['days', 'months', 'weather'].includes(chartTopic);
  const subTopicBar = isCalendarGroup ? `
    <div style="display:flex; gap:5px; justify-content:center; margin-bottom:10px; padding-bottom:10px; border-bottom:1px solid rgba(166,138,86,0.25);">
      <button type="button" class="btn ${chartTopic === 'days' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0; padding:6px 4px; font-size:0.76rem;" onclick="chartTopic='days'; renderChartsLab()">📆 Days</button>
      <button type="button" class="btn ${chartTopic === 'months' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0; padding:6px 4px; font-size:0.76rem;" onclick="chartTopic='months'; renderChartsLab()">🗓️ Months</button>
      <button type="button" class="btn ${chartTopic === 'weather' ? 'active-sub' : 'btn-alt'}" style="flex:1; margin:0; padding:6px 4px; font-size:0.76rem;" onclick="chartTopic='weather'; renderChartsLab()">🌦️ Weather</button>
    </div>` : '';

  let ruleCard = '';
  if (chartTopic === 'num') {
    ruleCard = `
      <div style="background:#fdf8ee; border:1px solid rgba(166,138,86,0.45); border-left:3px solid #a68a56; border-radius:12px; padding:10px 12px; margin-bottom:12px; text-align:left; font-size:0.83rem; line-height:1.45; color:#232624;">
        <strong style="color:#176564;">📐 Field Rule: 20s vs. 30s & Beyond</strong><br>
        • <strong>21–29 (Merged into 1 Word):</strong> Drop the <em>-e</em> in <em>veinte</em>, add <strong>-i-</strong>, and fuse it → <strong>veintiuno</strong> (21), <strong>veintidós</strong> (22), <strong>veinticinco</strong> (25).<br>
        • <strong>31–99 (3 Separate Words with "y"):</strong> Keep tens, <strong>y</strong> ("and"), and ones separate → <strong>treinta y uno</strong> (31), <strong>cuarenta y dos</strong> (42).
      </div>`;
  } else if (chartTopic === 'days' || chartTopic === 'months') {
    ruleCard = `
      <div style="background:#fdf8ee; border:1px solid rgba(166,138,86,0.45); border-left:3px solid #a68a56; border-radius:12px; padding:9px 12px; margin-bottom:12px; text-align:left; font-size:0.82rem; line-height:1.4; color:#232624;">
        <strong style="color:#176564;">✒️ Spanish Capitalization Rule:</strong> Unlike English, days of the week (<em>lunes, martes...</em>) and months (<em>enero, febrero...</em>) are <strong>never capitalized</strong> in Spanish unless they start a sentence!
      </div>`;
  } else if (chartTopic === 'weather') {
    ruleCard = `
      <div style="background:#fdf8ee; border:1px solid rgba(166,138,86,0.45); border-left:3px solid #a68a56; border-radius:12px; padding:9px 12px; margin-bottom:12px; text-align:left; font-size:0.82rem; line-height:1.4; color:#232624;">
        <strong style="color:#176564;">🌡️ Weather Rule ("Hace" vs. "Está"):</strong> Spanish uses <strong>hace</strong> ("it makes") for temperature & sun/wind (<em>hace calor, hace frío, hace sol</em>), and <strong>está</strong> for conditions like <em>está nublado</em> (it is cloudy).
      </div>`;
  }

  box.innerHTML = `
    <div class="card" style="padding:16px 14px;">
      ${subTopicBar}
      <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-bottom:10px;">
        <button type="button" class="btn ${chartDifficulty === 'study' ? 'active-sub' : 'btn-alt'}" onclick="chartDifficulty='study'; renderChartsLab()">👀 Study</button>
        <button type="button" class="btn ${chartDifficulty === 'some' ? 'active-sub' : 'btn-alt'}" onclick="chartDifficulty='some'; renderChartsLab()">🧩 Practice</button>
        <button type="button" class="btn ${chartDifficulty === 'empty' ? 'active-sub' : 'btn-alt'}" onclick="chartDifficulty='empty'; renderChartsLab()">🏆 Fluency</button>
      </div>
      ${ruleCard}
      <p style="font-size:0.84rem; color:#5c635e; margin:0 0 12px;">
        ${chartDifficulty === 'study' ? 'Tap 🔊 on any tile to hear its Spanish pronunciation!' : 'Type the Spanish spelling for the hidden tiles (accents optional!), then tap Check Answers:'}
      </p>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(130px, 1fr)); gap:8px; text-align:left;">
        ${data.map((item, i) => {
          const isHidden = hiddenIndices.has(i);
          return `
            <div id="cell_${i}" style="padding:8px 10px; border:1px solid rgba(166,138,86,0.35); border-radius:12px; background:#faf8f3;">
              <div style="font-weight:700; color:#176564; font-size:1.02rem;">${item.key}</div>
              ${isHidden ? `
                <input id="inp_${i}" type="text" placeholder="Type Spanish..." style="width:100%; box-sizing:border-box; margin-top:4px; padding:5px 8px; border:1px solid #a68a56; border-radius:8px; font-size:0.86rem;" />
                <div id="res_${i}" style="font-size:0.78rem; margin-top:4px; font-weight:700;"></div>
              ` : `
                <div style="font-size:0.94rem; font-weight:600; color:#232624; margin-top:2px;">${item.ans}
                  <button type="button" class="btn btn-alt" style="padding:2px 6px; font-size:0.72rem; margin:0 0 0 4px;" onclick="speak('${item.ans.replace(/'/g, "\\'")}')">🔊</button>
                </div>
                <div style="font-size:0.73rem; color:#6b706c;">${item.hint}</div>
              `}
            </div>`;
        }).join('')}
      </div>
      ${chartDifficulty !== 'study' ? `<div style="margin-top:14px;"><button type="button" class="btn" onclick="gradeChartInputs()">✅ Check Answers</button></div>` : ''}
      <div id="chartSummary" style="margin-top:10px; font-weight:700; color:#176564;"></div>
    </div>
  `;
}

function gradeChartInputs() {
  const data = getActiveChartData();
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


  if (right > 0 && typeof addXP === 'function') addXP(right * 2);
  document.getElementById('chartSummary').innerText = `Score: ${right} / ${total} (${right === total ? '🎉 Mastered!' : 'Review the highlighted boxes above to see the right answers!'})`;
}
