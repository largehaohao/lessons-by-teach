# Notes

## 学习者画像
- 编程基础扎实；神经网络只有概念级认识，未系统学过深度学习
- 同期在 `../transformer` 工作区学 attention（第 1 课刚起步）→ 假设他知道 Q/K/V、softmax、注意力的形状，但**不假设**他熟悉 KV cache、算术强度、paged memory
- **目标已确认：讲清架构**（能对内分享），不是自己部署改造 → 讲解优先于操作步骤，但每条结论必须能落到具体数字或文档原话
- **硬件已确认**：2 × RX 7900 XTX（24 GB / 960 GB/s / gfx1100）+ 64 GB RAM。后续每课都要能套到这台机器上，不能停在"通用综述"

## 关于这台机器的判断（已写进 reference/your-rig.html）
- 显存不是瓶颈：48 GB 里只需每卡约 3.5 GB 放 dense，其余给 cache → 约八成专家能上卡
- **64 GB 内存才是紧处**：arena 约 30 GB 要整份 pin → 优先教 `--mmap-experts` / `--resident-experts`
- 双卡的收益取决于 CPU 池强弱，不取决于显存缺口 → 强调 `STRATA_DECODE_TIMING=1` 这个诊断动作


## 教学偏好（沿用 transformer 工作区，待验证）
- 每课 10–15 分钟，一个明确小胜利
- 中文讲解，术语保留英文
- 类比要具体，且必须指出类比的失效边界
- 测验选项尽量等长，避免靠格式猜答案
- 明确区分"论文/上游设定"与"这个项目自己的工程选择"

## 本工作区的取舍
- 视觉语言沿用 `../transformer` 的 course.css（同一套"课程"观感）
- Lesson 1 打地基（decode 是带宽游戏），Lesson 2 才是 Strata 双卡；顺序不能反，否则全是名词
- 所有 Strata 数字必须标"Measured on"或"文档口径"，不把自己的估算写成事实

## 待跟进
- 已出课：0001 一个 token 的旅程 · 0002 两张卡一条流水线 · 0003 谁在用哪个专家（含 Zipf 命中率小工具）· 0004 猜错了怎么办 · 0005 把图换成代码（含内存计划计算器）· 0006 引擎怎么认亲（含传输选路器）
- 第 3 课后的确认点：Zipf 模型是否讲清了"80% 容量→98% 命中"；用户是否能自己推导"该不该开 --resident-experts"
- 候选后续课：① `engine/src/mgpu`（placement / pcie_link / transport_choice / probe：怎么探测两张卡、谁当 Main）② 20 分钟技术分享大纲（前五课压缩版）
- 若要动手：Mac 上只能跑 Metal 路径；他的双卡机器是 gfx1100，走 HIP，见 reference/your-rig.html

## 第 5 课的代码校准（用真实源码替换了估算）
- 克隆位置 `/tmp/strata`（`--depth 1 --filter=blob:none --sparse`，sparse = engine/src + engine/include + docs）。若被清理，重建命令写在第 5 课正文里。
- **专家池精确值 33.97 GB**（`plan.hpp` 文件头），单槽 1,382,400 B，24,576 × 1.3824 MB = 33.974 GB → 三者闭合。之前 NOTES 里"arena 约 30 GB"应改为 33.97 GB。
- **KV 精确值 13,056 B/token**（`kv_bytes_per_token()`）：只有 12 层 QSA 付线性成本，36 层 GDN 是 117.7 MB 固定状态 → 1 GB 显存 ≈ 76,593 token。64K=0.86 GB，256K=3.4 GB，1M=13.7 GB。
- 由此修正"约八成专家能上卡"：**64K 上单卡 46.9% / 双卡 93.8%；256K 上 39% / 79%；1M 上单卡只剩 2,236 槽（9%）**。覆盖率高≠命中率高，仍看第 3 课的长尾。
- 投机控制器（`spec/controller.cpp`）：每步贪心 max E[tokens]/T(step)，K_MAX=8（与文档"最多 3 个"不一致，已作为开放问题写进课里）；先验 MTP 0.86、lookup 四档 0.35/0.6/0.8/0.92，EMA=0.05，min_gain=5%。
- 成本模型默认值即第 2 课"代价清单"的底稿：dense 11.0 ms / **sync 2.4 ms** / mtp draft 1.2 ms/token / CPU 480 专家全 miss 15.8 ms / 显存命中率先验 0.55。
- **平台差异**：`expert_cache.cpp` 的分段缓存依赖 CUDA VMM，HIP 上 `STRATA_EC_NO_VMM` 直接关闭 → 7900 XTX 走非分段路径，读 CUDA 视角的资料会误判。
- **文档与代码的错位**：MULTI_GPU 说"不是 tensor parallel"，但 `split/src/card_split.hpp` 确实在做层内 head/FF 切分，且注释说 prompt 路径的 attention 交换会写到每张卡 → decode 主路径是 PP，prefill 注意力有跨卡交换。
- **未闭合问题（已写成作业）**：`plan_main.cpp:61` 先算 `pool = free - dense - embd`，`make_plan()` 的 `fixed` 又减一次 dense+embd，疑似重复扣减，源码无解释。

## 第 6 课的代码校准（探测 / 主卡 / 选路）
- 四段式：probe（实测）→ DeviceSet（纯数据）→ placement/layer-split（纯函数，CPU 单测）→ transport（执行）。
- `Link` 关键字段：`can_access`（驱动说行不行）vs `data_ok`（真拷过、双向验过）。决策只认 `data_ok`。事故 #2666（两块 A4000 同桥后开 peer access 即打崩对端 context）→ 拓扑安全规则 + `--force-p2p` 帮助文本写 "for machines you can lose"。
- **主卡有两套规则，之前第 2 课说得太粗**：`gpu_roles.py pick_main()` 用 5% 同速、同速里显存大者胜、**完全同款取最高编号**（保持引擎顺序 [0,1]，因为 Main 必须在最后）、显存大卡需 ≥50% 速度才反转（#1576）；C++ `DeviceSet::primary()` 兜底用 2%，并列保留最低索引。讲课时必须说清"规则在哪一层"。
- 其他阈值：`OFF_AT_OR_BELOW_GB = 8.0`（≤8GB 旁有大卡默认 Off；例外 #3655 两张 1080 组成 16GB 池）；核显默认 Off。
- 选路 `choose_mode()`：NVLink 无条件 peer copy；非 NVLink 需双向 `data_ok` + `gbps_p2p ≥ 0.8 × gbps_staged` + 延迟不更差。doorbell 在 P0 是桩。HostStaged 是设计上的保底路径，不是降级。
- 窗口代价公式（`placement.hpp`）：`t_l = max(t_primary, max_p(t_peer + t_xfer + 2·latency), t_host)`，再对层求和。专家被碰概率 `P = 1 − (1 − top_k·m)^T` → T 越大并集越大，投机窗口抬高了 CPU 池上限。
- `LayerCosts`：0.33 ms/层（84 SM×2.617 GHz 上拟合，来自 5080+3090）、190 ms/单位未命中质量、覆盖 `1−(1−f)^3`、链路差 ≥4x 起放大。**系数是别人的显卡拟合的**，故 auto 在双 7900 XTX 上可能给出不同切法。
- 可用命令：`strata-topo --json`（= `strata topo --json`），输出每对卡 path/data_ok/gbps_p2p/gbps_staged/why；`--no-p2p` / `--force-p2p` / `--keep-p2p` / `--no-measure`。
- 待用户完成：把 `strata-topo --json` 的输出贴回来，逐字段读一遍（下一步最有价值的动作）。
