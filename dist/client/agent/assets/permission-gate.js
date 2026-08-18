document.querySelectorAll("[data-permission-card]").forEach((card) => {
  const answer = card.dataset.permissionAnswer;
  const result = card.querySelector("[data-permission-result]");
  const choices = card.querySelectorAll("[data-permission-choice]");

  choices.forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.permissionChoice === answer;

      choices.forEach((choice) => {
        choice.classList.remove("is-correct", "is-wrong");
      });
      button.classList.add(correct ? "is-correct" : "is-wrong");
      result.textContent = button.dataset.permissionFeedback;
    });
  });
});
