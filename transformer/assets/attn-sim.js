// Reusable attention playground: 3 logits sliders -> softmax weights -> weighted mix.
// Elements: input#w0,#w1,#w2, span#v0..#out, div#cells
(function () {
  function softmax(xs) {
    const m = Math.max(...xs);
    const es = xs.map(x => Math.exp(x - m));
    const s = es.reduce((a, b) => a + b, 0);
    return es.map(e => e / s);
  }
  function render(scope) {
    const vals = [0, 1, 2].map(i => parseFloat(scope.querySelector('#w' + i).value));
    const w = softmax(vals);
    const V = [1.0, 4.0, 7.0]; // toy values for 猫/追/鼠
    const out = w[0] * V[0] + w[1] * V[1] + w[2] * V[2];
    w.forEach((x, i) => {
      scope.querySelector('#v' + i).textContent = x.toFixed(2);
      const cell = scope.querySelector('#c' + i);
      if (cell) cell.style.opacity = (0.25 + 0.75 * x).toFixed(2);
    });
    scope.querySelector('#out').textContent = out.toFixed(2);
    scope.querySelector('#eq').textContent =
      `softmax([${vals.map(v => v.toFixed(1)).join(', ')}]) = [${w.map(x => x.toFixed(2)).join(', ')}] → 输出 = ${w.map((x, i) => x.toFixed(2) + '×' + V[i].toFixed(0)).join(' + ')} = ${out.toFixed(2)}`;
  }
  document.querySelectorAll('[data-attn-sim]').forEach(scope => {
    scope.querySelectorAll('input[type=range]').forEach(inp =>
      inp.addEventListener('input', () => render(scope)));
    render(scope);
  });
})();
