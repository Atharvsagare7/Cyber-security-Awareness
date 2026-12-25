/* ==========================================================
   CyberSafe India – Interactive Cyber Safety Quiz
   Syncs best score to localStorage for Certificate Generator
   ========================================================== */

window.CyberQuiz = (function () {
  "use strict";

  const PASS_THRESHOLD = 60;
  const LETTERS = ["A", "B", "C", "D"];

  let state = {
    started: false,
    finished: false,
    currentIndex: 0,
    score: 0,
    answered: false,
    answers: []
  };

  let container = null;

  function getQuestions() {
    return (window.CYBERSAFE_DATA && window.CYBERSAFE_DATA.quizQuestions) || [];
  }

  function escape(str) {
    return window.CyberUtils.escapeHtml(str);
  }

  function renderStartScreen() {
    const questions = getQuestions();
    const progress = window.CyberUtils.loadProgress();
    const bestNote = progress.quiz.attempted
      ? `<p class="results-meta" style="margin-top: 12px;">Saved best score: <strong>${progress.quiz.bestScore}/${progress.quiz.totalQuestions} (${progress.quiz.percentage}%)</strong></p>`
      : "";

    container.innerHTML = `
      <div class="quiz-start">
        <span class="section-tag">${questions.length} Multiple-Choice Questions</span>
        <h3>Ready to Test Your Cyber Awareness?</h3>
        <p>
          Each question covers a practical online safety scenario with an instant explanation after you answer.
          Score <strong>${PASS_THRESHOLD}% or higher</strong> to fulfill the quiz requirement for your Cyber Awareness Certificate.
        </p>
        <button type="button" class="btn btn-primary btn-lg" id="quiz-start-btn">Start Quiz</button>
        ${bestNote}
      </div>
    `;

    document.getElementById("quiz-start-btn").addEventListener("click", startQuiz);
  }

  function startQuiz() {
    state = {
      started: true,
      finished: false,
      currentIndex: 0,
      score: 0,
      answered: false,
      answers: []
    };
    renderQuestion();
  }

  function renderQuestion() {
    const questions = getQuestions();
    const q = questions[state.currentIndex];
    if (!q) return renderResults();

    const progressPct = Math.round((state.currentIndex / questions.length) * 100);

    container.innerHTML = `
      <div class="quiz-top-bar">
        <span>Question <strong>${state.currentIndex + 1}</strong> of <strong>${questions.length}</strong></span>
        <span>Current Score: <strong>${state.score}</strong></span>
      </div>
      <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPct}" aria-label="Quiz progress">
        <div class="progress-fill" style="width: ${progressPct}%"></div>
      </div>

      <span class="quiz-category">${escape(q.category)}</span>
      <h3 class="quiz-question">${escape(q.question)}</h3>

      <div class="quiz-options" id="quiz-options">
        ${q.options
          .map(
            (opt, idx) => `
          <button type="button" class="quiz-option" data-option-index="${idx}">
            <span class="option-letter">${LETTERS[idx] || idx + 1}</span>
            <span>${escape(opt)}</span>
          </button>
        `
          )
          .join("")}
      </div>

      <div id="quiz-feedback" aria-live="polite"></div>

      <div class="quiz-footer">
        <button type="button" class="btn btn-ghost btn-sm" id="quiz-restart-inline">Restart Quiz</button>
        <button type="button" class="btn btn-primary" id="quiz-next-btn" hidden>
          ${state.currentIndex === questions.length - 1 ? "View Final Score" : "Next Question →"}
        </button>
      </div>
    `;

    const optionButtons = container.querySelectorAll(".quiz-option");
    optionButtons.forEach((btn) => {
      btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.optionIndex)));
    });

    document.getElementById("quiz-restart-inline").addEventListener("click", startQuiz);
    document.getElementById("quiz-next-btn").addEventListener("click", () => {
      if (state.currentIndex < questions.length - 1) {
        state.currentIndex += 1;
        state.answered = false;
        renderQuestion();
      } else {
        renderResults();
      }
    });
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;

    const questions = getQuestions();
    const q = questions[state.currentIndex];
    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) state.score += 1;

    state.answers.push({
      question: q.question,
      selectedText: q.options[selectedIndex],
      correctText: q.options[q.correctIndex],
      isCorrect,
      explanation: q.explanation
    });

    const buttons = container.querySelectorAll(".quiz-option");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    const feedbackEl = document.getElementById("quiz-feedback");
    feedbackEl.innerHTML = `
      <div class="quiz-explanation ${isCorrect ? "is-correct" : "is-wrong"}">
        <strong>${isCorrect ? "✓ Correct!" : "✕ Not quite right."}</strong>
        <p style="margin: 6px 0 0;">${escape(q.explanation)}</p>
      </div>
    `;

    const nextBtn = document.getElementById("quiz-next-btn");
    nextBtn.hidden = false;
    nextBtn.focus();
  }

  function renderResults() {
    state.finished = true;
    const questions = getQuestions();
    const total = questions.length;
    const pct = total > 0 ? Math.round((state.score / total) * 100) : 0;
    const passed = pct >= PASS_THRESHOLD;

    // Persist best quiz score in localStorage
    const progress = window.CyberUtils.loadProgress();
    const previousBestPct = progress.quiz.percentage || 0;
    progress.quiz.attempted = true;
    progress.quiz.totalQuestions = total;
    progress.quiz.lastAttemptDate = new Date().toISOString();
    if (pct >= previousBestPct) {
      progress.quiz.bestScore = state.score;
      progress.quiz.percentage = pct;
    }
    window.CyberUtils.saveProgress(progress);

    // Notify Certificate module to refresh eligibility status
    if (window.CyberCertificate && typeof window.CyberCertificate.refresh === "function") {
      window.CyberCertificate.refresh();
    }

    const message = passed
      ? "Great awareness! You met the quiz threshold for the Cyber Awareness Certificate. Review your answers below and complete any remaining learning modules."
      : `You scored ${pct}%. Review the explanations below and retake the quiz to reach at least ${PASS_THRESHOLD}% for the certificate.`;

    container.innerHTML = `
      <div class="quiz-results">
        <div class="score-circle ${passed ? "passed" : "retry"}">
          <strong>${pct}%</strong>
          <span>${state.score} / ${total}</span>
        </div>
        <h3>${passed ? "Well Done — Quiz Passed!" : "Keep Learning — Try Again"}</h3>
        <p>${escape(message)}</p>

        <div class="review-list" aria-label="Answer review">
          ${state.answers
            .map(
              (item, idx) => `
            <div class="review-item ${item.isCorrect ? "ok" : "miss"}">
              <strong>Q${idx + 1}: ${item.isCorrect ? "✓ Correct" : "✕ Incorrect"}</strong> — ${escape(item.question)}
              <div style="margin-top: 4px; color: var(--text-secondary);">
                Correct answer: <em>${escape(item.correctText)}</em>
              </div>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="hero-actions" style="justify-content: center; margin-bottom: 0;">
          <button type="button" class="btn btn-primary" id="quiz-retry-btn">Retake Quiz</button>
          <a href="#certificate" class="btn btn-gold">Go to Certificate Generator</a>
        </div>
      </div>
    `;

    document.getElementById("quiz-retry-btn").addEventListener("click", startQuiz);
    window.CyberUtils.showToast(
      passed ? `Quiz passed with ${pct}%! Progress saved.` : `Quiz completed (${pct}%). Retake anytime to improve.`,
      passed ? "success" : "warning"
    );
  }

  function init() {
    container = document.getElementById("quiz-container");
    if (!container) return;
    renderStartScreen();
  }

  return { init, renderStartScreen, PASS_THRESHOLD };
})();
