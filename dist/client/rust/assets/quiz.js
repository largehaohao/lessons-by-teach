/* ============================================================
   可复用测验组件（quiz widget）v2
   ============================================================
   用法：在 lesson 的 <head> 中 <script src="../assets/quiz.js" defer></script>
   正文中插入：

     <div class="quiz" data-question="..." data-options='["A","B","C"]' data-answer="1" data-feedback="..."></div>

   约定：
   - data-answer 是正确选项的下标（0-based）
   - 选项尽量等长（字数/字符数一致），避免透露答案
   - 提交后立即反馈：正确选项标绿、错误选项标红，并显示解释
   ============================================================ */

(function () {
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.quiz').forEach(function (quiz) {
      var question = quiz.getAttribute('data-question');
      var options = JSON.parse(quiz.getAttribute('data-options'));
      var answer = parseInt(quiz.getAttribute('data-answer'), 10);
      var feedback = quiz.getAttribute('data-feedback') || '';

      var box = document.createElement('div');
      box.className = 'quiz-box';

      var q = document.createElement('div');
      q.className = 'quiz-q';
      var tag = document.createElement('span');
      tag.className = 'q-tag';
      tag.textContent = 'QUIZ';
      q.appendChild(tag);
      q.appendChild(document.createTextNode(question));
      box.appendChild(q);

      options.forEach(function (opt, i) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-opt';
        btn.setAttribute('data-i', i);

        var mark = document.createElement('span');
        mark.className = 'mark';
        mark.textContent = i === answer ? '\u2713' : '\u2717';

        var label = document.createElement('span');
        label.textContent = opt;

        btn.appendChild(mark);
        btn.appendChild(label);

        btn.addEventListener('click', function () {
          var all = box.querySelectorAll('.quiz-opt');
          all.forEach(function (b) { b.disabled = true; });
          if (i === answer) {
            btn.classList.add('correct');
          } else {
            btn.classList.add('wrong');
            all[answer].classList.add('correct');
          }
          if (feedback) box.classList.add('answered');
        });

        box.appendChild(btn);
      });

      if (feedback) {
        var f = document.createElement('div');
        f.className = 'quiz-feedback';
        f.textContent = feedback;
        box.appendChild(f);
      }

      quiz.replaceWith(box);
    });
  });
})();