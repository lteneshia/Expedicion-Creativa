const VERB_ENGINE = [
  {
    inf: "Comer (to eat)", tense: "Present Tense",
    forms: { yo: "como", tu: "comes", el: "come", nos: "comemos", ellos: "comen" },
    rule: "Drop -ER from 'comer' and add: -o (Yo), -es (Tú), -e (Él/Ella), -emos (Nosotros), -en (Ellos).",
    objCats: ["🍔 Food & Meals"]
  },
  {
    inf: "Tener (to have)", tense: "Present Tense",
    forms: { yo: "tengo", tu: "tienes", el: "tiene", nos: "tenemos", ellos: "tienen" },
    rule: "'Tener' is irregular: 'tengo' (I), 'tienes' (You), 'tiene' (He/She), 'tenemos' (We), 'tienen' (They).",
    objCats: ["📦 Everyday Objects", "🐾 Pets & Animals", "🏠 Home & Clothing"]
  },
  {
    inf: "Ir a (to go to)", tense: "Present Tense",
    forms: { yo: "voy a", tu: "vas a", el: "va a", nos: "vamos a", ellos: "van a" },
    rule: "'Ir' (to go) changes completely: voy, vas, va, vamos, van + 'a' (to).",
    objCats: ["🏙️ Outside & Places"]
  },
  {
    inf: "Mirar (to look at / watch)", tense: "Present Tense",
    forms: { yo: "miro", tu: "miras", el: "mira", nos: "miramos", ellos: "miran" },
    rule: "Drop -AR from 'mirar' and add: -o (Yo), -as (Tú), -a (Él/Ella), -amos (Nosotros), -an (Ellos).",
    objCats: ["🦁 Wild Animals", "🐄 Farm Animals", "📦 Everyday Objects"]
  },
  {
    inf: "Escribir sobre (to write about)", tense: "Past Tense (Completed)",
    forms: { yo: "escribí sobre", tu: "escribiste sobre", el: "escribió sobre", nos: "escribimos sobre", ellos: "escribieron sobre" },
    rule: "Past Tense (-IR verb): -í (Yo), -iste (Tú), -ió (Él/Ella), -imos (Nosotros), -ieron (Ellos).",
    objCats: ["🎉 Holidays & Celebrations", "✝️ Faith & God", "🦁 Wild Animals"]
  },
  {
    inf: "Encontrar (to find)", tense: "Past Tense (Completed)",
    forms: { yo: "encontré", tu: "encontraste", el: "encontró", nos: "encontramos", ellos: "encontraron" },
    rule: "Past Tense (-AR verb): -é (Yo), -aste (Tú), -ó (Él/Ella), -amos (Nosotros), -aron (Ellos).",
    objCats: ["📦 Everyday Objects", "🏫 School & Supplies"]
  },
  {
    inf: "Explorar (to explore)", tense: "Future Tense (Will)",
    forms: { yo: "exploraré", tu: "explorarás", el: "explorará", nos: "exploraremos", ellos: "explorarán" },
    rule: "Future Tense keeps the full verb 'explorar' + -é (Yo), -ás (Tú), -á (Él/Ella), -emos (Nosotros), -án (Ellos).",
    objCats: ["🏙️ Outside & Places"]
  },
  {
    inf: "Ayudar con (to help with)", tense: "Future Tense (Will)",
    forms: { yo: "ayudaré con", tu: "ayudarás con", el: "ayudará con", nos: "ayudaremos con", ellos: "ayudarán con" },
    rule: "Future Tense attaches -é, -ás, -á, -emos, -án directly to the end of 'ayudar'.",
    objCats: ["🏫 School & Supplies", "🏠 Home & Clothing", "✝️ Faith & God"]
  }
];

let currentDynamicQ = null;
let dynamicCount = 0;

function pickRandom(arr) { return arr.at(Math.floor(Math.random() * arr.length)); }

function buildDynamicSubject() {
  const mode = Math.floor(Math.random() * 5);
  if (mode === 0) return { key: "yo", es: "Yo", en: "I", label: "Yo (I)" };
  if (mode === 1) return { key: "tu", es: "Tú", en: "You", label: "Tú (You)" };
  if (mode === 2) return { key: "nos", es: "Mi familia y yo", en: "My family and I", label: "Nosotros (We)" };
  if (mode === 3) {
    const pool = [...(VOCAB_CATEGORIES["👩‍⚕️ Careers & Jobs"] || []), ...(VOCAB_CATEGORIES["👨‍👩‍👧‍👦 Family"] || [])];
    const item = pickRandom(pool);
    const esClean = item.es.split('/').at(0).trim();
    const enClean = item.en.split('/').at(0).trim();
    return { key: "el", es: esClean, en: enClean, label: `${esClean} = Él/Ella (He/She)` };
  }
  const animals = [...(VOCAB_CATEGORIES["🐾 Pets & Animals"] || []), ...(VOCAB_CATEGORIES["🦁 Wild Animals"] || [])];
  const a1 = pickRandom(animals), a2 = pickRandom(animals);
  const es1 = a1.es.split('/').at(0).trim(), es2 = a2.es.split('/').at(0).trim();
  const en1 = a1.en.split('/').at(0).trim(), en2 = a2.en.split('/').at(0).trim();
  return { key: "ellos", es: `${es1} y ${es2}`, en: `${en1} and ${en2}`, label: "Ellos (They - Plural)" };
}

