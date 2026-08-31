# 教学笔记

- **语言**: 中文教学。术语保留英文原名(如 DOM, props), 配中文解释。
- **学员画像**: 有编程经验(非前端)。可用编程类比直接类比, 跳过编程入门。
- **使命核心**: 看懂 → 判断 → 指挥。每课都要回答「这跟 AI 有什么关系」。
- **框架立场**: React 与 Vue 都要了解, 但优先讲共享核心概念; 参照系是 2026 主流栈 (React 19 + Next.js + Tailwind + shadcn/ui)。
- **时间稀缺**: 课程要短、可快速完成、单个明确收获。不追求手写精通。

## 课程状态(已全部生成)

| # | 课程 | 收获 |
|---|---|---|
| 01 | 网页三件套 | HTML/CSS/JS + DOM + 浏览器渲染 |
| 02 | 为什么需要框架 | 声明式、组件化、状态驱动(三地基) |
| 03 | React 心智模型 | 组件/JSX/props/state/渲染 |
| 04 | Vue 心智模型 | SFC/模板/ref/响应式, 与 React 对照 |
| 05 | 选型 + meta-framework | 2026 市场、Next.js vs Nuxt、读项目目录 |
| 06 | 现代前端工程栈 | Tailwind、shadcn/ui、TS、Vite、v0+Cursor 工作流 |
| 07 | 与 AI 沟通前端 | 结构化需求六部分、7 条审查清单、迭代纪律 |

参考文档: `reference/glossary.html`(术语表)、`reference/prompt-templates.html`(Prompt 模板速查)。

## 待办/待确认

- **学员工具已确认**: OpenAI **Codex CLI** + **Cursor**(2026-08 确认)。项目规则写法已写入 `reference/prompt-templates.html` #rules(通用约束放 AGENTS.md, 两工具都读; Cursor 精确控制用 .cursor/rules/*.mdc)。
- 学员完成第 7 课实战后, 写学习记录(LR-0001), 再决定下一课方向(真·项目指挥 / 深入某工具)。
- 若学员愿意加入社区(掘金 / r/reactjs 等), 更新 RESOURCES.md 的 Wisdom 部分。