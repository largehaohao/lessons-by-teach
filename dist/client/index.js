(function () {
  const KEY = "learn-course-progress";
  const FOLD_KEY = "learn-course-fold";
  let done = JSON.parse(localStorage.getItem(KEY) || "{}");
  const save = () => localStorage.setItem(KEY, JSON.stringify(done));
  let fold = JSON.parse(localStorage.getItem(FOLD_KEY) || "{}");
  const saveFold = () => localStorage.setItem(FOLD_KEY, JSON.stringify(fold));

  const totalEl = document.getElementById("total-prog");
  let totalDone = 0;
  let totalAll = 0;

  document.querySelectorAll("section.course").forEach((section) => {
    const ol = section.querySelector("ol.list");
    const lis = Array.from(ol.querySelectorAll("li")).filter((li) => li.querySelector("a"));
    const hrefs = lis.map((li) => li.querySelector("a").getAttribute("href"));

    const badge = document.createElement("span");
    badge.className = "prog";
    const toggle = document.createElement("button");
    toggle.className = "fold";
    toggle.setAttribute("type", "button");
    toggle.setAttribute("aria-label", "展开或收起本课程");
    section.querySelector("h2").append(badge, toggle);

    const slug = (Array.from(section.classList).find((c) => c.startsWith("course-")) || "").slice(7);

    const update = () => {
      const n = hrefs.filter((h) => done[h]).length;
      const all = hrefs.length > 0 && n === hrefs.length;
      lis.forEach((li) => {
        const h = li.querySelector("a").getAttribute("href");
        li.classList.toggle("done", !!done[h]);
      });
      badge.textContent = hrefs.length
        ? all
          ? "✓ 全部完成"
          : `${n}/${hrefs.length} 完成`
        : "筹备中";
      badge.classList.toggle("complete", all);
      // 默认收起；只有手动展开过（且未再收起）才保持展开
      const closed = fold[slug] !== "open";
      section.classList.toggle("closed", closed);
      toggle.textContent = closed ? "展开" : "收起";
      totalDone += n;
      totalAll += hrefs.length;
      if (totalEl) totalEl.textContent = `已完成 ${totalDone}/${totalAll}`;
    };

    lis.forEach((li) => {
      const a = li.querySelector("a");
      const check = document.createElement("span");
      check.className = "check";
      check.textContent = "✓";
      check.setAttribute("role", "checkbox");
      check.setAttribute("aria-label", "标记本课完成");
      a.prepend(check);
      check.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const h = a.getAttribute("href");
        done[h] = !done[h];
        save();
        update();
      });
    });

    toggle.addEventListener("click", () => {
      fold[slug] = section.classList.contains("closed") ? "open" : "closed";
      saveFold();
      update();
    });

    update();
  });

  const reset = document.createElement("button");
  reset.className = "reset";
  reset.setAttribute("type", "button");
  reset.textContent = "重置进度";
  reset.addEventListener("click", () => {
    if (confirm("确定清除所有课程的学习进度？")) {
      localStorage.removeItem(KEY);
      location.reload();
    }
  });
  const footer = document.querySelector("footer");
  if (footer) footer.prepend(reset);
})();