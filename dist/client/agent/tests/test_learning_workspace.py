from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import unittest


ROOT = Path(__file__).resolve().parents[1]

REACT_URL = "https://arxiv.org/abs/2210.03629"
ANTHROPIC_URL = "https://www.anthropic.com/engineering/building-effective-agents"
OPENAI_URL = "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/"
OPENAI_MODEL_GUIDANCE_URL = "https://developers.openai.com/api/docs/guides/latest-model"
OPENAI_EVALS_URL = "https://developers.openai.com/api/docs/guides/evals"
ANTHROPIC_EVALS_URL = (
    "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
)
CLAUDE_CODE_URL = "https://code.claude.com/docs/en/overview"
CLAUDE_CODE_LOOP_URL = "https://code.claude.com/docs/en/how-claude-code-works"
CLAUDE_PERMISSIONS_URL = "https://code.claude.com/docs/en/permission-modes"
CODEX_CLI_URL = "https://developers.openai.com/codex/cli"
HERMES_URL = "https://hermes-agent.nousresearch.com/docs/"
HERMES_TOOLS_URL = (
    "https://hermes-agent.nousresearch.com/docs/user-guide/features/tools/"
)
HERMES_BACKENDS_URL = (
    "https://hermes-agent.nousresearch.com/docs/user-guide/configuration"
)
CLAUDE_TEAMS_URL = "https://code.claude.com/docs/en/agent-teams"
CLAUDE_SUBAGENTS_URL = "https://code.claude.com/docs/en/sub-agents"
HERMES_DELEGATION_URL = (
    "https://hermes-agent.nousresearch.com/docs/user-guide/features/delegation/"
)
PY_DATACLASSES_URL = "https://docs.python.org/3/library/dataclasses.html"
PY_PATHLIB_URL = "https://docs.python.org/3/library/pathlib.html"
PY_UNITTEST_URL = "https://docs.python.org/3/library/unittest.html"
ANTHROPIC_CONTEXT_URL = (
    "https://www.anthropic.com/engineering/"
    "effective-context-engineering-for-ai-agents"
)
GIT_RESET_URL = "https://git-scm.com/docs/git-reset"
GIT_PUSH_URL = "https://git-scm.com/docs/git-push.html"
TERMS = ("目标", "上下文", "工具", "行动", "观察", "状态", "停止条件")
CONTRACT_TERMS = ("目标", "范围", "约束", "交付物", "验证方式")
FAILURE_TERMS = ("目标不清", "上下文不足", "工具受限", "执行错误", "验证缺失", "环境变化")
VERIFICATION_TERMS = ("最终结果", "执行轨迹", "验收证据", "单变量重试")
EXPERIMENT_TERMS = ("任务契约", "环境快照", "允许操作", "验收标准", "运行次数", "证据采集")
COMPARISON_TERMS = ("Claude Code", "Codex", "Hermes", "执行轨迹", "最终结果", "人工介入")
DECOMPOSITION_TERMS = ("依赖图", "并行", "串行", "人工决策")
ROLE_TERMS = ("角色契约", "共享状态", "交付协议", "最终验收")
CONFLICT_TERMS = ("文件冲突", "结论冲突", "过期状态", "重复劳动")
ARCHITECTURE_TERMS = (
    "ModelAdapter",
    "ToolRegistry",
    "Environment",
    "StateStore",
    "Policy",
    "StopCondition",
)
LOOP_TERMS = ("成功", "工具错误", "权限拒绝", "重复进展", "步数上限", "人工确认")
CAPSTONE_TERMS = (
    "任务契约",
    "上下文",
    "权限",
    "执行轨迹",
    "验收证据",
    "失败恢复",
    "成本",
    "风险",
)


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


