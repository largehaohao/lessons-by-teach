/* 投机解码的收益估算：期望接受长度 = 1 + p + p^2 + ... + p^k（k 个 draft）
   TeachSpec.mount(container)
   注意：这是"draft 独立同分布"的教科书公式，真实 draft 有前缀相关性，只能当量级参考。 */
window.TeachSpec = {
  mount: function (root) {
    var K = 3;                 // 文档：MTP 一次猜最多 3 个
    var COST = 1.5;            // 一次验证的成本约等于 1.5 个普通 decode 步（估算）
    var state = { p: 0.70 };

    var row = document.createElement("div");
    row.className = "ctl-row";
    var l = document.createElement("div");
    l.className = "ctl-label";
    l.textContent = "单个 draft 被接受的概率 p";
    var input = document.createElement("input");
    input.type = "range";
    input.min = 0.30; input.max = 0.95; input.step = 0.01;
    input.value = state.p;
    var v = document.createElement("div");
    v.className = "ctl-val";
    v.textContent = state.p.toFixed(2);
    input.addEventListener("input", function () {
      state.p = parseFloat(input.value);
      v.textContent = state.p.toFixed(2);
      render();
    });
    row.appendChild(l); row.appendChild(input); row.appendChild(v);
    root.appendChild(row);

    var out = document.createElement("div");
    out.className = "roof-out";
    out.innerHTML =
      '<div class="roof-sub">一次验证平均产出几个 token</div>' +
      '<div class="roof-big" data-out="ep">–</div>' +
      '<div class="roof-bar"><i data-out="bar"></i></div>' +
      '<div class="roof-sub">若一次验证的开销是普通一步的 ' + COST + ' 倍，净加速约 ' +
      '<span data-out="sp">–</span> 倍</div>';
    root.appendChild(out);

    function render() {
      var p = state.p;
      var e = 0;
      for (var i = 0; i <= K; i++) e += Math.pow(p, i);
      var sp = e / COST;
      out.querySelector('[data-out="ep"]').textContent = e.toFixed(2) + " 个";
      out.querySelector('[data-out="sp"]').textContent = sp.toFixed(2);
      out.querySelector('[data-out="bar"]').style.width = Math.min(100, (sp / 3) * 100).toFixed(1) + "%";
    }

    render();
  }
};
