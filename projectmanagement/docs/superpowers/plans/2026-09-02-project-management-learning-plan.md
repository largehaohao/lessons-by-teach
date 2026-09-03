# 项目管理基础学习工作区实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 创建一个以当前软件/IT 项目为案例、通过六个短课帮助项目负责人产出项目蓝图并选择合适工具的静态 HTML 学习工作区。

**Architecture:** 工作区由 Markdown 状态文档、可打印的独立 HTML 课程、两个 HTML 参考页和三个共享前端资产组成。课程页面只负责语义结构与内容，`course.css` 负责统一视觉，`lesson.js` 负责本地保存，`quiz.js` 负责可访问的即时反馈；没有构建系统、后端或外部运行时依赖。已核验的一手资料底稿 `research/project-management-sources.md` 作为 `RESOURCES.md` 的唯一资料输入，工具能力按访问日期记录而不做永久排名。

**Tech Stack:** HTML5、CSS、原生 JavaScript、Markdown、Node.js 内置模块用于静态验收。

---

## 文件地图

### 创建

- `MISSION.md`：学习使命、当前项目场景和第一阶段成功标准。
- `RESOURCES.md`：33 条已核验的一手资料索引、课程映射和推断边界。
- `NOTES.md`：教学偏好与未决学习记录说明。
- `assets/course.css`：共享色彩、排版、布局、打印、响应式和焦点样式。
- `assets/lesson.js`：可选的本地保存和完成状态行为。
- `assets/quiz.js`：可访问的选择题反馈行为。
- `reference/project-management-core.html`：核心术语、蓝图字段和拆解检查表。
- `reference/project-management-tools.html`：Jira、Linear、GitHub Projects、Notion 的能力快照和选型问题。
- `lessons/0001-project-is-a-temporary-result.html`：识别项目对象和结果。
- `lessons/0002-write-the-project-brief.html`：写项目简报和范围边界。
- `lessons/0003-decompose-deliverables.html`：从交付物建立工作分解。
- `lessons/0004-map-dependencies-milestones.html`：建立依赖链和里程碑。
- `lessons/0005-estimate-and-manage-risk.html`：记录估算、假设和风险。
- `lessons/0006-choose-your-project-tool.html`：按团队约束选择工具。
- `tests/validate-course.mjs`：不依赖第三方包的结构、链接和交互契约检查。

### 作为输入保留

- `research/project-management-sources.md`：研究 agent 已完成的一手资料底稿，不在课程中直接替代 `RESOURCES.md`。

### 暂不创建

- `learning-records/` 下的学习记录：只有学习者完成练习并确认关键洞见后才创建第一条记录。

当前请求没有要求提交 Git commit；执行计划不包含提交步骤。完成后只检查 `git status` 和目标文件 diff，等待用户明确要求再提交。

## Task 1: 初始化学习状态文档

**Files:**
- Create: `MISSION.md`
- Create: `RESOURCES.md`
- Create: `NOTES.md`
- Read: `research/project-management-sources.md`

- [ ] **Step 1: 创建教学目录**

Run:

```bash
mkdir -p "assets" "lessons" "reference" "learning-records" "tests"
```

Expected: 命令成功，目录存在；`learning-records` 保持为空。

- [ ] **Step 2: 写入已确认的学习使命**

Create `MISSION.md` with this content:

```markdown
# 学习使命

## 为什么学习

我想掌握项目管理的基本概念和当前常见工具，改善自己作为软件/IT 项目负责人的计划与任务拆解能力。

## 当前场景

学习内容服务于一个正在管理的软件/IT 项目。练习只使用目标、交付日期、团队规模等非敏感信息；客户、代码、商业数据和其他敏感内容使用占位符或虚构案例替代。

## 第一阶段成功标准

我能够为当前项目产出一份可执行的项目蓝图，至少包含项目结果和成功指标、范围边界、交付物导向的工作分解、关键依赖、里程碑、粗略时间、主要假设、风险应对和工具选择理由。

## 学习边界

第一阶段先建立交付物驱动的计划与拆解能力，再比较工具。课程不以认证考试覆盖率、某款工具的高级功能或永久的流行度排名为目标。
```

- [ ] **Step 3: 将研究底稿整理成资源索引**

Create `RESOURCES.md` with these sections and no unsupported ranking claims:

