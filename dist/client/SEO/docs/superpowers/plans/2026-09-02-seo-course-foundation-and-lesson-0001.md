# SEO Course Foundation and Lesson 0001 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the reusable teaching workspace and the first adaptive SEO lesson, so the learner can understand the search-to-click chain and demonstrate that understanding without owning a website.

**Architecture:** Use a static course hub, standalone HTML lessons, shared local CSS, and a small vanilla JavaScript quiz component. Long-term learning state lives in Markdown files in the workspace; quiz state is temporary browser state. Lessons 0002 through 0007 remain a roadmap until the learner's answers establish the next zone of proximal development.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Node.js built-in `assert`/`vm` for the small behavior test, local files only, no build tool, backend, account, API key, or third-party CDN.

---

## Scope Boundary

This plan implements the first delivery slice of the approved seven-lesson course. It creates the full workspace contract, the reference materials needed by every lesson, the course hub, and `lessons/0001-seo-map.html`. The roadmap for lessons 0002 through 0007 is recorded in the hub and design document, but those lessons are deliberately produced in later sessions after the learner completes the current exercise. This keeps the course adaptive rather than treating exposure as mastery.

## File Map

- Create `MISSION.md` to capture the learner's real-world reason, success criteria, constraints, and first-round exclusions.
- Create `RESOURCES.md` to hold annotated official sources and the current resource gap around first-party site data.
- Create `NOTES.md` to preserve the learner's language, pace, tool access, chosen page style, and teaching preferences.
- Create `index.html` as the static course hub and roadmap.
- Create `assets/lesson.css` as the only shared visual system for the course hub, references, and lessons.
- Create `assets/quiz.js` as the only shared client-side quiz behavior.
- Create `tests/quiz.test.js` as a dependency-free regression test for quiz grading.
- Create `reference/0001-seo-glossary.html` as a printable glossary for the first lesson and later lessons.
- Create `reference/0002-seo-diagnostic-checklist.html` as the reusable evidence-first diagnostic checklist.
- Create `lessons/0001-seo-map.html` as the first self-contained lesson.
- Do not create learning records yet: reading the lesson is not evidence of mastery. Write the first record only after the learner answers the retrieval exercise in a later turn.

## Task 1: Create the Teaching Metadata and Curated Sources

**Files:**
- Create: `MISSION.md`
- Create: `RESOURCES.md`
- Create: `NOTES.md`

- [ ] **Step 1: Write the mission file with the confirmed learner context**

Create `MISSION.md` with this content:

```md
# Mission: SEO 基础与工具

## Why
我想建立一套能迁移到个人网站、内容创作、电商增长和 SEO 工作中的基础判断框架。即使现在没有自己的站点，我也希望能看懂自然搜索流量如何形成，用工具找到证据，并提出可执行的优化建议。

## Success looks like
- 能解释搜索需求、抓取、索引、排名、点击和业务结果之间的关系
- 能对公开搜索词判断搜索意图并整理关键词分组
- 能对公开网页完成基础页面和技术 SEO 诊断
- 能使用至少三类工具取得证据，并区分事实与推测
- 能输出一份包含问题、证据、优先级和建议的简短 SEO 诊断

## Constraints
- 当前没有可操作的自有网站或域名
- 可以访问 Google 工具
- 课程使用公开网页、公开搜索结果、虚拟案例和官方演示数据练习
- 每课控制在 10 到 15 分钟，采用中文和导览型页面结构
- 课程通过短讲、图示、回忆练习和即时反馈推进

## Out of scope
- 大规模链接建设、外链购买或黑帽 SEO
- 企业级 SEO 平台、批量抓取和自动化 API 集成
- 付费搜索广告和社交媒体投放
- 复杂 JavaScript 渲染、国际化站点迁移等高级技术专题
```

- [ ] **Step 2: Record only the current teaching preferences**

Create `NOTES.md` with this content:

```md
# Teaching Notes

- Preferred language: 中文
- Learning path: 案例驱动的螺旋课程
- Lesson style: A 导览型，像精炼讲义一样复习
- Starting point: SEO 初学者，暂无自有网站
- Tool access: 可以访问 Google 工具
- Goals selected: 看懂全貌、页面诊断、关键词研究、工具使用
- Current delivery: 先制作 `0001-seo-map.html`，根据练习证据决定下一课难度
- Important boundary: Search Console 的站点数据需要属性验证，公开页面不能替代第一方数据
```

- [ ] **Step 3: Curate the initial knowledge sources with annotations**

