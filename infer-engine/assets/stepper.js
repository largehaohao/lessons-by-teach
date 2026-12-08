/* Stepper：把一张 SVG 图拆成可点击的若干步
   TeachStepper.mount(root, steps)
   steps: [{ targets: ["id1","id2"], caption: "这一步发生了什么" }]
   root 内需要：svg、.st-caption、.st-dots、[data-act=prev]、[data-act=next]、.st-idx
   被 targets 点名的 SVG 元素需要有 class="spot"（CSS 里控制淡入高亮） */
window.TeachStepper = {
  mount: function (root, steps) {
    var svg = root.querySelector("svg");
    var cap = root.querySelector(".st-caption");
    var dots = root.querySelector(".st-dots");
    var idx = root.querySelector(".st-idx");
    var prev = root.querySelector('[data-act="prev"]');
    var next = root.querySelector('[data-act="next"]');
    var i = 0;

    steps.forEach(function () {
      var d = document.createElement("span");
      d.className = "st-dot";
      dots.appendChild(d);
    });

    function render() {
      svg.querySelectorAll(".spot").forEach(function (el) { el.classList.remove("on"); });
      steps[i].targets.forEach(function (id) {
        var el = svg.querySelector("#" + id);
        if (el) el.classList.add("on");
      });
      cap.textContent = steps[i].caption;
      idx.textContent = (i + 1) + " / " + steps.length;
      Array.prototype.forEach.call(dots.children, function (d, di) {
        d.classList.toggle("on", di <= i);
      });
      prev.disabled = i === 0;
    }

    prev.addEventListener("click", function () { if (i > 0) { i--; render(); } });
    next.addEventListener("click", function () { if (i < steps.length - 1) { i++; render(); } else { i = 0; render(); } });
    render();
  }
};
