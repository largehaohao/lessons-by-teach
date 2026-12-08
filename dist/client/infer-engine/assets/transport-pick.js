// 传输方式选择器：复刻 engine/src/mgpu/transport_choice.cpp 里 choose_mode() 的 Auto 分支
(function () {
  function mount(el) {
    if (!el) return;
    var proven = document.getElementById("tp-proven");
    var nvlink = document.getElementById("tp-nvlink");
    var p2p = document.getElementById("tp-p2p");
    var staged = document.getElementById("tp-staged");
    var latP = document.getElementById("tp-latp");
    var latS = document.getElementById("tp-lats");
    var outMode = document.getElementById("tp-mode");
    var outWhy = document.getElementById("tp-why");
    var okBw = document.getElementById("tp-ok-bw");
    var okLat = document.getElementById("tp-ok-lat");

    function update() {
      var g = parseFloat(p2p.value);
      var s = parseFloat(staged.value);
      var lp = parseFloat(latP.value);
      var ls = parseFloat(latS.value);
      var fast = s > 0 ? g >= 0.8 * s : true;             // gbps_p2p >= 0.8 * gbps_staged
      var latOk = ls <= 0 || lp <= 0 || lp <= ls;         // lat_p2p_us <= lat_staged_us
      var mode, why;

      if (!proven.checked) {
        mode = "host_staged";
        why = "P2P 没有被证明（数据测试没通过或没有 P2P 路径）→ 只能走主机内存中转。";
      } else if (nvlink.checked) {
        mode = "peer_copy";
        why = "NVLink 对：直接 peer copy，不再比较带宽和延迟。";
      } else if (fast && latOk) {
        mode = "peer_copy";
        why = "P2P 已被证明，带宽不低于 staged 的八成，延迟也不差 → 直接 peer copy。";
      } else {
        mode = "host_staged";
        var bad = [];
        if (!fast) bad.push("带宽不到 staged 的八成");
        if (!latOk) bad.push("延迟比 staged 更差");
        why = "P2P 虽然可用，但" + bad.join("、") + " → 中转反而更快。";
      }
      if (fast && latOk) {
        okBw.textContent = "✓ " + g.toFixed(1) + " ≥ " + (0.8 * s).toFixed(1) + " GB/s";
        okLat.textContent = "✓ " + lp.toFixed(1) + " ≤ " + ls.toFixed(1) + " µs";
      } else {
        okBw.textContent = (fast ? "✓ " : "✗ ") + g.toFixed(1) + " vs 门槛 " + (0.8 * s).toFixed(1) + " GB/s";
        okLat.textContent = (latOk ? "✓ " : "✗ ") + lp.toFixed(1) + " vs " + ls.toFixed(1) + " µs";
      }
      outMode.textContent = mode;
      outWhy.textContent = why;
    }

    var inputs = el.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) inputs[i].addEventListener("input", update);
    update();
  }

  window.TransportPick = { mount: mount };
})();
