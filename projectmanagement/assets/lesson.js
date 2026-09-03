(function () {
  "use strict";

  function getStorage() {
    try {
      return window.localStorage;
    } catch (error) {
      return null;
    }
  }

  function read(storage, key) {
    if (!storage) return null;

    try {
      return storage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function write(storage, key, value) {
    if (!storage) return;

    try {
      storage.setItem(key, value);
    } catch (error) {
      // Storage is optional; a blocked or full store must not stop the lesson.
    }
  }

  function getInputType(element) {
    try {
      return String(
        element.type ||
          (typeof element.getAttribute === "function" && element.getAttribute("type")) ||
          "text"
      ).toLowerCase();
    } catch (error) {
      return "";
    }
  }

  function isSupportedField(element) {
    var tagName;

    try {
      tagName = String(element.tagName || "").toLowerCase();
    } catch (error) {
      return false;
    }

    if (tagName === "textarea" || tagName === "select") return true;
    if (tagName !== "input") return false;

    var type = getInputType(element);
    return type !== "" && type !== "file" && type !== "radio" && type !== "checkbox";
  }

  function initSavedField(element, storage) {
    try {
      if (!isSupportedField(element)) return;

      var key = element.dataset.saveKey;

      if (!key) return;

      var saved = read(storage, key);

      if (saved !== null) {
        try {
          element.value = saved;
        } catch (error) {
          // A field can reject programmatic restoration; leave its default value.
        }
      }

      try {
        element.addEventListener("input", function () {
          try {
            write(storage, key, element.value);
          } catch (error) {
            // A broken field must not prevent other lesson controls from working.
          }
        });
      } catch (error) {
        // Event registration is optional when a field is no longer usable.
      }
    } catch (error) {
      // Isolate malformed fields so the remaining page can still initialize.
    }
  }

  function initCompletion(element, storage) {
    try {
      var key = element.dataset.completeKey;

      if (!key) return;

      var saved = read(storage, key);

      if (saved !== null) {
        try {
          element.checked = saved === "true";
        } catch (error) {
          // A completion control can reject programmatic restoration.
        }
      }

      try {
        element.addEventListener("change", function () {
          try {
            write(storage, key, String(Boolean(element.checked)));
          } catch (error) {
            // Completion persistence is optional and must remain non-blocking.
          }
        });
      } catch (error) {
        // Event registration is optional when a completion control is unusable.
      }
    } catch (error) {
      // Isolate malformed completion controls from the rest of the page.
    }
  }

  // 完成度摘要数据：统计 main[data-progress-key] 下带 data-complete-key 的
  // 复选框（总数 / 已勾选数），以 "done/total" 写入 localStorage（键为
  // data-progress-key 的值），供后续课程索引页读取。只做汇总计数，不改变
  // 各复选框自身 data-complete-key 的持久化行为。
  function updateProgressSummary(storage) {
    try {
      var main = document.querySelector("main[data-progress-key]");

      if (!main) return;

      var key = main.dataset.progressKey;

      if (!key) return;

      var boxes = main.querySelectorAll("[data-complete-key]");

      if (!boxes.length) return;

      var done = 0;

      boxes.forEach(function (box) {
        if (box.checked) done += 1;
      });

      write(storage, key, done + "/" + boxes.length);
    } catch (error) {
      // A missing or malformed progress block must not stop lesson initialization.
    }
  }

  function initProgressSummary(storage) {
    try {
      var main = document.querySelector("main[data-progress-key]");

      if (!main) return;

      updateProgressSummary(storage);

      main.querySelectorAll("[data-complete-key]").forEach(function (box) {
        try {
          box.addEventListener("change", function () {
            updateProgressSummary(storage);
          });
        } catch (error) {
          // A broken control must not prevent the summary from updating elsewhere.
        }
      });
    } catch (error) {
      // Isolate malformed progress markup from the rest of the page.
    }
  }

  function init() {
    var storage = getStorage();

    document.querySelectorAll("[data-save-key]").forEach(function (element) {
      initSavedField(element, storage);
    });

    document.querySelectorAll("[data-complete-key]").forEach(function (element) {
      initCompletion(element, storage);
    });

    initProgressSummary(storage);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
