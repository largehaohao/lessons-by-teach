# Mission: 推理引擎的原理，以及 Strata 双卡跑 Qwen3.8-Flash-Next 的实现

## Why
想把"一堆权重 + attention 数学"如何变成"每秒几十个 token 的持续输出"这件事真正拆开看懂。落点是 **讲清架构**：能独立把这个系统的瓶颈、设计取舍和流程讲给别人听（对内分享、写文档），而不是自己部署一套。案例固定在 Strata 用两张卡跑 Qwen3.8-Flash-Next。

## Success looks like
- 能画出 prefill 与 decode 两段的数据流，并说清各自受限于算力、带宽还是调度
- 能用一条公式估出"某模型在某张卡上的 tok/s 上界"，并解释实测为什么低于它
- 能按顺序讲完一个 verify window 在两张卡上的旅程：路由 → 前段 → hand-off → 后段 → head → 验证 → 接受
- 能对比 layer split / tensor parallel / expert-cache helper 三种双卡方案的取舍，并说明 Strata 选 layer split 的理由
- 能指出 Strata `engine/src` 下各目录的职责，知道想深入时该打开哪个文件
- 能把上面这些套到**自己这台机器**（2× RX 7900 XTX 24 GB + 64 GB RAM）上，说清什么放得下、瓶颈在哪、哪些开关值得开

## Constraints
- 中文授课，术语保留英文原文
- 每课 10–15 分钟，一个明确的小胜利
- 有编程基础，神经网络到"概念级"；不要求手写 CUDA kernel，先看懂结构
- 硬件：两张 Radeon RX 7900 XTX（24 GB，960 GB/s，gfx1100，RDNA3）+ 64 GB 主机内存。跑得上但内存偏紧；双卡走 HIP 后端
- 目标是"讲清楚"，所以所有结论必须能落到可验证的数字或文档原话，不靠印象


## Out of scope
- 训练 / 微调（含 LoRA、数据并行）
- kernel 级细节：warp 调度、MMA 指令、量化 codebook 的位布局
- 多用户 batch 调度与 continuous batching 的排队策略
- 量化档位的质量评测、模型选型建议