```markdown
# 学习资源

## 使用规则

- 访问日期：`2026-09-02`。
- 工具资料只证明厂商文档明确写出的能力，不证明产品是“最好”或“最流行”。
- 每个课程事实都链接到本文件中的来源 ID；工具价格、权限、免费层和迁移成本不作为稳定事实，除非另行核验。

## 课程主来源

| ID | 发布者 | 标题 | URL | 用于 |
| --- | --- | --- | --- | --- |
| PMI-1 | PMI | What is a Project, Examples and the Project Lifecycle | https://www.pmi.org/about/what-is-a-project | 第 1 课 |
| PMI-2 | PMI | What Is Project Management | https://www.pmi.org/about/what-is-project-management | 第 1、5、6 课 |
| PMI-3 | PMIEF | Project Management Skills for Life | https://www.pmi.org/-/media/pmi/documents/public/pdf/pmief/skills-for-life-english.pdf | 第 2–5 课 |
| PMI-4 | PMI | PMI Lexicon of Project Management Terms, Version 5.0 | https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf?rev=447328d841c249af985d14177ddd5f95 | 第 1–5 课 |
| PMI-5 | PMI | Practice Standard for Work Breakdown Structures – Third Edition | https://www.pmi.org/standards/work-breakdown-structures-third-edition | 第 3、6 课 |
| PMI-6 | PMI Blog | What Is a Work Breakdown Structure (WBS)? | https://www.pmi.org/blog/work-breakdown-structure | 第 3、4 课 |
| PMI-7 | PMI | Practice Standard for Project Estimating – Second Edition | https://www.pmi.org/pmbok-guide-standards/framework/practice-standard-for-estimating | 第 5、6 课 |
| AGILE-1 | Agile Manifesto | Manifesto for Agile Software Development | https://agilemanifesto.org/ | 第 1、6 课 |
| AGILE-2 | Agile Manifesto | Principles behind the Agile Manifesto | https://agilemanifesto.org/principles | 第 4–6 课 |
| SCRUM-1 | Ken Schwaber and Jeff Sutherland | The 2020 Scrum Guide | https://scrumguides.org/scrum-guide.html | 第 3–6 课 |
```

Add a `## 工具一手资料` table containing these exact IDs and URLs copied from the research bottom half:

```text
JIRA-1 https://support.atlassian.com/jira-software-cloud/docs/what-is-a-jira-software-board/
JIRA-2 https://support.atlassian.com/jira-software-cloud/docs/what-are-jira-workflows/
JIRA-3 https://support.atlassian.com/jira-software-cloud/docs/what-is-the-roadmap/
JIRA-4 https://support.atlassian.com/jira-software-cloud/docs/create-or-remove-dependencies-on-your-timeline/
JIRA-5 https://support.atlassian.com/jira-software-cloud/docs/configure-estimation-and-tracking/
JIRA-6 https://support.atlassian.com/jira-software-cloud/docs/what-is-estimation-in-jira/
JIRA-7 https://support.atlassian.com/jira-software-cloud/docs/what-is-a-version/
JIRA-8 https://support.atlassian.com/jira-software-cloud/docs/configure-development-tools/
JIRA-9 https://support.atlassian.com/jira-software-cloud/docs/use-jira-cloud-with-confluence/
LINEAR-1 https://linear.app/docs/conceptual-model
LINEAR-2 https://linear.app/docs/projects
LINEAR-3 https://linear.app/docs/project-dependencies
LINEAR-4 https://linear.app/docs/estimates
LINEAR-5 https://linear.app/docs/initiative-and-project-updates
LINEAR-6 https://linear.app/docs/github
GITHUB-1 https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects
GITHUB-2 https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout
GITHUB-3 https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies
GITHUB-4 https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-parent-issue-and-sub-issue-progress-fields
NOTION-1 https://www.notion.com/help/guides/getting-started-with-projects-and-tasks
NOTION-2 https://www.notion.com/help/tasks-and-dependencies
NOTION-3 https://www.notion.com/help/timelines
NOTION-4 https://www.notion.com/help/guides/accomplish-more-with-connected-project-management
```

Add `## 推断边界` with these explicit statements: the source set does not establish a permanent popularity ranking; it does not systematically establish current pricing, free-tier limits, permissions, migration costs, resource balancing or complete risk-register support; and product objects such as issue, project, version, milestone and sub-issue must not be treated as universal project-management terms without context.

- [ ] **Step 4: 写入教学笔记初始状态**

