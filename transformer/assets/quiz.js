/* 通用测验组件：TeachQuiz.mount(container, questions) */
window.TeachQuiz = {
  mount: function (container, questions) {
    var answered = 0;
    var correct = 0;

    var score = document.createElement("div");
    score.className = "score";

    questions.forEach(function (q, qi) {
      var block = document.createElement("div");
      block.className = "q";

      var num = document.createElement("div");
      num.className = "q-num";
      num.textContent = "问题 " + (qi + 1) + " / " + questions.length;

      var text = document.createElement("div");
      text.className = "q-text";
      text.textContent = q.q;

      var opts = document.createElement("div");
      opts.className = "opts";

      var why = document.createElement("div");
      why.className = "why";
      why.textContent = q.why;

      q.options.forEach(function (label, oi) {
        var btn = document.createElement("button");
        btn.className = "opt";
        btn.type = "button";
        btn.textContent = String.fromCharCode(65 + oi) + "　" + label;
        btn.addEventListener("click", function () {
          if (block.dataset.answered === "1") return;
          block.dataset.answered = "1";
          answered += 1;
          var isRight = oi === q.answer;
          if (isRight) correct += 1;
          Array.prototype.forEach.call(opts.children, function (b, bi) {
            b.disabled = true;
            if (bi === q.answer) b.classList.add("correct");
            else if (bi === oi) b.classList.add("wrong");
          });
          why.classList.add("show");
          why.style.borderLeftColor = isRight ? "var(--good)" : "var(--bad)";
          score.textContent = "已答 " + answered + " / " + questions.length +
            "　·　答对 " + correct + " 题";
        });
        opts.appendChild(btn);
      });

      block.appendChild(num);
      block.appendChild(text);
      block.appendChild(opts);
      block.appendChild(why);
      container.appendChild(block);
    });

    score.textContent = "尚未作答";
    container.appendChild(score);
  }
};
