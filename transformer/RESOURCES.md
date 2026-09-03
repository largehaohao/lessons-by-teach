# Transformer Resources

## Knowledge

- [Paper: Attention Is All You Need — Vaswani et al. (2017)](https://arxiv.org/abs/1706.03762)
  原始论文，Transformer 的唯一正解。Use for: 架构定义、scaled dot-product 公式、multi-head / 位置编码的官方表述。
- [Article: The Illustrated Transformer — Jay Alammar](https://jalammar.github.io/illustrated-transformer/)
  最好的可视化入门，大量图解 encoder-decoder 数据流。Use for: 第一遍建立架构直觉，配合本课一起看。
- [Video+Text: Attention in transformers, step-by-step — 3Blue1Brown DL Ch.6](https://www.3blue1brown.com/lessons/attention/)
  从 embedding 到 Q/K/V 到 attention 权重的逐步动画。Use for: 理解“mole 多义”例子、attention 如何更新 embedding。
- [Video: Transformers, the tech behind LLMs — 3Blue1Brown DL Ch.5](https://www.youtube.com/watch?v=wjZofJX0v4M)
  前置课：为什么需要 Transformer、RNN 的瓶颈。Use for: 理解 Attention 的价值（并行 + 长程依赖）。
- [Course: Stanford CS224N HF Transformers Tutorial (Winter 2026)](https://web.stanford.edu/class/cs224n/materials/hf_transformers_tutorial.pdf)
  HuggingFace 实操：tokenizer、forward、attention 可视化、fine-tune。Use for: 动手阶段跑代码、看真实 attention 权重。
- [Code: Karpathy — Let's build GPT from scratch](https://github.com/karpathy/nanoGPT)
  从零手写 GPT（含 causal self-attention）。Use for: 第二/三课动手实现最小 attention。

## Wisdom (Communities)

- [r/MachineLearning](https://www.reddit.com/r/MachineLearning/)
  高信号 ML 讨论区。Use for: 论文疑点讨论、实现 bug 求助（先搜再问）。
- [Hugging Face Forums](https://discuss.huggingface.co/)
  Transformers 库实战问答。Use for: 调优、attention 可视化、KV-cache 等工程问题。

## Gaps

- 中文高信任的 Transformer 数学推导暂缺，当前以英文一手资源为准，课程中我会用中文转述。