Create `NOTES.md` with this content:

```markdown
# 教学笔记

- 学习场景：管理当前的软件/IT 项目。
- 当前角色：项目负责人。
- 首要难题：计划与任务拆解。
- 首选路径：先产出项目蓝图，再映射工具。
- 案例边界：使用非敏感项目事实；敏感信息改用占位符。
- 学习记录：尚未有学习者确认掌握的洞见，不预先创建 learning record。
```

- [ ] **Step 5: 检查状态文档**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; for (const file of ['MISSION.md','RESOURCES.md','NOTES.md']) { const text = readFileSync(file, 'utf8'); if (!text.includes('#')) throw new Error(file + ' has no heading'); } console.log('state documents: PASS')"
```

Expected: `state documents: PASS`。

## Task 2: 建立共享视觉和交互资产

**Files:**
- Create: `assets/course.css`
- Create: `assets/lesson.js`
- Create: `assets/quiz.js`

- [ ] **Step 1: 定义课程页面契约**

所有课程页面必须使用下面的结构契约；后续 lesson 任务只能填入内容，不改变属性名称：

```html
<link rel="stylesheet" href="../assets/course.css">
<main class="lesson-shell" data-progress-key="lesson-0001">
  <form class="quiz" data-quiz data-answer="b">
    <fieldset>
      <legend>问题文本</legend>
      <label><input type="radio" name="q1" value="a"><span>十字以内的选项</span></label>
      <label><input type="radio" name="q1" value="b"><span>十字以内的选项</span></label>
    </fieldset>
    <button type="button" data-check>检查答案</button>
    <p class="quiz-feedback" data-feedback role="status" aria-live="polite"></p>
  </form>
</main>
<script src="../assets/lesson.js" defer></script>
<script src="../assets/quiz.js" defer></script>
```

练习字段使用 `data-save-key="lesson-0001-field-name"`，完成勾选使用 `data-complete-key="lesson-0001"`。选项文字在同一题内保持相同词数和尽可能相同的字符数；正确答案不通过加粗、颜色、位置或长度暴露。

- [ ] **Step 2: 写入共享 CSS**

`assets/course.css` 实现以下固定契约：根变量包含纸张 `#f6f1e8`、墨色 `#202124`、灰色文字、线条色和砖红强调色；正文最大阅读宽度为 `68ch`；课程外壳最大宽度为 `72rem`；标题、正文、表单、卡片、WBS、依赖链和工具卡都有统一 class。必须包含 `:focus-visible`、`@media (max-width: 760px)`、`@media print` 和 `@media (prefers-reduced-motion: reduce)`。移动端把工具矩阵变成卡片网格，不依赖横向滚动阅读主要信息；打印时隐藏导航、操作按钮和装饰阴影。

最小 CSS 骨架如下，具体规则只能扩展这些语义 class：

```css
:root {
  --paper: #f6f1e8;
  --ink: #202124;
  --muted: #6b665e;
  --line: #d7cec0;
  --accent: #b4492f;
  --accent-dark: #7f2f20;
  --panel: #fffdf8;
  --focus: #155e75;
}

* { box-sizing: border-box; }
html { color-scheme: light; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: Georgia, "Times New Roman", serif;
  line-height: 1.65;
}

:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}

.lesson-shell { width: min(72rem, calc(100% - 2rem)); margin: 0 auto; }
.lesson-copy { max-width: 68ch; }
.panel, .quiz, .tool-card { background: var(--panel); border: 1px solid var(--line); padding: 1rem; }
.button, button { background: var(--accent); color: #fffdf8; border: 0; padding: .65rem 1rem; cursor: pointer; }
.button:hover, button:hover { background: var(--accent-dark); }
textarea, input, select { width: 100%; border: 1px solid var(--line); padding: .65rem; background: #fff; color: var(--ink); font: inherit; }
@media (max-width: 760px) { .lesson-shell { width: min(100% - 1rem, 68rem); } .tool-grid { grid-template-columns: 1fr; } }
@media print { nav, button, .lesson-actions { display: none !important; } body { background: #fff; } .panel, .quiz, .tool-card { box-shadow: none; break-inside: avoid; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; animation: none !important; } }
```

- [ ] **Step 3: 写入本地保存行为**

