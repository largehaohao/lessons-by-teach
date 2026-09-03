(function () {
  "use strict";

  var defaultCorrectFeedback = "回答正确。";
  var defaultIncorrectFeedback = "答案不正确，请再试一次。";

  function evaluate(quiz, feedback) {
    var selected = quiz.querySelector("input[type=radio]:checked");

    if (!selected) {
      quiz.dataset.state = "incomplete";
      feedback.textContent = "请先选择一个答案。";
      return;
    }

    var correct = selected.value === quiz.dataset.answer;
    quiz.dataset.state = correct ? "correct" : "incorrect";
    feedback.textContent = correct
      ? quiz.dataset.correctFeedback || defaultCorrectFeedback
      : quiz.dataset.incorrectFeedback || defaultIncorrectFeedback;
  }

  function getForm(check) {
    if (check.form) return check.form;
    if (typeof check.closest === "function") return check.closest("form");
    return null;
  }

  function isSubmitButton(check) {
    var type = check.type;

    if (!type && typeof check.getAttribute === "function") {
      type = check.getAttribute("type");
    }

    return String(type || "submit").toLowerCase() === "submit";
  }

  function initQuiz(quiz) {
    var check = quiz.querySelector("[data-check]");
    var feedback = quiz.querySelector("[data-feedback]");

    if (!check || !feedback) return;

    var evaluateQuiz = function () {
      evaluate(quiz, feedback);
    };
    var form = getForm(check);

    if (form && isSubmitButton(check)) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        evaluateQuiz();
      });
    } else {
      check.addEventListener("click", evaluateQuiz);
    }
  }

  function init() {
    document.querySelectorAll("[data-quiz]").forEach(initQuiz);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
