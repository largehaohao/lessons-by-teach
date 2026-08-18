document.querySelectorAll("[data-context-card]").forEach((card) => {
  const answer = card.dataset.contextAnswer;
  const result = card.querySelector("[data-context-result]");
  const choices = card.querySelectorAll("[data-context-choice]");

  choices.forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.contextChoice === answer;

      choices.forEach((choice) => {
        choice.classList.remove("is-correct", "is-wrong");
      });
      button.classList.add(correct ? "is-correct" : "is-wrong");
      result.textContent = button.dataset.contextFeedback;
    });
  });
});
