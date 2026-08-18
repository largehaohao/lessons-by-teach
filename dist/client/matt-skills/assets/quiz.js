/* quiz.js — reusable multiple-choice quiz widget for lessons.
   Usage:
     <div class="quiz" data-correct="2">
       <p class="quiz-q">Which skill is a flow?</p>
       <div class="quiz-opts">
         <button class="quiz-opt" data-fb="Hint: ...">to-spec</button>
         ...
       </div>
       <p class="quiz-feedback"></p>
     </div>
   Rules for good quiz options (enforced by the author, not the script):
   - Every option the same number of words AND characters where possible.
   - No formatting clues (no code tags inside options). */

(function () {
  function init(quiz) {
    var opts = quiz.querySelectorAll(".quiz-opt");
    var fb = quiz.querySelector(".quiz-feedback");
    var correct = parseInt(quiz.dataset.correct, 10);

    opts.forEach(function (opt, i) {
      opt.addEventListener("click", function () {
        if (quiz.classList.contains("done")) return;
        quiz.classList.add("done");

        opts.forEach(function (o, j) {
          o.disabled = true;
          if (j === correct) o.classList.add("correct");
          else if (o === opt) o.classList.add("wrong");
        });

        var msg = opt.dataset.fb;
        if (i === correct && !msg) msg = "正确。";
        if (i !== correct && !msg) msg = "不正确——看看上面的地图再回来。";
        if (fb) fb.textContent = msg;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz").forEach(init);
  });
})();