`assets/lesson.js` 用 `try/catch` 包裹 `localStorage`，存储不可用时静默退化；它只保存带 `data-save-key` 的字段和带 `data-complete-key` 的复选框，不保存任何自动生成的学习结论。输入事件保存值，页面加载时恢复值，恢复失败不阻塞页面。

实现的核心函数和行为必须等价于：

```js
(() => {
  const store = {
    read(key) {
      try { return window.localStorage.getItem(key); } catch { return null; }
    },
    write(key, value) {
      try { window.localStorage.setItem(key, value); } catch { /* optional */ }
    }
  };

  document.querySelectorAll('[data-save-key]').forEach((field) => {
    const saved = store.read(field.dataset.saveKey);
    if (saved !== null) field.value = saved;
    field.addEventListener('input', () => store.write(field.dataset.saveKey, field.value));
  });

  document.querySelectorAll('[data-complete-key]').forEach((field) => {
    const saved = store.read(field.dataset.completeKey);
    if (saved !== null) field.checked = saved === 'true';
    field.addEventListener('change', () => store.write(field.dataset.completeKey, String(field.checked)));
  });
})();
```

- [ ] **Step 4: 写入测验反馈行为**

`assets/quiz.js` 为每个 `[data-quiz]` 找到 `[data-check]` 和 `[data-feedback]`。未选择时显示“请先选择一个答案”；正确时设置 `data-state="correct"` 并显示解释；错误时设置 `data-state="incorrect"` 并显示判断依据和重试提示。只使用 `textContent`，不把用户输入当 HTML；按钮不禁用，反馈写入已有 `role="status"` 节点。

实现的核心行为必须等价于：

```js
(() => {
  document.querySelectorAll('[data-quiz]').forEach((quiz) => {
    const button = quiz.querySelector('[data-check]');
    const feedback = quiz.querySelector('[data-feedback]');
    if (!button || !feedback) return;

    button.addEventListener('click', () => {
      const selected = quiz.querySelector('input[type="radio"]:checked');
      if (!selected) {
        quiz.dataset.state = 'incomplete';
        feedback.textContent = '请先选择一个答案。';
        return;
      }
      const correct = selected.value === quiz.dataset.answer;
      quiz.dataset.state = correct ? 'correct' : 'incorrect';
      feedback.textContent = correct
        ? (quiz.dataset.correctFeedback || '判断正确。请把这个判断应用到当前项目。')
        : (quiz.dataset.incorrectFeedback || '这个判断还不完整，请重新阅读定义后再试。');
    });
  });
})();
```

- [ ] **Step 5: 检查共享脚本语法**

Run:

```bash
node --check "assets/lesson.js"
node --check "assets/quiz.js"
```

Expected: 两条命令都无输出并返回成功。

## Task 3: 创建两个可打印参考文档

**Files:**
- Create: `reference/project-management-core.html`
- Create: `reference/project-management-tools.html`

- [ ] **Step 1: 编写核心参考页**

`reference/project-management-core.html` 的主内容节点使用 `<main class="lesson-shell">` 并链接共享 CSS，包含以下可直接查阅的段落：

- 术语卡：project、project management、deliverable、project scope、decomposition、WBS、work package、dependency、milestone、roadmap、schedule、assumption、risk、definition of done。
- 一页蓝图模板：结果、成功标准、范围内、范围外、约束、假设、交付物、完成定义、依赖、里程碑、估算、风险和工具选择理由。
- 拆解检查表：是否从结果开始、是否覆盖范围内全部工作、是否能估算和分配、是否写出完成定义、是否把顺序和时间另行记录。
- “不要混淆”栏：WBS 不等于进度表；里程碑不等于版本；Scrum Product Backlog 不自动等于预测型 WBS；工具状态不等于验收。

每个定义后标注 `[PMI-4]`、`[PMI-6]` 或对应来源链接；页面底部链接到 `../RESOURCES.md`、第 1–6 课和工具参考页。

- [ ] **Step 2: 编写工具参考页**

`reference/project-management-tools.html` 的主内容节点使用 `<main class="lesson-shell">`，并使用四个响应式工具卡，而不是只放一个移动端需要横向滚动的宽表。每张卡固定列出“已核验能力、适配条件、明确限制、来源”：

