/*
 * quiz.js — 可复用测验组件
 *
 * 用法: 在 HTML 里放一个 <div class="quiz" data-json='{...}'></div>
 *
 * data-json 结构:
 * {
 *   "title": "小测验",
 *   "questions": [
 *     {
 *       "q": "问题文字",
 *       "options": ["选项A", "选项B", "选项C", "选项D"],
 *       "answer": 0,          // 正确选项的索引
 *       "explain": "答案解析"
 *     }
 *   ]
 * }
 *
 * 提示: 为保证不通过格式泄露答案, 选项尽量等长。
 */
(function () {
  function build(data) {
    const box = document.createElement("div");
    box.className = "quiz-box";
    const h = document.createElement("h3");
    h.textContent = data.title || "小测验";
    box.appendChild(h);

    let answered = 0;
    const total = data.questions.length;

    data.questions.forEach(function (item, i) {
      const q = document.createElement("div");
      q.className = "quiz-q";

      const qt = document.createElement("p");
      qt.className = "quiz-qtext";
      qt.textContent = (i + 1) + ". " + item.q;
      q.appendChild(qt);

      const opts = document.createElement("div");
      opts.className = "quiz-opts";

      item.options.forEach(function (opt, j) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = opt;
        b.className = "quiz-opt";
        b.addEventListener("click", function () {
          if (b.getAttribute("data-used")) return;
          b.setAttribute("data-used", "1");
          if (j === item.answer) {
            b.classList.add("quiz-opt-correct");
          } else {
            b.classList.add("quiz-opt-wrong");
            opts.children[item.answer].classList.add("quiz-opt-correct");
          }
          if (!q.querySelector(".quiz-expl")) {
            const ex = document.createElement("p");
            ex.className = "quiz-expl";
            ex.textContent = item.explain;
            q.appendChild(ex);
            answered++;
            if (answered === total) showScore();
          }
        });
        opts.appendChild(b);
      });

      q.appendChild(opts);
      box.appendChild(q);
    });

    const scoreWrap = document.createElement("div");

    function showScore() {
      const correct = box.querySelectorAll(".quiz-opt-correct").length;
      scoreWrap.className = "quiz-score";
      scoreWrap.textContent = "得分: " + correct + " / " + total;
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "quiz-reset";
      reset.textContent = "再试一次";
      reset.addEventListener("click", function () {
        const holder = document.createElement("div");
        box.parentNode.replaceChild(holder, box);
        holder.replaceWith(build(data));
      });
      scoreWrap.appendChild(reset);
      box.appendChild(scoreWrap);
    }

    return box;
  }

  function init() {
    document.querySelectorAll(".quiz[data-json]").forEach(function (root) {
      let data;
      try {
        data = JSON.parse(root.getAttribute("data-json"));
      } catch (e) {
        root.textContent = "测验数据格式错误: " + e.message;
        return;
      }
      const el = build(data);
      root.replaceWith(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();