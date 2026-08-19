(function () {
  const KEY = "learn-course-progress";
  let done = JSON.parse(localStorage.getItem(KEY) || "{}");
  const save = () => localStorage.setItem(KEY, JSON.stringify(done));

  const totalEl = document.getElementById("total-prog");
  let totalDone = 0;
  let totalAll = 0;

  document.querySelectorAll("section.course").forEach((section) => {
    const ol = section.querySelector("ol.list");
    const lis = Array.from(ol.querySelectorAll("li"));
    const hrefs = lis.map((li) => li.querySelector("a").getAttribute("href"));

    const badge = document.createElement("span");
    badge.className = "prog";
    const toggle = document.createElement("button");
    toggle.className = "fold";
    toggle.setAttribute("type", "button");
    toggle.setAttribute("aria-label", "展开或收起本课程");
    section.querySelector("h2").appendChild(badge, toggle);

    let userCollapsed = false;

    const update = () => {
      const n = hrefs.filter((h) => done[h]).length;
      const all = n === hrefs.length;
      lis.forEach((li) => {
        const h = li.querySelector("a").getAttribute("href");
        li.classList.toggle("done", !!done[h]);
      });
      badge.textContent = all ? "✓ 全部完成" : `${n}/${hrefs.length} 完成`;
      badge.classList.toggle("complete", all);
      section.classList.toggle("closed", all || userCollapsed);
      toggle.textContent = all || userCollapsed ? "展开" : "收起";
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
      userCollapsed = !userCollapsed;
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