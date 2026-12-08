(function () {
  function gradeChoice(selected, correct) {
    return selected !== '' && selected === correct;
  }

  function bind(form) {
    if (!form) return;

    const feedback = form.querySelector('[data-feedback]');
    const submit = form.querySelector('button[type="submit"]');
    if (!feedback || !submit) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const selected = form.querySelector('input[name="lesson-answer"]:checked');
      if (!selected) {
        feedback.hidden = false;
        feedback.dataset.state = 'neutral';
        feedback.textContent = '先选择一个答案，再提交判断。';
        return;
      }

      const isCorrect = gradeChoice(selected.value, form.dataset.correct);
      feedback.hidden = false;
      feedback.dataset.state = isCorrect ? 'correct' : 'incorrect';
      feedback.textContent = isCorrect
        ? form.dataset.correctFeedback
        : form.dataset.incorrectFeedback;
      submit.textContent = isCorrect ? '已完成本题' : '再想一次';
    });
  }

  window.SEOQuiz = { gradeChoice, bind };
}());