Create `RESOURCES.md` with these exact entries. Keep the annotations because a bare URL is not useful during later review:

```md
# SEO Resources

## Knowledge

- [Google Search Central: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
  SEO 基础、帮助搜索引擎抓取/索引/理解内容的做法。用于第 0001、0004 课和总复习。
- [Google Search Central: How Search Works](https://developers.google.com/search/docs/fundamentals/how-search-works)
  解释 Google 如何抓取、索引并提供搜索结果。用于第 0001 课建立搜索链路模型。
- [Google Search Central: Crawling and Indexing Overview](https://developers.google.com/search/docs/crawling-indexing)
  汇总 sitemap、robots.txt、canonical、HTTP 状态和抓取控制。用于第 0005 课。
- [Google Search Central: Get Started with Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start)
  说明 Search Console 的用途、站点验证和监控边界。用于第 0006 课。
- [Google Search Central: Get Started with Google Trends](https://developers.google.com/search/docs/monitor-debug/trends-start)
  说明 Explore、Trending Now、地区、相关查询和关键词研究的使用方式。用于第 0003 课。
- [Google Analytics Help: Demo Account](https://support.google.com/analytics/answer/6367342)
  提供可访问的 Google Merchandise Store 与 Flood-It! 演示数据，适合没有自有站点时练习 GA4 报告。
- [PageSpeed Insights](https://pagespeed.web.dev/)
  对公开 URL 运行页面性能测试，适合第 0005、0006 课的公开页面练习。
- [web.dev: Web Vitals](https://web.dev/articles/vitals)
  解释 LCP、INP、CLS 和现场数据与实验室数据的关系。用于第 0005 课，避免把性能分数当成单一排名答案。

## Wisdom (Communities)

- [Google Search Central Help Community](https://support.google.com/webmasters/community?hl=en)
  用于遇到具体站点边界问题时观察其他站长的案例；社区回答必须回到官方文档核验，不能替代一手资料。

## Gaps

- 当前没有自有网站，因此不能用真实 Search Console 属性练习查询、索引覆盖或 URL Inspection 的第一方结果。后续如果获得站点权限，再补充真实数据练习。
- 关键词搜索量和竞争度工具的付费数据暂不作为基础课程前置条件，先用公开搜索结果和 Trends 的相对趋势建立判断能力。
```

- [ ] **Step 4: Verify the metadata files are present and non-empty**

Run:

```bash
test -s MISSION.md && test -s RESOURCES.md && test -s NOTES.md
```

Expected: exit code `0` and no output.

## Task 2: Build the Shared Reference Documents

**Files:**
- Create: `reference/0001-seo-glossary.html`
- Create: `reference/0002-seo-diagnostic-checklist.html`

- [ ] **Step 1: Define the glossary content before styling it**

Create `reference/0001-seo-glossary.html` with the shared stylesheet link, a link back to `../index.html`, and these terms in this order:

```text
SEO: 帮助搜索引擎理解内容，也帮助用户在搜索结果中判断是否访问的工作。
自然搜索: 未通过广告点击获得的搜索结果流量；不等于免费或必然稳定。
查询词: 用户输入搜索引擎的文字或语音表达。
SERP: Search Engine Results Page，搜索结果页。
抓取: 爬虫请求并读取网页、链接和资源的过程。
索引: 搜索引擎整理、存储并准备检索网页信息的过程；被抓取不等于一定入索引。
排名/展示: 搜索引擎针对具体查询选择、排序并呈现结果的过程。
搜索意图: 用户发出查询时想完成的任务，例如了解、比较、到达或购买。
展现: 页面在搜索结果中被显示一次；不等于获得一次点击。
点击: 用户从搜索结果进入页面的行为。
CTR: Click-through rate，点击次数除以展现次数的比例。
证据: 可以直接观察、记录或复现的事实；不能把猜测写成证据。
假设: 对原因的暂时解释，必须通过额外证据验证。
```

Use a compact definition list and a final “不要混淆” panel with these pairs: `抓取 ≠ 索引`, `索引 ≠ 排名`, `展现 ≠ 点击`, `相关 ≠ 因果`.

- [ ] **Step 2: Define the diagnostic checklist as evidence before advice**

Create `reference/0002-seo-diagnostic-checklist.html` with this checklist:

```text
1. 写清问题: 哪个 URL、哪个查询、哪个时间范围、哪个目标？
2. 记录事实: 页面上看到了什么，工具明确报告了什么？
3. 标记假设: 可能原因是什么，还有哪些解释没有排除？
4. 检查搜索链路: 发现/抓取、索引、展示、点击、业务结果分别有何证据？
5. 排优先级: 影响范围、证据强度、修复成本和用户价值如何？
6. 写下一步: 谁改什么、在哪里验证、何时复查？
```

Add a small table with columns `观察到的事实`, `证据来源`, `暂时假设`, `下一步验证`, `优先级` and one empty example row labeled “练习时填写”. Do not present the empty row as a completed diagnosis.

- [ ] **Step 3: Add cross-links and primary-source links**

Both references must link to `../index.html`, `../lessons/0001-seo-map.html`, the other reference document, and at least one relevant official source. Use descriptive link text, `target="_blank"`, and `rel="noopener noreferrer"` for external links.

- [ ] **Step 4: Check the reference paths**

Run:

```bash
test -s reference/0001-seo-glossary.html && test -s reference/0002-seo-diagnostic-checklist.html
```

Expected: exit code `0` and no output.

## Task 3: Implement and Test the Shared Quiz Component

**Files:**
- Create: `tests/quiz.test.js`
- Create: `assets/quiz.js`
- Create: `assets/lesson.css`

- [ ] **Step 1: Write the failing behavior test first**

Create `tests/quiz.test.js` with this exact dependency-free test:

```js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('assets/quiz.js', 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);

const { gradeChoice } = context.window.SEOQuiz;

assert.equal(gradeChoice('index', 'index'), true);
assert.equal(gradeChoice('crawl', 'index'), false);
assert.equal(gradeChoice('', 'index'), false);

process.stdout.write('quiz tests passed\n');
```

- [ ] **Step 2: Run the test and verify it fails for the intended reason**

Run:

```bash
node tests/quiz.test.js
```

Expected before implementation: FAIL because `assets/quiz.js` does not exist or does not yet expose `window.SEOQuiz.gradeChoice`.

- [ ] **Step 3: Implement the smallest browser-safe quiz API**

Create `assets/quiz.js` with this behavior:

```js
(function () {
  function gradeChoice(selected, correct) {
    return selected !== '' && selected === correct;
  }

  function bind(form) {
    if (!form) return;

    const feedback = form.querySelector('[data-feedback]');
    const submit = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const selected = form.querySelector('input[name="lesson-answer"]:checked');
      if (!selected) {
        feedback.hidden = false;
        feedback.dataset.state = 'neutral';
        feedback.textContent = '先选择一个答案，再提交判断。';
        return;
      }

      const isCorrect = gradeChoice(selected.value, form.dataset.correct);
      feedback.hidden = false;
      feedback.dataset.state = isCorrect ? 'correct' : 'incorrect';
      feedback.textContent = isCorrect
        ? form.dataset.correctFeedback
        : form.dataset.incorrectFeedback;
      submit.textContent = isCorrect ? '已完成本题' : '再想一次';
    });
  }

  window.SEOQuiz = { gradeChoice, bind };
}());
```

The script must not assume a bundler, must not call `document` at import time, and must expose `gradeChoice` so the test can exercise the non-DOM behavior.

- [ ] **Step 4: Run the behavior test and syntax check**

Run:

```bash
node tests/quiz.test.js && node --check assets/quiz.js
```

Expected: `quiz tests passed`, then exit code `0` with no syntax errors.

- [ ] **Step 5: Create the shared visual system**

Create `assets/lesson.css` with these concrete rules:

