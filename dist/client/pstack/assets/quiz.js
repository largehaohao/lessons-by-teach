/* quiz.js — 可复用的自评测验组件
 * 用法:在 HTML 中
 *   <div class="quiz" data-quiz>
 *     <div class="quiz-question" data-answer="B">
 *       <p class="q">问题文字</p>
 *       <ul class="quiz-options">
 *         <li><label><input type="radio" name="q1" value="A"> 选项 A</label></li>
 *         ...
 *       </ul>
 *       <div class="quiz-feedback"></div>
 *     </div>
 *   </div>
 * 每个 data-answer 必须是该题某个选项的 value。选完点"提交答案"即时反馈。
 */
(function () {
  "use strict";
  document.querySelectorAll("[data-quiz]").forEach(function (quiz) {
    var questions = quiz.querySelectorAll(".quiz-question");
    var scoreEl = document.createElement("div");
    scoreEl.className = "quiz-score";
    quiz.appendChild(scoreEl);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-submit";
    btn.textContent = "提交答案";
    quiz.appendChild(btn);

    var reset = document.createElement("button");
    reset.type = "button";
    reset.className = "quiz-reset";
    reset.textContent = "重做";
    quiz.appendChild(reset);

    function allAnswered() {
      var ok = true;
      questions.forEach(function (q) {
        var checked = q.querySelector('input[type="radio"]:checked');
        if (!checked) ok = false;
      });
      return ok;
    }

    function grade() {
      var correct = 0;
      questions.forEach(function (q) {
        var answer = q.getAttribute("data-answer");
        var checked = q.querySelector('input[type="radio"]:checked');
        var fb = q.querySelector(".quiz-feedback");
        if (!checked) return;
        if (checked.value === answer) {
          correct++;
          fb.textContent = "✓ 正确";
          fb.className = "quiz-feedback correct";
        } else {
          fb.textContent = "✗ 不对,再想想。";
          fb.className = "quiz-feedback wrong";
        }
        q.querySelectorAll('input[type="radio"]').forEach(function (r) { r.disabled = true; });
      });
      scoreEl.textContent = "得分:" + correct + " / " + questions.length;
      return correct;
    }

    btn.addEventListener("click", function () {
      if (!allAnswered()) {
        questions.forEach(function (q) {
          var fb = q.querySelector(".quiz-feedback");
          if (!q.querySelector('input[type="radio"]:checked')) {
            fb.textContent = "请先选择一项再提交。";
            fb.className = "quiz-feedback wrong";
          }
        });
        return;
      }
      grade();
    });

    reset.addEventListener("click", function () {
      questions.forEach(function (q) {
        q.querySelectorAll('input[type="radio"]').forEach(function (r) {
          r.checked = false;
          r.disabled = false;
        });
        var fb = q.querySelector(".quiz-feedback");
        fb.textContent = "";
        fb.className = "quiz-feedback";
      });
      scoreEl.textContent = "";
    });
  });
})();
