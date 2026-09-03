// Reusable quiz widget: click option -> immediate feedback.
// Usage: <div class="quiz" data-answer="B">
//   <button data-opt="A">…</button> … <div class="feedback" data-for="A">…</div> …
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.quiz button[data-opt]');
  if (!btn) return;
  const quiz = btn.closest('.quiz');
  const right = quiz.dataset.answer;
  const picked = btn.dataset.opt;
  quiz.querySelectorAll('button').forEach(b => b.classList.remove('correct', 'wrong'));
  quiz.querySelectorAll('.feedback').forEach(f => f.classList.remove('show', 'ok', 'no'));
  const fb = quiz.querySelector(`.feedback[data-for="${picked}"]`);
  if (picked === right) {
    btn.classList.add('correct');
    if (fb) { fb.classList.add('show', 'ok'); }
  } else {
    btn.classList.add('wrong');
    const rightBtn = quiz.querySelector(`button[data-opt="${right}"]`);
    if (rightBtn) rightBtn.classList.add('correct');
    if (fb) { fb.classList.add('show', 'no'); }
  }
});
