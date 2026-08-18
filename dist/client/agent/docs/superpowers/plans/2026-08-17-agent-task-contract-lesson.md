# Agent 任务契约第二课 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 建成第二节 15 分钟中文互动课，使学习者能把模糊工程请求改写为包含目标、范围、约束、交付物和验证方式的任务契约。

**Architecture:** 在现有静态教学站点上增量扩展，不引入框架或构建步骤。资料清单提供可信依据，共享测验脚本支持每课自定义反馈，速查页保存长期模板，课程页承担知识、分类练习和真实任务迁移；Python 标准库测试和浏览器检查共同验收。

**Tech Stack:** HTML5、CSS3、原生 JavaScript、Python 3 标准库 `unittest`、Git

## Global Constraints

- 教学、解释和学习材料尽量使用中文；产品命令、API 和必要术语保留英文。
- 本课约 15 分钟，只教授五字段任务契约，不展开上下文压缩或工具设计。
- 五字段固定为：目标、范围、约束、交付物、验证方式。
- 任务契约约束结果、风险和判断边界，不强制 Agent 遵循固定实现步骤。
- 产品事实只引用已核验的 OpenAI 和 Anthropic 官方页面，并记录访问日期 `2026-08-17`。
- 测验五个显示标签必须各为四个汉字：`目标状态`、`范围边界`、`约束条件`、`交付产物`、`验收证据`。
- 不引入构建工具、前端框架或第三方 Python 依赖。
- 第一课现有内容和测验反馈必须保持兼容。
- HTML 必须可通过本地静态服务器直接访问，并支持窄屏和打印。

---

## File Structure

- `RESOURCES.md`：追加第二课使用的 OpenAI Model Guidance 和 Anthropic Agent Evals 注释条目。
- `tests/test_learning_workspace.py`：增加第二课资料、组件、参考页、课程内容和导航的回归检查。
- `assets/quiz.js`：从页面数据属性读取每课与每选项反馈，并保留第一课默认文案。
- `assets/course.css`：增加可复用的对比网格、任务契约卡片和可复制模板样式。
- `reference/0002-agent-task-contract.html`：五字段模板、澄清触发条件和完整示例速查。
- `lessons/0001-agent-core-loop.html`：页脚增加第二课导航。
- `lessons/0002-agent-task-contract.html`：第二课知识、示例、分类测验和真实改写练习。

### Task 1: 将第二课一手来源加入资料基线

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Modify: `RESOURCES.md`

**Interfaces:**
- Consumes: 已核验的 OpenAI 和 Anthropic 官方 URL。
- Produces: `OPENAI_MODEL_GUIDANCE_URL`、`ANTHROPIC_EVALS_URL` 测试常量；后续页面引用相同 URL。

- [ ] **Step 1: Extend the resource test first**

Add these constants after the existing URL constants:

```python
OPENAI_MODEL_GUIDANCE_URL = "https://developers.openai.com/api/docs/guides/latest-model"
ANTHROPIC_EVALS_URL = "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
```

Change the URL tuple in `test_resources_are_curated_and_annotated` to:

```python
        for url in (
            REACT_URL,
            ANTHROPIC_URL,
            OPENAI_URL,
            OPENAI_MODEL_GUIDANCE_URL,
            ANTHROPIC_EVALS_URL,
        ):
            self.assertIn(url, text)
```

- [ ] **Step 2: Run the test and verify the red state**

Run: `python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_resources_are_curated_and_annotated`

Expected: `FAIL` because `OPENAI_MODEL_GUIDANCE_URL` is absent from `RESOURCES.md`.

- [ ] **Step 3: Add the annotated sources**

Append these entries to `## Knowledge` after the existing OpenAI practical guide:

```markdown
- [Guide: “Model guidance” — OpenAI](https://developers.openai.com/api/docs/guides/latest-model)
  OpenAI 官方模型与提示指南，建议为任务说明目标、相关上下文、硬约束、授权边界、成功标准和输出格式。用于：任务契约及后续 Codex 委派练习。访问日期：2026-08-17。
- [Article: “Demystifying evals for AI agents” — Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
  Anthropic 官方工程文章，将任务定义为具有明确输入和成功标准的测试，并区分执行轨迹与最终环境结果。用于：任务契约、验收设计和后续 Agent 评估。访问日期：2026-08-17。
```

- [ ] **Step 4: Run the full suite and verify green**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: five tests, `OK`.

- [ ] **Step 5: Commit**

```bash
git add RESOURCES.md tests/test_learning_workspace.py
git commit -m "docs: add task contract sources"
```

### Task 2: 让共享测验支持每课和每选项反馈

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Modify: `assets/quiz.js`

