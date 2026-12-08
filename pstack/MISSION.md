# Mission: 用好 pstack，并理清它与你已装三套技能体系的分工

## Why
你的机器上同时装着三套工程技能体系（superpowers 7.0.2、Matt Pocock skills、pstack 0.9.169，后者 2026-12-03 刚装）。真实的痛点是"撞车"而非"不够强"：同一个任务可能被两套体系同时拉走，产物落在不同地方，你就没法判断哪一步该信。目标是把 pstack 接入现有工作流，并给出每个任务归属哪套体系的判断依据。

## Success looks like
- 能用自己的话讲清楚：pstack 里"路由 → playbook → 原则 → 子代理 → 验证"这条链，谁在哪一步做了决定。
- 面对一个具体任务（改 bug / 加功能 / 只读调查 / 无人值守跑一夜），能在 30 秒内决定交给哪套体系，并说出理由。
- 能跑通 pstack 的最小闭环：给出"目标 + 验收条件 + 证据"，让它选对 playbook，最后看到真实产物上的验证证据。
- 能指出 pstack 与 superpowers 会在哪些环节互相干扰，以及你怎么设置边界。

## Constraints
- 全程中文教学与中文产物。
- 以本机实际安装版本为准：pstack 0.9.169（port 版）、superpowers 7.0.2、Matt Pocock skills（`~/.agents/skills` 与 `~/.claude/skills`）。
- 主 harness 是 Claude Code；本对话环境只用于教学产物，不替代真实运行。
- 已学完 superpowers 六课（`~/projects/learn/superpowers`），不需要重讲 superpowers 基础。

## Out of scope
- 从零写一套自己的技能包（等你先吃透 pstack 的结构再说）。
- pstack 里 Cursor 专属编排特性（云端执行者、`/loop`、自定义模式）的深入机制。
- 与工程无关的 agent 框架对比（AutoGen、LangGraph 等）。
