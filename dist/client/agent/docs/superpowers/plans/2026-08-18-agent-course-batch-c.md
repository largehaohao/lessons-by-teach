# 多 Agent 与自建 Agent 批次C实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 新增第9–14课，完成多 Agent 拆解、角色协议、冲突验收和一个无需 API key 的 Python 最小 Agent 实验。

**Architecture:** 第9–11课使用静态依赖图、角色契约和冲突决策树解释多 Agent 编排；第12–14课共用 `agent_lab/minimal_agent.py` 的结构化循环、假模型、工具注册表、策略和停止条件，并用标准库 `unittest` 覆盖成功、错误、权限、重复进展、步数上限和人工确认。课程页面只展示稳定接口与本地实验，不连接真实产品或网络。

**Tech Stack:** 静态 HTML、共享 CSS/quiz.js、Python 3 标准库（`dataclasses`、`pathlib`、`unittest`）、本地假工具。

**Spec:** `docs/superpowers/specs/2026-08-18-agent-course-series-design.md`

## Global Constraints

- 所有正文、反馈和参考材料使用中文；API、类名、命令和官方 URL 保留原文。
- 多 Agent 只有在依赖、共享状态和验收关系允许时才并行；协调开销、冲突和最终验收必须显式记录。
- Python 实验不需要真实 API key、网络、删除、发布或外部写入；默认工具只能作用于内存或明确沙箱。
- Agent 的停止条件必须由代码判定；不能把“模型说完成”当作成功证据。
- 选择题选项保持同长度；每个错误选项提供具体、不同的反馈。
- 全批次通过 `unittest discover`、JavaScript 检查、浏览器交互、链接解析和 `git diff --check`。

### Task 1: Add batch-C contracts, resource records, and Python RED tests

**Files:**
- Modify: `tests/test_learning_workspace.py`
- Create: `tests/test_agent_lab.py`
- Modify: `RESOURCES.md`

**Interfaces:**
- Consumes: Existing lesson tests, official Claude Code agent teams/subagents docs, Hermes delegation docs and Python standard-library docs.
- Produces: Structural tests for Lessons 9–14, behavioral tests for the future `agent_lab` module, and resource entries dated 2026-08-18.

- [ ] **Step 1: Add official URL constants and structural tests**

Add constants:

```python
CLAUDE_TEAMS_URL = "https://code.claude.com/docs/en/agent-teams"
CLAUDE_SUBAGENTS_URL = "https://code.claude.com/docs/en/sub-agents"
HERMES_DELEGATION_URL = "https://hermes-agent.nousresearch.com/docs/user-guide/features/delegation/"
PY_DATACLASSES_URL = "https://docs.python.org/3/library/dataclasses.html"
PY_PATHLIB_URL = "https://docs.python.org/3/library/pathlib.html"
PY_UNITTEST_URL = "https://docs.python.org/3/library/unittest.html"
```

Add term tuples:

```python
DECOMPOSITION_TERMS = ("依赖图", "并行", "串行", "人工决策")
ROLE_TERMS = ("角色契约", "共享状态", "交付协议", "最终验收")
CONFLICT_TERMS = ("文件冲突", "结论冲突", "过期状态", "重复劳动")
ARCHITECTURE_TERMS = ("ModelAdapter", "ToolRegistry", "Environment", "StateStore", "Policy", "StopCondition")
LOOP_TERMS = ("成功", "工具错误", "权限拒绝", "重复进展", "步数上限", "人工确认")
CAPSTONE_TERMS = ("任务契约", "上下文", "权限", "执行轨迹", "验收证据", "失败恢复", "成本", "风险")
```

Each structural test must assert page/reference existence, the listed URLs, section ids, `data-quiz`, `data-choice-feedback`, and all terms in both lesson and reference. Use equal-length option tuples:

```python
("并行执行", "串行执行", "人工决策", "暂停等待")
("角色契约", "共享状态", "交付协议", "验收门槛")
("保留合并", "重新运行", "人工裁决", "停止升级")
```

