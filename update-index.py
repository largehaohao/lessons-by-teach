#!/usr/bin/env python3
"""Scan lessons/ in each course dir and regenerate index.html."""
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent

COURSES = [
    ("agent", "Agent 原理课", "从受控循环到权限边界，理解工程化 Agent 的核心。", "#ef6c57"),
    ("matt-skills", "Matt Pocock Skills", "从生态地图到独立写作，学会自己写 skill。", "#0ea5e9"),
    ("superpowers", "Superpowers", "认识并高效使用 Superpowers 技能系统。", "#6366f1"),
    ("pstack", "Pstack 实战课", "从三套体系到最小闭环，学会用 pstack 技能栈指挥 AI 干活。", "#0891b2"),
    ("frontend", "前端指挥课", "从网页三件套到结构化需求描述，看懂并指挥 AI 做前端。", "#10b981"),
    ("UI", "UI 设计基础", "学会设计的诊断语言，让 AI 产出的界面更好看。", "#ec4899"),
    ("rust", "Rust 实战课", "从所有权到 AI 结对，看懂并 review AI 写的 Rust 代码。", "#f97316"),
    ("nextjs", "Next.js 实战课", "从建项目到部署上线，用 Next.js 打造带认证与数据库的全栈应用。", "#8b5cf6"),
    ("pm", "PM 基础", "从问题空间到迭代闭环，用 PM 思维 + AI 独立做出完整产品。", "#14b8a6"),
    ("projectmanagement", "项目管理基础", "从项目蓝图到工具选型，把项目目标拆成可验证的交付物、依赖与里程碑。", "#eab308"),
    ("SEO", "SEO 基础", "从搜索意图到技术诊断，学会看懂自然流量，用工具找到证据并提出可执行建议。", "#64748b"),
    ("transformer", "Transformer 原理", "从 Attention 原理到最小实现，真正搞懂 Transformer 并能手写前向。", "#3b82f6"),
    ("infer-engine", "推理引擎原理", "从一个 token 的旅程到双卡流水线，看懂推理引擎怎么把权重变成持续的 token 输出。", "#a855f7"),
]


def extract(f: Path) -> tuple[str, str]:
    text = f.read_text(encoding="utf-8")
    title = re.search(r"<title>([^<]*)</title>", text)
    desc = re.search(r'<meta name="description" content="([^"]*)"', text)
    t = html.escape(title.group(1).strip()) if title else f.stem
    d = html.escape(desc.group(1).strip()) if desc and desc.group(1).strip() else ""
    return t, d


def lesson_files(name: str) -> list[Path]:
    return sorted(f for f in (ROOT / name / "lessons").glob("*.html") if f.name != "index.html")


def course_html(name: str, label: str, blurb: str, color: str) -> str:
    lessons = lesson_files(name)
    items = []
    for i, f in enumerate(lessons, 1):
        t, d = extract(f)
        desc = f'<span class="desc">{d}</span>' if d else ""
        items.append(
            f'        <li><a href="{name}/lessons/{f.name}">'
            f'<span class="num">{i:02d}</span>'
            f'<span class="text"><span class="title">{t}</span>{desc}</span>'
            f'<span class="arrow">→</span></a></li>'
        )
    if not items:
        items.append(
            '        <li class="empty"><span class="text">'
            '<span class="title">课程筹备中</span>'
            '<span class="desc">课程内容编写中，第一节即将上线。</span></span></li>'
        )
    dots = f'<span class="dot" style="background:{color}"></span>'
    slug = name.lower()
    return (
        f'    <section class="course course-{slug}">\n'
        f"      <h2>{dots}{label}</h2>\n"
        f"      <p>{blurb}</p>\n"
        f'      <ol class="list">\n'
        + "\n".join(items)
        + "\n      </ol>\n"
        "    </section>"
    )