```css
:root {
  --ink: #17212b;
  --muted: #5d6b78;
  --paper: #fbfaf7;
  --panel: #ffffff;
  --line: #d9e0e5;
  --accent: #1e7562;
  --accent-soft: #e4f1ed;
  --warm: #b85c38;
  --max-width: 66rem;
  --measure: 44rem;
}

* { box-sizing: border-box; }
html { color: var(--ink); background: var(--paper); }
body {
  margin: 0;
  font: 1rem/1.7 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
a { color: var(--accent); }
a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 3px solid #e6a44b;
  outline-offset: 3px;
}
.site-shell { width: min(100% - 2rem, var(--max-width)); margin: 0 auto; }
.site-header { padding: 1.25rem 0 0; }
.eyebrow { margin: 0; color: var(--accent); font-size: .78rem; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; }
.breadcrumbs { display: flex; flex-wrap: wrap; gap: .5rem; margin: .45rem 0 0; color: var(--muted); font-size: .9rem; }
.hero { padding: 4rem 0 2rem; max-width: var(--measure); }
h1, h2, h3 { line-height: 1.15; letter-spacing: -.02em; }
h1 { margin: .55rem 0 1rem; font-size: clamp(2.2rem, 5vw, 4.4rem); }
h2 { margin-top: 2.4rem; font-size: clamp(1.55rem, 3vw, 2.2rem); }
h3 { margin-top: 0; font-size: 1.1rem; }
.lede { color: var(--muted); font-size: 1.15rem; }
.content { max-width: var(--measure); padding-bottom: 4rem; }
.panel, .callout, .quiz, .reference-card { padding: 1.25rem; border: 1px solid var(--line); border-radius: .9rem; background: var(--panel); }
.callout { border-left: .3rem solid var(--accent); background: var(--accent-soft); }
.muted { color: var(--muted); }
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.flow { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .65rem; align-items: stretch; margin: 1.5rem 0; }
.flow-step { position: relative; padding: 1rem .8rem; border-top: .25rem solid var(--accent); border-radius: .6rem; background: var(--panel); box-shadow: 0 .35rem 1.3rem rgba(23, 33, 43, .06); }
.flow-step:not(:last-child)::after { content: "→"; position: absolute; top: 50%; right: -.9rem; color: var(--warm); font-size: 1.3rem; }
.flow-step strong { display: block; margin-bottom: .35rem; }
.fact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.fact-grid .panel { min-height: 8rem; }
.quiz fieldset { margin: 0; padding: 0; border: 0; }
.quiz legend { margin-bottom: 1rem; font-weight: 700; }
.quiz-option { display: block; padding: .7rem .8rem; border: 1px solid var(--line); border-radius: .55rem; }
.quiz-option + .quiz-option { margin-top: .55rem; }
.quiz-option input { margin-right: .55rem; }
button { border: 0; border-radius: .55rem; padding: .7rem 1rem; background: var(--accent); color: white; font: inherit; font-weight: 700; cursor: pointer; }
button:hover { background: #155847; }
[data-feedback] { margin: 1rem 0 0; padding: .75rem; border-radius: .55rem; }
[data-feedback][data-state="correct"] { background: #e4f1ed; color: #155847; }
[data-feedback][data-state="incorrect"] { background: #fff0eb; color: #8c3e25; }
[data-feedback][data-state="neutral"] { background: #f1f3f5; color: var(--ink); }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: .7rem; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
th { color: var(--muted); font-size: .85rem; }
.site-footer { padding: 2rem 0 3rem; border-top: 1px solid var(--line); color: var(--muted); }
@media (max-width: 760px) {
  .hero { padding-top: 2.5rem; }
  .flow, .grid, .fact-grid { grid-template-columns: 1fr; }
  .flow-step:not(:last-child)::after { content: "↓"; top: auto; right: 50%; bottom: -.95rem; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }
}
```

The implementation may add selectors needed by the exact page structure, but it must preserve the variables, visible focus treatment, non-color feedback, responsive single-column flow, and no horizontal overflow on mobile.

## Task 4: Create the Course Hub and First Lesson

**Files:**
- Create: `index.html`
- Create: `lessons/0001-seo-map.html`

- [ ] **Step 1: Build the course hub and roadmap**

Create `index.html` with `lang="zh-CN"`, the shared stylesheet, the title `SEO 基础与工具`, a short mission statement, a link to `MISSION.md`, and links to the two reference documents. The first lesson must be an active link to `lessons/0001-seo-map.html`.

Render the seven-course roadmap with these labels and states:

```text
0001 · SEO 的地图 · 现在学习
0002 · 读懂搜索结果页 · 完成本课后解锁
0003 · 关键词研究 · 完成本课后解锁
0004 · 页面诊断 · 完成本课后解锁
0005 · 技术 SEO 入门 · 完成本课后解锁
0006 · 工具证据链 · 完成本课后解锁
0007 · 综合实战 · 前六课完成后进行
```

Do not create fake links to lessons that do not exist. Use text or disabled-looking, non-interactive roadmap items for 0002 through 0007 until those files are authored.

- [ ] **Step 2: Write the first lesson's learning contract**

Create `lessons/0001-seo-map.html` with the shared stylesheet and quiz script. Use this exact page content structure:

```text
课程标签: 第 0001 课 / 7
标题: SEO 的地图：一次搜索如何变成一次点击？
导语: 先别背工具名称。先把“用户想找什么”和“搜索引擎能否发现、理解、展示页面”放进同一张图。
本课产物: 一张 SEO 搜索链路图 + 一张事实/假设证据表。

学习目标:
- 说出发现/抓取、索引、展示/排名、点击/结果四个观察层
- 解释为什么“页面没出现在结果里”不能直接等于“内容质量差”
- 为一个公开页面记录事实，并写出一个待验证假设
```