- Jira：work item/workflow、board、timeline、版本、估算、单 space 的 Blocks 依赖、Confluence 和开发工具关联；注明依赖需要配置且不能据此推断关键路径或完整 WBS。
- Linear：issue/project/milestone/cycle、list/board/timeline、project dependency、estimates、updates、GitHub/Slack；注明本次资料确认的是 project 级 end-to-start 依赖，且 issue 一次只关联一个 project。
- GitHub Projects：table/board/roadmap、issues/PR、字段、模板、自动化、parent/sub-issue、issue blocked-by/blocking；注明 issue 层依赖不等于完整项目网络计划。
- Notion：project/task 数据库、文档关联、board/table/timeline、sub-item、dependency、估算和自动化；注明自定义数据库不自动提供范围治理、关键路径或风险登记。

页面还包含一个五问选型流程：工作项在哪里、需要哪些状态和粒度、依赖是 issue 级还是 project 级、代码/文档是否需要关联、团队能否承担配置和治理。所有工具名称、功能和限制链接到 `RESOURCES.md` 中的来源 ID并标注 `2026-09-02` 快照。

- [ ] **Step 3: 检查参考页链接和打印结构**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; for (const file of ['reference/project-management-core.html','reference/project-management-tools.html']) { const text = readFileSync(file, 'utf8'); for (const marker of ['course.css','RESOURCES.md','lesson-shell']) if (!text.includes(marker)) throw new Error(file + ' missing ' + marker); } console.log('reference pages: PASS')"
```

Expected: `reference pages: PASS`。

## Task 4: 先写静态课程验收测试

**Files:**
- Create: `tests/validate-course.mjs`

- [ ] **Step 1: 写出预期失败的验收测试**

Create `tests/validate-course.mjs` with this exact test logic:

```js
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const lessons = [
  '0001-project-is-a-temporary-result.html',
  '0002-write-the-project-brief.html',
  '0003-decompose-deliverables.html',
  '0004-map-dependencies-milestones.html',
  '0005-estimate-and-manage-risk.html',
  '0006-choose-your-project-tool.html'
];

const read = (file) => readFileSync(resolve(root, file), 'utf8');

assert.ok(existsSync(resolve(root, 'MISSION.md')));
assert.ok(existsSync(resolve(root, 'RESOURCES.md')));
assert.ok(existsSync(resolve(root, 'assets/course.css')));
assert.ok(existsSync(resolve(root, 'assets/lesson.js')));
assert.ok(existsSync(resolve(root, 'assets/quiz.js')));

