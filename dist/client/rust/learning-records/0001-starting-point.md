# 0001 起点：C/C++ 背景，Rust 零基础，目标"AI 写我 review"

用户已明确：Rust 完全零基础，但有扎实的 C/C++ 背景（指针、栈/堆、值语义都熟）。工具链已装好（rustc/cargo 1.90.0，edition 2024）。学习方式是"AI agent 写代码、我 review"，驱动目标是做出一个具体项目。

Implications:
- 教学应全程用 C++ 类比加速理解（所有权≈unique_ptr、借用≈引用、Option≈optional、Result≈返回值+错误码）。
- 课程必须包含"review 训练"视角：教用户识别 AI 常犯的 Rust 错误（.unwrap()、多余 clone、借用冲突、Rc<RefCell> 滥用）和借检查器报错怎么读。
- 第一课已完成：工具链 + 第一个程序 + C++→Rust 心理模型建立。
- 待定事项：具体项目未敲定（NOTES.md 有候选清单，倾向 CLI 工具）。
