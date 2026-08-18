# Mission: 掌握 Superpowers 并高效使用

## Why

用户已经在 Claude Code、Cursor、Codex 上安装了 superpowers 6.3.0,并在多个真实项目(agenthub、gdong、eyeblinkdetect 等)中开始产生 `docs/superpowers/`(specs 与 plans)和 `.superpowers/`(SDD 工作区)等产物。用户希望系统性地理解这套方法论的机制,从而在真实开发中高效驾驭它:知道它什么时候自动运行、自己何时该行使批准权、产物在哪里、遇到问题时去哪里查。

## Success looks like

- 能用中文向别人解释 superpowers 是什么、解决什么问题、与普通"写代码的 agent"有何区别。
- 能识别 7 步基本工作流,并说出每个阶段哪个 skill 在起作用、产物落在哪个文件。
- 知道在 spike / bounded / architectural 三种路径下自己分别要做什么。
- 知道 superpowers 哪些环节必须自己批准、哪些环节应该放手让 agent 自主跑。
- 遇到疑问时知道去哪查:本地 6.3.0 源码、GitHub 仓库、官方发布博客、Discord 社区。

## Constraints

- 全程中文教学与中文产物。
- 用户实际使用的版本是 6.3.0(2026-08-12 发布),教学内容以该版本为准。
- 用户使用 Claude Code / Cursor / Codex,而非本 Freebuff 环境直接注册了 superpowers skills。

## Out of scope

- 编写新 skill 的深度作者向内容(writing-skills 的完整方法论)。
- 将 superpowers 移植到新 harness(porting-to-a-new-harness)。
- 其他 agent 方法论(superpowers 之外的)。
