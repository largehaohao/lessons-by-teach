/* ============================================================
   PM 课程交互组件 — 测验与分类练习
   用法:
   测验  — <div class="quiz"><div class="q" data-answer="b">...</div></div>
           选项用 <button data-value="a">,feedback 放在 .feedback 里
   分类  — <div class="classify"><div class="c" data-answer="problem">...</div></div>
   点击选项后立即反馈,已作答的问题锁定。
   ============================================================ */

(function () {
  "use strict";

  function initQuiz(q) {
    var opts = q.querySelector(".opts");
    var fb = q.querySelector(".feedback");
    var answer = q.getAttribute("data-answer");
    var correctText = q.getAttribute("data-explain") || "";
    var buttons = opts.querySelectorAll("button");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-value");
        var correct = val === answer;
        buttons.forEach(function (b) { b.disabled = true; });
        btn.classList.add(correct ? "correct" : "wrong");
        if (!correct) {
          var rightBtn = Array.prototype.find.call(buttons, function (b) {
            return b.getAttribute("data-value") === answer;
          });
          if (rightBtn) rightBtn.classList.add("correct");
        }
        if (fb) {
          fb.textContent = correct
            ? "✓ 正确" + (correctText ? " — " + correctText : "")
            : "✗ 不对 — " + correctText;
          fb.className = "feedback " + (correct ? "ok" : "no");
        }
      });
    });
  }

  function initClassify(c) {
    var fb = c.querySelector(".feedback");
    var answer = c.getAttribute("data-answer");
    var explain = c.getAttribute("data-explain") || "";
    var buttons = c.querySelectorAll("button");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-value");
        var correct = val === answer;
        buttons.forEach(function (b) { b.disabled = true; });
        btn.classList.add(correct ? "correct" : "wrong");
        if (fb) {
          fb.textContent = correct
            ? "✓ 对:" + explain
            : "✗ 再看一眼——" + explain;
          fb.className = "feedback " + (correct ? "ok" : "no");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz .q").forEach(initQuiz);
    document.querySelectorAll(".classify .c").forEach(initClassify);
  });
})();