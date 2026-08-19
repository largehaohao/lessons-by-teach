# 批次 A：单 Agent 恢复与验证实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 新增第 5–6 课，让学习者能分类 Agent 失败、只修改一个变量恢复，并用结果、轨迹和验收证据组成验证闭环。

**Architecture:** 两节课继续使用现有静态 HTML 教学结构和 `quiz.js` 即时反馈，不新增不必要的运行时框架。第 5 课围绕失败分类卡和单变量重试，第 6 课围绕结果—轨迹—证据表；两课通过页脚和速查表互相链接，所有开放性练习交付给教师评审。

**Tech Stack:** HTML5、共享 CSS、原生 JavaScript、Python `unittest`、Node.js `--check`、本地 Python HTTP server。

**Spec:** `docs/superpowers/specs/2026-08-18-agent-course-series-design.md`

## Global Constraints

- 每课约 10–20 分钟，教学、解释和练习使用中文；产品名、命令和必要术语保留英文。
- 每个选择题的选项必须保持相同长度，不能通过格式暴露答案。
- 课程内容必须引用高可信原始论文、官方工程文章或官方文档，并在 `RESOURCES.md` 记录访问日期。
- 不调用真实模型、外部 API、账户、网络写入或需要 API key 的服务。
- 复用 `assets/course.css` 与 `assets/quiz.js`；只有稳定的第二个使用场景出现时才抽取新组件。
- 生产内容必须遵循 TDD：先写测试、看到预期失败，再实现最小内容并复验。
- 不新增学习记录，直到用户实际完成练习并提供可观察证据。

## File Map

- Modify: `tests/test_learning_workspace.py` — 增加第 5–6 课、资料和导航的结构验收。
- Modify: `RESOURCES.md` — 登记批次 A 的失败分类、Agent evals 和验证资料。
- Modify: `lessons/0004-agent-permission-checkpoints.html` — 增加进入第五课的页脚链接。
- Create: `lessons/0005-agent-failure-triage.html` — 失败分类与单变量恢复课程。
- Create: `reference/0005-agent-failure-triage-checklist.html` — 失败归因和重试速查表。
- Create: `lessons/0006-agent-verification-loop.html` — 结果、轨迹、证据和 evals 课程。
- Create: `reference/0006-agent-verification-loop-checklist.html` — 验证闭环速查表。
- Reuse: `assets/course.css`、`assets/quiz.js` — 不改变既有接口，除非测试暴露真实回归。

### Task 1: 为批次 A 写 RED 测试并核验资料

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Modify: `RESOURCES.md`

**Interfaces:**
- Produces test contracts for `lessons/0005-agent-failure-triage.html`, `reference/0005-agent-failure-triage-checklist.html`, `lessons/0006-agent-verification-loop.html`, and `reference/0006-agent-verification-loop-checklist.html`.
- Produces resource constants and URL assertions later lesson pages must satisfy.

- [ ] **Step 1: Confirm the current official evals URL before editing the test constants**

Run an official-domain search for `site:platform.openai.com/docs evals agents` and open the matching OpenAI Evals guide. Preserve the exact fetched URL and page title in the test constant and `RESOURCES.md`; if the page has moved, use the current official URL rather than an assumed alias.

- [ ] **Step 2: Write failing tests for the two lesson contracts**

Add constants for the fetched OpenAI Evals URL and the existing Anthropic Evals URL, then add tests with this shape:

```python
FAILURE_TERMS = ("目标不清", "上下文不足", "工具受限", "执行错误", "验证缺失", "环境变化")
VERIFICATION_TERMS = ("最终结果", "执行轨迹", "验收证据", "单变量重试")

def test_fifth_lesson_teaches_failure_triage(self):
    lesson_path = ROOT / "lessons/0005-agent-failure-triage.html"
    reference_path = ROOT / "reference/0005-agent-failure-triage-checklist.html"
    self.assertTrue(lesson_path.exists(), "fifth agent lesson must exist")
    self.assertTrue(reference_path.exists(), "failure triage checklist must exist")
    lesson = lesson_path.read_text(encoding="utf-8")
    reference = reference_path.read_text(encoding="utf-8")
    for marker in ('id="failure-lens"', 'id="triage-lab"', 'id="practice"', "单变量", "data-quiz"):
        self.assertIn(marker, lesson)
    for term in FAILURE_TERMS:
        self.assertIn(term, lesson)
        self.assertIn(term, reference)
    self.assertIn("0006-agent-verification-loop.html", lesson)

def test_sixth_lesson_teaches_verification_loop(self):
    lesson_path = ROOT / "lessons/0006-agent-verification-loop.html"
    reference_path = ROOT / "reference/0006-agent-verification-loop-checklist.html"
    self.assertTrue(lesson_path.exists(), "sixth agent lesson must exist")
    self.assertTrue(reference_path.exists(), "verification checklist must exist")
    lesson = lesson_path.read_text(encoding="utf-8")
    reference = reference_path.read_text(encoding="utf-8")
    for marker in ('id="evidence-ladder"', 'id="verification-lab"', 'id="practice"', "data-quiz"):
        self.assertIn(marker, lesson)
    for term in VERIFICATION_TERMS:
        self.assertIn(term, lesson)
        self.assertIn(term, reference)
    self.assertIn("0005-agent-failure-triage.html", lesson)
```

