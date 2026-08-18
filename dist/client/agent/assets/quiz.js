document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  const answer = quiz.dataset.answer;
  const feedback = quiz.querySelector("[data-feedback]");
  const correctFeedback =
    quiz.dataset.correctFeedback ||
    "正确。环境反馈表明信息缺失，应先补足上下文。";
  const wrongFeedback =
    quiz.dataset.wrongFeedback ||
    "再想一步：先根据环境反馈判断缺少了什么。";

  quiz.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.choice === answer;
      button.classList.toggle("is-correct", correct);
      button.classList.toggle("is-wrong", !correct);
      feedback.textContent = correct
        ? correctFeedback
        : button.dataset.choiceFeedback || wrongFeedback;
    });
  });
});