class LearningWorkspaceTest(unittest.TestCase):
    def test_resources_are_curated_and_annotated(self):
        path = ROOT / "RESOURCES.md"
        self.assertTrue(path.exists(), "RESOURCES.md must exist")
        text = path.read_text(encoding="utf-8")
        self.assertIn("## Knowledge", text)
        self.assertIn("## Wisdom (Communities)", text)
        self.assertIn("## Gaps", text)
        for url in (
            REACT_URL,
            ANTHROPIC_URL,
            OPENAI_URL,
            OPENAI_MODEL_GUIDANCE_URL,
            ANTHROPIC_EVALS_URL,
        ):
            self.assertIn(url, text)
        self.assertIn("访问日期：2026-08-17", text)

    def test_shared_assets_define_required_interfaces(self):
        css_path = ROOT / "assets/course.css"
        script_path = ROOT / "assets/quiz.js"
        self.assertTrue(css_path.exists(), "assets/course.css must exist")
        self.assertTrue(script_path.exists(), "assets/quiz.js must exist")
        css = css_path.read_text(encoding="utf-8")
        script = script_path.read_text(encoding="utf-8")
        for selector in (
            ":root",
            ".lesson-shell",
            ".callout",
            ".trace",
            ".quiz",
            "@media print",
        ):
            self.assertIn(selector, css)
        for marker in (
            "[data-quiz]",
            "[data-choice]",
            "dataset.answer",
            "[data-feedback]",
        ):
            self.assertIn(marker, script)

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
        self.assertIn(
            "正确。环境反馈表明信息缺失，应先补足上下文。", script
        )
        self.assertIn(
            "再想一步：先根据环境反馈判断缺少了什么。", script
        )
        self.assertIn('data-answer="context"', first_lesson)

    def test_glossary_contains_the_seven_term_lens(self):
        path = ROOT / "reference/0001-agent-loop-glossary.html"
        self.assertTrue(path.exists(), "agent loop glossary must exist")
        text = path.read_text(encoding="utf-8")
        self.assertIn('../assets/course.css', text)
        for term in TERMS:
            self.assertIn(f">{term}<", text)
        for anchor in (
            "goal",
            "context",
            "tools",
            "action",
            "observation",
            "state",
            "stop",
        ):
            self.assertIn(f'id="{anchor}"', text)
        self.assertIn("分析框架，不是行业唯一分类法", text)

    def test_task_contract_reference_contains_five_fields(self):
        path = ROOT / "reference/0002-agent-task-contract.html"
        self.assertTrue(path.exists(), "task contract reference must exist")
        text = path.read_text(encoding="utf-8")
        css = (ROOT / "assets/course.css").read_text(encoding="utf-8")
        for term in CONTRACT_TERMS:
            self.assertIn(f">{term}<", text)
        for anchor in (
            "goal",
            "scope",
            "constraints",
            "deliverables",
            "verification",
        ):
            self.assertIn(f'id="{anchor}"', text)
        for selector in (".comparison-grid", ".contract-card", ".prompt-block"):
            self.assertIn(selector, css)
        self.assertIn(OPENAI_MODEL_GUIDANCE_URL, text)
        self.assertIn(ANTHROPIC_EVALS_URL, text)

    def test_lesson_has_required_content_and_balanced_quiz(self):
        path = ROOT / "lessons/0001-agent-core-loop.html"
        self.assertTrue(path.exists(), "first agent lesson must exist")
        text = path.read_text(encoding="utf-8")
        for term in TERMS:
            self.assertIn(term, text)
        for required in (
            REACT_URL,
            ANTHROPIC_URL,
            OPENAI_URL,
            'id="seven-elements"',
            'id="practice"',
            "data-quiz",
            'data-answer="context"',
        ):
            self.assertIn(required, text)
        choices = ("补足上下文", "放宽工具权", "换用强模型", "增加循环数")
        self.assertEqual({len(choice) for choice in choices}, {5})
        for choice in choices:
            self.assertIn(choice, text)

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
        choices = (
            "目标状态",
            "范围边界",
            "约束条件",
            "交付产物",
            "验收证据",
        )
        self.assertEqual({len(choice) for choice in choices}, {4})
        for choice in choices:
            self.assertIn(choice, text)
        first_lesson = (ROOT / "lessons/0001-agent-core-loop.html").read_text(
            encoding="utf-8"
        )
        self.assertIn("0002-agent-task-contract.html", first_lesson)
        reference = (
            ROOT / "reference/0002-agent-task-contract.html"
        ).read_text(encoding="utf-8")
        self.assertIn("0002-agent-task-contract.html", reference)

    def test_context_engineering_resources_are_recorded(self):
        text = (ROOT / "RESOURCES.md").read_text(encoding="utf-8")
        for required in (
            ANTHROPIC_CONTEXT_URL,
            "高信号",
            "按需检索",
            "访问日期：2026-08-18",
        ):
            self.assertIn(required, text)

    def test_third_lesson_teaches_minimal_sufficient_context(self):
        lesson_path = ROOT / "lessons/0003-minimal-sufficient-context.html"
        reference_path = ROOT / "reference/0003-context-selection-checklist.html"
        script_path = ROOT / "assets/context-selector.js"
        self.assertTrue(lesson_path.exists(), "third agent lesson must exist")
        self.assertTrue(reference_path.exists(), "context checklist must exist")
        self.assertTrue(script_path.exists(), "context selector must exist")

        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        script = script_path.read_text(encoding="utf-8")
        for required in (
            OPENAI_MODEL_GUIDANCE_URL,
            ANTHROPIC_CONTEXT_URL,
            'id="three-buckets"',
            'id="context-lab"',
            'id="practice"',
            "首轮提供",
            "按需检索",
            "暂不提供",
            "data-context-card",
            "data-context-choice",
        ):
            self.assertIn(required, lesson)
        for marker in (
            "[data-context-card]",
            "[data-context-choice]",
            "dataset.contextAnswer",
            "dataset.contextFeedback",
        ):
            self.assertIn(marker, script)
        for required in (
            "三问过滤器",
            "首轮提供",
            "按需检索",
            "暂不提供",
            OPENAI_MODEL_GUIDANCE_URL,
            ANTHROPIC_CONTEXT_URL,
            "0003-minimal-sufficient-context.html",
        ):
            self.assertIn(required, reference)

        second_lesson = (
            ROOT / "lessons/0002-agent-task-contract.html"
        ).read_text(encoding="utf-8")
        self.assertIn("0003-minimal-sufficient-context.html", second_lesson)

    def test_permission_boundary_resources_are_recorded(self):
        text = (ROOT / "RESOURCES.md").read_text(encoding="utf-8")
        for required in (
            GIT_RESET_URL,
            GIT_PUSH_URL,
            "自主权边界",
            "Git 历史",
            "访问日期：2026-08-18",
        ):
            self.assertIn(required, text)

    def test_fourth_lesson_teaches_permission_checkpoints(self):
        lesson_path = ROOT / "lessons/0004-agent-permission-checkpoints.html"
        reference_path = ROOT / "reference/0004-agent-permission-checklist.html"
        script_path = ROOT / "assets/permission-gate.js"
        self.assertTrue(lesson_path.exists(), "fourth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "permission checklist must exist")
        self.assertTrue(script_path.exists(), "permission gate must exist")

        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        script = script_path.read_text(encoding="utf-8")
        for required in (
            OPENAI_MODEL_GUIDANCE_URL,
            GIT_RESET_URL,
            GIT_PUSH_URL,
            'id="risk-lens"',
            'id="permission-lab"',
            'id="practice"',
            "允许执行",
            "请求确认",
            "禁止执行",
            "git reset --hard HEAD",
            "git push --force origin main",
            "data-permission-card",
            "data-permission-choice",
        ):
            self.assertIn(required, lesson)
        for marker in (
            "[data-permission-card]",
            "[data-permission-choice]",
            "dataset.permissionAnswer",
            "dataset.permissionFeedback",
        ):
            self.assertIn(marker, script)
        choices = ("允许执行", "请求确认", "禁止执行")
        self.assertEqual({len(choice) for choice in choices}, {4})

        for required in (
            "四问检查",
            "授权范围",
            "可逆性",
            "影响半径",
            "外部影响",
            "允许执行",
            "请求确认",
            "禁止执行",
            OPENAI_MODEL_GUIDANCE_URL,
            GIT_RESET_URL,
            GIT_PUSH_URL,
            "0004-agent-permission-checkpoints.html",
        ):
            self.assertIn(required, reference)

        third_lesson = (
            ROOT / "lessons/0003-minimal-sufficient-context.html"
        ).read_text(encoding="utf-8")
        self.assertIn("0004-agent-permission-checkpoints.html", third_lesson)

    def test_batch_a_resources_are_recorded(self):
        text = (ROOT / "RESOURCES.md").read_text(encoding="utf-8")
        for required in (
            OPENAI_EVALS_URL,
            ANTHROPIC_EVALS_URL,
            "失败归因",
            "验证闭环",
            "访问日期：2026-08-18",
        ):
            self.assertIn(required, text)

    def test_fifth_lesson_teaches_failure_triage(self):
        lesson_path = ROOT / "lessons/0005-agent-failure-triage.html"
        reference_path = ROOT / "reference/0005-agent-failure-triage-checklist.html"
        self.assertTrue(lesson_path.exists(), "fifth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "failure triage checklist must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            OPENAI_EVALS_URL,
            ANTHROPIC_EVALS_URL,
            'id="failure-lens"',
            'id="triage-lab"',
            'id="practice"',
            "单变量",
            "data-quiz",
            "data-choice-feedback",
        ):
            self.assertIn(marker, lesson)
        for term in FAILURE_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)
        choices = ("目标不清", "缺上下文", "工具受限", "执行错误", "验证缺失", "环境变化")
        self.assertEqual({len(choice) for choice in choices}, {4})
        self.assertIn("0004-agent-permission-checkpoints.html", lesson)
        self.assertIn("0006-agent-verification-loop.html", lesson)

    def test_sixth_lesson_teaches_verification_loop(self):
        lesson_path = ROOT / "lessons/0006-agent-verification-loop.html"
        reference_path = ROOT / "reference/0006-agent-verification-loop-checklist.html"
        self.assertTrue(lesson_path.exists(), "sixth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "verification checklist must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            OPENAI_EVALS_URL,
            ANTHROPIC_EVALS_URL,
            'id="evidence-ladder"',
            'id="verification-lab"',
            'id="practice"',
            "data-quiz",
            "data-choice-feedback",
        ):
            self.assertIn(marker, lesson)
        for term in VERIFICATION_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)
        choices = ("最终结果", "执行轨迹", "验收证据", "重试一项")
        self.assertEqual({len(choice) for choice in choices}, {4})
        self.assertIn("0005-agent-failure-triage.html", lesson)
        self.assertIn("0007-agent-comparison-protocol.html", reference)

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

    def test_batch_c_resources_are_recorded(self):
        text = (ROOT / "RESOURCES.md").read_text(encoding="utf-8")
        for required in (
            CLAUDE_TEAMS_URL,
            CLAUDE_SUBAGENTS_URL,
            HERMES_DELEGATION_URL,
            PY_DATACLASSES_URL,
            PY_PATHLIB_URL,
            PY_UNITTEST_URL,
            "多 Agent",
            "最小 Agent",
            "访问日期：2026-08-18",
        ):
            self.assertIn(required, text)

    def test_ninth_lesson_teaches_dependency_decomposition(self):
        lesson_path = ROOT / "lessons/0009-dependency-decomposition.html"
        reference_path = ROOT / "reference/0009-dependency-decomposition-checklist.html"
        self.assertTrue(lesson_path.exists(), "ninth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "dependency checklist must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            CLAUDE_TEAMS_URL,
            HERMES_DELEGATION_URL,
            'id="dependency-map"',
            'id="decision-lab"',
            'id="practice"',
            "data-quiz",
            "data-choice-feedback",
        ):
            self.assertIn(marker, lesson)
        for term in DECOMPOSITION_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)
        choices = ("并行执行", "串行执行", "人工决策", "暂停等待")
        self.assertEqual({len(choice) for choice in choices}, {4})
        for choice in choices:
            self.assertIn(choice, lesson)
        self.assertIn("0010-multi-agent-role-protocol.html", lesson)

    def test_tenth_lesson_teaches_role_protocol(self):
        lesson_path = ROOT / "lessons/0010-multi-agent-role-protocol.html"
        reference_path = ROOT / "reference/0010-multi-agent-role-protocol.html"
        self.assertTrue(lesson_path.exists(), "tenth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "role protocol reference must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            CLAUDE_SUBAGENTS_URL,
            HERMES_DELEGATION_URL,
            'id="role-contract"',
            'id="shared-state"',
            'id="delivery-lab"',
            'id="practice"',
            "data-quiz",
            "data-choice-feedback",
        ):
            self.assertIn(marker, lesson)
        for term in ROLE_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)
        choices = ("角色契约", "共享状态", "交付协议", "验收门槛")
        self.assertEqual({len(choice) for choice in choices}, {4})
        for choice in choices:
            self.assertIn(choice, lesson)
        self.assertIn("0009-dependency-decomposition.html", lesson)

    def test_eleventh_lesson_teaches_conflict_acceptance(self):
        lesson_path = ROOT / "lessons/0011-multi-agent-conflict-acceptance.html"
        reference_path = ROOT / "reference/0011-multi-agent-conflict-decision-tree.html"
        self.assertTrue(lesson_path.exists(), "eleventh agent lesson must exist")
        self.assertTrue(reference_path.exists(), "conflict decision tree must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            CLAUDE_TEAMS_URL,
            HERMES_DELEGATION_URL,
            'id="conflict-tree"',
            'id="final-acceptance"',
            'id="practice"',
            "data-quiz",
            "data-choice-feedback",
        ):
            self.assertIn(marker, lesson)
        for term in CONFLICT_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)
        choices = ("保留合并", "重新运行", "人工裁决", "停止升级")
        self.assertEqual({len(choice) for choice in choices}, {4})
        for choice in choices:
            self.assertIn(choice, lesson)
        self.assertIn("0010-multi-agent-role-protocol.html", lesson)

    def test_twelfth_lesson_teaches_agent_architecture(self):
        lesson_path = ROOT / "lessons/0012-minimal-agent-architecture.html"
        reference_path = ROOT / "reference/0012-minimal-agent-architecture-checklist.html"
        code_path = ROOT / "agent_lab/minimal_agent.py"
        self.assertTrue(lesson_path.exists(), "twelfth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "architecture checklist must exist")
        self.assertTrue(code_path.exists(), "minimal agent module must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            PY_DATACLASSES_URL,
            PY_PATHLIB_URL,
            'id="architecture-map"',
            'id="interface-lab"',
            'id="practice"',
            "agent_lab/minimal_agent.py",
        ):
            self.assertIn(marker, lesson)
        for term in ARCHITECTURE_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)

    def test_thirteenth_lesson_teaches_state_and_errors(self):
        lesson_path = ROOT / "lessons/0013-agent-state-stop-errors.html"
        reference_path = ROOT / "reference/0013-agent-state-stop-error-checklist.html"
        self.assertTrue(lesson_path.exists(), "thirteenth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "state and error checklist must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            PY_UNITTEST_URL,
            'id="state-loop"',
            'id="error-lab"',
            'id="practice"',
            "tests/test_agent_lab.py",
            "data-quiz",
        ):
            self.assertIn(marker, lesson)
        for term in LOOP_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)

    def test_fourteenth_lesson_teaches_capstone_evaluation(self):
        lesson_path = ROOT / "lessons/0014-agent-capstone-evaluation.html"
        reference_path = ROOT / "reference/0014-agent-capstone-report-template.html"
        self.assertTrue(lesson_path.exists(), "fourteenth agent lesson must exist")
        self.assertTrue(reference_path.exists(), "capstone report template must exist")
        lesson = lesson_path.read_text(encoding="utf-8")
        reference = reference_path.read_text(encoding="utf-8")
        for marker in (
            PY_UNITTEST_URL,
            'id="capstone"',
            'id="eval-lab"',
            'id="practice"',
            "agent_lab/minimal_agent.py",
            "tests/test_agent_lab.py",
            "data-quiz",
        ):
            self.assertIn(marker, lesson)
        for term in CAPSTONE_TERMS:
            self.assertIn(term, lesson)
            self.assertIn(term, reference)
        self.assertIn("0013-agent-state-stop-errors.html", lesson)

    def test_all_local_page_links_resolve(self):
        pages = list((ROOT / "lessons").glob("*.html")) + list(
            (ROOT / "reference").glob("*.html")
        )
        for path in pages:
            parser = LinkParser()
            parser.feed(path.read_text(encoding="utf-8"))
            for link in parser.links:
                parsed = urlparse(link)
                if parsed.scheme or link.startswith("#"):
                    continue
                target = (path.parent / parsed.path).resolve()
                self.assertTrue(target.exists(), f"broken link in {path}: {link}")


if __name__ == "__main__":
    unittest.main()