**Interfaces:**
- Consumes: quiz 容器上的 `data-answer`、`data-correct-feedback`、`data-wrong-feedback`；按钮上的 `data-choice`、`data-choice-feedback`。
- Produces: 点击后写入 `[data-feedback]` 的即时反馈；缺少新属性时继续使用第一课原文案。

- [ ] **Step 1: Add a failing compatibility test**

Add this method to `LearningWorkspaceTest`:

```python
    def test_quiz_feedback_is_configurable_and_backward_compatible(self):
        script = (ROOT / "assets/quiz.js").read_text(encoding="utf-8")
        first_lesson = (ROOT / "lessons/0001-agent-core-loop.html").read_text(
            encoding="utf-8"
        )
        for marker in (
            "dataset.correctFeedback",
            "dataset.wrongFeedback",
            "dataset.choiceFeedback",
        ):
            self.assertIn(marker, script)
        self.assertIn("正确。环境反馈表明信息缺失，应先补足上下文。", script)
        self.assertIn("再想一步：先根据环境反馈判断缺少了什么。", script)
        self.assertIn('data-answer="context"', first_lesson)
```

- [ ] **Step 2: Run the new test and verify the red state**

Run: `python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_quiz_feedback_is_configurable_and_backward_compatible`

Expected: `FAIL` because `dataset.correctFeedback` is absent.

- [ ] **Step 3: Implement configurable feedback with defaults**

Replace `assets/quiz.js` with:

```javascript
document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  const answer = quiz.dataset.answer;
  const feedback = quiz.querySelector("[data-feedback]");
  const correctFeedback =
    quiz.dataset.correctFeedback ||
    "正确。环境反馈表明信息缺失，应先补足上下文。";
  const wrongFeedback =
    quiz.dataset.wrongFeedback ||
    "再想一步：先根据环境反馈判断缺少了什么。";

  quiz.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.choice === answer;
      button.classList.toggle("is-correct", correct);
      button.classList.toggle("is-wrong", !correct);
      feedback.textContent = correct
        ? correctFeedback
        : button.dataset.choiceFeedback || wrongFeedback;
    });
  });
});
```

- [ ] **Step 4: Run the full suite and verify green**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: six tests, `OK`.

- [ ] **Step 5: Commit**

```bash
git add assets/quiz.js tests/test_learning_workspace.py
git commit -m "feat: make lesson quiz feedback configurable"
```

### Task 3: 建立任务契约速查页和共享表现样式

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Modify: `assets/course.css`
- Create: `reference/0002-agent-task-contract.html`

**Interfaces:**
- Consumes: `../assets/course.css`、Task 1 的两个新来源 URL。
- Produces: 锚点 `#goal`、`#scope`、`#constraints`、`#deliverables`、`#verification`；CSS 类 `.comparison-grid`、`.contract-card`、`.prompt-block`。

- [ ] **Step 1: Add the failing reference-page test**

Add this constant near `TERMS`:

```python
CONTRACT_TERMS = ("目标", "范围", "约束", "交付物", "验证方式")
```

Add this method to `LearningWorkspaceTest`:

```python
    def test_task_contract_reference_contains_five_fields(self):
        path = ROOT / "reference/0002-agent-task-contract.html"
        self.assertTrue(path.exists(), "task contract reference must exist")
        text = path.read_text(encoding="utf-8")
        css = (ROOT / "assets/course.css").read_text(encoding="utf-8")
        for term in CONTRACT_TERMS:
            self.assertIn(f">{term}<", text)
        for anchor in ("goal", "scope", "constraints", "deliverables", "verification"):
            self.assertIn(f'id="{anchor}"', text)
        for selector in (".comparison-grid", ".contract-card", ".prompt-block"):
            self.assertIn(selector, css)
        self.assertIn(OPENAI_MODEL_GUIDANCE_URL, text)
        self.assertIn(ANTHROPIC_EVALS_URL, text)
```

- [ ] **Step 2: Run the new test and verify the red state**

Run: `python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_task_contract_reference_contains_five_fields`

Expected: `FAIL` with `task contract reference must exist`.

- [ ] **Step 3: Add the minimal reusable styles**

Append these rules before the existing small-screen media query in `assets/course.css`:

```css
.comparison-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}

.contract-card {
  padding: 1.2rem;
  border: 1px solid var(--line);
  border-top: 0.35rem solid var(--accent);
  border-radius: 0.3rem;
  background: rgba(255, 255, 255, 0.45);
}

.contract-card h3 {
  margin-top: 0;
}

.prompt-block {
  overflow-x: auto;
  padding: 1rem 1.2rem;
  border: 1px solid var(--line);
  border-radius: 0.3rem;
  background: #fffdf8;
  font: 0.92rem/1.65 ui-monospace, SFMono-Regular, Menlo, monospace;
  white-space: pre-wrap;
}
```

