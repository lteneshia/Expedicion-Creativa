let movieQuizQuestions = [];
let movieQuizIdx = 0;
let movieQuizScore = 0;

function buildMovieQuizFromScenes(scenes) {
  if (!Array.isArray(scenes) || scenes.length < 2) return [];
  const questions = [];

  // Question 1: Match a scene's English action to the exact Spanish line from the movie
  const q1Scene = scenes[Math.floor(Math.random() * scenes.length)];
  const otherEs = scenes
    .filter(s => s.es !== q1Scene.es)
    .map(s => s.es)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  if (otherEs.length >= 1) {
    questions.push({
      promptEn: `In "${q1Scene.tag}", which Spanish sentence happened in your movie?`,
      clueEn: `"${q1Scene.en}"`,
      correct: q1Scene.es,
      options: [q1Scene.es, ...otherEs].sort(() => Math.random() - 0.5),
      speakTarget: q1Scene.es
    });
  }

  // Question 2: Complete a Spanish sentence from a different scene
  const q2Candidates = scenes.filter(s => s !== q1Scene);
  const q2Scene = q2Candidates[Math.floor(Math.random() * q2Candidates.length)] || scenes[0];
  const words = q2Scene.es.replace(/[¿?¡!.,]/g, '').split(/\s+/).filter(w => w.length >= 4);

  if (words.length >= 2) {
    const targetWord = words[words.length - 1];
    const blankedEs = q2Scene.es.replace(new RegExp(`\\b${targetWord}\\b`, 'i'), '_____');
    const distractors = ["volcán", "selva", "museo", "cristal", "fósil", "tormenta", "estrella", "puente"]
      .filter(d => d.toLowerCase() !== targetWord.toLowerCase())
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);

    questions.push({
      promptEn: `Complete this Spanish line from "${q2Scene.tag}":`,
      clueEn: `"${q2Scene.en}"<br><strong style="color:#176564; font-size:0.95rem;">${blankedEs}</strong>`,
      correct: targetWord,
      options: [targetWord, ...distractors].sort(() => Math.random() - 0.5),
      speakTarget: q2Scene.es
    });
  }

  return questions;
}

function launchMovieComprehensionQuiz() {
  if (typeof storyScenes === 'undefined' || !storyScenes.length) return;
  movieQuizQuestions = buildMovieQuizFromScenes(storyScenes);
  movieQuizIdx = 0;
  movieQuizScore = 0;

  let host = document.getElementById('movieQuizHost');
  if (!host) {
    const stageWrap = document.getElementById('movieStageWrap');
    if (!stageWrap) return;
    host = document.createElement('div');
    host.id = 'movieQuizHost';
    host.style.cssText = 'max-width:660px; margin:12px auto 0; text-align:left;';
    stageWrap.appendChild(host);
  }
  renderMovieQuizQuestion();
}
function renderMovieQuizQuestion() {
  const host = document.getElementById('movieQuizHost');
  if (!host || !movieQuizQuestions.length) return;

  if (movieQuizIdx >= movieQuizQuestions.length) {
    const xpEarned = movieQuizScore === movieQuizQuestions.length ? 15 : 8;
    if (typeof addXP === 'function') addXP(xpEarned);
    host.innerHTML = `
      <div class="card" style="margin:0; border-top:3px solid #176564; text-align:center;">
        <h3 style="margin:0 0 6px; color:#176564; font-size:1.18rem;">🎬 Film Review Complete! (+${xpEarned} XP)</h3>
        <p style="margin:0 0 10px; font-size:0.9rem; color:#232624;">
          You scored <strong>${movieQuizScore} out of ${movieQuizQuestions.length}</strong> on your custom movie!
        </p>
        <button type="button" class="btn btn-alt" style="margin:0;" onclick="launchMovieComprehensionQuiz()">🔄 Retake Film Quiz</button>
      </div>
    `;
    return;
  }

  const q = movieQuizQuestions[movieQuizIdx];
  host.innerHTML = `
    <div class="card" style="margin:0; border-top:3px solid #a68a56;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="background:#fdf8ee; color:#84764f; border:1px solid #a68a56; padding:2px 10px; border-radius:999px; font-size:0.72rem; font-weight:700;">
          🧠 Cinema Comprehension · Question ${movieQuizIdx + 1} of ${movieQuizQuestions.length}
        </span>
      </div>
      <p style="margin:4px 0 6px; font-weight:700; color:#176564; font-size:0.9rem;">${q.promptEn}</p>
      <div class="alert-rule" style="margin:6px 0 10px; font-size:0.84rem;">${q.clueEn}</div>
      ${q.options.map((opt, oIdx) => `
        <button type="button" class="choice-btn" style="font-size:0.84rem; padding:9px 12px;" onclick="answerMovieQuiz(${oIdx})">
          ${opt}
        </button>
      `).join('')}
      <div id="movieQuizFeedback"></div>
    </div>
  `;
}

function answerMovieQuiz(optIdx) {
  if (document.getElementById('nextMovieQBtn')) return;
  const q = movieQuizQuestions[movieQuizIdx];
  const picked = q.options[optIdx];
  const isRight = picked === q.correct;

  if (isRight) movieQuizScore++;
  if (typeof speak === 'function') speak(q.speakTarget);

  const fb = document.getElementById('movieQuizFeedback');
  if (fb) {
    fb.innerHTML = `
      <div class="${isRight ? 'alert-success' : 'alert-warn'}">
        <strong>${isRight ? '✅ ¡Exacto!' : '⚠️ Not quite!'}</strong><br>
        <span>Correct answer: <strong>${q.correct}</strong></span>
        <div style="text-align:center; margin-top:8px;">
          <button type="button" id="nextMovieQBtn" class="btn" onclick="movieQuizIdx++; renderMovieQuizQuestion();">
            ${movieQuizIdx + 1 < movieQuizQuestions.length ? 'Next Question ➡️' : 'See Film Score 🏆'}
          </button>
        </div>
      </div>
    `;
  }
}

// Automatically trigger the comprehension quiz whenever a movie finishes auto-playing all scenes!
// Trigger automatically on final scene end + add a manual "🧠 Film Quiz" button to the cinema controls
(function hookMovieEndQuiz() {
  const origRender = window.renderStoryboardFrame;
  if (typeof origRender !== 'function') return;
  window.renderStoryboardFrame = function(idx) {
    const wasPlaying = isAutoPlayingMovie;
    origRender(idx);

    // Ensure a "🧠 Film Quiz" button is always available in the cinema transport bar
    const autoBtn = document.getElementById('cinemaAutoBtn');
    if (autoBtn && autoBtn.parentElement && !document.getElementById('manualFilmQuizBtn')) {
      const qBtn = document.createElement('button');
      qBtn.id = 'manualFilmQuizBtn';
      qBtn.type = 'button';
      qBtn.className = 'btn btn-alt';
      qBtn.style.cssText = 'margin:0; padding:5px 10px; font-size:0.74rem;';
      qBtn.innerText = '🧠 Quiz';
      qBtn.onclick = launchMovieComprehensionQuiz;
      autoBtn.parentElement.insertBefore(qBtn, autoBtn);
    }

    if (idx === 0 && wasPlaying) {
      const oldHost = document.getElementById('movieQuizHost');
      if (oldHost) oldHost.innerHTML = '';
    }

    if (wasPlaying && !isAutoPlayingMovie && currentSceneIdx === storyScenes.length - 1) {
      launchMovieComprehensionQuiz();
    }
  };
})();
