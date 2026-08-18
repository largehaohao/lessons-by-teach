# Mission: 理解并高效使用 Matt Pocock 的 agent skills

## Why

我在日常开发中已经安装了 Matt Pocock 的 engineering skills(以及 superpowers 等另一套生态),但使用是零散的——想到哪个用哪个,不知道哪些 skill 属于同一套流程,也不知道为什么它们是这么设计的。我希望建立一套系统化的使用方式,让 agent 驱动的工程流程(从想法到代码到 review)真正跑起来;同时深入理解 skill 的设计原理,以便最终维护一套属于自己的 skill 库。

## Success looks like

- 面对任意编码任务(新功能、bug、海量需求、模糊大工程),能立刻说出该走哪条流程、调哪个 skill,而不是翻列表
- 在一个真实项目(个人开源或工作项目)里完整跑通主流程:grill-with-docs → to-spec → to-tickets → implement(tdd + code-review)
- 能读懂任意一个 SKILL.md,并说清它的质量:结构、触发方式、为什么这样设计
- 写好自己的第一个 skill,安装到 agent 并成功被调用
- 能在 Matt 的两套生态(mattpocock/skills 与 superpowers)之间做出有意识的取舍,而不是叠着用

## Constraints

- 中文教学;skill 名、关键术语保留英文
- 用户已有混合安装(~/.agents/skills/ 是 mattpocock 子集 + superpowers 生态),课程必须考虑这个现实
- 学习要在真实编码工作中发生,不是纸上谈兵

## Out of scope

- 不深究其他全流程框架(GSD、BMAD、Spec-Kit)的细节——只作为对照背景
- 不深入 LLM 内部机制、prompt 工程的一般技巧
- 暂不学与 AI 资讯相关的 aihot、pofu 等无关 skill
