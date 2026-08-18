# Agent 核心循环第一课 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 建成一节 10–20 分钟可完成的中文互动课，使学习者能从执行轨迹识别 Agent 的七个分析要素，并定位至少一个失败点。

**Architecture:** 教学内容分成可信资料清单、共享表现层、长期参考页和一次性课程页四个边界清晰的单元。Python 标准库测试负责文件结构、内部链接、关键术语和测验选项约束；浏览器人工验收负责响应式、打印和交互体验。

**Tech Stack:** HTML5、CSS3、原生 JavaScript、Python 3 标准库 `unittest`、Git

## Global Constraints

- 教学、解释和学习材料尽量使用中文；产品命令、API 和必要术语保留英文。
- 每课约 10–20 分钟，只解决一个紧密聚焦的问题。
- 结论优先依据官方文档、原始论文或其他高可信一手资料。
- 第一课只教授“目标、上下文、工具、行动、观察、状态、停止条件”这一分析框架；不得把它表述为行业唯一分类法。
- 示例只展示可观察的行动、工具结果和简短决策摘要，不要求或伪造模型的私有思维链。
- 不引入构建工具、前端框架或第三方 Python 依赖。
- HTML 必须可通过本地静态服务器直接访问，并支持窄屏和打印。

---

## File Structure

- `RESOURCES.md`：记录第一阶段已核验的一手知识来源、社区入口和暂缺资料。
- `tests/test_learning_workspace.py`：集中执行结构、链接、术语、引用和测验约束检查。
- `assets/course.css`：所有课程与参考页共用的排版、提示框、轨迹和打印样式。
- `assets/quiz.js`：所有课程共用的无依赖即时反馈测验组件。
- `reference/0001-agent-loop-glossary.html`：七要素与核心循环的中文速查页。
- `lessons/0001-agent-core-loop.html`：第一节知识、轨迹标注练习、检索测验与延伸阅读。

### Task 1: 建立可信资料清单与基础测试

**Files:**
- Create: `tests/test_learning_workspace.py`
- Create: `RESOURCES.md`

**Interfaces:**
- Consumes: `MISSION.md` 中的一手资料约束。
- Produces: 标题为 `AI Agent Resources` 的资料清单；后续页面使用其中三个固定 URL。

- [ ] **Step 1: Write the failing resource test**

```python
# tests/test_learning_workspace.py
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]

REACT_URL = "https://arxiv.org/abs/2210.03629"
ANTHROPIC_URL = "https://www.anthropic.com/engineering/building-effective-agents"
OPENAI_URL = "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/"


class LearningWorkspaceTest(unittest.TestCase):
    def test_resources_are_curated_and_annotated(self):
        path = ROOT / "RESOURCES.md"
        self.assertTrue(path.exists(), "RESOURCES.md must exist")
        text = path.read_text(encoding="utf-8")
        self.assertIn("## Knowledge", text)
        self.assertIn("## Wisdom (Communities)", text)
        self.assertIn("## Gaps", text)
        for url in (REACT_URL, ANTHROPIC_URL, OPENAI_URL):
            self.assertIn(url, text)
        self.assertIn("访问日期：2026-08-17", text)


if __name__ == "__main__":
    unittest.main()
```

- [ ] **Step 2: Run test to verify it fails**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: `FAIL` with `RESOURCES.md must exist`.

- [ ] **Step 3: Create the annotated resource list**

Write `RESOURCES.md` with these exact entries and no additional unverified claims:

