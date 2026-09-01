# Rust 学习资源

以 C/C++ 背景、目标"AI 写我 review"为出发点精选。每一条都标注了用途和优先级。

## Knowledge

- [The Rust Book（官方，主教材）](https://doc.rust-lang.org/book/)
  权威教材，当前基于 edition 2024 / Rust 1.90。**优先级最高**——遇到任何概念先查这里。
  重点章节：Ch4 (所有权/借用)、Ch5 (struct)、Ch6 (enum + match)、Ch9 (错误处理)、Ch10 (泛型/trait/生命周期)、Ch20 (实战项目)。
  中文版：<https://rust-book.cs.brown.edu> 交互版（带测验），或 <https://kaisery.github.io/trpl-zh-cn/>。

- [Rust By Example（代码优先）](https://doc.rust-lang.org/rust-by-example/)
  几乎全代码、少废话，适合快速看"某个语法长什么样"。看书看不下去时换这个。

- [Comprehensive Rust（Google 课程，PDF 可下载）](https://google.github.io/comprehensive-rust/)
  Android 团队出品，**明确用 C/C++ 对照讲解**，很适合本用户背景。作为 Book 的补充。

- [Rust Language Cheat Sheet（一页速查）](https://cheats.rs/)
  所有语法/内存布局/标准库的浓缩速查，带指向 Book 的链接。打印出来贴墙上。

- [rustlings（命令行练习）](https://github.com/rust-lang/rustlings)
  在本机跑的练习集，编译器指错你改对。适合每周练习环节。

- [The Cargo Book（构建系统）](https://doc.rust-lang.org/cargo/)
  理解 Cargo.toml、依赖、edition 时查。

- [Compiler Error Index](https://doc.rust-lang.org/error-index.html)
  编译器报错看不懂时查，很多错误有详尽的解释与修复示例。

- [The Rust CLI Book](https://rust-cli.github.io/book/)
  写命令行工具的实战指南，确定做 CLI 项目后重点参考。

## Wisdom (Communities)

- [r/rust](https://reddit.com/r/rust) + [r/learnrust](https://reddit.com/r/learnrust)
  r/learnrust 适合提问，r/rust 看生态动态。

- [users.rust-lang.org（官方论坛）](https://users.rust-lang.org)
  提问质量高，适合"这个写法为什么不行"类问题。

- [Rust Discord / Rust 中文社区](https://www.rust-lang.org/community)
  实时问答。中文圈可搜"Rust 中文社区"微信群。

- 用户偏好：尚未表示要加入社区（待确认，见 NOTES.md）。

## Gaps

- AI coding agent 与 Rust 协作的**系统性**资料较少（多为零散博客）。这部分需要从实践+社区中提炼，暂无可列为高可信的一手资料。后续可关注 Cursor / Claude Code 官方文档中关于语言支持的说明。