Add this rule inside `@media (max-width: 560px)`:

```css
  .comparison-grid {
    grid-template-columns: 1fr;
  }
```

Add this rule inside `@media print`:

```css
  .contract-card,
  .prompt-block {
    break-inside: avoid;
  }
```

- [ ] **Step 4: Create the reference page**

Create a semantic `zh-CN` HTML5 page with shared CSS, title `Agent 任务契约速查`, and this exact five-field definition list:

| Anchor | Term | Definition |
|---|---|---|
| `goal` | 目标 | 最终要改变的可观察状态；用结果描述，不用“优化”“处理”等笼统活动代替。 |
| `scope` | 范围 | 允许处理与明确不处理的对象，限定目录、系统、用户或时间边界。 |
| `constraints` | 约束 | 实现必须遵守的兼容性、权限、风险、规范和行为规则。 |
| `deliverables` | 交付物 | 任务结束时必须留下的代码、测试、文档、报告或其他产物。 |
| `verification` | 验证方式 | 判定成功的可执行证据，以及遇到哪些歧义或风险时必须暂停询问。 |

Include a `.contract-card` with the exact Go payment example from the design spec, a `澄清触发条件` section listing missing product semantics, missing authorization, irreversible actions, contradictory constraints, and unavailable validation, plus this copyable block:

```html
<pre class="prompt-block" aria-label="可复制的任务契约模板">目标：
范围：
约束：
交付物：
验证方式：
遇到以下情况暂停询问：</pre>
```

Link to the existing `../lessons/0001-agent-core-loop.html`, `OPENAI_MODEL_GUIDANCE_URL`, and `ANTHROPIC_EVALS_URL`. Task 4 adds the second-lesson link after that target exists. Do not add inline style or script.

- [ ] **Step 5: Run the full suite and verify green**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: seven tests, `OK`.

- [ ] **Step 6: Commit**

```bash
git add assets/course.css reference/0002-agent-task-contract.html tests/test_learning_workspace.py
git commit -m "docs: add agent task contract reference"
```

### Task 4: 制作第二课并连接课程导航

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Modify: `lessons/0001-agent-core-loop.html`
- Modify: `reference/0002-agent-task-contract.html`
- Create: `lessons/0002-agent-task-contract.html`

**Interfaces:**
- Consumes: 共享 CSS、可配置 quiz 脚本、任务契约速查页和 Task 1 的两个新来源。
- Produces: `#five-fields`、`#classification`、`#practice` 锚点；第一课与第二课双向导航。

- [ ] **Step 1: Add the failing second-lesson test**

Add this method to `LearningWorkspaceTest`:

```python
    def test_second_lesson_teaches_a_balanced_task_contract(self):
        path = ROOT / "lessons/0002-agent-task-contract.html"
        self.assertTrue(path.exists(), "second agent lesson must exist")
        text = path.read_text(encoding="utf-8")
        for term in CONTRACT_TERMS:
            self.assertIn(term, text)
        for required in (
            OPENAI_MODEL_GUIDANCE_URL,
            ANTHROPIC_EVALS_URL,
            'id="five-fields"',
            'id="classification"',
            'id="practice"',
            'data-answer="scope"',
            "data-correct-feedback",
            "data-choice-feedback",
        ):
            self.assertIn(required, text)
        choices = ("目标状态", "范围边界", "约束条件", "交付产物", "验收证据")
        self.assertEqual({len(choice) for choice in choices}, {4})
        for choice in choices:
            self.assertIn(choice, text)
        first_lesson = (ROOT / "lessons/0001-agent-core-loop.html").read_text(
            encoding="utf-8"
        )
        self.assertIn("0002-agent-task-contract.html", first_lesson)
        reference = (ROOT / "reference/0002-agent-task-contract.html").read_text(
            encoding="utf-8"
        )
        self.assertIn("0002-agent-task-contract.html", reference)
```

- [ ] **Step 2: Run the new test and verify the red state**

Run: `python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_second_lesson_teaches_a_balanced_task_contract`

Expected: `FAIL` with `second agent lesson must exist`.

- [ ] **Step 3: Build the second lesson**

Create a semantic `zh-CN` HTML5 document titled `第二课：先写任务契约，再委派给 Agent`, using `../assets/course.css` and deferred `../assets/quiz.js`. Use this exact section order:

1. Header: `第二课 · 约 15 分钟`; outcome: “把一句模糊工程请求改写成可执行、可暂停、可验收的任务契约”。
2. Retrieval callout: ask why stopping conditions must be defined before action; `<details>` feedback says otherwise the Agent cannot distinguish progress from completion.
3. `模糊请求让 Agent 猜什么`: a `.comparison-grid` contrasting `帮我重构这个 Go 服务，让它更稳定` with the complete payment contract from the design spec.
4. `id="five-fields"`: five linked terms with one-sentence definitions and links to the matching anchors in `../reference/0002-agent-task-contract.html`.
5. `约束结果，不要遥控步骤`: explain that the contract specifies outcomes, boundaries and evidence while leaving implementation choices open; cite both official sources.
6. `id="classification"`: the quiz markup below.
7. `id="practice"`: provide the copyable five-field template and ask the learner to rewrite one real Claude Code、Codex or Hermes task, then send it to the Agent teacher for feedback.
8. Reading: OpenAI Model Guidance as primary reading; Anthropic Agent Evals as secondary reading.
9. Footer: back to lesson one, open the task contract reference, and open `../RESOURCES.md`.

Use this exact quiz interface:

```html
<section
  class="quiz"
  id="classification"
  data-quiz
  data-answer="scope"
  data-correct-feedback="正确。它规定哪些对象不得修改，属于范围边界。"
  data-wrong-feedback="再判断一次：这句话限制的是任务对象，而不是实现方法。"
  aria-labelledby="quiz-title"
>
  <h2 id="quiz-title">分类练习</h2>
  <fieldset>
    <legend>“不修改公开 API 和数据库 schema”属于任务契约的哪一项？</legend>
    <button type="button" data-choice="goal" data-choice-feedback="目标描述最终结果；这句话没有说明要达到什么结果。">目标状态</button>
    <button type="button" data-choice="scope">范围边界</button>
    <button type="button" data-choice="constraints" data-choice-feedback="约束规定实现必须怎样做；这里首先限定了哪些对象不处理。">约束条件</button>
    <button type="button" data-choice="deliverables" data-choice-feedback="交付物是任务结束时留下的产物；这句话没有要求产物。">交付产物</button>
    <button type="button" data-choice="verification" data-choice-feedback="验证方式提供成功证据；这句话本身不是验收检查。">验收证据</button>
  </fieldset>
  <p data-feedback aria-live="polite"></p>
</section>
```

Do not add a keyword-based automatic grader for the real rewrite exercise. The page must ask the learner to send their contract back to the Agent teacher for human-in-the-loop feedback against the five stated criteria.

- [ ] **Step 4: Add bidirectional navigation**

In the footer of `lessons/0001-agent-core-loop.html`, add this link before the existing reference link:

```html
<a href="0002-agent-task-contract.html">进入第二课：先写任务契约</a> ·
```

The second lesson footer must include:

```html
<p><a href="0001-agent-core-loop.html">返回第一课</a> · <a href="../reference/0002-agent-task-contract.html">打开任务契约速查</a> · <a href="../RESOURCES.md">查看课程资料清单</a></p>
```

In the footer of `reference/0002-agent-task-contract.html`, add this link before the existing first-lesson link:

```html
<a href="../lessons/0002-agent-task-contract.html">返回第二课：先写任务契约</a> ·
```

- [ ] **Step 5: Run automated verification**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: eight tests, `OK`.

Run: `git diff --check`

Expected: no output and exit code 0.

- [ ] **Step 6: Perform browser and print-media QA**

Run: `python3 -m http.server 8765 --directory /Users/zhanghao/Documents/ChatGPT/learn`

Open: `http://127.0.0.1:8765/lessons/0002-agent-task-contract.html`

Verify at 1280×900 and 375×812:

- no horizontal scrolling;
- the comparison collapses from two columns to one below 560 px;
- the contract card, template and five buttons remain readable;
- each wrong choice shows its own explanation and the correct choice shows the lesson-level success feedback;
- first lesson → second lesson → reference page → second lesson links all work;
- keyboard focus is visible on every button;
- print media contains white background, full-width lesson shell and `break-inside: avoid` for contract cards and prompt blocks;
- browser console has no errors from course JavaScript.

If QA exposes a defect, add a regression assertion when the defect can be checked mechanically, make the smallest relevant fix, rerun Step 5, then repeat the failed QA check.

- [ ] **Step 7: Commit**

```bash
git add lessons/0001-agent-core-loop.html lessons/0002-agent-task-contract.html reference/0002-agent-task-contract.html tests/test_learning_workspace.py docs/superpowers/plans/2026-08-17-agent-task-contract-lesson.md
git commit -m "feat: add agent task contract lesson"
```

## Final Verification

- [ ] Run `python3 -m unittest -v tests/test_learning_workspace.py`; expect eight passing tests.
- [ ] Run `git diff --check`; expect no output.
- [ ] Run `git status --short`; expect no uncommitted implementation files.
- [ ] Confirm `lessons/0002-agent-task-contract.html` is open from the final integrated workspace, not an obsolete worktree.