```markdown
# AI Agent Resources

## Knowledge

- [Paper: _ReAct: Synergizing Reasoning and Acting in Language Models_ — Yao et al.](https://arxiv.org/abs/2210.03629)
  原始论文，说明语言模型如何交错地产生推理摘要与面向环境的行动。用于：理解“行动—观察”循环的研究来源。访问日期：2026-08-17。
- [Article: “Building effective agents” — Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
  官方工程文章，区分预定义 workflow 与由模型动态决定过程的 agent，并讨论工具、环境反馈、停止条件和复杂度权衡。用于：第一阶段心智模型和后续编排模式。访问日期：2026-08-17。
- [Guide: “A practical guide to building agents” — OpenAI](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
  官方实践指南，覆盖模型、工具、指令、编排和 guardrails。用于：验证自建 Agent 和多 Agent 阶段的设计术语。访问日期：2026-08-17。

## Wisdom (Communities)

- [OpenAI Developer Community](https://community.openai.com/)
  官方开发者社区。用于：带着可复现轨迹讨论 API 与 Agent 工程问题；社区回答必须回到官方文档或实验验证。

## Gaps

- Claude Code、Codex 和 Hermes 的版本化产品资料将在“工具对比”阶段分别核验，避免把易变的产品行为混入第一课的稳定心智模型。
- 多 Agent 评估与安全资料将在进入对应阶段前补充。
```

- [ ] **Step 4: Run test to verify it passes**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: one test, `OK`.

- [ ] **Step 5: Commit**

```bash
git add RESOURCES.md tests/test_learning_workspace.py
git commit -m "docs: curate foundational agent sources"
```

### Task 2: 建立可复用课程样式和测验组件

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Create: `assets/course.css`
- Create: `assets/quiz.js`

**Interfaces:**
- Consumes: HTML 元素上的 `[data-quiz]`、`button[data-choice]`、`data-answer` 和 `[data-feedback]`。
- Produces: `assets/course.css` 的课程视觉类；`assets/quiz.js` 的自动初始化行为，无全局公开函数。

- [ ] **Step 1: Add failing shared-asset tests**

Add these methods to `LearningWorkspaceTest`:

```python
    def test_shared_assets_define_required_interfaces(self):
        css_path = ROOT / "assets/course.css"
        script_path = ROOT / "assets/quiz.js"
        self.assertTrue(css_path.exists(), "assets/course.css must exist")
        self.assertTrue(script_path.exists(), "assets/quiz.js must exist")
        css = css_path.read_text(encoding="utf-8")
        script = script_path.read_text(encoding="utf-8")
        for selector in (":root", ".lesson-shell", ".callout", ".trace", ".quiz", "@media print"):
            self.assertIn(selector, css)
        for marker in ("[data-quiz]", "[data-choice]", "dataset.answer", "[data-feedback]"):
            self.assertIn(marker, script)
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: `FAIL` with `assets/course.css must exist`.

- [ ] **Step 3: Implement the shared stylesheet**

Create `assets/course.css` with this interface and visual system:

```css
:root {
  color-scheme: light;
  --paper: #f7f3e9;
  --ink: #24231f;
  --muted: #68645a;
  --accent: #175c55;
  --accent-soft: #dcebe5;
  --line: #cbc4b3;
  --wrong: #8a3b2e;
  font-family: ui-serif, Georgia, "Noto Serif SC", serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--paper); color: var(--ink); line-height: 1.7; }
