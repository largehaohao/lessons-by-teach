# Transformer Resources

## Knowledge

- [3Blue1Brown: _Attention in transformers, step-by-step_（深度学习第 6 章）](https://www.3blue1brown.com/lessons/attention/)
  目前最好的 attention 直觉材料：从"词向量要按上下文调整"讲到 Q/K/V、mask、多头、输出矩阵。**第 1 课的首选主资源。** 官方双语视频：[B 站 BV1TZ421j7Ke](https://www.bilibili.com/video/BV1TZ421j7Ke/)。
- [Jay Alammar: _The Illustrated Transformer_](https://jalammar.github.io/illustrated-transformer/)
  逐步骤的图解，含具体数值例子（q·k=112/96、除以 8、softmax）。用来看"每个矩阵乘出来是什么形状"。第 1、5 课都引用它。
- [《动手学深度学习》第 10 章：注意力机制](https://zh-v2.d2l.ai/chapter_attention-mechanisms/index.html)
  中文教材，Q/K/V 框架、评分函数、缩放点积注意力的规范定义。可作查证用的"教科书口径"。分节：[多头注意力](https://zh-v2.d2l.ai/chapter_attention-mechanisms/multihead-attention.html)（第 2 课）、[自注意力与位置编码](https://zh-v2.d2l.ai/chapter_attention-mechanisms/self-attention-and-positional-encoding.html)（第 3 课）。
- [Vaswani et al., _Attention Is All You Need_（arXiv:1706.03762）](https://arxiv.org/abs/1706.03762)
  原始论文。只读 3.2 节（Scaled Dot-Product Attention / Multi-Head Attention）和 3.5 节（位置编码）即可；3.1 节的 encoder-decoder 结构配第 5 课看。base 65M / big 213M 的参数规模在 Table 3。
- [RoPE: _RoFormer_, Su et al.（arXiv:2104.09864）](https://arxiv.org/abs/2104.09864)
  第 3 课"现代做法"的出处：用旋转矩阵给 Q/K 编码相对位置，直接乘在 Q、K 上而不是加在输入上。读第 3.2 节即可。
- [LayerNorm: Ba et al.（arXiv:1607.06450）](https://arxiv.org/abs/1607.06450)
  第 4 课的公式出处，顺便说清 LN 与 BN 的差别（LN 只沿特征维统计，不依赖 batch）。
- [Pre-LN: Xiong et al.（arXiv:2002.04745）](https://arxiv.org/abs/2002.04745)
  第 4 课"Post-LN 为什么要 warm-up、Pre-LN 为什么更稳"的依据；今天几乎所有大模型都用 Pre-LN。
- [Jain & Wallace: _Attention is not Explanation_（arXiv:1902.10186）](https://arxiv.org/abs/1902.10186)
  第 2 课的诚实边界：注意力权重高不等于"模型在解释"——不同的权重分布可以给出同样的输出。想争论"能不能看 attention 解释模型"时的首选引用。
- [GPT-3 论文（arXiv:2005.14165）](https://arxiv.org/abs/2005.14165)
  第 2 课参数计算器的校验对象：d=12288、96 层、96 头、d_ff=49152、词表 50257 → 约 174.6B(+ 词嵌入) ≈ 175B。
- [Andrej Karpathy: _Let's build GPT: from scratch_](https://www.youtube.com/watch?v=kCc8FmEb1nY)
  两小时从零手写 GPT。等"想自己跑一遍"时再看，不必现在看（第 6 课的"动手实现"路线）。
- [BertViz（GitHub）](https://github.com/jessevig/bertviz)
  把真实预训练模型的多头注意力画出来，用来对照第 2 课的"示意头"，看真实模型里到底有多少个头在干正经事。

## Wisdom (Communities)

- [r/MachineLearning](https://www.reddit.com/r/MachineLearning/)
  信号较强，适合问"这个理解对不对"；发帖前先读 wiki，避免低质量提问。
- [r/learnmachinelearning](https://www.reddit.com/r/learnmachinelearning/)
  更适合初学者提问，容忍"基础问题"。
- [Hugging Face 论坛](https://discuss.huggingface.co/)
  实现层面的疑问（形状、mask、位置编码写法）在这里更容易得到可执行的回答。

## Gaps
- 中文的交互式 attention 可视化仍缺（现用第 1、3、5 课自建的拖动与切换实验补）。
- "多头里每个头到底学了什么"缺一份可信的综述；目前只引 BertViz 让学习者自己看，不下断言。
- 长上下文方案（滑动窗口 / 稀疏 / 线性注意力）只点到名，没有专门材料；等学习者要深入再检索。
