const TRICKY_GENDER = {
  "agua": "Feminine noun, but uses 'El' (el agua) to avoid two 'a' sounds clashing!",
  "día": "Ends in -a, but comes from Greek—so it is masculine ('el día')!",
  "mano": "Ends in -o, but is a famous rule-breaker—feminine ('la mano')!",
  "foto": "Short for 'la fotografía'—so it stays feminine ('la foto')!",
  "luz": "Ends in -z; 'la luz' is feminine.",
  "nariz": "Ends in -z; 'la nariz' is feminine.",
  "flor": "Ends in -r; 'la flor' is feminine.",
  "leche": "Ends in -e; 'la leche' is feminine.",
  "piel": "Ends in -l; 'la piel' is feminine.",
  "lápiz": "Ends in -z; 'el lápiz' is masculine.",
  "reloj": "Ends in -j; 'el reloj' is masculine.",
  "pan": "Ends in -n; 'el pan' is masculine."
};

let builtWords = [], currentBuildItem = null, genderItem = null, builderRound = 0;

function getAllAppNouns() {
  const nouns = [];
  Object.values(VOCAB_CATEGORIES).forEach(list => {
    list.forEach(item => {
      const esPart = item.es.split('/').at(0).trim();
      const enPart = item.en.split('/').at(0).trim();
      if (/^(El|La)\s+/i.test(esPart)) {
        const art = esPart.split(' ').at(0).toLowerCase();
        const word = esPart.slice(art.length + 1).trim();
        nouns.push({ art, word, fullEs: esPart, en: enPart });
      }
    });
  });
  return nouns;
}

function startBuilderGame() { builderRound = 0; nextDynamicBuilder(); }