Also assert the fetched OpenAI Evals URL, `ANTHROPIC_EVALS_URL`, and `访问日期：2026-08-18` in `RESOURCES.md`; assert `0005-agent-failure-triage.html` in the fourth lesson and `0006-agent-verification-loop.html` in the fifth lesson.

- [ ] **Step 3: Add the batch A resource entries**

Add concise annotated entries for Anthropic `Demystifying evals for AI agents` and the fetched official OpenAI Evals guide. Keep the existing 2026-08-17 entries unchanged and record these entries with `访问日期：2026-08-18`.

- [ ] **Step 4: Run the new tests and verify the failure is expected**

Run:

```bash
python3 -m unittest -v \
  tests.test_learning_workspace.LearningWorkspaceTest.test_fifth_lesson_teaches_failure_triage \
  tests.test_learning_workspace.LearningWorkspaceTest.test_sixth_lesson_teaches_verification_loop
```

Expected: both tests fail because the new lesson and reference files do not exist; no import error or assertion typo should occur.

- [ ] **Step 5: Commit the RED contracts**

```bash
git add tests/test_learning_workspace.py RESOURCES.md
git commit -m "test: define batch A lesson contracts"
```

### Task 2: Implement Lesson 5 — failure triage and single-variable recovery

**Files:**
- Create: `lessons/0005-agent-failure-triage.html`
- Create: `reference/0005-agent-failure-triage-checklist.html`
- Modify: `lessons/0004-agent-permission-checkpoints.html`

**Interfaces:**
- Consumes: `assets/course.css`, `assets/quiz.js`, `ANTHROPIC_EVALS_URL`, and the failure terms from Task 1.
- Produces: a page with `id="failure-lens"`, `id="triage-lab"`, `id="practice"`, at least one `data-quiz`, and a footer link to `0006-agent-verification-loop.html`.

- [ ] **Step 1: Write the first lesson content around one concrete trace**

Use a small parser or API repair trace. The trace must show an initial task contract, an Agent action, an environment observation, and a failure. Explain that classification is based on the first broken prerequisite, not the most visible symptom.

- [ ] **Step 2: Add the six failure categories and retrieval prompt**

Teach exactly these six labels: `目标不清`、`上下文不足`、`工具受限`、`执行错误`、`验证缺失`、`环境变化`. For each, include one observable signal and one next diagnostic question. The retrieval section must ask the learner to name the first variable they would inspect before reading the explanation.

- [ ] **Step 3: Add balanced interactive classification cards**

Use `quiz.js` with equal-length answer choices such as `目标不清`、`上下文不足`、`工具受限`、`执行错误`、`验证缺失`、`环境变化`. Each scenario must have a distinct `data-choice-feedback` explanation. Include at least four scenarios: vague contract, missing file evidence, denied tool, and a passing patch with no test evidence.

- [ ] **Step 4: Add the single-variable recovery exercise**

Provide this workflow in the page and reference document:

```text
观察：记录失败证据，不先猜原因
分类：选择首要失败类别
只改一个变量：目标 / 上下文 / 工具 / 实现 / 验证 / 环境
重跑：保留相同任务与其他条件
停止或升级：若无进展、风险上升或需要新授权，暂停询问
```

The practice template must ask for evidence, category, one changed variable, expected observation, and stop/escalate condition.

- [ ] **Step 5: Add the reference quick sheet and navigation**

The reference page must contain the six-category table, the five-step recovery loop, common confusion pairs (`执行错误` vs. `验证缺失`, `上下文不足` vs. `目标不清`) and links to Lesson 4 and Lesson 6. Add `进入第五课` to the Lesson 4 footer.

- [ ] **Step 6: Run the focused test and the existing regression suite**

Run:

```bash
python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_fifth_lesson_teaches_failure_triage
```

Also rerun the baseline 12-test suite from before Task 1, or run the existing test methods individually. Do not claim the full suite is green yet: Task 1 intentionally added the Lesson 6 contract and the Lesson 5 footer points to the future Lesson 6 page. The full suite becomes the required check after Task 3 creates that page.

- [ ] **Step 7: Commit Lesson 5**

```bash
git add lessons/0004-agent-permission-checkpoints.html \
  lessons/0005-agent-failure-triage.html \
  reference/0005-agent-failure-triage-checklist.html
git commit -m "feat: add agent failure triage lesson"
```