CSS = """    :root {
      --bg: #fafafa;
      --card: #ffffff;
      --ink: #1a1a2e;
      --ink-soft: #6b7280;
      --line: #e5e7eb;
      --accent: #6366f1;
      --accent-soft: #eef2ff;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #111118;
        --card: #181825;
        --ink: #eef0f6;
        --ink-soft: #9aa0b0;
        --line: #2a2a3a;
        --accent: #8b8ff5;
        --accent-soft: #23233a;
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
        "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .wrap { max-width: 880px; margin: 0 auto; padding: 48px 24px 80px; }
    header.site { margin-bottom: 40px; }
    header.site h1 {
      font-size: 28px;
      margin: 0 0 6px;
      letter-spacing: -0.02em;
    }
    header.site p { margin: 0; color: var(--ink-soft); }
    .stats {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 14px;
    }
    .stats span {
      font-size: 12px;
      color: var(--ink-soft);
      border: 1px solid var(--line);
      border-radius: 999px;
      padding: 3px 12px;
    }
    section.course { margin-top: 40px; }
    section.course > h2 {
      font-size: 18px;
      margin: 0 0 4px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    section.course > h2 .dot { width: 10px; height: 10px; border-radius: 50%; flex: none; }
    section.course > p { margin: 0 0 16px; color: var(--ink-soft); font-size: 14px; }
    ol.list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 10px;
    }
    ol.list li {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 12px;
      transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
    }
    ol.list li:hover {
      transform: translateY(-1px);
      border-color: var(--accent);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
    }
    ol.list a {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px 18px;
      text-decoration: none;
      color: inherit;
    }
    .num {
      flex: none;
      font-variant-numeric: tabular-nums;
      font-size: 13px;
      font-weight: 600;
      color: var(--accent);
      background: var(--accent-soft);
      border-radius: 8px;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .title { font-weight: 600; font-size: 15px; }
    .desc { font-size: 13px; color: var(--ink-soft); }
    .arrow { margin-left: auto; color: var(--ink-soft); font-size: 15px; transition: transform 0.15s ease; }
    ol.list a:hover .arrow { transform: translateX(3px); }
    .course-agent .num { --accent: #ef6c57; --accent-soft: #fdeeea; }
    .course-matt-skills .num { --accent: #0ea5e9; --accent-soft: #e6f5fd; }
    .course-superpowers .num { --accent: #6366f1; --accent-soft: #eef2ff; }
    .course-frontend .num { --accent: #10b981; --accent-soft: #e7f7f0; }
    .course-ui .num { --accent: #ec4899; --accent-soft: #fdeef5; }
    .course-rust .num { --accent: #f97316; --accent-soft: #fef0e5; }
    .course-nextjs .num { --accent: #8b5cf6; --accent-soft: #f3effe; }
    .course-pm .num { --accent: #14b8a6; --accent-soft: #e6f7f4; }
    .course-projectmanagement .num { --accent: #eab308; --accent-soft: #fdf8e6; }
    .course-seo .num { --accent: #64748b; --accent-soft: #eef0f4; }
    .course-transformer .num { --accent: #3b82f6; --accent-soft: #ebf2fe; }
    @media (prefers-color-scheme: dark) {
      .course-agent .num { background: #3a2320; color: #f08977; }
      .course-matt-skills .num { background: #102b3a; color: #5cc4f2; }
      .course-superpowers .num { background: #23233a; color: #8b8ff5; }
      .course-frontend .num { background: #10301f; color: #34d399; }
      .course-ui .num { background: #33172a; color: #f472b6; }
      .course-rust .num { background: #33200f; color: #fb923c; }
      .course-nextjs .num { background: #221a38; color: #a78bfa; }
      .course-pm .num { background: #0f2e29; color: #2dd4bf; }
      .course-projectmanagement .num { background: #332c06; color: #facc15; }
      .course-seo .num { background: #232733; color: #a3adc2; }
      .course-transformer .num { background: #101d33; color: #60a5fa; }
    }
    section.course.closed ol.list { display: none; }
    .prog {
      font-size: 12px;
      font-weight: 500;
      color: var(--ink-soft);
      border: 1px solid var(--line);
      border-radius: 999px;
      padding: 2px 10px;
      white-space: nowrap;
    }
    .prog.complete {
      color: #16a34a;
      border-color: #bbf7d0;
      background: #f0fdf4;
    }
    @media (prefers-color-scheme: dark) {
      .prog.complete { color: #4ade80; border-color: #14532d; background: #0b1f12; }
    }
    .fold {
      margin-left: auto;
      font-size: 12px;
      color: var(--ink-soft);
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 999px;
      padding: 3px 12px;
      cursor: pointer;
    }
    .fold:hover { color: var(--ink); border-color: var(--accent); }
    .check {
      flex: none;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid var(--line);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: transparent;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    }
    .check:hover { border-color: var(--accent); }
    li.done .check {
      background: var(--accent);
      border-color: var(--accent);
      color: #fff;
    }
    li.done { opacity: 0.55; }
    li.done .title { text-decoration: line-through; }
    .reset {
      font-size: 12px;
      color: var(--ink-soft);
      background: none;
      border: none;
      border-bottom: 1px dashed var(--line);
      padding: 0 0 2px;
      cursor: pointer;
    }
    .reset:hover { color: var(--ink); }
    ol.list li.empty { cursor: default; opacity: 0.7; }
    ol.list li.empty .arrow { display: none; }
    footer { margin-top: 56px; text-align: center; color: var(--ink-soft); font-size: 12px; }
    footer .reset { margin-bottom: 8px; }"""


def build() -> str:
    sections = [course_html(*c) for c in COURSES]
    total = sum(len(lesson_files(c[0])) for c in COURSES)
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{len(COURSES)} 门 AI 技能课程的学习索引。">
  <title>学习索引</title>
  <style>
{CSS}
  </style>
</head>
<body>
  <div class="wrap">
    <header class="site">
      <h1>学习索引</h1>
      <p>{len(COURSES)} 门课程的课程笔记，按课程分组。</p>
      <div class="stats">
        <span>{len(COURSES)} 门课程</span>
        <span>{total} 课</span>
        <span id="total-prog"></span>
      </div>
    </header>

{chr(10).join(sections)}

    <footer>学习索引 · 课程笔记导航</footer>
  </div>
  <script src="index.js" defer></script>
</body>
</html>
"""


def main() -> None:
    out = ROOT / "index.html"
    out.write_text(build(), encoding="utf-8")
    total = sum(len(lesson_files(name)) for name, *_ in COURSES)
    print(f"regenerated {out} ({total} lessons across {len(COURSES)} courses)")


if __name__ == "__main__":
    main()