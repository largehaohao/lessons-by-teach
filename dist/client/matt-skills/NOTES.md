# NOTES.md

## 用户偏好

- **中文教学**。skill 名和关键术语保留英文原文,解释用中文。
- 用户定位:会用但不成体系——目标是"成体系地使用 + 理解原理 + 自己写 skill"。
- 适用场景:个人开源/学习项目、工作中的真实产品开发、构建自己的 skill 库。
- **混合安装现状**(重要,教学时必须考虑):
  - `~/.agents/skills/` — mattpocock 子集:agent-handoff, codebase-design, domain-modeling, find-skills, grill-with-docs, grilling, improve-codebase-architecture, karpathy-guidelines, prototype, research, setup-matt-pocock-skills, teach, to-spec, to-tickets, wait-what, wayfinder
  - **缺失的 matt skill**:ask-matt(路由器!), triage, implement, tdd, code-review, diagnosing-bugs, resolving-merge-conflicts, wizard, writing-for-agents, to-questionnaire, grill-me
  - superpowers(obra)已安装:brainstorming, writing-plans, test-driven-development, requesting/receiving-code-review, systematic-debugging, subagent-driven-development, executing-plans 等——与 matt 缺失的 tdd/code-review/debugging 功能重叠
  - 结论:用户实际是 hybrid 环境。课程要教 matt 生态为主,但对照 superpowers 讲清楚"哪个该用哪个"。
- 用户尚未在浏览器里系统看过 mattpocock/skills 的 ask-matt(路由器),这是第 1 课的核心材料。

## 待办(2026-08-18 会话)

- [ ] 用户回报主流程演练结果(真实仓库跑 setup→grill→spec→tickets,哪步最反直觉)
- [ ] 用户填生态取舍表(主骨架/访谈/计划/实现/审查/调试 + 理由);若选方案 A,当场跑补装并删重叠 superpowers
- [ ] 课程 4 的 7 道测验、课程 5 的 6 道测验完成情况未知——未来会话可抽查
- [ ] 完成后写学习记录 0002/0003 的更新版(状态: 已执行)