The page must link back to `../index.html`, `../reference/0001-seo-glossary.html`, and `../reference/0002-seo-diagnostic-checklist.html` near the top and again in the footer navigation.

- [ ] **Step 3: Add the primary explanatory diagram**

Use semantic HTML, not an image, for this five-step flow. The visible labels and explanations must be:

```text
用户需求
用户提出问题；搜索引擎面对的是具体查询，不是一个抽象的“关键词排名”。

发现与抓取
爬虫通过已知页面、链接和其他来源发现 URL，并请求读取页面资源。

索引
搜索引擎整理它理解到的信息，决定页面是否、以什么形式进入可检索的索引。

展示与排序
针对一次具体查询，系统从可用信息中选择并排序可能有帮助的结果。

点击与结果
用户看到展现、标题和摘要后决定是否点击；SEO 的业务价值还要继续看访问后的结果。
```

Place a note directly under the flow: “这不是一个保证排名的流水线。任一环节都可能没有足够证据，结果还会因查询、时间、地点和设备而变化。” Link the note to the official `How Search Works` source.

- [ ] **Step 4: Add the facts-versus-hypotheses section**

Create two side-by-side panels with these exact examples:

```text
可直接观察的事实
- URL 返回 200
- 页面 HTML 中有一个可见的 H1
- PageSpeed Insights 给出了某个测试结果
- Search Console 报告显示某 URL 有展现

需要验证的假设
- 页面没出现是因为内容质量差
- 加更多关键词就会排名上升
- sitemap 提交后一定会被索引
- 性能分数低就是流量下降的唯一原因
```

Add the rule: “先写事实，再写假设；建议必须能回指到证据。” Link this rule to the diagnostic checklist.

- [ ] **Step 5: Add the retrieval quiz with equal-shaped options and feedback**

Use this exact accessible form markup, with one correct answer:

```html
<form class="quiz" id="lesson-quiz"
  data-correct="index"
  data-correct-feedback="正确。先区分页面是否被发现、抓取和纳入索引，再讨论展示与内容匹配；“没看到结果”本身不足以说明原因。"
  data-incorrect-feedback="还不能直接下结论。搜索结果缺失可能涉及发现、抓取、索引或展示，先把链路拆开并寻找证据。">
  <fieldset>
    <legend>如果公开搜索中没有看到一个页面，哪条判断最稳妥？</legend>
    <label class="quiz-option"><input type="radio" name="lesson-answer" value="content">页面没出现，就先核验内容状态</label>
    <label class="quiz-option"><input type="radio" name="lesson-answer" value="crawl">页面没出现，就先核验抓取状态</label>
    <label class="quiz-option"><input type="radio" name="lesson-answer" value="index">页面没出现，就先核验索引状态</label>
    <label class="quiz-option"><input type="radio" name="lesson-answer" value="ranking">页面没出现，就先核验排名状态</label>
  </fieldset>
  <button type="submit">检查答案</button>
  <p data-feedback data-state="neutral" hidden aria-live="polite"></p>
</form>
```

Immediately after the form, add a short explanation that an answer about indexing is the best first diagnostic question for this simplified scenario, but a real investigation may then need to inspect discovery and crawl evidence as well. Load the shared behavior with:

```html
<script src="../assets/quiz.js" defer></script>
<script>
  window.addEventListener('DOMContentLoaded', function () {
    window.SEOQuiz.bind(document.querySelector('#lesson-quiz'));
  });
</script>
```

- [ ] **Step 6: Add the public-web practice action**

Give the learner this action, with a table they can fill in mentally or copy into the next chat message:

```text
打开 Google Search Central 的 SEO Starter Guide，观察它的搜索结果或页面本身。
记录三行：
1. 事实: 我能直接看到什么？
2. 假设: 我认为搜索引擎可能如何理解它？
3. 证据缺口: 我还不能从公开页面知道什么？
```

The lesson must explicitly say that a public page cannot reveal all of that site's Search Console or Google Analytics data. Add a link to the primary source and a link to the GA4 demo resource in `RESOURCES.md`, but do not require signing in for this first lesson.

- [ ] **Step 7: Add the closing recall prompt and navigation**

Close the lesson with these three prompts:

```text
不看上面的图，用一句话解释“抓取”和“索引”的区别。
写出一个你今天观察到的事实，以及一个不能直接证明的假设。
如果答案或术语不清楚，把具体卡点带回下一次对话。
```

