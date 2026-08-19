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
- [Guide: “Working with evals” — OpenAI](https://developers.openai.com/api/docs/guides/evals)
  OpenAI 官方 Evals 指南，说明如何用数据源、测试标准和 graders 评估模型或 Agent 的表现。用于：验证闭环、结果与轨迹证据以及后续工具对比实验。访问日期：2026-08-18。
- [Article: “Demystifying evals for AI agents” — Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
  Anthropic 官方工程文章，将任务定义为具有明确输入和成功标准的测试，并区分执行轨迹与最终环境结果。用于：失败归因、验证闭环和单变量重试。访问日期：2026-08-18。
- [Article: “Effective context engineering for AI agents” — Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
  Anthropic 官方工程文章，把上下文视为有限的注意力资源，建议保留尽可能小的高信号信息集，并让 Agent 通过路径、查询和工具按需检索。用于：最小充分上下文、渐进披露和长任务上下文管理。访问日期：2026-08-18。
- [Reference: `git reset` — Git](https://git-scm.com/docs/git-reset)
  Git 官方命令参考，说明不同 reset 模式对 HEAD、索引和工作区的影响，并明确 `--hard` 可能丢弃本地修改。用于：本地代码修改、可逆性判断和用户改动保护。访问日期：2026-08-18。
- [Reference: `git push` — Git](https://git-scm.com/docs/git-push.html)
  Git 官方命令参考，说明 fast-forward 安全检查、`--force-with-lease` 和 `--force` 的语义，以及强制推送造成远端 Git 历史丢失的风险。用于：外部影响、共享状态和自主权边界。访问日期：2026-08-18。
- [Docs: Claude Code overview](https://code.claude.com/docs/en/overview)
  Anthropic 官方 Claude Code 总览，说明其终端、IDE、桌面和网页工作面，以及读取代码、编辑文件、运行命令和连接工具的能力。用于：第7–8课的产品能力边界与实验协议输入。访问日期：2026-08-18。
- [Docs: How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works)
  Anthropic 官方工作原理文档，描述收集上下文、采取行动和验证结果的 Agent 循环，并说明会话与工具结果如何保存。用于：把观察到的执行轨迹与稳定循环区分开。访问日期：2026-08-18。
- [Docs: Claude Code permission modes](https://code.claude.com/docs/en/permission-modes)
  Anthropic 官方权限模式文档，列出 default、acceptEdits、plan、auto 等模式及其授权取舍。用于：固定工具对比实验的权限边界，避免把权限差异误当成模型能力差异。访问日期：2026-08-18。
- [Docs: Codex CLI](https://developers.openai.com/codex/cli)
  OpenAI 官方 Codex CLI 文档，说明本地仓库循环、模型与权限选择、skills/plugins、子 Agent 和 `codex exec` 等工作流。用于：第7–8课的 Codex 工具对比、能力记录与可重复条件。访问日期：2026-08-18。
- [Docs: Hermes Agent](https://hermes-agent.nousresearch.com/docs/)
  Nous Research 官方 Hermes Agent 文档，说明其自我改进、跨环境运行、多渠道接入、子 Agent 委派和 MCP 能力。用于：记录 Hermes 的产品声明，并与实际运行轨迹分离。访问日期：2026-08-18。
- [Docs: Hermes tools and toolsets](https://hermes-agent.nousresearch.com/docs/user-guide/features/tools/)
  Hermes 官方工具与工具集文档，列出 web、terminal、file、skills、delegation 等能力以及 coding 组合工具集。用于：固定工具集合并解释工具使用指标。访问日期：2026-08-18。
- [Docs: Hermes terminal backends](https://hermes-agent.nousresearch.com/docs/user-guide/configuration)
  Hermes 官方配置文档，说明 local、Docker、SSH、Modal、Daytona、Singularity 六类终端后端及持久化状态。用于：记录环境快照、沙箱和风险事件，避免跨后端直接比较。访问日期：2026-08-18。
- [Docs: Claude Code agent teams](https://code.claude.com/docs/en/agent-teams)
  Anthropic 官方多 Agent 文档，区分 agent teams 与 subagents，并说明共享任务、消息、权限、协调开销和实验限制。用于：第9–11课的并行判断、角色协议和最终验收。访问日期：2026-08-18。
- [Docs: Claude Code sub-agents](https://code.claude.com/docs/en/sub-agents)
  Anthropic 官方 subagents 文档，说明隔离上下文、工具限制、模型选择、前台/后台运行和结果回传。用于：设计最小角色契约与交付协议。访问日期：2026-08-18。
- [Docs: Hermes subagent delegation](https://hermes-agent.nousresearch.com/docs/user-guide/features/delegation/)
  Nous Research 官方委派文档，说明 `delegate_task` 的隔离上下文、并行批次、继承工具和只回传最终摘要的行为。用于：比较多 Agent 协调和共享状态风险。访问日期：2026-08-18。
- [Python docs: `dataclasses`](https://docs.python.org/3/library/dataclasses.html)
  Python 官方标准库文档，说明用声明式字段定义可读、可测试的状态对象。用于：第12课的最小 Agent 状态和决策接口。访问日期：2026-08-18。
- [Python docs: `pathlib`](https://docs.python.org/3/library/pathlib.html)
  Python 官方路径操作文档，说明面向对象的路径和沙箱边界表达。用于：第12–13课的本地环境与安全工具接口。访问日期：2026-08-18。
- [Python docs: `unittest`](https://docs.python.org/3/library/unittest.html)
  Python 官方测试框架文档，说明测试用例、断言和测试发现。用于：第13–14课验证成功、错误、权限、重复进展和步数上限。访问日期：2026-08-18。

## Wisdom (Communities)

- [OpenAI Developer Community](https://community.openai.com/)
  官方开发者社区。用于：带着可复现轨迹讨论 API 与 Agent 工程问题；社区回答必须回到官方文档或实验验证。

## Gaps

- Claude Code、Codex 和 Hermes 的官方产品资料已在批次B核验；课程仍把版本、权限、后端和账号能力视为实验条件，不把单次运行行为写成永久结论。
- 多 Agent 产品行为已在批次C核验；agent teams、subagents、委派和后端均可能随版本变化，课程只把它们当作带日期的实验条件。
- Python 实验只覆盖本地假工具和标准库接口，不代表真实模型、网络工具或生产权限系统的完整行为。