lessons.forEach((name, index) => {
  const html = read(`lessons/${name}`);
  assert.match(html, /<html[^>]+lang=["']zh-CN["']/i, `${name}: language`);
  assert.match(html, /\.\.\/assets\/course\.css/, `${name}: shared CSS`);
  assert.match(html, /\.\.\/assets\/lesson\.js/, `${name}: lesson JS`);
  assert.match(html, /\.\.\/assets\/quiz\.js/, `${name}: quiz JS`);
  assert.match(html, /data-quiz/, `${name}: quiz`);
  assert.match(html, /<fieldset[\s\S]*<legend>/, `${name}: fieldset legend`);
  assert.match(html, /role=["']status["'][^>]+aria-live=["']polite["']/, `${name}: live feedback`);
  assert.match(html, /data-save-key/, `${name}: saved exercise`);
  assert.match(html, /data-ask-teacher/, `${name}: follow-up reminder`);
  assert.match(html, /\.\.\/reference\/project-management-core\.html/, `${name}: core reference`);
  assert.match(html, /\.\.\/reference\/project-management-tools\.html/, `${name}: tool reference`);
  if (index > 0) assert.match(html, new RegExp(lessons[index - 1]), `${name}: previous lesson link`);
  if (index < lessons.length - 1) assert.match(html, new RegExp(lessons[index + 1]), `${name}: next lesson link`);
});

console.log(`course structure: PASS (${lessons.length} lessons)`);
```

- [ ] **Step 2: 运行测试确认当前为失败状态**

Run:

```bash
node "tests/validate-course.mjs"
```

Expected: FAIL，指出课程文件或共享资产尚不存在；这确认测试确实检查了目标结构，而不是无条件通过。

## Task 5: 制作第 1 课，识别项目对象

**Files:**
- Create: `lessons/0001-project-is-a-temporary-result.html`

- [ ] **Step 1: 写入课程结构和内容**

课程标题为“项目不是一堆待办”，副标题为“先说清楚要创造什么独特结果”。内容顺序固定为：

1. 开场回忆题：让学习者从四个等长选项中判断哪个是临时且可验收的项目结果。选项使用 `上线一个可验收功能包`、`每天处理一批支持请求`、`持续维护已有服务流程`、`不断更新团队值班日历`，答案为第一个。
2. 知识卡：引用 PMI-1 和 PMI-2，说明项目是为独特产品、服务或结果进行的临时性工作；项目管理还涉及范围、交付物、风险和沟通。明确 PMI-1 不提供项目与运营的完整对称定义。
3. 软件案例：把“改进登录体验”改写成“在某日期前上线并验证一套登录体验改进”，展示结果、结束点和约束。
4. 实操表单：`project-result`、`end-point`、`top-constraints` 三个字段，并用 `data-save-key` 保存；旁边显示“结果不是活动”的检查提示。
5. 一项检查清单：结果是否独特、是否有结束或决策点、是否能判断完成、是否列出至少一个约束。

页面包含 primary source 链接 PMI-1，链接到下一课、两个参考页和 `../RESOURCES.md`，底部用 `<aside data-ask-teacher>` 提醒“如果定义或案例不清楚，直接问老师”。

- [ ] **Step 2: 运行单课静态检查**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; const s=readFileSync('lessons/0001-project-is-a-temporary-result.html','utf8'); for (const x of ['project-result','end-point','top-constraints','PMI-1','上线一个可验收功能包']) if (!s.includes(x)) throw new Error('missing '+x); console.log('lesson 0001: PASS')"
```

Expected: `lesson 0001: PASS`。

## Task 6: 制作第 2 课，写项目简报

**Files:**
- Create: `lessons/0002-write-the-project-brief.html`

- [ ] **Step 1: 写入课程结构和内容**

课程标题为“把愿望变成边界”，产物是项目简报草稿。内容必须包括：

1. 回忆题：区分“成功标准”和“工作活动”，四个选项保持相同视觉权重和相近长度。
2. 概念：引用 PMI-3 和 PMI-4，解释 project scope statement 可包含范围、交付物、假设和约束；成功不应被压缩成单一日期或成本。
3. 一个软件项目例子，把“做一个新后台”改成结果、可观测成功指标、范围内、范围外和验收条件。
4. 可保存表单字段：`brief-outcome`、`success-measure`、`in-scope`、`out-of-scope`、`constraints`、`assumptions`、`acceptance`。
5. 蓝图预览块，显示这七个字段如何成为后续 WBS 的输入，并提醒假设不是已证实事实。

页面 primary source 为 PMI-3，链接到第 1、3 课、核心参考页、工具参考页和 `RESOURCES.md`，并带 `data-ask-teacher` 提问提醒。

- [ ] **Step 2: 运行单课静态检查**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; const s=readFileSync('lessons/0002-write-the-project-brief.html','utf8'); for (const x of ['brief-outcome','success-measure','in-scope','out-of-scope','assumptions','acceptance','PMI-3']) if (!s.includes(x)) throw new Error('missing '+x); console.log('lesson 0002: PASS')"
```

Expected: `lesson 0002: PASS`。

## Task 7: 制作第 3 课，分解交付物

**Files:**
- Create: `lessons/0003-decompose-deliverables.html`

- [ ] **Step 1: 写入课程结构和内容**

课程标题为“先拆交付物，再列任务”，产物是一个交付物树和完成定义。内容必须包括：

1. 回忆题：从等长选项中判断哪个条目更接近交付物而不是活动。
2. 概念卡：引用 PMI-4、PMI-6，解释 decomposition、WBS、work package 和 100% rule；明确 WBS 说明要交付的总工作范围，进度表才说明顺序和时间。
3. `<details>` 展开的软件案例树：产品结果 → 用户体验/服务端/验证交付物 → 可验收工作包；各层用 `aria-label` 或可读标题，不用纯装饰 SVG。
4. 可保存表单：`deliverable-1` 至 `deliverable-4`、`definition-of-done`、`missing-work`；要求学习者填写 3–5 个交付物，而不是把 3–5 层误写成标准。
5. 反例卡：把“开会、写代码、测试一下”改写成带结果和完成定义的工作包。

页面 primary source 为 PMI-6，并在 Scrum 语境旁注 Definition of Done 只属于 Scrum 框架语境，不能自动等同客户验收。页面链接第 2、4 课、两个参考页和 `RESOURCES.md`，并包含提问提醒。

- [ ] **Step 2: 运行单课静态检查**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; const s=readFileSync('lessons/0003-decompose-deliverables.html','utf8'); for (const x of ['deliverable-1','definition-of-done','100% rule','PMI-6','details']) if (!s.includes(x)) throw new Error('missing '+x); console.log('lesson 0003: PASS')"
```

Expected: `lesson 0003: PASS`。

## Task 8: 制作第 4 课，建立依赖与里程碑

**Files:**
- Create: `lessons/0004-map-dependencies-milestones.html`

- [ ] **Step 1: 写入课程结构和内容**

课程标题为“什么先发生，什么才算到站”，产物是依赖链和里程碑草图。内容必须包括：

1. 回忆题：区分“依赖”“里程碑”“版本/发布”的等长选项。
2. 概念卡：引用 PMI-4、PMI-3，区分 dependency、milestone、roadmap 和 schedule；解释里程碑是重要点或事件，不是自动完成的工作项。
3. 软件上线例子：设计“需求确认 → 接口实现 → 客户端接入 → 验证 → 发布窗口”的依赖链，并把“可验收版本候选”设为检查点。
4. 一个不用拖拽的可访问练习：选择 `predecessor`、`blocked-work`、`milestone-check`，再在文本框写“前者完成后，后者才可开始”的原因；保存每个字段。
5. 工具边界卡：引用 Jira、Linear、GitHub Projects、Notion 对依赖/时间线的不同产品语义，明确 timeline、blocked 图标或 end-to-start 关系不等于关键路径、资源可行性或质量验收。

页面 primary source 为 PMI-4；链接第 3、5 课、核心/工具参考页和 `RESOURCES.md`，并包含提问提醒。

- [ ] **Step 2: 运行单课静态检查**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; const s=readFileSync('lessons/0004-map-dependencies-milestones.html','utf8'); for (const x of ['predecessor','blocked-work','milestone-check','dependency','milestone','roadmap']) if (!s.includes(x)) throw new Error('missing '+x); console.log('lesson 0004: PASS')"
```

Expected: `lesson 0004: PASS`。

## Task 9: 制作第 5 课，处理估算与风险

**Files:**
- Create: `lessons/0005-estimate-and-manage-risk.html`

- [ ] **Step 1: 写入课程结构和内容**

课程标题为“计划不是承诺，是当前证据的模型”，产物是粗略估算和最小风险记录。内容必须包括：

1. 回忆题：从四个相同长度选项中识别“估算依据”而不是伪精确承诺。
2. 概念卡：引用 PMI-3、PMI-7，说明估算会随着新信息细化，最好由执行工作的人提供依据；引用 PMI-4 定义 assumption 和 risk。
3. 软件案例：同一个工作包给出“相对大小/时间范围/依据/信心”的并列写法，明确 story point、T-shirt size 或 velocity 不自动等于小时、成本或跨团队产能。
4. 可保存估算表单：`estimate-size`、`estimate-unit`、`estimate-range`、`estimate-basis`、`estimate-confidence`。
5. 风险记录表单：`risk-event`、`risk-trigger`、`risk-impact`、`risk-action`、`risk-owner`，并要求写一个下一步动作；包含计划更新提示。

页面 primary source 为 PMI-7，并链接 Jira/Linear/Notion 的估算资料作为产品例子，明确产品图表和日期预测不能代替风险判断。页面链接第 4、6 课、两个参考页和 `RESOURCES.md`，并包含提问提醒。

- [ ] **Step 2: 运行单课静态检查**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; const s=readFileSync('lessons/0005-estimate-and-manage-risk.html','utf8'); for (const x of ['estimate-range','estimate-basis','estimate-confidence','risk-event','risk-trigger','risk-action','PMI-7']) if (!s.includes(x)) throw new Error('missing '+x); console.log('lesson 0005: PASS')"
```

Expected: `lesson 0005: PASS`。

## Task 10: 制作第 6 课，选择项目工具

**Files:**
- Create: `lessons/0006-choose-your-project-tool.html`

- [ ] **Step 1: 写入课程结构和内容**

课程标题为“工具承载方法，不替你定义工作”，产物是工具选择和适配理由。内容必须包括：

1. 回忆题：判断工具能力、项目管理定义和团队约束之间哪个先出现；四个选项长度和视觉权重相近。
2. 概念卡：引用 PMI-2、AGILE-1、AGILE-2 和 SCRUM-1，说明预测型、适应型和混合型要按项目需要选择；敏捷宣言是价值取舍，不是“不要计划、文档或工具”的命令；Scrum 是有边界的轻量框架，不是所有软件项目的默认答案。
3. 四个工具卡直接链接工具参考页：Jira、Linear、GitHub Projects、Notion。每卡显示“适合什么约束、要核对什么限制”，不显示“第一名/最佳”等排名文案。
4. 一个条件式选型练习：用四个字段 `work-home`、`code-context`、`dependency-level`、`docs-need` 收集团队约束；用 `selected-tool` 选择工具，用 `selection-reason` 写至少两条理由和一条未确认风险。
5. 最终蓝图检查清单，逐项链接第 1–5 课产物，要求学习者确认结果、范围、WBS、依赖、里程碑、估算、假设、风险和工具理由都已存在。

页面 primary source 推荐 Agile Manifesto，同时把各工具官方文档列为产品能力来源；页脚声明工具能力快照访问日期为 `2026-09-02`。页面链接第 5 课、两个参考页和 `RESOURCES.md`，并包含提问提醒。

- [ ] **Step 2: 运行单课静态检查**

Run:

```bash
node --input-type=module -e "import { readFileSync } from 'node:fs'; const s=readFileSync('lessons/0006-choose-your-project-tool.html','utf8'); for (const x of ['work-home','code-context','dependency-level','docs-need','selected-tool','selection-reason','Jira','Linear','GitHub Projects','Notion','2026-09-02']) if (!s.includes(x)) throw new Error('missing '+x); console.log('lesson 0006: PASS')"
```

Expected: `lesson 0006: PASS`。

## Task 11: 完成全局验收和人工可访问性检查

**Files:**
- Modify: `assets/course.css` only if responsive or print checks reveal a concrete defect.
- Modify: individual lesson HTML only if a failing assertion identifies a concrete missing contract.

- [ ] **Step 1: 运行结构测试**

Run:

```bash
node "tests/validate-course.mjs"
```

Expected: `course structure: PASS (6 lessons)`。

- [ ] **Step 2: 重新检查全部脚本语法**

Run:

```bash
node --check "assets/lesson.js"
node --check "assets/quiz.js"
```

Expected: 两条命令都成功。

- [ ] **Step 3: 打开第 1 课做桌面检查**

Run:

```bash
open "lessons/0001-project-is-a-temporary-result.html"
```

检查：课程正文可读；选择题选择、检查、答错反馈、重试和答对反馈均可用；输入刷新页面后仍保留；课程导航、引用和参考页链接可打开；没有把正确答案用颜色、长度或位置暗示出来。

- [ ] **Step 4: 做键盘和窄屏检查**

在浏览器中只用键盘完成一次：从地址栏进入页面后用 Tab 到达导航、输入框、单选项、检查按钮和完成勾选；焦点始终可见；反馈由屏幕阅读器可感知。使用开发者工具将 viewport 设为 `320px`，确认正文、表单和工具卡不需要横向滚动；启用减少动态效果后没有必要动画。

- [ ] **Step 5: 做打印检查**

打印预览第 1 课、核心参考页和工具参考页：导航和操作按钮隐藏，正文、图示、引用和检查清单仍可读，卡片不会在关键位置被截断。

- [ ] **Step 6: 检查工作区状态并报告未提交变更**

Run:

```bash
git status --short
git diff --stat -- "."
```

Expected: 只列出本计划涉及的新增教学文件以及用户或其他 agent 已存在的变更；不执行 commit、reset、checkout 或清理命令。

## 完成定义

只有以下条件全部满足，才把工作区实现视为完成：

- `MISSION.md`、`RESOURCES.md`、`NOTES.md` 存在且与已确认使命一致。
- 两个参考页和六个课程页都使用共享 CSS，课程页使用共享交互脚本。
- 六课都包含一个明确产物、一次回忆练习、即时反馈、primary source、课程/参考链接和提问提醒。
- 第 6 课能把前五课的内容汇总为项目蓝图检查清单和条件式工具选择。
- `node tests/validate-course.mjs`、两个 `node --check` 命令均通过。
- 桌面、320px 窄屏、键盘、减少动态效果和打印预览检查均完成。
- 未创建虚假的学习记录；只有学习者完成课程并明确确认后，才开始创建 `learning-records/0001-*.md`。