Link the footer to the glossary, diagnostic checklist, primary source, and course hub. Do not write a learning record until the learner responds to these prompts.

## Task 5: Validate the Static Course in a Browser

**Files:**
- Verify: `index.html`
- Verify: `lessons/0001-seo-map.html`
- Verify: `reference/0001-seo-glossary.html`
- Verify: `reference/0002-seo-diagnostic-checklist.html`
- Verify: `assets/lesson.css`
- Verify: `assets/quiz.js`

- [ ] **Step 1: Run the automated checks**

Run:

```bash
node tests/quiz.test.js && node --check assets/quiz.js
test -s index.html && test -s lessons/0001-seo-map.html
```

Expected: `quiz tests passed`, then exit code `0` and no missing-file output.

- [ ] **Step 2: Open the first lesson locally**

On macOS, run:

```bash
open lessons/0001-seo-map.html
```

Expected: the lesson opens in the default browser and displays the Chinese title, five-step flow, facts/hypotheses panels, quiz, and footer links.

- [ ] **Step 3: Verify the interaction manually**

In the browser, check each state:

- Submit with no radio selected: the form announces “先选择一个答案，再提交判断。”
- Select each wrong answer: the form shows the explanatory incorrect feedback and “再想一次”.
- Select the `index` answer: the form shows the explanation, “已完成本题”, and a non-color text message.
- Tab through the page: every link, radio, and button has a visible focus indicator.
- Resize to a narrow mobile width: the flow becomes one column, arrows point downward, and no horizontal scrollbar appears.
- Open the glossary and checklist links: both load and link back to the hub and lesson.
- Open the external primary source in a new tab without losing the lesson.

- [ ] **Step 4: Run a final worktree check without staging or committing**

Run:

```bash
git status --short
git diff --check
```

Expected: the new teaching files are visible as worktree changes, no whitespace errors are reported, and unrelated changes outside this workspace are left untouched. Do not stage or commit unless the user explicitly requests it.

## Task 6: Teaching Handoff After Implementation

**Files:**
- Modify later only: `learning-records/0001-seo-foundations.md`

- [ ] **Step 1: Do not create a learning record during implementation**

The first record is not an activity log. Leave `learning-records/` absent until the learner demonstrates understanding by answering the lesson's recall prompts or correctly applying the model to a new example.

- [ ] **Step 2: After learner evidence, record only the non-obvious lesson**

If the learner correctly distinguishes the stages, create the directory and write a short record in this shape, using the learner's actual answer as evidence:

```md
# 搜索链路需要分层诊断

用户能把“没有看到页面”拆成发现/抓取、索引、展示和点击几个层次，并知道不能从一个结果缺失直接推断内容质量。证据：用户在第 0001 课的回忆回答中正确区分了这些层次，并将事实与假设分开。这允许下一课进入 SERP 和搜索意图，而不再重复四个阶段的定义。
```

Do not claim the record is earned from merely opening or reading the HTML file.

## Plan Self-Review

### Spec coverage

- Mission, success criteria, constraints, and exclusions: Task 1.
- Seven-lesson roadmap and adaptive sequencing: Task 4 and the scope boundary.
- A-style single-lesson template: Task 3, Task 4, and Task 5.
- Shared glossary and diagnostic reference: Task 2.
- Official resource curation and known data-access gap: Task 1.
- Semantic HTML, keyboard focus, non-color feedback, and mobile layout: Task 3, Task 4, and Task 5.
- Per-lesson links, primary source, follow-up prompt, and tangible artifact: Task 4.
- Evidence-based learning record: Task 6.

### Deferred scope

Lessons `0002` through `0007` are not missing implementation details in this plan. They are intentionally deferred until the learner's response to lesson `0001` provides evidence for the next lesson's difficulty and examples. Each later lesson will reuse the files created here and receive its own focused plan or task set.

### Placeholder and consistency check

- No `TBD`, `TODO`, or vague “add appropriate behavior” instructions are used.
- The quiz API name is consistently `window.SEOQuiz`, with `gradeChoice(selected, correct)` and `bind(form)` used in both the test and lesson.
- The quiz's `data-correct="index"` matches the radio value `index` and the test's correct-answer model.
- The first lesson calls the facts “five-step flow” while the mission and roadmap do not claim a fixed four-stage count.
- The plan honors the no-commit constraint of the current workspace instructions even though the generic planning workflow recommends frequent commits.
