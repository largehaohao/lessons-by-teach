# pstack 与三体系对比 · 资源清单

## Knowledge（一手为主）

- 本机 pstack 源码 `/Users/zhanghao/.claude/plugins/cache/pstack-claude/pstack/0.9.169/`
  68 个技能目录、22 套 playbook、24 条原则、4 个 agent 定义都在这里。用于：任何"pstack 到底怎么写"的问题，直接读文件，不要靠二手转述。
- [cursor/plugins — pstack（上游原版，MIT）](https://github.com/cursor/plugins/tree/main/pstack)
  Lauren Tan 在 Cursor 时的原始技能包，本机版是它移植到 Claude Code 的 port。用于：核对上游与 port 的差异、看设计意图。
- [pstack-claude 移植版（本机安装来源）](https://github.com/michael-denyer/pstack-claude)
  把 Cursor 原语翻译成各 runtime 工具的 port，附 `docs/reference.md`（技能、斜杠命令、模型配置）。用于：装／改配置、查命令映射。
- 本机 superpowers 源码 `/Users/zhanghao/.claude/plugins/cache/claude-plugins-official/superpowers/7.0.2/`
  14 个技能 + README + RELEASE-NOTES。用于：对比强制触发机制的原文措辞。
- [obra/superpowers](https://github.com/obra/superpowers)
  Jesse Vincent 的完整方法论仓库，README 里有 Philosophy 与 Basic Workflow。用于：引用其官方定位。
- [mattpocock/skills](https://github.com/mattpocock/skills)
  Matt Pocock 的工程技能集，明确"拒绝拥有你的流程"，小技能、可读、可改。用于：查 user-invoked / model-invoked 的划分。
- [AI Hero: Skills for Real Engineers（Matt Pocock 本人文章）](https://www.aihero.dev/skills-post)
  作者自述这套技能的设计取舍与推荐用法。用于：理解"为什么刻意做小"。

## Knowledge（高质量二手，用于横向对照）

- [深入 pstack（中文研究报告，v0.15.25 口径）](https://johnny-zbb.github.io/inside-pstack-zh/)
  逐文件拆解 pstack 的结构、文件约定、23 套流程与理念，附原文译文。用于：快速建立全局地图；数字口径以本机 0.9.169 为准。
- [addyosmani/agent-skills 的三体系对比文档](https://raw.githubusercontent.com/addyosmani/agent-skills/main/docs/comparison.md)
  Addy Osmani 对 superpowers / Matt Pocock / 其他技能集的取舍分析。用于：外部视角的优缺点评估。
- [Softlandia: The three AI agent skills every engineer should be using](https://softlandia.com/articles/the-three-ai-agent-skills-every-engineer-should-be-using)
  对 pstack 验证观（"agent 说测试通过不等于产品能用"）的解读。用于：理解 verify-<app> 技能的意义。

## Wisdom（社区）

- [pstack-claude Issues](https://github.com/michael-denyer/pstack-claude/issues)
  port 的行为差异、安装问题在这里问最准。用于：本机版本的实际故障排查。
- [cursor/plugins Issues](https://github.com/cursor/plugins/issues)
  上游 pstack 的设计讨论。用于：想知道"她为什么这么设计"时去看讨论。
- [superpowers 社区（README 的 Community 一节）](https://github.com/obra/superpowers#community)
  Discord 等入口在 README 里。用于：跨体系混用的经验交流。
- 本地：你自己的 `~/projects/learn/superpowers` 教学工作区
  已沉淀 6 课 + 速查表，是你自己写的中文材料。用于：对比时直接引用自己已掌握的口径。

## Gaps

- 没有找到把三套体系放在同一张表里、且按"控制权 / 验证 / 产物"维度拆开的权威材料——本工作区的 `reference/pstack-对照表.html` 是自己整理的，随学随改。
- pstack 上游（Cursor 版）与本机 port（0.9.169）的技能数量、playbook 数量存在版本差，尚无官方对照表。
- 中文社区里缺乏 pstack 实操复盘（多为介绍文），真实使用经验需要你自己跑出来。
