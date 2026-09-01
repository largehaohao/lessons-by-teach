/* ============================================================
   Quiz 小组件 (Lesson 组件)
   复用方法：在任意课程 HTML 中引用本脚本，然后写：
   <div class="quiz">
     <p class="quiz-question">问题文本</p>
     <div class="quiz-options">
       <button class="quiz-option" data-correct="true">选项A</button>
       <button class="quiz-option" data-correct="false">选项B</button>
       <button class="quiz-option" data-correct="false">选项C</button>
     </div>
     <p class="quiz-feedback">正确时的解释（仅答对后显示）</p>
   </div>
   行为：点错 → 标红 + 提示再试；点对 → 标绿 + 显示解释 + 锁定。
   优点：即时反馈、允许试错（检索练习），无需任何构建工具。
   ============================================================ */
(function () {
  function initQuiz(quizEl) {
    var options = quizEl.querySelectorAll(".quiz-option");
    var feedback = quizEl.querySelector(".quiz-feedback");

    options.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        var correct = btn.getAttribute("data-correct") === "true";

        if (correct) {
          options.forEach(function (b) {
            b.disabled = true;
            b.classList.remove("wrong");
            if (b === btn) b.classList.add("correct");
          });
          if (feedback) {
            feedback.classList.remove("wrong");
            feedback.classList.add("right", "show");
          }
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          if (feedback) {
            feedback.classList.remove("right");
            feedback.classList.add("wrong", "show");
            feedback.textContent = "✗ 不对，再试一次（错误的选项已被禁用）。";
          }
        }
      });
    });
  }

  function ready(fn) {
    if (document.readyState !== "loading") { fn(); }
    else { document.addEventListener("DOMContentLoaded", fn); }
  }

  ready(function () {
    document.querySelectorAll(".quiz").forEach(initQuiz);
  });
})();
