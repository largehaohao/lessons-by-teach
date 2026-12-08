/* Roofline 计算器：估 decode 的 tok/s 上界
   TeachRoofline.mount(container)
   模型：每生成一个 token，至少要把该 token 会用到的权重从显存读一遍。
        bytes = 参数量 × 激活比例 × 位宽 / 8
        上界 tok/s ≈ 带宽 / bytes
*/
window.TeachRoofline = {
  mount: function (root) {
    var state = { params: 7, active: 100, bits: 4, bw: 288 };

    var presets = [
      { label: "7B · 4bit · 4060 Ti", s: { params: 7, active: 100, bits: 4, bw: 288 } },
      { label: "70B · 2bit · RTX 5070", s: { params: 70, active: 100, bits: 2, bw: 672 } },
      { label: "125B MoE · 2bit", s: { params: 125, active: 2, bits: 2, bw: 672 } }
    ];

    function row(key, label, min, max, step, fmt) {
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

    // 控件
    var controls = document.createElement("div");
    controls.appendChild(row("params", "参数量 (B)", 1, 200, 1));
    controls.appendChild(row("active", "每 token 激活比例 (%)", 1, 100, 1));
    controls.appendChild(row("bits", "位宽 (bit)", 2, 16, 1));
    controls.appendChild(row("bw", "显存带宽 (GB/s)", 100, 1200, 10));
    root.appendChild(controls);

    // 预设
    var pbox = document.createElement("div");
    pbox.className = "controls";
    var pl = document.createElement("span");
    pl.className = "ctl-label";
    pl.textContent = "载入例子：";
    pbox.appendChild(pl);
    presets.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "st-btn";
      b.textContent = p.label;
      b.addEventListener("click", function () {
        Object.keys(p.s).forEach(function (k) { state[k] = p.s[k]; });
        root.querySelectorAll("input[type=range]").forEach(function (i) {
          i.value = state[i.dataset.key];
        });
        render();
      });
      pbox.appendChild(b);
    });
    root.appendChild(pbox);

    // 结果
    var out = document.createElement("div");
    out.className = "roof-out";
    out.innerHTML =
      '<div class="roof-sub">每生成一个 token 要读的权重</div>' +
      '<div class="roof-big" data-out="gb">–</div>' +
      '<div class="roof-bar"><i data-out="bar"></i></div>' +
      '<div class="roof-sub">上界 <span data-out="tps">–</span> tok/s　·　' +
      '对比 8B 密模型同带宽的 <span data-out="base">–</span> tok/s</div>';
    root.appendChild(out);

    var fmtB = function (b) {
      if (b < 1) return (b * 1024).toFixed(0) + " MB";
      return b.toFixed(2) + " GB";
    };

    function render() {
      root.querySelectorAll("[data-val]").forEach(function (el) {
        var k = el.dataset.val;
        el.textContent = k === "active" ? state[k] + "%" : (k === "bits" ? state[k] : state[k]);
      });

      var bytesB = state.params * 1e9 * (state.active / 100) * (state.bits / 8);
      var gb = bytesB / 1e9;
      var tps = state.bw / gb;
      var base = state.bw / (8 * 1e9 * (state.bits / 8));

      out.querySelector('[data-out="gb"]').textContent = fmtB(gb);
      out.querySelector('[data-out="tps"]').textContent = Math.round(tps).toLocaleString();
      out.querySelector('[data-out="base"]').textContent = Math.round(base);
      var w = Math.max(4, Math.min(100, (base / tps) * 100));
      out.querySelector('[data-out="bar"]').style.width = w + "%";
    }

    render();
  }
};
