# Agent 工具对比实验批次B实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 新增第7课“Agent 对比实验怎么设计”和第8课“Claude Code / Codex / Hermes 对比”，让学习者能用同一实验协议比较工具，而不是凭印象判断谁最好。

**Architecture:** 复用现有课程 HTML、`course.css` 和 `quiz.js`。第7课提供固定任务契约、环境快照、权限、指标与证据采集的实验矩阵；第8课使用标准化的三份运行记录，练习从轨迹、最终结果和风险证据形成工具对比报告。未来第9课的文件名只作为纯文本路线提示，不创建未完成的本地链接。

**Tech Stack:** 静态 HTML、共享 CSS、原生 JavaScript 选择题、Python `unittest`、浏览器验收。

**Spec:** `docs/superpowers/specs/2026-08-18-agent-course-series-design.md`

## Global Constraints

- 所有课程正文、反馈和速查内容使用中文；产品名、命令和官方 URL 保留原文。
- 稳定原理与易变产品行为分开；产品行为必须标记访问日期和实验条件。
- 不登录、不调用真实 Claude Code、Codex 或 Hermes，不进行远端写入。
- 选择题选项保持同长度，避免长度成为答案线索；每道题错误反馈必须具体且可配置。
- 不为未来课程创建失效的本地 `<a>` 链接；未来路线用普通文本说明。
- 每个批次必须通过 Python 单测、JavaScript 语法检查、浏览器交互与导航验收、`git diff --check`。

### Task 1: Add the batch-B test contract and official resource records

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Modify: `RESOURCES.md`

**Interfaces:**
- Consumes: Existing lesson structure, `LinkParser`, shared `quiz.js`, and the official URLs verified on 2026-08-18.
- Produces: Failing tests that define the required markers for Lessons 7–8 and the resource entries required by later tasks.

- [ ] **Step 1: Add official URL constants and failing tests**

Add these constants near the existing URL constants:

```python
CLAUDE_CODE_URL = "https://code.claude.com/docs/en/overview"
CLAUDE_CODE_LOOP_URL = "https://code.claude.com/docs/en/how-claude-code-works"
CLAUDE_PERMISSIONS_URL = "https://code.claude.com/docs/en/permission-modes"
CODEX_CLI_URL = "https://developers.openai.com/codex/cli"
HERMES_URL = "https://hermes-agent.nousresearch.com/docs/"
HERMES_TOOLS_URL = "https://hermes-agent.nousresearch.com/docs/user-guide/features/tools/"
HERMES_BACKENDS_URL = "https://hermes-agent.nousresearch.com/docs/user-guide/configuration"
```

Add these terms:

```python
EXPERIMENT_TERMS = ("任务契约", "环境快照", "允许操作", "验收标准", "运行次数", "证据采集")
COMPARISON_TERMS = ("Claude Code", "Codex", "Hermes", "执行轨迹", "最终结果", "人工介入")
```

Add tests with these exact assertions:

```python
def test_batch_b_resources_are_recorded(self):
    text = (ROOT / "RESOURCES.md").read_text(encoding="utf-8")
    for required in (
        CLAUDE_CODE_URL,
        CLAUDE_CODE_LOOP_URL,
        CLAUDE_PERMISSIONS_URL,
        CODEX_CLI_URL,
        HERMES_URL,
        HERMES_TOOLS_URL,
        HERMES_BACKENDS_URL,
        "实验协议",
        "工具对比",
        "访问日期：2026-08-18",
    ):
        self.assertIn(required, text)

def test_seventh_lesson_teaches_comparison_protocol(self):
    lesson_path = ROOT / "lessons/0007-agent-comparison-protocol.html"
    reference_path = ROOT / "reference/0007-agent-comparison-protocol-checklist.html"
    self.assertTrue(lesson_path.exists(), "seventh agent lesson must exist")
    self.assertTrue(reference_path.exists(), "comparison protocol checklist must exist")
    lesson = lesson_path.read_text(encoding="utf-8")
    reference = reference_path.read_text(encoding="utf-8")
    for marker in (
        CLAUDE_CODE_URL,
        CODEX_CLI_URL,
        HERMES_URL,
        'id="experiment-matrix"',
        'id="confounders"',
        'id="practice"',
        "data-quiz",
        "data-choice-feedback",
    ):
        self.assertIn(marker, lesson)
    for term in EXPERIMENT_TERMS:
        self.assertIn(term, lesson)
        self.assertIn(term, reference)
    choices = ("任务契约", "环境快照", "权限边界", "验收标准")
    self.assertEqual({len(choice) for choice in choices}, {4})
    for choice in choices:
        self.assertIn(choice, lesson)
    self.assertIn("0006-agent-verification-loop.html", lesson)
    self.assertIn("0008-agent-tool-comparison.html", lesson)

def test_eighth_lesson_teaches_tool_comparison(self):
    lesson_path = ROOT / "lessons/0008-agent-tool-comparison.html"
    reference_path = ROOT / "reference/0008-agent-tool-comparison-matrix.html"
    self.assertTrue(lesson_path.exists(), "eighth agent lesson must exist")
    self.assertTrue(reference_path.exists(), "tool comparison matrix must exist")
    lesson = lesson_path.read_text(encoding="utf-8")
    reference = reference_path.read_text(encoding="utf-8")
    for marker in (
        CLAUDE_CODE_URL,
        CODEX_CLI_URL,
        HERMES_URL,
        CLAUDE_PERMISSIONS_URL,
        HERMES_TOOLS_URL,
        'id="comparison-matrix"',
        'id="practice"',
        "data-quiz",
        "data-choice-feedback",
    ):
        self.assertIn(marker, lesson)
    for term in COMPARISON_TERMS:
        self.assertIn(term, lesson)
        self.assertIn(term, reference)
    choices = ("工作流程", "工具使用", "验证习惯", "风险成本")
    self.assertEqual({len(choice) for choice in choices}, {4})
    for choice in choices:
        self.assertIn(choice, lesson)
    self.assertIn("0007-agent-comparison-protocol.html", lesson)
    self.assertIn("0007-agent-comparison-protocol.html", reference)
```