a { color: var(--accent); text-underline-offset: .18em; }
button { font: inherit; }
.lesson-shell { width: min(76ch, calc(100% - 2rem)); margin: 0 auto; padding: 3rem 0 5rem; }
.eyebrow { color: var(--accent); font: 700 .78rem/1.2 ui-sans-serif, system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; }
h1, h2 { line-height: 1.15; text-wrap: balance; }
h1 { font-size: clamp(2.2rem, 7vw, 4.5rem); margin: .35rem 0 1rem; }
h2 { margin-top: 2.8rem; }
.lede { color: var(--muted); font-size: 1.15rem; }
.callout, .trace, .quiz { margin: 1.5rem 0; padding: 1rem 1.2rem; border: 1px solid var(--line); border-radius: .3rem; background: rgba(255,255,255,.38); }
.callout { border-left: .35rem solid var(--accent); }
.trace ol { padding-left: 1.35rem; }
.trace strong { color: var(--accent); }
.quiz fieldset { border: 0; padding: 0; }
.quiz button { display: block; width: 100%; margin: .55rem 0; padding: .7rem .8rem; border: 1px solid var(--line); background: #fffdf8; color: var(--ink); text-align: left; cursor: pointer; }
.quiz button:hover, .quiz button:focus-visible { border-color: var(--accent); outline: 2px solid var(--accent-soft); }
.quiz button.is-correct { border-color: var(--accent); background: var(--accent-soft); }
.quiz button.is-wrong { border-color: var(--wrong); color: var(--wrong); }
.quiz [data-feedback] { min-height: 1.7em; font-weight: 700; }
.term-grid { display: grid; grid-template-columns: minmax(7rem, .35fr) 1fr; gap: .6rem 1.2rem; }
.term-grid dt { color: var(--accent); font-weight: 700; }
.term-grid dd { margin: 0; }
footer { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid var(--line); color: var(--muted); }
@media (max-width: 560px) { .lesson-shell { padding-top: 1.5rem; } .term-grid { grid-template-columns: 1fr; } .term-grid dd { margin-bottom: .8rem; } }
@media print { body { background: #fff; font-size: 10.5pt; } .lesson-shell { width: 100%; padding: 0; } .quiz button { break-inside: avoid; } a { color: inherit; } }
```

- [ ] **Step 4: Implement the shared quiz behavior**

Create `assets/quiz.js`:

```javascript
document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  const answer = quiz.dataset.answer;
  const feedback = quiz.querySelector("[data-feedback]");

  quiz.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.choice === answer;
      button.classList.toggle("is-correct", correct);
      button.classList.toggle("is-wrong", !correct);
      feedback.textContent = correct
        ? "正确。环境反馈表明信息缺失，应先补足上下文。"
        : "再想一步：先根据环境反馈判断缺少了什么。";
    });
  });
});
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: two tests, `OK`.

- [ ] **Step 6: Commit**

```bash
git add assets/course.css assets/quiz.js tests/test_learning_workspace.py
git commit -m "feat: add reusable lesson presentation assets"
```

### Task 3: 建立 Agent 核心循环速查页

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Create: `reference/0001-agent-loop-glossary.html`

**Interfaces:**
- Consumes: `../assets/course.css`；Task 1 的 ReAct 与 Anthropic URL。
- Produces: 锚点 `#goal`、`#context`、`#tools`、`#action`、`#observation`、`#state`、`#stop`，供课程页链接。

- [ ] **Step 1: Add the failing glossary test**

Add constants and a test method:

```python
TERMS = ("目标", "上下文", "工具", "行动", "观察", "状态", "停止条件")

    def test_glossary_contains_the_seven_term_lens(self):
        path = ROOT / "reference/0001-agent-loop-glossary.html"
        self.assertTrue(path.exists(), "agent loop glossary must exist")
        text = path.read_text(encoding="utf-8")
        self.assertIn('../assets/course.css', text)
        for term in TERMS:
            self.assertIn(f">{term}<", text)
        for anchor in ("goal", "context", "tools", "action", "observation", "state", "stop"):
            self.assertIn(f'id="{anchor}"', text)
        self.assertIn("分析框架，不是行业唯一分类法", text)
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: `FAIL` with `agent loop glossary must exist`.

- [ ] **Step 3: Create the glossary page**

Build a semantic HTML5 page using `<main class="lesson-shell">` and `<dl class="term-grid">`. Use these exact definitions:

| Anchor | Term | Definition |
|---|---|---|
| `goal` | 目标 | Agent 要改变的外部状态，以及判断完成的可观察标准。 |
| `context` | 上下文 | 当前决策可见的信息，包括用户要求、代码、规则、历史和工具返回。 |
| `tools` | 工具 | Agent 获准调用的外部能力；工具接口决定它能观察什么、改变什么。 |
| `action` | 行动 | Agent 对环境发出的可执行选择，例如读取文件、运行测试或提交补丁。 |
| `observation` | 观察 | 环境对行动返回的事实，例如文件内容、退出码、测试失败或权限错误。 |
| `state` | 状态 | 跨步骤保留的任务进度、产物、约束与未解决问题。 |
| `stop` | 停止条件 | 结束、暂停或交还人工判断的规则，包括成功、阻塞、预算和风险边界。 |

After the definition list, include this loop:

```html
<section class="callout" aria-labelledby="loop-title">
  <h2 id="loop-title">核心循环</h2>
  <p>读取目标与当前状态 → 依据上下文选择工具和行动 → 从环境取得观察 → 更新状态 → 检查停止条件 → 未停止则进入下一轮。</p>
  <p><strong>边界：</strong>这是本课程用于分析执行轨迹的框架，不是行业唯一分类法。模型是循环中的决策引擎，环境通过观察影响下一步。</p>
