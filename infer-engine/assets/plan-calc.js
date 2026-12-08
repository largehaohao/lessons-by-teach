// 内存计划计算器：用 engine/include/strata/plan/plan.hpp 里的真实常数算一台机器能装多少专家
(function () {
  var KV_PER_TOKEN = 13056;   // plan.hpp kv_bytes_per_token(g)：12 层 QSA，每 token 13,056 B
  var STATE_GB = 0.1177;      // plan.hpp state_bytes(g)：36 层 GDN 的递归状态，固定，不可回收
  var BLOB_GB = 0.0013824;    // plan.hpp Costs::expert_blob：一个专家槽 1,382,400 B
  var EXPERTS = 24576;

  function gb(x) { return x.toFixed(2) + " GB"; }

  function mount(el) {
    if (!el) return;
    function read(id) { return parseFloat(document.getElementById(id).value); }

    function update() {
      var free = read("pc-free");
      var dense = read("pc-dense");
      var ctx = read("pc-ctx");

      var pool = free - dense;                       // 每卡能拿来装 KV + 专家的显存
      var kv = (ctx * KV_PER_TOKEN) / 1e9;
      var rest = pool - kv - STATE_GB;
      var slots = rest > 0 ? Math.floor(rest / BLOB_GB) : 0;
      var cov = slots / EXPERTS;
      var cov2 = Math.min(1, cov * 2);

      var kvOut = document.getElementById("pc-kv");
      var restOut = document.getElementById("pc-rest");
      var slotOut = document.getElementById("pc-slots");
      var covOut = document.getElementById("pc-cov");
      var cov2Out = document.getElementById("pc-cov2");
      var bar1 = document.getElementById("pc-bar1");
      var bar2 = document.getElementById("pc-bar2");

      if (kvOut) kvOut.textContent = gb(kv);
      if (restOut) restOut.textContent = rest > 0 ? gb(rest) : "装不下";
      if (slotOut) slotOut.textContent = slots.toLocaleString("en-US") + " 个";
      if (covOut) covOut.textContent = (cov * 100).toFixed(1) + "%";
      if (cov2Out) cov2Out.textContent = (cov2 * 100).toFixed(1) + "%";
      if (bar1) bar1.style.width = Math.min(100, cov * 100).toFixed(1) + "%";
      if (bar2) bar2.style.width = Math.min(100, cov2 * 100).toFixed(1) + "%";
    }

    var inputs = el.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) inputs[i].addEventListener("input", update);
    var presets = el.querySelectorAll("[data-ctx]");
    for (var j = 0; j < presets.length; j++) {
      presets[j].addEventListener("click", function () {
        document.getElementById("pc-ctx").value = this.getAttribute("data-ctx");
        update();
      });
    }
    update();
  }

  window.PlanCalc = { mount: mount };
})();
