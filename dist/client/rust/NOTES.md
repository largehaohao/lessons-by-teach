# 工作笔记

## 用户概况
- C/C++ 背景，Rust 完全零基础
- 用过 AI coding agent（具体哪个未确认——可能值得问一下）
- 每周 3-5 小时
- 开发方式：AI 写代码，我 review + 调试

## 已确认的项目候选（第一课后敲定）
1. CLI 工具（文件重命名 / grep 类 / markdown 处理）
2. 小 HTTP 服务
3. 命令行 todo / 记账类工具

倾向推荐一个"够简单但能碰到所有权/借用"的 CLI，这样 AI 写出来的代码里会有值得 review 的借检查问题。

## 课程路线图（按 ZPD 顺序，会随进度调整）
全部九课已生成（0001-0009），按顺序学习：
1. **0001 工具链 + 第一个程序** ✓（已完成，含 cargo 结构、C++→Rust 心理模型）
2. **0002 所有权与借用** ✓ — 核心中的核心，move、&/&mut、E0502 报错读法
3. **0003 类型系统** ✓ — struct / enum（带数据）/ Option / Result / match / if let
4. **0004 错误处理** ✓ — Result、`?`、unwrap 红线、anyhow/thiserror、main->Result
5. **0005 trait 与泛型** ✓ — trait、#[derive]、泛型约束、impl Trait vs dyn Trait
6. **0006 迭代器与闭包** ✓ — iter/iter_mut/into_iter、map/filter/collect/fold
7. **0007 生命周期** ✓ — <'a>、struct 存引用、'static、Rc<RefCell> 警告
8. **0008 测试与调试** ✓ — #[test]、dbg!、clippy、验收顺序 build→clippy→test→fmt→review
9. **0009 AI 工作流与项目启动** ✓ — AGENTS.md 模板、prompt 模板、十大 AI 错误、选项目开工

配套参考文档：
- reference/rust-glossary.html — 术语表（已随课程扩展）
- reference/ai-review-checklist.html — AI review 清单（可打印，review 时对照）

后续深化方向（项目启动后按需）：async/await、serde 序列化、常见 crate 生态、模块与 crate 组织、unsafe 速览。

## 教学偏好（待用户补充）
- 语言：中文讲解（用户用中文提问）
- 用 C++ 类比加速理解
- 每课一个可运行的小 win
- 教训里要带"AI review 视角"——这是用户的学习动机，别丢

## AI 协作特殊设计
用户的学习方式决定了课程要有"review 训练"成分：
- 展示 AI 常犯的 Rust 错误（unwrap、多余 clone、借用冲突、Rc<RefCell> 滥用）
- 教如何给 AI agent 写上下文文件（AGENTS.md）
- 教怎么读懂借检查器的错误信息