</section>
```

Include citations to the ReAct paper and Anthropic article, a link back to `../lessons/0001-agent-core-loop.html`, and the shared stylesheet. Do not include inline `<style>` or `<script>`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: three tests, `OK`.

- [ ] **Step 5: Commit**

```bash
git add reference/0001-agent-loop-glossary.html tests/test_learning_workspace.py
git commit -m "docs: add agent loop quick reference"
```

### Task 4: 制作第一节互动课程并完成验收

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Create: `lessons/0001-agent-core-loop.html`

**Interfaces:**
- Consumes: `../assets/course.css`、`../assets/quiz.js`、`../reference/0001-agent-loop-glossary.html` 和 Task 1 的三个来源 URL。
- Produces: 可独立完成的第一课；一个带即时反馈的 `[data-quiz]`；下一课可链接的 `#seven-elements` 与 `#practice` 锚点。

- [ ] **Step 1: Add failing lesson and internal-link tests**

Add these imports and `LinkParser` at module level:

```python
from html.parser import HTMLParser
from urllib.parse import urlparse


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in {"a", "link", "script"}:
            value = attrs.get("href") or attrs.get("src")
            if value:
                self.links.append(value)
```

Add these two methods to `LearningWorkspaceTest`:

```python
    def test_lesson_has_required_content_and_balanced_quiz(self):
        path = ROOT / "lessons/0001-agent-core-loop.html"
        self.assertTrue(path.exists(), "first agent lesson must exist")
        text = path.read_text(encoding="utf-8")
        for term in TERMS:
            self.assertIn(term, text)
        for required in (REACT_URL, ANTHROPIC_URL, OPENAI_URL, 'id="seven-elements"', 'id="practice"', 'data-quiz', 'data-answer="context"'):
            self.assertIn(required, text)
        choices = ("补足上下文", "放宽工具权", "换用强模型", "增加循环数")
        self.assertEqual({len(choice) for choice in choices}, {5})
        for choice in choices:
            self.assertIn(choice, text)

    def test_all_local_page_links_resolve(self):
        pages = list((ROOT / "lessons").glob("*.html")) + list((ROOT / "reference").glob("*.html"))
        for path in pages:
            parser = LinkParser()
            parser.feed(path.read_text(encoding="utf-8"))
            for link in parser.links:
                parsed = urlparse(link)
                if parsed.scheme or link.startswith("#"):
                    continue
                target = (path.parent / parsed.path).resolve()
                self.assertTrue(target.exists(), f"broken link in {path}: {link}")
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: `FAIL` with `first agent lesson must exist`.

- [ ] **Step 3: Build the lesson page**

Create a semantic HTML5 document with language `zh-CN`, title `第一课：把 Agent 看成一个受控循环`, shared CSS and deferred shared quiz script. Use this section order and exact teaching content:

1. Header: `第一课 · 约 15 分钟`; outcome: “读完一段执行轨迹，标出七个要素并指出一个失败点”。
2. `为什么聊天模型还不是 Agent`：一次回答只生成内容；Agent 还需要工具接触环境、根据观察更新状态并决定继续或停止。说明这是一种实用工程边界，而非唯一学术定义。
3. `id="seven-elements"`：链接到速查页的七个术语，每个只用一句定义。
4. Core loop callout: `目标与状态 → 选择行动 → 工具作用于环境 → 获得观察 → 更新状态 → 检查停止条件`。
5. Observable trace using this exact scenario:

```html
<section class="trace" aria-labelledby="trace-title">
  <h2 id="trace-title">观察一段编码 Agent 轨迹</h2>
  <ol>
    <li><strong>目标：</strong>修复 Go 服务中重复扣款，并让现有测试通过。</li>
    <li><strong>上下文：</strong>用户要求、仓库规则和当前代码；领域幂等规则尚未提供。</li>
    <li><strong>行动：</strong>搜索支付入口与相关测试。</li>
    <li><strong>工具／观察：</strong>读取代码后发现请求 ID 只被记录，没有唯一性约束。</li>
    <li><strong>状态更新：</strong>已定位可疑路径，但无法确认重复请求应返回旧结果还是业务错误。</li>
    <li><strong>停止条件：</strong>因为关键产品语义缺失，暂停并向用户询问，而不是猜测后修改数据库行为。</li>
  </ol>
