# 起点：attention 的形状有了，但推理侧的一切都还没有

用户在另一个工作区（`../transformer`）刚开始学 attention，编程基础扎实，神经网络只到概念级。本轮自述目标：学推理引擎的原理与基本实现，再以 Strata 双卡跑 Qwen3.8-Flash-Next 为例讲清架构与流程。这决定了课程不能从代码切入，必须先建立"哪个资源是瓶颈"的判断力，否则双卡、offload、量化全是一堆名词。

**Implications**：第 1 课只锁定一件事——decode 是带宽受限，以及由此推出的 roofline 上界；KV cache、MoE、offload、双卡各自只给一句"它在这个瓶颈上做了什么"，留给后续课展开。第 2 课才允许出现 layer split 与 verify window。
