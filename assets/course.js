// teach-ccx-rs — shared behaviour for lessons.
//
// Quiz markup:
//   <div class="quiz" data-n="1" data-answer="2">       answer = 0-based option index
//     <p class="q">Question?</p>
//     <ol class="options"><li>A</li><li>B</li><li>C</li></ol>
//     <p class="feedback">Why the answer is what it is.</p>
//   </div>
//   <p class="quiz-score" data-for="lesson-0001"></p>   optional running score
//
// Prediction box (text is kept in localStorage, per page and id):
//   <div class="predict"><label for="p1">Predict</label><textarea id="p1"></textarea></div>

(function () {
  "use strict";

  const pageKey = "teach-ccx-rs:" + location.pathname.split("/").pop();

  function setupQuizzes() {
    const quizzes = Array.from(document.querySelectorAll(".quiz"));
    let answered = 0;
    let correct = 0;
    const score = document.querySelector(".quiz-score");

    function updateScore() {
      if (!score) return;
      score.textContent = answered === 0
        ? `${quizzes.length} questions. Answer from memory before scrolling back up.`
        : `Score: ${correct} / ${answered} answered (of ${quizzes.length}).`;
    }

    quizzes.forEach((quiz) => {
      const answer = Number(quiz.dataset.answer);
      const items = Array.from(quiz.querySelectorAll("ol.options > li"));
      const buttons = items.map((li, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "option";
        button.innerHTML = li.innerHTML;
        li.replaceChildren(button);
        button.addEventListener("click", () => {
          buttons.forEach((b) => (b.disabled = true));
          buttons[answer].classList.add("correct");
          if (index !== answer) button.classList.add("wrong");
          quiz.classList.add("answered");
          answered += 1;
          if (index === answer) correct += 1;
          updateScore();
        });
        return button;
      });
    });
    updateScore();
  }

  function setupPredictions() {
    document.querySelectorAll(".predict textarea[id]").forEach((area) => {
      const key = `${pageKey}:${area.id}`;
      area.value = localStorage.getItem(key) || "";
      area.addEventListener("input", () => localStorage.setItem(key, area.value));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupQuizzes();
    setupPredictions();
  });
})();
