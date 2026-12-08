/* 教学用的通用小工具，供各课复用 */
window.TeachTools = {
  softmax: function (z) {
    var m = Math.max.apply(null, z);
    var e = z.map(function (v) { return Math.exp(v - m); });
    var s = e.reduce(function (a, b) { return a + b; }, 0);
    return e.map(function (v) { return v / s; });
  },
  layerNorm: function (x, gamma, beta, eps) {
    eps = eps || 1e-5;
    var n = x.length;
    var mean = x.reduce(function (a, b) { return a + b; }, 0) / n;
    var varr = x.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / n;
    var denom = Math.sqrt(varr + eps);
    return x.map(function (v, i) {
      return (gamma ? gamma[i] : 1) * (v - mean) / denom + (beta ? beta[i] : 0);
    });
  },
  /* 中文数量级 */
  num: function (x) {
    if (x >= 1e9) return (x / 1e9).toFixed(1) + "B";
    if (x >= 1e6) return (x / 1e6).toFixed(1) + "M";
    if (x >= 1e3) return (x / 1e3).toFixed(1) + "K";
    return String(Math.round(x));
  },
  heatColor: function (w) {
    /* 权重 → 砖红色深浅 */
    var a = 0.06 + 0.94 * w;
    return "rgba(138, 51, 36, " + a.toFixed(3) + ")";
  }
};