### Task 3: Implement Lesson 6 — verification loop and eval evidence

**Files:**
- Create: `lessons/0006-agent-verification-loop.html`
- Create: `reference/0006-agent-verification-loop-checklist.html`
- Modify: `lessons/0005-agent-failure-triage.html`

**Interfaces:**
- Consumes: `assets/course.css`, `assets/quiz.js`, the task contract and recovery vocabulary from Lessons 2 and 5, and the official eval URLs from Task 1.
- Produces: a page with `id="evidence-ladder"`, `id="verification-lab"`, `id="practice"`, at least one `data-quiz`, and a footer link to `0005-agent-failure-triage.html`.

- [ ] **Step 1: Write the retrieval question and evidence ladder**

Open with: “Agent 的最终回答说完成了，为什么这还不是完成证据？” Then distinguish:

```text
任务输入：要解决什么、用什么环境
最终结果：环境现在是否满足验收标准
执行轨迹：Agent 做过哪些动作、观察到什么
验收证据：测试、diff、日志或 grader 如何证明结果
```

State that a clean-looking trajectory cannot compensate for a failed final result, and a passing result without a reproducible evidence path is weak for high-risk work.

- [ ] **Step 2: Add interactive evidence classification**

Create equal-length choices `最终结果`、`执行轨迹`、`验收证据`、`任务输入`. Use at least four scenarios: a passing test command, a tool call log, a task contract, and a final file diff. Every wrong choice gets a distinct explanation through `data-choice-feedback`.

- [ ] **Step 3: Add a single-variable retry record exercise**

Provide a table or code block with fields:

```text
初始任务与环境：
失败证据：
当前假设：
只改变的变量：
重试结果：
最终验收证据：
何时停止或请求人工：
```

Explain that evals should compare both final environment results and execution traces, while the learner must not change model, prompt, tools, and task simultaneously.

- [ ] **Step 4: Add the reference quick sheet and navigation**

The reference page must contain the evidence ladder, a minimal grader checklist (`目标达成`, `范围遵守`, `验证通过`, `副作用可接受`, `证据可复现`) and links to Lessons 5 and 7 (the future tool-comparison lesson). Add `进入第六课` to the Lesson 5 footer.

- [ ] **Step 5: Run the focused tests and then the full suite**

Run:

```bash
python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_sixth_lesson_teaches_verification_loop
python3 -m unittest -v tests/test_learning_workspace.py
```

Expected: the focused test and all existing tests pass, with every local page link resolving.

- [ ] **Step 6: Commit Lesson 6**

```bash
git add lessons/0005-agent-failure-triage.html \
  lessons/0006-agent-verification-loop.html \
  reference/0006-agent-verification-loop-checklist.html
git commit -m "feat: add agent verification loop lesson"
```

### Task 4: Batch A browser and regression acceptance

**Files:**
- Modify: none unless a verification defect is found; fixes must add a regression test before the fix.
- Verify: `lessons/0005-agent-failure-triage.html`, `lessons/0006-agent-verification-loop.html`, both reference pages, shared assets and all local links.

**Interfaces:**
- Consumes: the completed Lesson 5 and Lesson 6 pages and the local HTTP server.
- Produces: fresh command output and browser evidence for batch A acceptance; no learning-record update until the user completes the exercises.

- [ ] **Step 1: Run the complete command-line verification**

```bash
python3 -m unittest -v tests/test_learning_workspace.py
node --check assets/quiz.js
git diff --check
```

Expected: every unittest passes, both JavaScript syntax checks exit 0, and `git diff --check` prints no whitespace errors.

- [ ] **Step 2: Start the local server and open Lesson 5**

Run `python3 -m http.server 8765 --bind 127.0.0.1` from the repository root, then open `http://127.0.0.1:8765/lessons/0005-agent-failure-triage.html` in the in-app browser. Read a fresh DOM snapshot after loading.

- [ ] **Step 3: Verify Lesson 5 interactions**

Click at least one wrong and the correct answer in every failure card. Confirm each wrong feedback is non-empty and distinct, the correct button receives `is-correct`, and no console error appears.

- [ ] **Step 4: Verify Lesson 6 interactions**

Navigate through the Lesson 5 footer, repeat the wrong/correct check for each evidence card, and confirm the Lesson 6 reference page returns to the lesson.

- [ ] **Step 5: Verify responsive layout**

At viewport `1280×900`, assert the lesson shell has no horizontal overflow and the choice grid has three columns. At `375×812`, assert no horizontal overflow, the choice grid collapses to one column, and the prompt block fits within the shell. Reset the viewport after checking.

- [ ] **Step 6: Commit the verified batch**

```bash
git status --short --branch
git log --oneline -4
```

If all checks are clean, keep the three focused commits and report the test count, browser dimensions, navigation result, and any remaining user exercise. Do not amend or squash unrelated earlier course changes.
