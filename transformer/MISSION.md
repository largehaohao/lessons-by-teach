# Mission: Transformer

## Why
我想真正搞懂 Transformer 和 Attention，能读懂论文/博客并动手实现或调优模型，而不只是会调 LLM API。

## Success looks like
- 能用自己的话讲清 self-attention 的 Q/K/V + softmax + scaled dot-product 全流程
- 能画出/讲出 Transformer 整体架构（encoder-decoder、multi-head、FFN、残差+LayerNorm、位置编码）
- 能手写一个最小 self-attention 前向（numpy/PyTorch），并解释为什么它比 RNN 好（并行 + 长程依赖）
- 能说出 2-3 个 Attention 的局限/代价（二次复杂度、位置信息需外加、KV-cache 等）

## Constraints
- 有线性代数 + ML 基础（矩阵乘法、softmax、梯度）；从此起点出发，不从零讲数学
- 偏好一次讲透架构：20-30 分钟高密度输入 + 交互测验
- 中文授课，术语保留英文原文

## Out of scope
- 暂不深入训练细节（优化器、分布式训练、RLHF）
- 暂不追 ViT / Diffusion / Mamba 等变体，先打牢 vanilla Transformer
