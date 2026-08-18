from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import unittest


ROOT = Path(__file__).resolve().parents[1]

REACT_URL = "https://arxiv.org/abs/2210.03629"
ANTHROPIC_URL = "https://www.anthropic.com/engineering/building-effective-agents"
OPENAI_URL = "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/"
OPENAI_MODEL_GUIDANCE_URL = "https://developers.openai.com/api/docs/guides/latest-model"
ANTHROPIC_EVALS_URL = (
    "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
)
ANTHROPIC_CONTEXT_URL = (
    "https://www.anthropic.com/engineering/"
    "effective-context-engineering-for-ai-agents"
)
GIT_RESET_URL = "https://git-scm.com/docs/git-reset"
GIT_PUSH_URL = "https://git-scm.com/docs/git-push.html"
TERMS = ("目标", "上下文", "工具", "行动", "观察", "状态", "停止条件")
CONTRACT_TERMS = ("目标", "范围", "约束", "交付物", "验证方式")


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
