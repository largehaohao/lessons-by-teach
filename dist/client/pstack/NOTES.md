# NOTES.md

## 用户偏好

- 全程中文。课程要落到"我该怎么操作"，不做纯理论。
- 喜欢直接对照，不接受"各自都很棒"的中间结论：要给判断依据和取舍。

## 环境事实（2026-12-08 核查）

- pstack：`pstack@pstack-claude` 0.9.169，2026-12-03 装，路径 `~/.claude/plugins/cache/pstack-claude/pstack/0.9.169/`。含 68 个技能目录（其中 24 个 `principle-*`）、22 套 playbook、4 个 agent 定义。
- superpowers：7.0.2，路径 `~/.claude/plugins/cache/claude-plugins-official/superpowers/7.0.2/`，14 个技能。
- Matt Pocock skills：`~/.agents/skills/` 与 `~/.claude/skills/`（code-review、codebase-design、diagnosing-bugs、domain-modeling、grilling、grill-with-docs、implement-spec、prototype、tdd、improve、teach 等）。
- 用户已完成 superpowers 六课教学（`~/projects/learn/superpowers`），本工作区复用它的 `lesson.css` 与 `quiz.js` 两个组件，只换主色。

## 教学策略

- 第一课不铺开 68 个技能，只讲"控制权在哪、证据在哪"这一条主线，其余细节全部下沉到 reference。
- 对比一律给判断句 + 依据，避免"各有千秋"。
- 用户的 superpowers 已懂，凡是能对照着讲的地方直接引用他已有的口径（如 brainstorming、SDD、verification-before-completion）。

## 课程地图（已全部写完，2026-12-08）

| 课 | 主题 | 要拿到的东西 |
| --- | --- | --- |
| 0001 | 三套体系，控制权在谁手里 | 主线：控制权 / 验收条件 / 知识落点 |
| 0002 | 同一个任务，三条分岔 | 30 秒判定归属 |
| 0003 | pstack 最小闭环 | 三要素 → 待办 → skip → 报账 |
| 0004 | 原则怎么用：引用要付账 | 读叶文件 + 点名 + 说清改了哪个决定 |
| 0005 | 并行与无人值守 | 出口条件、fan-out 三型、autopilot 的判定层 |
| 0006 | 三套混用的边界 | 四撞车点 + 可粘贴的 CLAUDE.md 协议 |

参考：`reference/pstack-对照表.html`、`术语表.html`、`原则速查.html`、`任务归属决策表.html`；共享组件 `assets/lesson.css`、`assets/quiz.js`。

待用户回填的缺口：第 3 课的自检结果（待办是否原文、skip 是否留痕、结论是否有证据标注），以及第 6 课协议落到哪个仓库。拿到这两样再写第 2 条学习记录。

