# 从 brainstorming 到 finishing — 完整工作流演练

## 概要

用 word-counter (wc2) CLI 工具走完 superpowers 7 步工作流,修复 CJK 计数 bug + 添加 JSON 输出。全程在隔离 worktree 中进行,最终 fast-forward 合并回 main。

## 产物清单

| 产物 | 路径 |
|---|---|
| 设计文档 | `docs/superpowers/specs/2026-08-18-cjk-fix-and-json-output-design.md` |
| 实现计划 | `docs/superpowers/plans/2026-08-18-cjk-and-json.md` |
| 测试文件 | `test/counter.test.js`（从 7 个增长到 14 个） |
| 生产代码 | `src/counter.js`（修复 countWords + countChars） |
| Git 记录 | 3 次提交,1 个合并,1 个分支清理 |

## 7 步工作流映射到六课

### Step 1: Brainstorming（→ 第 1 课：认识 superpowers）

**做了什么：**
- 收到请求：「wc2 处理中文文件统计不对 + 想加 JSON 输出」
- 分类为 **Bounded 路径**（对已有代码的小改动,不是 spike 也不是 architectural）
- 提了 2 个澄清问题（JSON 格式偏好、具体哪个数字不对）
- 出设计 → 你批准

**关键心智模型：**
- Bounded = 有确定的改动范围,不需要写 spec 文档,对话里批准即可
- 如果拿不准,选更重的路径（architectural）更安全
- 澄清问题的答案直接变成 spec

### Step 2: Git Worktree（→ 第 5 课：工作区与收尾）

**做了什么：**
- `git worktree add ../demo-project-wc2-fix -b fix/cjk-and-json`
- 在隔离分支上验证基线：7/7 tests pass
- 这是「干净基线」检查点：基线脏 = 后面每个失败都说不清

**关键心智模型：**
- 先检测是否已隔离（GIT_DIR != GIT_COMMON）
- 隔离的目的是「不污染当前工作区」
- worktree 清理只清理 superpowers 建的,不碰宿主环境

### Step 3: Writing Plans（→ 第 2 课：高效使用 superpowers）

**做了什么：**
- 写 spec 文档（Bounded 路径在对话里批准,但教学目的写成文档）
- 写实现计划：3 个 bite-size 任务 + Global Constraints
- Global Constraints 确保下游任务都遵守（无新依赖、API 不变、返回结构不变）

**关键心智模型：**
- 每个任务含精确文件路径、验证步骤
- Global Constraints 是唯一能约束每一个任务的通道
- 计划是你的闸门之一,确认后再放行

### Step 4: TDD（→ 第 4 课：TDD 深潜）

**做了什么：**
- 🔴 RED: 先加 6 个失败测试（CJK 词计数、emoji 字符计数、混合文本、JSON 输出）
- 亲眼看到3 个失败（1 != 4, 2 != 1, 8 != 9）
- 🟢 GREEN: 修改 countChars 用 `[...text].length`, 修改 countWords 用 Unicode 属性正则
- 发现测试期望值有 bug（算术错误）→ 修正测试
- 🔧 REFACTOR: 清理旧 BUG 注释,补充韩文(Hangul)支持（代码评审发现的遗漏）

**关键心智模型：**
- 铁律：没有先失败的测试,就没有生产代码
- 失败了改代码不改测试（但测试本身有 bug 时必须修）
- 每次只做一个改动,不要夹带重构

### Step 5: Code Review（→ 第 3 课：调试与验证）

**做了什么：**
- 规格评审：逐条核对 spec → 6/6 项全部合规
- 代码质量评审：发现 CJK 正则缺韩文 → 补充 Hangul 支持
- 修复后重新跑测试：14/14 pass

**关键心智模型：**
- 规格评审 = 「做对了吗」（对照 spec）
- 质量评审 = 「做得好吗」（代码质量、边界、性能）
- 两个评审独立,由不同视角执行

### Step 6: Verification（→ 第 3 课：调试与验证）

**做了什么：**
- 运行完整测试套件：14/14 pass
- 用真实文件跑 CLI（text 格式 + json 格式）
- 用纯中文文件和 emoji 文件验证边界
- 每个验证都输出了具体证据

**关键心智模型：**
- 铁律：没有新鲜的验证证据,不许宣称完成
- 证据先于声明：先跑命令,读输出,确认,然后才说「完成了」
- 红旗词：「应该 / 可能 / 看起来」

### Step 7: Finishing（→ 第 5 课：工作区与收尾）

**做了什么：**
- 验证通过 → 呈现选项（merge / PR / 保留分支）
- 选择本地合并 → fast-forward merge 到 main
- 合并后重跑测试：14/14 通过
- 清理 worktree + 删除临时分支

**关键心智模型：**
- 决策是你的,不是 agent 的
- 合并结果失败 → 停,分支原地保留
- 清理只看来源：只清理 superpowers 建的 worktree

## 关于「写自己的 Skill」（第 6 课）

本次演练没有实际写一个新 skill,但展示了 skill 的核心要素：
- **description 只写触发条件**：如 brainstorming 的 description 是「Use when any creative work before writing code」
- **铁律显式标注**：如 TDD 的「没有先失败的测试就没有生产代码」
- **合理化表**：堵住 agent 想偷懒时的自我辩解
- **红旗表**：「出现这些想法 = 你在合理化,立刻停」

下一步：如果你有一个具体的 agent 行为想约束,我们可以从基线测试开始,走 RED→GREEN→REFACTOR,写一个真正的自定义 skill。

## 关键收获

1. **superpowers 不是可选的仪式**——它是约束 agent 行为的纪律系统
2. **TDD 是核心引擎**——没有先失败的测试就没有下一步,这条铁律贯穿始终
3. **worktree 是安全网**——隔离让每个失败都有清晰的归因
4. **验证证据是通行证**——没有跑过命令就说「完成了」,等于没完成
5. **决策权永远在人**——agent 提供选项和证据,你做决定