For Lessons 12–14 also assert `agent_lab/minimal_agent.py`, `tests/test_agent_lab.py`, `id="architecture-map"`, `id="state-loop"`, `id="capstone"`, and `id="practice"`.

- [ ] **Step 2: Write the Python behavior tests before implementation**

`tests/test_agent_lab.py` must import `AgentRunner`, `Decision`, `InMemoryTool`, `PermissionPolicy`, `ScriptedModel`, `ToolRegistry`, and `ToolResult` from `agent_lab.minimal_agent` and cover:

```python
class AgentLabTest(unittest.TestCase):
    def test_success_stops_on_goal_evidence(self): ...
    def test_tool_error_is_recorded_and_can_stop_as_failure(self): ...
    def test_permission_denied_never_runs_handler(self): ...
    def test_repeated_progress_stops_loop(self): ...
    def test_step_limit_stops_unbounded_model(self): ...
    def test_confirmation_request_stops_for_human(self): ...
```

The tests must assert status, stop reason, observation error category, and handler call count rather than only checking a final string.

- [ ] **Step 3: Add official resource entries**

Under `## Knowledge`, record the Claude Code agent teams and subagents docs, Hermes delegation docs, and Python `dataclasses`, `pathlib`, and `unittest` docs with a short “用于” note and `访问日期：2026-08-18`. Update `## Gaps` to say multi-agent product behavior is versioned and the Python lab is intentionally local/fake.

- [ ] **Step 4: Run the RED tests**

```bash
python3 -m unittest -v tests.test_agent_lab
python3 -m unittest -v \
  tests.test_learning_workspace.LearningWorkspaceTest.test_ninth_lesson_teaches_dependency_decomposition \
  tests.test_learning_workspace.LearningWorkspaceTest.test_tenth_lesson_teaches_role_protocol \
  tests.test_learning_workspace.LearningWorkspaceTest.test_eleventh_lesson_teaches_conflict_acceptance \
  tests.test_learning_workspace.LearningWorkspaceTest.test_twelfth_lesson_teaches_agent_architecture \
  tests.test_learning_workspace.LearningWorkspaceTest.test_thirteenth_lesson_teaches_state_and_errors \
  tests.test_learning_workspace.LearningWorkspaceTest.test_fourteenth_lesson_teaches_capstone_evaluation
```

Expected: Python import tests and all six page tests fail because the module/pages do not exist yet.

- [ ] **Step 5: Commit the contracts and resource records**

```bash
git add tests/test_learning_workspace.py tests/test_agent_lab.py RESOURCES.md
git commit -m "test: define multi-agent and minimal-agent contracts"
```

### Task 2: Implement Lessons 9–11 and multi-agent references

**Files:**
- Create: `lessons/0009-dependency-decomposition.html`
- Create: `reference/0009-dependency-decomposition-checklist.html`
- Create: `lessons/0010-multi-agent-role-protocol.html`
- Create: `reference/0010-multi-agent-role-protocol.html`
- Create: `lessons/0011-multi-agent-conflict-acceptance.html`
- Create: `reference/0011-multi-agent-conflict-decision-tree.html`
- Modify: `lessons/0008-agent-tool-comparison.html`

**Interfaces:**
- Consumes: Batch B evidence discipline and official team/delegation docs.
- Produces: Dependency, role, shared-state, delivery, conflict and final-acceptance vocabulary for the Python lab and capstone.

- [ ] **Step 1: Implement Lesson 9**

Include `id="dependency-map"`, `id="decision-lab"`, `id="practice"`, a dependency graph for a cross-layer bug, four quiz cards with options `并行执行` / `串行执行` / `人工决策` / `暂停等待`, and the rule that shared writable files, order-sensitive migrations and shared external state default to serial or human control. Link official team/delegation docs and Lesson 8/10.

- [ ] **Step 2: Implement Lesson 10**

Include `id="role-contract"`, `id="shared-state"`, `id="delivery-lab"`, `id="practice"`, role cards for coordinator/executor/reviewer/final acceptor, a JSON-like shared state schema, four quiz cards with options `角色契约` / `共享状态` / `交付协议` / `验收门槛`, and a handoff template with owner, input, output, evidence, status and blockers. Link Lesson 9/11.

