/* 缓存命中率小模型：Zipf 热度分布下，"缓存多少专家"能换到"多少命中"
   TeachZipf.mount(container)
   说明：这是通用缓存模型，用来解释机制；数字不是 Strata 的实测。 */
window.TeachZipf = {
  mount: function (root) {
    var N = 24576;              // 专家总数（文档口径）
    var TOP = 10;               // 每层每 token 走几个专家
    var state = { cap: 80, s: 1.0 };

    function row(key, label, min, max, step) {
      var wrap = document.createElement("div");
      wrap.className = "ctl-row";
      var l = document.createElement("div");
      l.className = "ctl-label";
      l.textContent = label;
      var input = document.createElement("input");
      input.type = "range";
      input.min = min; input.max = max; input.step = step;
      input.value = state[key];
      input.dataset.key = key;
      var v = document.createElement("div");
      v.className = "ctl-val";
      v.dataset.val = key;
      input.addEventListener("input", function () {
        state[key] = parseFloat(input.value);
        render();
      });
      wrap.appendChild(l); wrap.appendChild(input); wrap.appendChild(v);
      return wrap;
    }

    root.appendChild(row("cap", "能装下的专家占比 (%)", 10, 100, 1));
    root.appendChild(row("s", "热度集中度 s", 0.8, 1.6, 0.05));

    var out = document.createElement("div");
    out.className = "roof-out";
    out.innerHTML =
      '<div class="roof-sub">命中率（被路由到、且已经在卡上的比例）</div>' +
      '<div class="roof-big" data-out="hit">–</div>' +
      '<div class="roof-bar"><i data-out="bar"></i></div>' +
      '<div class="roof-sub">每层每 token 的 ' + TOP + ' 次路由里，约 <span data-out="miss">–</span> 次要等 CPU 或等搬运</div>';
    root.appendChild(out);

    function render() {
      root.querySelectorAll("[data-val]").forEach(function (el) {
        var k = el.dataset.val;
        el.textContent = k === "s" ? state[k].toFixed(2) : state[k] + "%";
      });

      var C = Math.round(N * state.cap / 100);
      var s = state.s;
      var total = 0, top = 0;
      for (var i = 1; i <= N; i++) {
        var p = 1 / Math.pow(i, s);
        total += p;
        if (i <= C) top += p;
      }
      var hit = top / total;
      var missPer = TOP * (1 - hit);

      out.querySelector('[data-out="hit"]').textContent = (hit * 100).toFixed(1) + "%";
      out.querySelector('[data-out="miss"]').textContent = missPer.toFixed(2) + " 次";
      out.querySelector('[data-out="bar"]').style.width = (hit * 100).toFixed(1) + "%";
    }

    render();
  }
};
