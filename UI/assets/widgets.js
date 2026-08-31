/* ============================================================
   UI 设计课程 · 共享交互组件
   依赖：assets/style.css
   组件：
     1. before/after 切换器  →  .demo[data-demo]
     2. 测验引擎             →  <div class="quiz" data-quiz='...JSON...'>
   ============================================================ */

/* ---------- 1. Before / After 切换 ---------- */
document.querySelectorAll(".demo[data-demo]").forEach(function (demo) {
  var panels = demo.querySelectorAll(".demo__panel");
  var toggle = demo.querySelector(".demo__toggle");
  if (!panels.length || !toggle) return;

  function show(name) {
    panels.forEach(function (p) {
      p.hidden = p.dataset.panel !== name;
    });
    toggle.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.show === name);
    });
  }

  toggle.querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () { show(b.dataset.show); });
  });

  show(demo.dataset.demo); // 初始显示的面板
});

/* ---------- 2. 测验引擎 ----------
   data-quiz 属性为 JSON：
   { "q": "题干", "n": "Q1",
     "answers": ["答案A", "答案B", ...],
     "right": 0,
     "whyRight": "答对时的解释",
     "whyWrong": "答错时的解释" }
   答案必须等长（避免通过格式泄露答案）。
------------------------------------------------ */
document.querySelectorAll(".quiz[data-quiz]").forEach(function (el) {
  var data;
  try { data = JSON.parse(el.dataset.quiz); } catch (e) { return; }

  var qNum = document.createElement("span");
  qNum.className = "qnum";
  qNum.textContent = data.n || "Q";
  var qText = document.createElement("div");
  qText.textContent = data.q;

  var qBox = el.querySelector(".quiz__q") || document.createElement("div");
  qBox.className = "quiz__q";
  qBox.appendChild(qNum);
  qBox.appendChild(qText);
  if (!qBox.parentElement) el.appendChild(qBox);

  var answersBox = document.createElement("div");
  answersBox.className = "quiz__answers";

  var why = document.createElement("div");
  why.className = "quiz__why";

  var answered = false;
  (data.answers || []).forEach(function (text, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = text;
    btn.addEventListener("click", function () {
      if (answered) return;
      answered = true;

      var correct = i === data.right;
      answersBox.querySelectorAll("button").forEach(function (b, j) {
        b.disabled = true;
        if (j === data.right) b.classList.add("is-right");
        else if (j === i) b.classList.add("is-wrong");
      });

      why.textContent = correct ? data.whyRight : data.whyWrong;
      why.classList.add("is-visible", correct ? "good" : "bad");
    });
    answersBox.appendChild(btn);
  });

  el.appendChild(answersBox);
  el.appendChild(why);
});