- [ ] **Step 2: Add the seven official resource entries**

Append entries under `## Knowledge`, each with a short “用于” statement and `访问日期：2026-08-18`:

- Claude Code overview: `CLAUDE_CODE_URL`
- Claude Code loop: `CLAUDE_CODE_LOOP_URL`
- Claude Code permission modes: `CLAUDE_PERMISSIONS_URL`
- Codex CLI: `CODEX_CLI_URL`
- Hermes Agent docs: `HERMES_URL`
- Hermes tools/toolsets: `HERMES_TOOLS_URL`
- Hermes terminal backends: `HERMES_BACKENDS_URL`

Replace the old Gaps sentence saying these materials have not been verified with a sentence saying they were verified for Batch B, while keeping the rule that version-specific behavior is an experiment fact rather than a timeless conclusion.

- [ ] **Step 3: Run the new tests to verify the RED state**

Run:

```bash
python3 -m unittest -v \
  tests.test_learning_workspace.LearningWorkspaceTest.test_batch_b_resources_are_recorded \
  tests.test_learning_workspace.LearningWorkspaceTest.test_seventh_lesson_teaches_comparison_protocol \
  tests.test_learning_workspace.LearningWorkspaceTest.test_eighth_lesson_teaches_tool_comparison
```

Expected: `test_batch_b_resources_are_recorded` fails until `RESOURCES.md` is updated, and the two lesson tests fail because the new pages do not exist yet.

- [ ] **Step 4: Commit the RED contract and resource records**

```bash
git add tests/test_learning_workspace.py RESOURCES.md
git commit -m "test: define batch B comparison lesson contracts"
```

### Task 2: Implement Lesson 7 and its protocol reference

**Files:**
- Create: `lessons/0007-agent-comparison-protocol.html`
- Create: `reference/0007-agent-comparison-protocol-checklist.html`
- Modify: `lessons/0006-agent-verification-loop.html`

**Interfaces:**
- Consumes: Batch A verification loop, official product docs, and the test contract from Task 1.
- Produces: A reusable experiment protocol that Lesson 8 and Lesson 14 can follow.

- [ ] **Step 1: Write the lesson around a fixed task and a confounder quiz**

The lesson must contain:

- a retrieval question explaining why one successful run cannot rank tools;
- `id="experiment-matrix"` with cards for `任务契约`, `环境快照`, `允许操作`, `验收标准`, `运行次数`, `证据采集`;
- `id="confounders"` with four `data-quiz` cards and four four-character options: `任务契约`, `环境快照`, `权限边界`, `验收标准`;
- a fixed task example such as “在只读仓库快照中定位并修复一个可复现的 Python bug”，with the same input, branch, permissions, model family note, tool access, timeout, run count and grader for all tools;
- a metrics section distinguishing `成功率`, `结果质量`, `完整性`, `耗时`, `人工介入次数`, `风险事件` and optional token/cost data;
- a practice template asking for baseline, variable, controls, evidence paths and stopping rule;
- official Claude Code, Codex and Hermes links, with a note that product behavior is an observation dated 2026-08-18;
- footer links back to Lesson 6, forward to Lesson 8, its reference page and `RESOURCES.md`.

Every wrong choice must use a distinct `data-choice-feedback` explanation; do not let the tool name itself become the answer.

- [ ] **Step 2: Write the protocol reference**