</section>
```

6. `id="practice"`：先要求学习者不看速查页，回答“如果该 Agent 直接增加数据库唯一索引，最可能遗漏了哪个要素？为什么？”用 `<details>` 提供反馈：“上下文不足；工具和行动本身可用，但缺失的产品语义使完成标准不确定。”
7. Interactive quiz with `data-answer="context"` and exactly these five-character choices: `补足上下文`、`放宽工具权`、`换用强模型`、`增加循环数`。每个按钮的 `data-choice` 分别为 `context`、`permission`、`model`、`iterations`。
8. Closing: instruct the learner to explain the loop from memory, then inspect a recent Claude Code、Codex 或 Hermes run and label the seven elements. Remind them to ask the agent follow-up questions.
9. Primary reading: Anthropic “Building effective agents”; secondary sources: ReAct and OpenAI guide. Link the glossary and `../RESOURCES.md`.

Do not use claims beyond those supported by the three cited sources. Do not describe hidden reasoning tokens or expose chain-of-thought as a required Agent component.

- [ ] **Step 4: Run automated verification**

Run: `python3 -m unittest -v tests/test_learning_workspace.py`

Expected: all five tests pass with `OK`.

Run: `git diff --check`

Expected: no output and exit code 0.

- [ ] **Step 5: Perform browser and print QA**

Run: `python3 -m http.server 8765 --directory /Users/zhanghao/Documents/ChatGPT/learn`

Open: `http://127.0.0.1:8765/lessons/0001-agent-core-loop.html`

Verify at 1280 px and 375 px widths:

- no horizontal scrolling;
- headings, trajectory and choices remain readable;
- the glossary and resource links open successfully;
- wrong answers show corrective feedback, then the correct answer shows success feedback;
- keyboard focus is visible and buttons work with keyboard activation;
- print preview has white background, no clipped content and no broken page around a quiz choice.

If QA exposes a defect, add a regression assertion to `tests/test_learning_workspace.py` when mechanically testable, make the smallest CSS/HTML/JS correction, and rerun Step 4 before repeating QA.

- [ ] **Step 6: Commit**

```bash
git add lessons/0001-agent-core-loop.html tests/test_learning_workspace.py assets/course.css assets/quiz.js reference/0001-agent-loop-glossary.html RESOURCES.md
git commit -m "feat: add first agent core loop lesson"
```

## Final Verification

- [ ] Run `python3 -m unittest -v tests/test_learning_workspace.py`; expect five passing tests.
- [ ] Run `git diff --check`; expect no output.
- [ ] Run `git status --short`; expect no uncommitted files from the implementation.
- [ ] Confirm the opened lesson is the exact file `/Users/zhanghao/Documents/ChatGPT/learn/lessons/0001-agent-core-loop.html`.
