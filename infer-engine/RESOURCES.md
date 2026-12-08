# 推理引擎 Resources

## Knowledge · 通用原理

- **Horace He, _Making Deep Learning Go Brrrr From First Principles_** — https://horace.io/brrr_intro.html
  把深度学习性能拆成 compute / bandwidth / overhead 三段，并给出一眼看懂的计算方式。**Lesson 1 的首选主资源**：decode 为什么是带宽游戏，这里讲得最干净。
- **Databricks, _LLM Inference Performance Engineering: Best Practices_** — https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices
  工业口径的综述：prefill/decode 差异、KV cache、batching、量化、并行策略。适合当"术语对齐"的参考。
- **Kwon et al., _Efficient Memory Management for LLM Serving with PagedAttention_ (vLLM, SOSP'23)** — https://arxiv.org/abs/2309.06180
  KV cache 显存管理的原始论文。不必通读，看第 3 节"KV cache 为什么浪费显存"。
- **llama.cpp / ggml** — https://github.com/ggml-org/llama.cpp
  Strata 的量化与 CPU kernel 来自这套代码（`engine/third_party/ggml`）。想看 i-quant 怎么算，从 `ggml-quants.c` 入手。

## Knowledge · Strata 本项目（一手文档，按重要度排）

- **_How does Strata work?_** — https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md
  最短的架构总览：24,576 个专家、GPU/RAM/SSD 三层分工、投机解码。**Lesson 2 的入口。**
- **_Strata on two or more GPUs (layer split)_** — https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md
  双卡的主文档：Main/Helper/Off 角色、`auto` 切分规则、每张卡持有什么、pipeline windows、实测表。**Lesson 2 的主资源。**
- **_Split serving_**（一卡读题、一卡答题）— https://github.com/Niko1221/Strata/blob/main/docs/SPLIT_SERVE.md
  与 layer split 并列的另一种双卡用法，容易混淆，需要分清。
- **_Details_**（技术细节与数字）— https://github.com/Niko1221/Strata/blob/main/docs/DETAILS.md
  HOW_IT_WORKS 的展开版，含窗口耗时拆解。
- **_Second GPU_**（旧的 helper expert cache）— https://github.com/Niko1221/Strata/blob/main/docs/SECOND_GPU.md
  `--expert-cache-device1..3` 这条更早的路线，是理解 layer split 为什么成为主线的对照物。
- **代码地图** — https://github.com/Niko1221/Strata/tree/main/engine/src
  `split/`（层切分与流水）、`mgpu/`、`tp/`（tensor parallel）、`spec/`（投机解码）、`prefill/`、`plan/`（放置与预算）、`quant/`、`kernels/`、`qwen35/`（Qwen3.5/3.8 系列实现）。
- **论文** — https://github.com/Niko1221/Strata/blob/main/docs/paper/Strata-Paper.pdf
  全部设计与测量的长版。等看完 Lesson 2 再读。

## Wisdom · 社区

- **r/LocalLLaMA** — https://www.reddit.com/r/LocalLLaMA/
  本地推理最集中的地方，双卡 / offload / 量化的问题在这里能得到实际跑过的人的回答。
- **Strata Issues 与 Discussions** — https://github.com/Niko1221/Strata/issues
  大量真实失败案例（显存不够、x4 插槽、一张卡空转）。比读文档更能建立"什么会坏"的直觉。
- **Hacker News 上的 Strata 讨论帖** — 搜 "Strata 125B consumer GPU"，评论区常有对 offload 方案的质疑，适合练"这个数字可信吗"。

## Gaps
- 缺一份把 "MoE 路由 → expert cache 命中率 → decode 速度" 串起来的定量材料；第 3 课要自己造一个小模型算给大家看。
- Qwen3.8-Flash-Next 的**每 token 激活参数量**没有公开口径，推算时只能标"估算"。