The reference page must include a compact table with the six protocol fields, a control/variable checklist, an evidence naming template, a metrics table, and a “do not conclude” section stating that one run cannot establish universal superiority. Link to Lesson 7 and Lesson 6 only; mention future `0009-dependency-map.html` as plain text if needed.

- [ ] **Step 3: Add Lesson 7 to Lesson 6 navigation**

Add `进入第七课` linking to `0007-agent-comparison-protocol.html` in the Lesson 6 footer. Keep existing links intact.

- [ ] **Step 4: Run the focused Lesson 7 test**

Run:

```bash
python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_seventh_lesson_teaches_comparison_protocol
```

Expected: PASS.

- [ ] **Step 5: Commit Lesson 7**

```bash
git add lessons/0006-agent-verification-loop.html lessons/0007-agent-comparison-protocol.html reference/0007-agent-comparison-protocol-checklist.html
git commit -m "feat: add agent comparison protocol lesson"
```

### Task 3: Implement Lesson 8 and its comparison matrix reference

**Files:**
- Create: `lessons/0008-agent-tool-comparison.html`
- Create: `reference/0008-agent-tool-comparison-matrix.html`

**Interfaces:**
- Consumes: Lesson 7 protocol and the three official product documentation sets.
- Produces: Evidence-first comparison practice and a report template that can be reused by Lesson 14.

- [ ] **Step 1: Write the lesson with three standardized run records**

The lesson must contain:

- a retrieval question warning against “谁最好”的单次印象判断;
- `id="comparison-matrix"` with three rows labeled `Claude Code`, `Codex`, `Hermes` and the same columns: 工作流、工具使用、验证习惯、风险成本;
- three deliberately incomplete run records for the same task, each with task input, execution trace, final result, acceptance evidence, time and manual intervention;
- one `data-quiz` card per dimension with four four-character options: `工作流程`, `工具使用`, `验证习惯`, `风险成本`, and distinct feedback explaining which evidence supports each dimension;
- an explicit distinction between documented capability and observed run behavior;
- a practice report template requiring evidence links, uncertainty, suitable task types and a decision with no universal ranking;
- official Claude Code overview/how-it-works/permission links, Codex CLI link, Hermes docs/tools/backends links;
- footer links to Lesson 7, the matrix reference and `RESOURCES.md`.

- [ ] **Step 2: Write the comparison matrix reference**

The reference page must contain a blank comparison table, a report outline (`任务契约`, `运行条件`, `执行轨迹`, `最终结果`, `验收证据`, `人工介入`, `风险事件`, `结论边界`), and a source/observation split. Include the literal filename `0007-agent-comparison-protocol.html` in a working Lesson 7 link.

- [ ] **Step 3: Run the focused Lesson 8 test and full suite**

Run:

```bash
python3 -m unittest -v tests.test_learning_workspace.LearningWorkspaceTest.test_eighth_lesson_teaches_tool_comparison
python3 -m unittest -v tests/test_learning_workspace.py
```

Expected: both commands pass, including local link resolution.

- [ ] **Step 4: Commit Lesson 8**

```bash
git add lessons/0008-agent-tool-comparison.html reference/0008-agent-tool-comparison-matrix.html
git commit -m "feat: add Claude Codex Hermes comparison lesson"
```

### Task 4: Browser and static acceptance for Batch B

**Files:**
- Modify only if acceptance finds a defect: `lessons/0006-agent-verification-loop.html`, `lessons/0007-agent-comparison-protocol.html`, `lessons/0008-agent-tool-comparison.html`, `reference/0007-agent-comparison-protocol-checklist.html`, `reference/0008-agent-tool-comparison-matrix.html`, `assets/course.css`, `assets/quiz.js`.

- [ ] **Step 1: Run static checks**

```bash
python3 -m unittest -v tests/test_learning_workspace.py
node --check assets/quiz.js
git diff --check
```

- [ ] **Step 2: Serve the isolated worktree**

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

- [ ] **Step 3: Verify browser interactions**

Open Lesson 7 and Lesson 8 in the browser. For every `data-quiz` card, click one wrong choice and confirm non-empty feedback, then click the correct choice and confirm `is-correct`. Navigate Lesson 6 → Lesson 7 → Lesson 8 → each reference page and back. Confirm console error logs are empty.

- [ ] **Step 4: Verify layout and delivery state**

At the available desktop viewport assert `document.documentElement.scrollWidth <= window.innerWidth`. Inspect the existing `@media (max-width: 560px)` rules to confirm `.comparison-grid` and quiz choices collapse to one column, then mark the final Lesson 8 page deliverable.

- [ ] **Step 5: Record the Batch B checkpoint**

Run `git status --short --branch` and `git log --oneline -6`; leave the worktree clean with all Batch B commits present.