function generateDynamicChallenge() {
  const v = pickRandom(VERB_ENGINE);
  const subj = buildDynamicSubject();
  const catName = pickRandom(v.objCats);
  const objItem = pickRandom(VOCAB_CATEGORIES[catName] || [{ es: "el libro", en: "the book" }]);

  const objEs = objItem.es.split('/').at(0).trim().toLowerCase();
  const objEn = objItem.en.split('/').at(0).trim().toLowerCase();
  const correctForm = v.forms[subj.key];

  // Fix Spanish contraction "a + el" -> "al"
  let fullEs = `${subj.es} ${correctForm} ${objEs}.`.replace(/\ba el\b/g, "al");
  const enVerbHint = v.inf.split('(').at(1).replace(')', '');

  const allForms = Object.values(v.forms);
  const distractors = allForms.filter(f => f !== correctForm).sort(() => Math.random() - 0.5).slice(0, 2);
  const options = [correctForm, ...distractors].sort(() => Math.random() - 0.5);

  currentDynamicQ = {
    en: `${subj.en} [${enVerbHint} — ${v.tense}] ${objEn}`,
    promptEs: `${subj.es} _____ ${objEs}.`.replace(/\ba el\b/g, "al"),
    verb: v.inf,
    who: subj.label,
    tense: v.tense,
    options,
    answer: correctForm,
    why: v.rule,
    fullEs
  };
}

function startConjugationTutor() {
  dynamicCount = 0;
  nextDynamicTutor();
}

function nextDynamicTutor() {
  dynamicCount++;
  generateDynamicChallenge();
  const item = currentDynamicQ;
  const area = document.getElementById('gameArea');

  area.innerHTML = `
    <div class="alert-rule">
      <strong>♾️ Infinite Dynamic Conjugation Coach (Sentence #${dynamicCount}):</strong><br>
      Every sentence is generated live from your entire vocabulary library! Reshape the verb to match <strong>WHO</strong> is acting and <strong>WHEN</strong> it happens.
    </div>
    <h3 style="margin:6px 0; color:#1e293b;">${item.en}</h3>
    <div style="font-size:1.25rem; font-weight:bold; color:#1b4332; margin:8px 0;">"${item.promptEs}"</div>
    <div style="font-size:0.88rem; color:#475569; margin-bottom:10px;">
      <strong>Verb:</strong> ${item.verb} &nbsp;|&nbsp; <strong>Who:</strong> ${item.who} &nbsp;|&nbsp; <strong>Time:</strong> ${item.tense}
    </div>
    ${item.options.map(opt => `
      <div style="display:flex; gap:6px; align-items:center; margin:6px 0;">
        <button type="button" class="choice-btn" style="margin:0; flex:1;" onclick="teachChoice('${opt}')">${opt}</button>
        <button type="button" class="btn btn-alt" style="margin:0; padding:10px 12px; flex-shrink:0;" onclick="speak('${opt}')">🔊</button>
      </div>`).join('')}
    <div style="margin-top:8px;">
      <button type="button" class="btn btn-alt" style="font-size:0.78rem;" onclick="nextDynamicTutor()">⏭️ Skip Sentence</button>
    </div>
    <div id="tutorCoachBox" style="margin-top:12px; text-align:left;"></div>
  `;
}


function teachChoice(picked) {
  const item = currentDynamicQ;
  const isRight = picked === item.answer;
  const box = document.getElementById('tutorCoachBox');
  if (isRight) {
    if (typeof addXP === 'function') addXP(5);
    if (typeof recordDrillWin === 'function') recordDrillWin();
  }
  speak(item.fullEs);

  box.innerHTML = `
    <div class="${isRight ? 'alert-success' : 'alert-warn'}">

      <strong>${isRight ? '✅ ¡Exacto! Great job!' : `💡 Good try! "${picked}" belongs to a different person.`}</strong><br>
      <p style="margin:6px 0;"><strong>Grammar Rule:</strong> ${item.why}</p>
      <p style="margin:6px 0; color:#1b4332;"><strong>Complete Sentence:</strong> "${item.fullEs}"</p>
      <button type="button" class="btn" style="margin-top:6px;" onclick="nextDynamicTutor()">Generate Next Sentence ➡️</button>
    </div>
  `;
}
