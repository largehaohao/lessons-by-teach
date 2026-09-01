# Mission: 用 Rust 做出一个项目，AI 写代码、我来 review

## Why
我想做一个具体的 Rust 项目（CLI 工具或类似的小项目），开发方式是用 AI coding agent 写代码、我负责 review 和调试。因为 Rust 没有 GC 且编译器极严格，AI 写的代码在所有权/借用/生命周期上最容易出错——我需要真正理解这些概念，才能判断 AI 写的代码对不对、敢不敢 review。

## Success looks like
- 跑通一个真实的 Rust 项目（不只是一堆 hello world），能从零编译、可测试、可运行
- 能看懂 AI agent 生成的 Rust 代码，识别出明显错误（尤其是借用检查器相关的）
- 能和 AI agent 结对，把编译错误修好、把 `.unwrap()` 这类偷懒写法改成健壮的错误处理
- 建立一套"AI 写、我 review"的工作流（包括为 AI 准备项目上下文文件）
- 遇到不理解的概念，能自己查 The Rust Book 并看懂

## Constraints
- 每周约 3-5 小时，碎片时间
- 已有 C/C++ 基础（指针、栈/堆、值语义都熟），Rust 概念可以对照 C++ 讲
- 本机已装 rustc/cargo 1.90.0，edition 2024
- 具体项目尚未敲定（见 NOTES.md，第一课结束后确定）

## Out of scope
- 宏（macro）编程细节、unsafe 深水区、嵌入式/操作系统级开发
- 不追求"手写所有代码"——AI 写我 review 是既定方式，学习重点放在理解和判断上