- [ ] **Step 3: Implement Lesson 11**

Include `id="conflict-tree"`, `id="final-acceptance"`, `id="practice"`, four conflict scenarios with options `保留合并` / `重新运行` / `人工裁决` / `停止升级`, and a single final-acceptance checklist. Cover file conflict, conclusion conflict, stale state and duplicate work. Link Lesson 10/12.

- [ ] **Step 4: Add the pages to navigation and run focused structural tests**

Add an `进入第九课` link to Lesson 8 and run the three structural tests for Lessons 9–11. Do not run the link-resolution test until all six pages exist.

- [ ] **Step 5: Commit Lessons 9–11**

```bash
git add lessons/0008-agent-tool-comparison.html lessons/0009-dependency-decomposition.html reference/0009-dependency-decomposition-checklist.html lessons/0010-multi-agent-role-protocol.html reference/0010-multi-agent-role-protocol.html lessons/0011-multi-agent-conflict-acceptance.html reference/0011-multi-agent-conflict-decision-tree.html
git commit -m "feat: add multi-agent decomposition and conflict lessons"
```

### Task 3: Implement and test the local Python Agent lab

**Files:**
- Create: `agent_lab/__init__.py`
- Create: `agent_lab/minimal_agent.py`
- Modify: `tests/test_agent_lab.py`

**Interfaces:**
- Consumes: RED behavior tests and the stable boundary from the design spec.
- Produces: Standard-library-only, deterministic classes: `Decision`, `ToolResult`, `Observation`, `AgentState`, `ScriptedModel`, `PermissionPolicy`, `ToolRegistry`, `InMemoryTool`, and `AgentRunner`.

- [ ] **Step 1: Implement typed state and decisions**

Use `@dataclass` for:

```python
Decision(kind: str, tool_name: str | None = None, arguments: dict[str, object] = field(default_factory=dict), reason: str = "")
ToolResult(ok: bool, output: str = "", changed: bool = False, goal_met: bool = False, progress_key: str | None = None, error_kind: str | None = None)
Observation(step: int, decision: Decision, result: ToolResult)
AgentState(goal: str, observations: list[Observation] = field(default_factory=list), status: str = "running", stop_reason: str | None = None, step: int = 0)
```

Provide `Decision.tool(...)`, `Decision.stop(...)`, `Decision.confirm(...)`, `ToolResult.success(...)`, and `ToolResult.failure(...)` constructors.

- [ ] **Step 2: Implement policy and tool registry**

`PermissionPolicy` accepts `allowed`, `confirm`, and `denied` sets and returns `allow`, `confirm`, or `deny`. `ToolRegistry.register(name, handler)` stores callable tools. `ToolRegistry.invoke` must reject denied tools before invoking the handler, return `permission_denied` for policy rejection, `tool_not_found` for missing names, `invalid_args` for `ValueError`, and `execution_error` for other exceptions. `InMemoryTool` provides a deterministic callable with a call counter.

- [ ] **Step 3: Implement the scripted model and runner**

`ScriptedModel` returns decisions in order and repeats the final decision when exhausted. `AgentRunner.run(goal)` must:

1. ask the model for a decision;
2. stop with `needs_manual` for `Decision.confirm`;
3. invoke tools through `ToolRegistry` and append an `Observation`;
4. stop with `goal_met` only when a `ToolResult` has `goal_met=True`;
5. stop with `no_progress` after the same `progress_key` repeats without `changed=True`;
6. stop with `step_limit` at `max_steps`;
7. stop with `model_stop_without_evidence` when the model says stop without goal evidence.

The runner must never execute a denied tool and must expose the final `AgentState` for assertions.

- [ ] **Step 4: Run the behavioral suite**

```bash
python3 -m unittest -v tests.test_agent_lab
```

Expected: six tests pass, covering success, tool error, permission denial, repeated progress, step limit and human confirmation.

