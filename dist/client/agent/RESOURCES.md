# AI Agent Resources

## Knowledge

- [Paper: _ReAct: Synergizing Reasoning and Acting in Language Models_ — Yao et al.](https://arxiv.org/abs/2210.03629)
  原始论文，说明语言模型如何交错地产生推理摘要与面向环境的行动。用于：理解“行动—观察”循环的研究来源。访问日期：2026-08-17。
- [Article: “Building effective agents” — Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
  官方工程文章，区分预定义 workflow 与由模型动态决定过程的 agent，并讨论工具、环境反馈、停止条件和复杂度权衡。用于：第一阶段心智模型和后续编排模式。访问日期：2026-08-17。
- [Guide: “A practical guide to building agents” — OpenAI](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
  官方实践指南，覆盖模型、工具、指令、编排和 guardrails。用于：验证自建 Agent 和多 Agent 阶段的设计术语。访问日期：2026-08-17。
- [Guide: “Model guidance” — OpenAI](https://developers.openai.com/api/docs/guides/latest-model)
  OpenAI 官方模型与提示指南，建议为任务说明目标、相关上下文、硬约束、授权边界、成功标准和输出格式。用于：任务契约及后续 Codex 委派练习。访问日期：2026-08-17。
- [Article: “Demystifying evals for AI agents” — Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
  Anthropic 官方工程文章，将任务定义为具有明确输入和成功标准的测试，并区分执行轨迹与最终环境结果。用于：任务契约、验收设计和后续 Agent 评估。访问日期：2026-08-17。
- [Article: “Effective context engineering for AI agents” — Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
  Anthropic 官方工程文章，把上下文视为有限的注意力资源，建议保留尽可能小的高信号信息集，并让 Agent 通过路径、查询和工具按需检索。用于：最小充分上下文、渐进披露和长任务上下文管理。访问日期：2026-08-18。
- [Reference: `git reset` — Git](https://git-scm.com/docs/git-reset)
  Git 官方命令参考，说明不同 reset 模式对 HEAD、索引和工作区的影响，并明确 `--hard` 可能丢弃本地修改。用于：本地代码修改、可逆性判断和用户改动保护。访问日期：2026-08-18。
- [Reference: `git push` — Git](https://git-scm.com/docs/git-push.html)
  Git 官方命令参考，说明 fast-forward 安全检查、`--force-with-lease` 和 `--force` 的语义，以及强制推送造成远端 Git 历史丢失的风险。用于：外部影响、共享状态和自主权边界。访问日期：2026-08-18。

## Wisdom (Communities)

- [OpenAI Developer Community](https://community.openai.com/)
  官方开发者社区。用于：带着可复现轨迹讨论 API 与 Agent 工程问题；社区回答必须回到官方文档或实验验证。

## Gaps

- Claude Code、Codex 和 Hermes 的版本化产品资料将在“工具对比”阶段分别核验，避免把易变的产品行为混入第一课的稳定心智模型。
- 多 Agent 评估与安全资料将在进入对应阶段前补充。
