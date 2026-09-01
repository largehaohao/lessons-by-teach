/* ============================================================
   代码块组件（.codeblock）—— 复制按钮
   ============================================================
   用法：<script src="../assets/code.js" defer></script>
   配合 .codeblock 结构使用：

     <div class="codeblock">
       <div class="cb-head">
         <span class="dots"><i></i><i></i><i></i></span>
         <span class="cb-file">main.rs</span>
         <button class="cb-copy" type="button">复制</button>
       </div>
       <pre>...</pre>
     </div>

   若代码块头部不写复制按钮，本脚本会自动补一个。
   ============================================================ */

(function () {
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.codeblock').forEach(function (block) {
      var head = block.querySelector('.cb-head');
      if (!head) return;

      var btn = head.querySelector('.cb-copy');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cb-copy';
        btn.textContent = '\u590D\u5236';
        head.appendChild(btn);
      }

      var pre = block.querySelector('pre');
      if (!pre) return;

      btn.addEventListener('click', function () {
        var text = pre.innerText;
        var done = function () {
          btn.textContent = '\u5DF2\u590D\u5236';
          setTimeout(function () { btn.textContent = '\u590D\u5236'; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done);
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          done();
        }
      });
    });
  });
})();