- [ ] **Step 5: Commit the Python lab**

```bash
git add agent_lab tests/test_agent_lab.py
git commit -m "feat: add deterministic minimal agent lab"
```

### Task 4: Implement Lessons 12–14 and code-lab references

**Files:**
- Create: `lessons/0012-minimal-agent-architecture.html`
- Create: `reference/0012-minimal-agent-architecture-checklist.html`
- Create: `lessons/0013-agent-state-stop-errors.html`
- Create: `reference/0013-agent-state-stop-error-checklist.html`
- Create: `lessons/0014-agent-capstone-evaluation.html`
- Create: `reference/0014-agent-capstone-report-template.html`
- Modify: `lessons/0011-multi-agent-conflict-acceptance.html`

**Interfaces:**
- Consumes: `agent_lab.minimal_agent` and the six behavioral tests.
- Produces: A runnable learning path from interfaces to state/error tests to end-to-end evaluation.

- [ ] **Step 1: Implement Lesson 12**

Include `id="architecture-map"`, `id="interface-lab"`, `id="practice"`, the six architecture terms `ModelAdapter`, `ToolRegistry`, `Environment`, `StateStore`, `Policy`, `StopCondition`, a module diagram, interface cards and a link to `agent_lab/minimal_agent.py` plus Python `dataclasses`/`pathlib` docs. Link Lesson 11/13.

- [ ] **Step 2: Implement Lesson 13**

Include `id="state-loop"`, `id="error-lab"`, `id="practice"`, the six loop terms `成功`, `工具错误`, `权限拒绝`, `重复进展`, `步数上限`, `人工确认`, five or more interactive scenarios, commands to run `python3 -m unittest -v tests/test_agent_lab.py`, and a trace template. Link Lesson 12/14 and Python `unittest` docs.

- [ ] **Step 3: Implement Lesson 14**

Include `id="capstone"`, `id="eval-lab"`, `id="practice"`, the eight capstone terms, a complete workflow from task contract → context → permission → run → trace → acceptance → failure recovery → cost/risk report, a four-card quiz on missing evidence, and a report template. Link Lesson 13, references, and `RESOURCES.md`.

- [ ] **Step 4: Run the six page tests and update navigation**

Add `进入第十二课` to Lesson 11, ensure Lessons 12–14 form a complete chain, and run all six structural tests. Then run the local-link test; all target pages should now exist.

- [ ] **Step 5: Commit Lessons 12–14**

```bash
git add lessons/0011-multi-agent-conflict-acceptance.html lessons/0012-minimal-agent-architecture.html reference/0012-minimal-agent-architecture-checklist.html lessons/0013-agent-state-stop-errors.html reference/0013-agent-state-stop-error-checklist.html lessons/0014-agent-capstone-evaluation.html reference/0014-agent-capstone-report-template.html
git commit -m "feat: add minimal agent architecture and capstone lessons"
```

### Task 5: Full batch-C verification and browser acceptance

**Files:**
- Modify only if acceptance finds a defect: `assets/course.css`, `assets/quiz.js`, the new lessons/references, `agent_lab/minimal_agent.py`, and tests.

- [ ] **Step 1: Run all Python and static checks**

```bash
python3 -m unittest discover -s tests -v
node --check assets/quiz.js
git diff --check
```

- [ ] **Step 2: Serve and inspect the full course chain**

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

Verify Lesson 8 → 9 → 10 → 11 → 12 → 13 → 14, every reference link, each quiz wrong/correct feedback, no console errors, and no desktop horizontal overflow. Inspect the existing mobile media rule for `.comparison-grid` and quiz controls.

- [ ] **Step 3: Run the Python lab from the lesson path**

Run `python3 -m unittest -v tests/test_agent_lab.py` from the course root and confirm all six stop/error scenarios are green.

- [ ] **Step 4: Mark Lesson 14 deliverable and record the checkpoint**

Use the browser deliverable marker on Lesson 14. Finish with `git status --short --branch`, `git log --oneline -8`, and a clean worktree.