function nextDynamicBuilder() {
  builderRound++; builtWords = [];
  const area = document.getElementById('gameArea');
  const v = VERB_ENGINE.at(Math.floor(Math.random() * VERB_ENGINE.length));
  const subj = buildDynamicSubject();
  const cat = v.objCats.at(Math.floor(Math.random() * v.objCats.length));
  const obj = (VOCAB_CATEGORIES[cat] || [{ es: "el libro", en: "the book" }]).at(
    Math.floor(Math.random() * (VOCAB_CATEGORIES[cat] || [1]).length)
  );

  const objEs = obj.es.split('/').at(0).trim().toLowerCase();
  const objEn = obj.en.split('/').at(0).trim().toLowerCase();
  const fullEs = `${subj.es} ${v.forms[subj.key]} ${objEs}`.replace(/\ba el\b/g, "al");
  const enHint = `${subj.en} (${v.inf.split('(').at(1).replace(')', '')} — ${v.tense}) ${objEn}`;

  currentBuildItem = { fullEs, enHint, rule: v.rule };
  const tiles = fullEs.split(' ').sort(() => Math.random() - 0.5);

  area.innerHTML = `
    <p><strong>♾️ Dynamic Sentence & Verb Builder (#${builderRound})</strong></p>
    <p style="font-size:0.85rem; color:#475569;">Tap the Spanish words in order with the right verb form:</p>
    <h3>"${enHint}"</h3>
    <div id="builtLine" style="min-height:42px; padding:10px; background:#e2e8f0; border-radius:8px; font-size:1.15rem; font-weight:bold; color:#1b4332; margin-bottom:10px;"></div>
    <div>${tiles.map(w => `<button class="btn btn-alt" onclick="pickTile(this, '${w.replace(/'/g, "\\'")}')">${w}</button>`).join('')}</div>
    <div style="margin-top:12px;">
      <button class="btn btn-alt" onclick="builtWords=[]; document.getElementById('builtLine').innerText=''; document.querySelectorAll('#gameArea button').forEach(b=>{b.disabled=false;b.style.opacity='1';})">↩️ Reset</button>
      <button class="btn" onclick="checkDynamicSentence()">✅ Check & Teach</button>
      <button type="button" class="btn btn-alt" onclick="nextDynamicBuilder()">⏭️ Skip</button>
    </div>
    <div id="builderFeedback" style="margin-top:10px; text-align:left;"></div>`;
}

function pickTile(btn, word) {
  btn.disabled = true; btn.style.opacity = "0.4";
  builtWords.push(word);
  document.getElementById('builtLine').innerText = builtWords.join(' ');
}

function checkDynamicSentence() {
  const fb = document.getElementById('builderFeedback');
  const isRight = builtWords.join(' ') === currentBuildItem.fullEs;
  if (isRight && typeof addXP === 'function') addXP(5);
  speak(currentBuildItem.fullEs);
  fb.innerHTML = `
    <div style="padding:10px; border-radius:8px; background:${isRight ? '#dcfce7' : '#fef3c7'}; border:1px solid ${isRight ? '#22c55e' : '#f59e0b'};">
      <strong>${isRight ? '✅ ¡Perfecto!' : '💡 Almost! Here is the exact order:'}</strong><br>
      <p style="margin:6px 0; color:#1b4332;"><strong>Correct Spanish:</strong> "${currentBuildItem.fullEs}"</p>
      <p style="margin:6px 0; font-size:0.88rem;"><strong>Why:</strong> ${currentBuildItem.rule}</p>
      <button class="btn" onclick="nextDynamicBuilder()">Next Sentence ➡️</button>
    </div>`;
}

function startGenderAndALab() {
  const nouns = getAllAppNouns();
  genderItem = nouns.at(Math.floor(Math.random() * nouns.length));
  const area = document.getElementById('gameArea');

  area.innerHTML = `
    <div style="background:#eff6ff; border:1px solid #93c5fd; padding:10px; border-radius:8px; text-align:left; font-size:0.85rem; margin-bottom:12px;">
      <strong>⚖️ Rule 1 — El vs. La (The):</strong> Most words ending in <strong>-o</strong> use <strong>El</strong> (masculine), and words ending in <strong>-a</strong> use <strong>La</strong> (feminine). <em>Watch out for tricky rule-breakers like el día, el agua, la mano, and la foto!</em><br><br>
      <strong>➡️ Rule 2 — Using "a" (to / at):</strong><br>
      • <strong>a + el = al</strong> (Voy <strong>al</strong> parque = I go to the park)<br>
      • <strong>a + la = a la</strong> (Voy <strong>a la</strong> escuela = I go to school)<br>
      • <strong>a mi / a tu</strong> = to my / to your (Ayudo <strong>a mi</strong> mamá = I help my mom)
    </div>
    <p style="color:#64748b; margin:0;">Match the word from your app with <strong>El</strong> or <strong>La</strong>:</p>
    <div class="es-word">_____ ${genderItem.word}</div>
    <p style="color:#475569;">(${genderItem.en})</p>
    <button class="btn" onclick="checkGenderChoice('el')">El (${genderItem.word})</button>
    <button class="btn" onclick="checkGenderChoice('la')">La (${genderItem.word})</button>
    <div style="margin-top:8px;"><button type="button" class="btn btn-alt" style="font-size:0.76rem;" onclick="startGenderAndALab()">⏭️ Skip Word</button></div>
    <div id="genderFeedback" style="margin-top:12px; text-align:left;"></div>`;
}

function checkGenderChoice(picked) {
  const isRight = picked === genderItem.art;
  const wLow = genderItem.word.toLowerCase();
  const endsO = wLow.endsWith('o'), endsA = wLow.endsWith('a');
  let reason = TRICKY_GENDER[wLow] || (endsO ? `Ends in -o, so it follows the standard masculine rule ('el ${genderItem.word}').` :
    endsA ? `Ends in -a, so it follows the standard feminine rule ('la ${genderItem.word}').` :
    `Ends in a consonant or -e, which doesn't follow -o/-a, so we memorize it as '${genderItem.fullEs}'.`);
  const toPhrase = genderItem.art === 'el' ? `al ${genderItem.word}` : `a la ${genderItem.word}`;

  if (isRight && typeof addXP === 'function') addXP(4);
  speak(`${genderItem.fullEs}. Voy ${toPhrase}.`);

  document.getElementById('genderFeedback').innerHTML = `
    <div style="padding:10px; border-radius:8px; background:${isRight ? '#dcfce7' : '#fef3c7'}; border:1px solid ${isRight ? '#22c55e' : '#f59e0b'};">
      <strong>${isRight ? '✅ Spot on!' : `💡 It's actually "${genderItem.fullEs}"!`}</strong><br>
      <p style="margin:6px 0; font-size:0.88rem;"><strong>Why:</strong> ${reason}</p>
      <p style="margin:6px 0; font-size:0.88rem; color:#1b4332;"><strong>With "a" (to/at):</strong> Voy <strong>${toPhrase}</strong> (I go to the ${genderItem.en.replace(/^the\s+/i, '').toLowerCase()}).</p>
      <button class="btn" onclick="startGenderAndALab()">Next Word ➡️</button>
    </div>`;
}
let personalAItem = null;

function startPersonalALab() {
  const peopleCats = ["👨‍👩‍👧‍👦 Family", "👩‍⚕️ Careers & Jobs", "🐾 Pets & Animals"];
  const thingCats = ["📦 Everyday Objects", "🍔 Food & Meals", "🏫 School & Supplies"];
  const needsA = Math.random() < 0.6;
  const catPool = needsA ? peopleCats : thingCats;
  const chosenCat = catPool.at(Math.floor(Math.random() * catPool.length));
  const list = VOCAB_CATEGORIES[chosenCat] || [{ es: "el libro", en: "the book" }];
  const picked = list.at(Math.floor(Math.random() * list.length));

  const esClean = picked.es.split('/').at(0).trim();
  const enClean = picked.en.split('/').at(0).trim().toLowerCase();
  const isMasc = /^el\s+/i.test(esClean);
  const nounOnly = esClean.replace(/^(el|la)\s+/i, '');

  const answer = !needsA ? "(no 'a' needed)" : isMasc ? "al" : "a la";
  const fullEs = !needsA ? `Yo veo ${esClean.toLowerCase()}.` :
                 isMasc ? `Yo veo al ${nounOnly.toLowerCase()}.` : `Yo veo a la ${nounOnly.toLowerCase()}.`;

  personalAItem = { needsA, esClean, enClean, answer, fullEs, chosenCat };

  document.getElementById('gameArea').innerHTML = `
    <div style="background:#fdf4ff; border:1px solid #e879f9; padding:10px; border-radius:8px; text-align:left; font-size:0.85rem; margin-bottom:12px;">
      <strong>👤 What is the Spanish "Personal a"?</strong><br>
      When the action happens to a <strong>person</strong> or a <strong>pet</strong>, Spanish puts <strong>"a"</strong> before them (even though English doesn't!):<br>
      • <strong>Person/Pet:</strong> Yo veo <strong>a</strong> mi mamá / Yo veo <strong>al</strong> doctor (<em>a + el = al</em>) / Yo veo <strong>a la</strong> maestra.<br>
      • <strong>Object/Thing:</strong> Yo veo el libro (<em>NO "a" before objects!</em>)
    </div>
    <p style="color:#64748b; margin:0;">Complete the sentence: <strong>"I see ${enClean}"</strong></p>
    <div class="es-word">Yo veo _____ ${nounOnly.toLowerCase()}</div>
    <button class="btn" onclick="checkPersonalA('al')">al (a + el)</button>
    <button class="btn" onclick="checkPersonalA('a la')">a la</button>
    <button class="btn btn-alt" onclick="checkPersonalA('(no \'a\' needed)')">No "a" needed</button>
    <div style="margin-top:8px;"><button type="button" class="btn btn-alt" style="font-size:0.76rem;" onclick="startPersonalALab()">⏭️ Skip Sentence</button></div>
    <div id="personalAFeedback" style="margin-top:12px; text-align:left;"></div>`;
}

function checkPersonalA(choice) {
  const isRight = choice === personalAItem.answer;
  const why = personalAItem.needsA
    ? `Because "${personalAItem.enClean}" is a person or pet (${personalAItem.chosenCat}), Spanish requires the Personal "a"! (${personalAItem.answer === 'al' ? 'And "a + el" fuses into "al"!' : 'Before "la", it stays "a la".'})`
    : `Because "${personalAItem.enClean}" is an object/thing (${personalAItem.chosenCat}), you do NOT use the Personal "a"!`;

  if (isRight && typeof addXP === 'function') addXP(5);
  speak(personalAItem.fullEs);

  document.getElementById('personalAFeedback').innerHTML = `
    <div style="padding:10px; border-radius:8px; background:${isRight ? '#dcfce7' : '#fef3c7'}; border:1px solid ${isRight ? '#22c55e' : '#f59e0b'};">
      <strong>${isRight ? '✅ ¡Excelente!' : `💡 Good try! The right choice is "${personalAItem.answer}".`}</strong><br>
      <p style="margin:6px 0; font-size:0.88rem;"><strong>Why:</strong> ${why}</p>
      <p style="margin:6px 0; color:#1b4332;"><strong>Full Spanish Sentence:</strong> "${personalAItem.fullEs}"</p>
      <button class="btn" onclick="startPersonalALab()">Next Sentence ➡️</button>
    </div>`;
}
