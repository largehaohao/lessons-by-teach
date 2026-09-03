# 项目管理基础与软件项目工具一手资料研究

## 研究范围

- 依据：`docs/superpowers/specs/2026-09-02-project-management-learning-design.md`。
- 目标：为六课的项目管理基础、交付物驱动拆解、依赖与里程碑、估算与风险，以及工具映射提供可追溯的一手资料。
- 访问日期：所有条目统一记录为 `2026-09-02`。
- 候选工具：Jira、Linear、GitHub Projects，以及文档/通用工作区工具 Notion。
- 研究限制：工具文档是厂商对自身产品能力的说明，不是独立测评；本研究不建立市场份额、采用率或永久流行度排名。

## 证据规则

1. “资料实际支持”只记录页面或文档明确写出的定义、能力、限制和配置条件。
2. “可用于哪一课”是把已核验事实映射到课程任务，不代表来源本身规定了课程顺序。
3. “不能从本来源推断”专门记录不能把产品能力、方法论文本或术语定义延伸成的结论。
4. 工具名称和产品术语按访问时的官方页面记录。Jira 当前文档在部分页面使用 `space` 和 `work item`，不能未经说明地把 `version` 等同于 PMI 的 `milestone`。

## 六课证据映射

| 课程 | 可直接支撑的资料 | 可形成的学习任务 | 需要保留的边界 |
| --- | --- | --- | --- |
| 第 1 课：项目管理的对象 | PMI-1、PMI-2、PMI-4 | 用“临时性、独特结果、交付物、目标和约束”描述项目对象；识别哪些内容需要管理。 | PMI-1 没有给出项目与运营的完整正式对照；不能把所有软件工作自动归为项目。 |
| 第 2 课：项目简报 | PMI-3、PMI-4 | 写项目结果、成功标准、范围内/范围外、约束、假设和验收条件。 | “一页简报”是课程设计选择，不是 PMI 来源规定的固定页数；成功标准不能被简化为单一时间或成本指标。 |
| 第 3 课：工作分解 | PMI-3、PMI-4、PMI-5、PMI-6、SCRUM-1、GITHUB-4、NOTION-2 | 从交付物和总范围向下分解，形成可估算、可分配、可跟踪的工作包，并为交付物写完成定义。 | 3–5 层不是这些来源规定的通用标准；WBS、Scrum backlog、GitHub sub-issue、Notion sub-item 不能直接当作同一个概念。 |
| 第 4 课：依赖与里程碑 | PMI-3、PMI-4、JIRA-3、JIRA-4、JIRA-7、LINEAR-2、LINEAR-3、GITHUB-2、GITHUB-3、NOTION-2、NOTION-3 | 画依赖链，标出关键检查点，并区分完成一个工作项、发布一个版本和达到一个里程碑。 | 工具中的时间线或阻塞关系不自动证明关键路径、资源可行性或交付承诺。 |
| 第 5 课：估算与风险 | PMI-3、PMI-4、PMI-7、JIRA-5、JIRA-6、LINEAR-4、NOTION-1、NOTION-4 | 为工作包写粗略估算、估算依据、假设、风险、触发条件和下一步应对动作。 | 点数、T 恤尺码、速度和自动预测都不能未经团队语境解释为小时、概率或保证日期。 |
| 第 6 课：工具映射 | PMI-2、PMI-5、AGILE-1、AGILE-2、SCRUM-1，以及全部工具来源 | 先描述团队工作方式、约束和已有生态，再以已核验能力解释工具取舍。 | 资料没有支持“最流行”“最佳”或对所有团队通用的选择；价格、免费层、权限、迁移成本需要单独按计划和地区核验。 |

## 项目管理基础来源

### PMI-1：What is a Project, Examples and the Project Lifecycle

- 发布者：Project Management Institute（PMI）。
- URL：<https://www.pmi.org/about/what-is-a-project>
- 访问日期：`2026-09-02`。

**资料实际支持**

- PMI 将项目定义为为创造独特产品、服务或结果而进行的临时性工作（“a temporary endeavor undertaken to create a unique product, service, or result”）。
- 页面进一步把项目描述为为达成预期结果而执行的一组结构化任务、活动和交付物。
- 项目生命周期被描述为帮助项目经理和团队组织项目、为成功做准备的基本框架；生命周期中的阶段是逻辑相关的活动集合，并以一个或多个交付物的完成为结果。

**可用于哪一课**

- 第 1 课：建立“项目不是无限期日常事务，而是围绕独特结果组织的临时性工作”的起点。
- 第 2 课：引出结果和交付物，而不是从工具字段开始写简报。

**不能从本来源推断**

- 不能据此得到项目与运营之间完整、对称的正式定义。
- 不能据此规定所有项目必须使用同一组阶段、同一种生命周期或同一套软件工具。
- 不能据此证明生命周期阶段必须线性执行，也不能推出 WBS 的层数、估算方法或风险评分方法。

### PMI-2：What Is Project Management

- 发布者：Project Management Institute（PMI）。
- URL：<https://www.pmi.org/about/what-is-project-management>
- 访问日期：`2026-09-02`。

**资料实际支持**

- PMI 将项目管理定义为把知识、技能、工具和技术应用于项目活动，以满足项目要求。
- 页面列举的项目管理要点包括定义范围、识别交付物、管理风险和跨团队有效沟通。
- 页面将预测型（predictive）、适应型（adaptive）和混合型（hybrid）列为主要项目管理方式：预测型适合起始时要求较稳定的项目；适应型适合不确定性和变化较高、需要迭代和增量交付的项目；混合型组合两者。
- 页面强调项目类型不同，方法需要根据项目的独特需要调整，由项目经理和团队选择更有效的方式。

**可用于哪一课**

- 第 1 课：说明项目管理不只是记录任务，也包括范围、交付物、风险和沟通。
- 第 5 课：把不确定性和计划可更新性引入估算与风险练习。
- 第 6 课：提醒学习者先判断工作特征，再选择预测型、适应型或混合型做法。

**不能从本来源推断**

- 不能据此给预测型、适应型或混合型排出永久优先级。
- 不能把适应型等同于 Agile Manifesto，把 Scrum 等同于所有适应型项目，或把某款工具等同于某种方法。
- 不能据此断言某种方式必然成功，也不能得到 Jira、Linear、GitHub Projects 或 Notion 的能力比较。

### PMI-3：Project Management Skills for Life®

- 发布者：PMI Educational Foundation（PMIEF），通过 PMI 官方公开资料发布。
- URL：<https://www.pmi.org/-/media/pmi/documents/public/pdf/pmief/skills-for-life-english.pdf>
- 访问日期：`2026-09-02`。
- 页面信息：资料页脚显示 `© 2025 PMI Educational Foundation`；文档说明可作为参考或自学指南。

**资料实际支持**

- 项目管理被说明为确保创建产品、服务或结果所需的工作得到理解、计划和完成，并在时间、成本和质量约束下推进。
- 项目范围说明可以包含约束、假设、边界、风险和用户验收标准；项目计划列出要完成的工作、时间表、资源和预算。
- 在范围明确后，团队通过工作分解结构（WBS）组织、定义和跟踪创建产品、服务或结果所需的工作。
- 项目进度为任务分配所需时间、开始日期和结束日期；关键路径用于判断项目最早可能完成的日期。
- 现实的任务估算应尽量由实际执行任务的团队成员或相关人员提供；计划可能随着新要求或问题出现而返工。
- 风险识别包括识别可能影响结果的事件或条件，并记录如何处理；团队成员和利益相关者应持续沟通风险。

**可用于哪一课**

- 第 2 课：项目范围说明、边界、假设、约束和验收条件。
- 第 3 课：从范围进入 WBS 和任务定义。
- 第 4 课：任务顺序、时间表和关键路径的基础示例。
- 第 5 课：估算、计划更新和风险应对。

**不能从本来源推断**

- 这是面向入门学习的教育指南，不是完整的 PMBOK 知识体系，也不替代项目具体的治理要求。
- 不能据此规定 WBS 必须有多少层、必须采用某种图形或必须使用某个工具。
- 关键路径的介绍不能推断所有适应型工作都应建立传统关键路径，也不能把最早日期当成承诺日期。
- 不能据此得到风险概率计算、储备金额、质量阈值或任何工具的内置支持。

### PMI-4：PMI Lexicon of Project Management Terms, Version 5.0

- 发布者：Project Management Institute（PMI）。
- URL：<https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf?rev=447328d841c249af985d14177ddd5f95>
- 访问日期：`2026-09-02`。

**资料实际支持**

- `assumption`：在没有证明或演示的情况下，在计划过程中被当作真实、确定或成立的因素。
- `deliverable`：为完成过程、阶段或项目而必须产生的独特且可验证的产品、结果或执行服务的能力。
- `decomposition`：把项目范围和项目交付物划分为更小、更易管理部分的技术。
- `project scope`：为交付具有指定特性和功能的产品、服务或结果而执行的工作。
- `project scope statement`：项目范围、主要交付物、假设和约束的描述。
- `risk`：发生后会对一个或多个目标产生正面或负面影响的不确定事件或条件。
- `milestone`：组合、项目或项目阶段中的重要点或事件；`milestone schedule` 是展示里程碑计划日期的进度表类型。
- `project schedule`：展示相互关联活动、计划日期、持续时间、里程碑和资源的进度模型输出；`schedule model` 可包含持续时间、依赖关系和其他计划信息。
- `roadmap`：展示里程碑、重要事件、评审和决策点等内容的高层时间线。
- `work breakdown structure (WBS)`：为实现项目目标和创建所需交付物，由项目团队执行的总工作范围的层级分解；`work package` 是 WBS 最低层、会估算和管理成本、工作量、持续时间和资源的工作。
- `assumption log` 被定义为记录项目全程假设和约束的项目文件；`WBS dictionary` 被定义为记录 WBS 各组成部分的交付物、活动、进度、成本和资源详细信息的文件。

**可用于哪一课**

- 第 1 课：统一项目、交付物、范围、风险和假设的词义。
- 第 2 课：写范围说明、成功标准和约束清单时避免混淆假设与事实。
- 第 3 课：解释 WBS、分解和工作包之间的关系。
- 第 4 课：区分依赖、里程碑、路线图和进度模型。
- 第 5 课：建立风险与估算的最小字段集。

**不能从本来源推断**

- 词典提供术语定义，不提供某个项目必须采用的流程、模板、会议或工具配置。
- 不能从 `WBS` 定义推断固定层数、固定命名规则或“每个项目都必须达到 3–5 层”。
- 不能从 `risk` 定义推断风险概率、影响分级、响应策略或储备计算方式。
- 不能把工具中的同名字段直接当成 PMI 术语的完整实现，也不能据此比较厂商产品。

### PMI-5：Practice Standard for Work Breakdown Structures – Third Edition

- 发布者：Project Management Institute（PMI）。
- URL：<https://www.pmi.org/standards/work-breakdown-structures-third-edition>
- 访问日期：`2026-09-02`。

**资料实际支持**

- PMI 的标准介绍页说明 WBS 是项目规划过程的关键组成部分，用来组织项目总范围，并帮助跟踪进度、预算、风险和绩效。
- 页面说明第三版将 WBS 放在预测型、敏捷、迭代型和增量型生命周期中讨论，并覆盖多种实际分解方式。

**可用于哪一课**

- 第 3 课：把 WBS 作为范围和交付物的结构，而不是单纯的待办清单。
- 第 5 课：说明分解结构可为估算、风险和绩效跟踪提供共同框架。
- 第 6 课：提醒工具应承载团队选择的工作结构，而不是让工具预先决定项目结构。

**不能从本来源推断**

- 该页面是标准介绍页，不是第三版全文；不能仅凭介绍页重建标准的所有规则、示例或裁剪条件。
- 不能据此规定本课程或每个软件项目必须使用某个 WBS 模板、某种分解顺序或固定层数。
- 不能据此证明使用 WBS 会自动改善项目结果，也不能证明任何工具完整实现该标准。

### PMI-6：What Is a Work Breakdown Structure (WBS)?

- 发布者：Project Management Institute（PMI Blog）。
- URL：<https://www.pmi.org/blog/work-breakdown-structure>
- 访问日期：`2026-09-02`。
- 页面信息：页面显示发布日期 `2026-08-17`。

**资料实际支持**

- 文章把 WBS 说明为面向交付物、对项目总范围进行的层级分解，直到组件足够小、可以分配、估算和跟踪。
- 文章说明“100% rule”：WBS 应包含范围内的全部工作，且每个父元素的子元素合计覆盖该父元素，不应混入范围外工作。
- 文章明确区分 WBS 与组织结构和进度表：WBS 说明要交付的工作，进度表说明工作的顺序和时间。
- 文章把工作包描述为可由一个责任方估算、执行和衡量的最低层元素，并说明 WBS 会为进度表提供输入。

**可用于哪一课**

- 第 3 课：示范“先从交付物向下分解，再转成可执行工作”的过程。
- 第 4 课：说明 WBS 本身不等于依赖网络或时间表，它们是相关但不同的产物。

**不能从本来源推断**

- 文章的启发式规则不能替代 WBS Practice Standard 全文，也不能把“100%”简化成机械地穷举所有活动。
- 不能据此规定每个分支必须达到相同深度，或把三到五层说成 PMI 的硬性要求。
- 不能把 WBS 的责任点自动等同于组织汇报关系、工具权限或最终验收责任。

### PMI-7：Practice Standard for Project Estimating – Second Edition

- 发布者：Project Management Institute（PMI）。
- URL：<https://www.pmi.org/pmbok-guide-standards/framework/practice-standard-for-estimating>
- 访问日期：`2026-09-02`。

**资料实际支持**

- PMI 介绍页说明该实践标准覆盖计划驱动和变化驱动的适应型生命周期。
- 页面说明项目估算对项目管理很重要；更准确并持续细化估算有助于更早、更好地做决定。
- 页面把这些内容表述为大多数项目中被广泛认可和持续应用的良好实践。

**可用于哪一课**

- 第 5 课：把估算教成可更新的决策输入，而不是一次性承诺。
- 第 6 课：比较工具是否能记录估算及其更新，而不是比较谁给出的日期更“像答案”。

**不能从本来源推断**

- 介绍页没有规定一个适用于所有项目的估算单位、公式、置信区间或点数序列。
- 不能据此把“更准确的估算”理解为预测一定准确，也不能把工具自动生成的日期当作 PMI 认证或承诺。

## Agile Manifesto 与 Scrum Guide

### AGILE-1：Manifesto for Agile Software Development

- 发布者：2001 年宣言签署作者；官方文本托管于 `agilemanifesto.org`。
- URL：<https://agilemanifesto.org/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- 宣言列出四组价值取舍：个体与互动高于流程与工具；可工作的软件高于全面的文档；客户协作高于合同谈判；响应变化高于遵循计划。
- 原文同时说明右侧仍有价值，但更重视左侧价值；它没有说右侧项目全部无价值。
- 页面标注宣言作者和 `© 2001`，并提供十二条原则的链接。

**可用于哪一课**

- 第 6 课：在工具选择前询问团队更重视哪些互动、交付和变化响应方式。
- 第 1 课和第 5 课：用来说明软件项目的计划应支持学习和变化，而不是把计划误解为不可修改的承诺。

**不能从本来源推断**

- 宣言是价值声明，不是项目管理完整流程、WBS 标准、风险登记册或工具比较表。
- 不能据此说敏捷不要文档、不要计划、不要工具或不需要管理范围。
- 不能据此推出 Scrum、看板或任何具体产品是唯一正确实现，也不能据此判断当前流行度或成功率。

### AGILE-2：Principles behind the Agile Manifesto

- 发布者：2001 年宣言签署作者；官方文本托管于 `agilemanifesto.org`。
- URL：<https://agilemanifesto.org/principles>
- 访问日期：`2026-09-02`。

**资料实际支持**

- 原则把通过早期、持续交付有价值的软件满足客户列为最高优先级。
- 原则欢迎即使在开发后期发生的需求变化，并主张较频繁地交付可工作的软件。
- 原则要求业务人员和开发人员在项目期间每日协作，并提到可持续步调、技术卓越、简单性、自组织团队和定期反思。
- 页面给出“几周到几个月、偏好更短周期”的交付尺度，但没有把该尺度写成所有项目的硬限制。

**可用于哪一课**

- 第 4 课：讨论如何把里程碑设计成可检查、可交付的学习点，而不是只写日期。
- 第 5 课：说明新信息出现后更新计划和估算是适应性工作的正常部分。
- 第 6 课：把团队协作、变化响应和反馈节奏作为工具选型问题。

**不能从本来源推断**

- 不能把原则中的“频繁交付”直接换算成固定 Sprint 长度或固定版本周期。
- 不能据此得到角色职责、事件时长、待办拆解规则、风险评分或工具字段。
- 不能据此断言业务人员和开发人员必须使用某款工具或某种看板。

### SCRUM-1：The 2020 Scrum Guide

- 发布者：Ken Schwaber、Jeff Sutherland；官方指南页面由 `ScrumGuides.org` 承载。
- URL：<https://scrumguides.org/scrum-guide.html>
- 官方 PDF：<https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-US.pdf>
- 访问日期：`2026-09-02`。
- 页面信息：HTML 页面说明其为 `November 2020` 版本 PDF 的直接转录；指南版权标注 `© 2020 Ken Schwaber and Jeff Sutherland`。

**资料实际支持**

- Scrum 被定义为帮助个人、团队和组织通过适应性解决方案为复杂问题创造价值的轻量级框架。
- 指南用一个循环概括 Scrum：Product Owner 将复杂问题的工作排序到 Product Backlog；Scrum Team 在 Sprint 中把选定工作变成有价值的 Increment；团队和利益相关者检查结果并为下一 Sprint 调整。
- Scrum 以经验主义和精益思维为基础，使用迭代和增量方法来优化可预测性并控制风险；三个支柱是透明、检查和适应。
- Scrum Team 包含一个 Scrum Master、一个 Product Owner 和 Developers；团队是跨职能、自我管理的，指南称通常不超过十人。
- Sprint 是不超过一个月的固定长度事件；Product Backlog 是需要改进产品的有序、不断涌现的工作列表；细化活动会把条目拆得更小、更精确。
- Developers 对 Sprint Backlog、Definition of Done 和每天朝 Sprint Goal 调整计划负责；Definition of Done 是 Increment 达到产品质量要求时的正式状态描述。
- 指南说明 Scrum 框架有意保持不完整，提供的是必要部分而非详细操作说明；只实施部分元素的结果不称为 Scrum，Scrum 作为整体也可以容纳其他技术、方法和实践。

**可用于哪一课**

- 第 3 课：用 Product Backlog refinement 和 Definition of Done 示范拆解与完成定义，但要明确其属于 Scrum 语境。
- 第 4 课：用 Sprint 的检查与适应解释短周期检查点，不把 Sprint 直接当成 PMI milestone。
- 第 5 课：用经验主义说明估算和计划需要根据已观察结果更新。
- 第 6 课：帮助学习者比较“框架规则”和“工具能力”，而不是把工具名称当成方法选择。

**不能从本来源推断**

- 不能说所有软件项目都应该采用 Scrum，或所有项目都应使用 Sprint、Product Backlog 和 Scrum 角色。
- 不能把 Product Backlog 自动等同于预测型 WBS、项目范围基线或完整项目蓝图。
- 不能把 Definition of Done 自动等同于客户验收、项目关闭或发布批准。
- 指南没有给出 Jira、Linear、GitHub Projects 或 Notion 的具体配置，也没有承诺 Scrum 或任何工具必然改善结果。

## Jira 官方资料

### JIRA-1：What is a board in software spaces?

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/what-is-a-jira-software-board/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira board 将团队工作显示为可以在列之间移动的卡片；Jira 把卡片及其代表的任务称为 `work items`。
- board 的列表示工作项的状态，用于从开始到完成讨论和跟踪工作进展；页面给出默认的 To Do 和 Done 状态列。

**可用于哪一课**

- 第 3 课：示范工具中的工作项和状态列如何承载已定义的工作。
- 第 6 课：判断团队需要的是状态流转视图，还是还需要单独的范围、依赖和文档结构。

**不能从本来源推断**

- board 列是状态，不是交付物树、范围边界或验收标准。
- 不能据此说 Jira board 自动形成 WBS、自动安排依赖或适合所有团队。
- 不能据此得到 Jira 的市场排名、生产率提升或任何项目成功保证。

### JIRA-2：What are Jira workflows?

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/what-are-jira-workflows/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira workflow 是工作项从创建到完成所经过的路径，由一组状态（statuses）和转换（transitions）组成。
- 官方页面说 workflow 通常代表组织中的流程，并可以针对工作项类型管理。

**可用于哪一课**

- 第 1 课：区分项目对象与工作流状态。
- 第 6 课：检查候选工具能否表达团队真实的工作流，而不是照搬默认列。

**不能从本来源推断**

- workflow 的存在不证明流程设计合理，也不证明某个状态代表质量已验证或客户已接受。
- 不能把 Jira workflow 自动解释为 Scrum、看板或预测型生命周期。
- 页面没有给出一个适用于所有组织的状态集合或权限模型。

### JIRA-3：What does the space timeline show?

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/what-is-the-roadmap/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira timeline 用 Gantt 图可视化一个空间中的工作项，用于创建和规划长期工作。
- 左侧列出工作项；epic 等父工作项下面可以嵌套子工作项。
- 时间线上的条形图代表已排程工作项的持续时间；父工作项的日期可以手动设置，也可以从子工作项推断。
- 时间线可以按周、月或季度查看，并显示与空间关联的 Sprint 和 release。

**可用于哪一课**

- 第 4 课：观察任务持续时间、父子关系、时间范围和发布点。
- 第 6 课：评估团队是否需要长期计划视图，以及该视图是否覆盖当前工作粒度。

**不能从本来源推断**

- Gantt 视图本身不等于关键路径分析、资源平衡或可交付性证明。
- epic、release 或版本不自动等于 PMI 的交付物、里程碑或客户验收点。
- 页面没有证明父工作项的日期推断一定考虑所有团队、资源、风险或跨空间约束。

### JIRA-4：Create or remove dependencies on your timeline

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/create-or-remove-dependencies-on-your-timeline/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira 将依赖也称为其他页面中的 work item links；依赖用来显示工作项的顺序，一个工作项必须完成后另一个才能开始。
- 使用该功能需要 Jira 管理员启用 work item linking。
- 该 timeline 只显示 `Blocks` work item link 类型，并且链接来自单一 space；界面支持 `blocks` 和 `is blocked by` 关系。

**可用于哪一课**

- 第 4 课：用“谁阻塞谁、先完成什么”写出依赖链，并记录工具限制。
- 第 6 课：把跨团队、跨空间的依赖需求列为选型问题，而不是默认假设 Jira timeline 能覆盖。

**不能从本来源推断**

- 不能据此推断 Jira timeline 支持所有关系类型、跨空间依赖或完整的跨项目网络。
- 不能据此推断建立链接后会自动重新排程、计算关键路径或处理风险。
- “必须完成后才能开始”是该关系的计划语义，不是对实际执行或完成质量的保证。

### JIRA-5：Configure how your board estimates and tracks work

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/configure-estimation-and-tracking/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira board 可以配置使用 story points 或 time 来估算工作项，并配置 Sprint 中的进度跟踪方式。
- 官方页面说明估算和进度跟踪可以使用不同方法；时间跟踪可以用原估算减去已用时间得到剩余估算。
- 该配置在 company-managed 和 team-managed spaces 之间有所不同。

**可用于哪一课**

- 第 5 课：比较“相对大小估算”和“时间估算”作为团队计划输入的区别。
- 第 6 课：把产品版本、空间类型和配置差异列为工具适配检查项。

**不能从本来源推断**

- story point 不是官方定义的小时数，也不能据此比较不同团队的绝对产能。
- 能记录估算不等于估算可靠，也不等于自动产生可行的发布日期。
- 页面没有支持风险登记、假设记录、WBS 或资源优化能力。

### JIRA-6：What is estimation in Jira?

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/what-is-estimation-in-jira/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira 把 board estimation 描述为帮助规划者估计 backlog 大小并推断项目或 initiative 合理截止日期的能力。
- 该能力把工作项的初始估算与团队每个 Sprint 平均完成的工作量比较；页面把这个平均量称为 team velocity。
- 官方页面说估算后可以跟踪团队相对于目标结束日期的进展。

**可用于哪一课**

- 第 5 课：示范“估算、历史完成量和日期预测”之间的关系。
- 第 6 课：检查团队是否有稳定的历史数据，以及工具预测是否应只作为计划讨论输入。

**不能从本来源推断**

- velocity 不是跨团队通用的生产率单位，也不能证明未来工作与过去工作同质。
- “合理截止日期”不是承诺、合同日期或风险已消除的证明。
- 页面没有提供预测置信区间、风险调整公式或独立验证结果。

### JIRA-7：What is a version?

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/what-is-a-version/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira version 是一起作为应用单次更新发布的一组功能和修复。
- 在 Scrum 空间中，把工作项分配到版本有助于规划功能发布顺序；一个版本可以跨多个 Sprint。
- 在 Kanban 空间中，工作流是持续流动的，版本可以在任意时间发布，并包含当时已完成的工作项。

**可用于哪一课**

- 第 4 课：区分发布集合、时间线检查点和项目里程碑。
- 第 6 课：判断团队是按固定迭代规划，还是按持续流动和发布窗口工作。

**不能从本来源推断**

- Jira version 的产品语义不能直接当作 PMI milestone 的通用定义。
- 把工作项放进 version 不等于它已经满足验收标准、质量标准或发布批准。
- 该页面没有说明版本跨多个 Jira space 的规划能力，也没有给出价格或权限结论。

### JIRA-8：Configure development tools

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/configure-development-tools/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Jira 可以连接一系列开发工具，使空间中的工作跟踪与开发工作保持关联。
- 连接并在分支名、提交信息和 pull request 中使用 Jira work item key 后，Jira 可以显示分支、提交、pull request、构建或部署等开发信息。
- 官方页面说明可从工作项发起创建分支等动作，也可以配置由开发工具事件触发 workflow 转换，例如分支创建时将工作项转为 In progress。

**可用于哪一课**

- 第 5 课：讨论完成证据、开发事件和状态更新之间的关系。
- 第 6 课：如果团队的工作主要发生在代码仓库和 CI/CD 中，把集成方式纳入工具适配判断。

**不能从本来源推断**

- 连接开发工具不等于 Jira 验证了代码质量、部署安全性或交付物验收。
- 页面列出的开发工具集成不证明所有仓库、构建系统或部署环境都具有相同功能。
- 需要管理员连接、正确配置和遵守 work item key 约定，不能把能力视为无配置可用。

### JIRA-9：Use Jira Cloud with Confluence

- 发布者：Atlassian Support。
- URL：<https://support.atlassian.com/jira-software-cloud/docs/use-jira-cloud-with-confluence/>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Atlassian 将 Confluence 描述为可创建和组织与 Jira 空间相关的会议记录、项目计划、需求文档、发布说明和路线图的内容协作平台。
- Jira work items 可以通过 Confluence 的 Jira work items macro 显示在页面上；页面也说明可以把 Confluence 需求文档链接到 Jira work items。
- 页面说明连接 Jira 与 Confluence 后，可以把工作项、搜索结果或查询 URL 转换为页面中的关联内容。

**可用于哪一课**

- 第 2 课：比较项目简报应该放在结构化工作项、文档页面还是两者的关联中。
- 第 6 课：对需要项目任务和团队文档联动的团队评估 Jira + Confluence 组合。

**不能从本来源推断**

- Jira + Confluence 的组合不等于任何团队都应购买或采用两套产品。
- 关联页面不代表文档和任务的范围、版本、验收状态会自动保持一致。
- 页面没有提供迁移成本、团队规模上限、价格或独立的使用效果评估。

## Linear 官方资料

### LINEAR-1：Concepts

- 发布者：Linear Docs。
- URL：<https://linear.app/docs/conceptual-model>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Linear 把 issue 定义为基本工作单元，可表示 bug、功能工作、后续任务或内部请求；issue 属于 team，并沿 team workflow 状态移动。
- project 用来围绕共同结果组织多个 issue，并支持协调、可见性和进度跟踪；milestone 用于在一个 project 内进一步组织 issue，表示有意义的完成阶段。
- cycle 是 team 的重复计划周期，用于在近期开工前安排 issue；view 是同一底层工作的不同观察方式，不改变工作本身。
- 页面给出一组 Linear 内部关系：issue 是工作单元，project 组织相关 issue，initiative 组织相关 project，view 帮助导航这些对象。

**可用于哪一课**

- 第 3 课：比较“issue、project、milestone”三个不同粒度。
- 第 4 课：用 milestone、cycle 和 view 解释检查点、近期节奏与观察视图的区别。
- 第 6 课：让学习者先判断自己的工作粒度，再看工具的对象模型。

**不能从本来源推断**

- Linear 的对象模型是产品模型，不是 PMI、Agile Manifesto 或 Scrum 的通用项目管理定义。
- project 组织 issue 不等于完整的 WBS、范围基线、风险登记册或客户验收模型。
- view、cycle 和 milestone 的存在不证明团队已经有清晰目标、依赖或完成定义。

### LINEAR-2：Projects

- 发布者：Linear Docs。
- URL：<https://linear.app/docs/projects>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Linear project 是具有明确结果或计划完成日期的工作单元，例如功能发布；project 由 issues 和可选 documents 组成。
- project 可以跨多个 team；team 和 workspace 层面都有 projects 页面，可用 list、board 或 timeline 组织项目。
- project 概览包含项目摘要、属性、关联文档和链接、详细描述以及 milestones。
- 官方页面说明 issues 一次只能关联一个 project；project 可以设置 start/target timeframe，精度可以从年、半年、季度、月到具体日期。

**可用于哪一课**

- 第 2 课：观察一个工具如何把结果、描述、文档、日期和负责人放入项目对象。
- 第 3 课：把 issues 作为交付结果下的工作项候选，但要求学习者先定义自己的结构。
- 第 4 课和第 6 课：比较跨团队项目、milestone、list/board/timeline 和日期精度。

**不能从本来源推断**

- “明确结果或完成日期”是 Linear 的产品建议，不是所有项目的充分定义。
- 一个 project 只能让 issue 关联一次，不能据此判断跨项目复用、复杂 WBS 或多重归属的最佳建模方式。
- timeline 和 target date 不证明日期可行，也不自动计算资源、风险或关键路径。

### LINEAR-3：Project dependencies

- 发布者：Linear Docs。
- URL：<https://linear.app/docs/project-dependencies>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Linear project dependencies 用来可视化 project 之间的 blocked 和 blocking 关系，并显示在 timeline 上。
- 页面明确写出当前只支持 `end -> start` 依赖。
- 依赖可以从 project 菜单或 timeline 创建；依赖线连接阻塞项目和被阻塞项目，页面提供未违反和已违反的线条颜色。
- 依赖可以按 `Project has dependencies`、`has blocking dependency`、`has blocked by dependency` 和 `has violated dependencies` 等条件过滤。

**可用于哪一课**

- 第 4 课：用 project 级依赖解释“前一项目结束后后一项目才能开始”的一种明确语义。
- 第 6 课：把依赖关系类型、跨项目范围和时间线显示方式列为工具选择问题。

**不能从本来源推断**

- 不能说 Linear project dependencies 支持 finish-to-finish、start-to-start 等其他关系，因为该页明确只确认 end-to-start。
- 不能把红色依赖线当作已量化的项目风险，也不能据此推断系统会自动解决阻塞。
- 该页面讨论 project 依赖，不能据此声称 issue 级依赖、资源冲突或完整网络计划具有相同能力。

### LINEAR-4：Estimates

- 发布者：Linear Docs。
- URL：<https://linear.app/docs/estimates>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Linear estimate 用来描述 issue 的复杂度或大小；cycles 和 projects 会使用 estimate 计算 effort 及相关统计。
- estimates 需要在 team 层面启用；页面列出 Exponential、Fibonacci、Linear 和 T-Shirt 等尺度，并允许团队选择配置。
- estimate 可以用于过滤 issue，启用后还用于 cycle 和 project 图表中的完成百分比及 effort 展示。
- Linear 页面提示过大的 estimate 通常意味着 issue 复杂度存在不确定性，并建议把 issue 拆小。

**可用于哪一课**

- 第 3 课：用“过大的条目需要进一步拆解”连接工作包和可管理粒度。
- 第 5 课：讨论相对复杂度估算、尺度选择和估算不确定性。
- 第 6 课：比较团队是否需要 issue 估算、图表统计以及 team 层配置。

**不能从本来源推断**

- estimate 的点数或 T 恤尺码不等于小时、成本或跨团队可比的生产率。
- 页面没有证明某个尺度比其他尺度更准确，也没有给出项目风险、置信度或发布日期保证。
- estimate 统计依赖团队配置和已记录的 issue 数据，不能直接当作独立绩效评价。

### LINEAR-5：Initiative and Project updates

- 发布者：Linear Docs。
- URL：<https://linear.app/docs/initiative-and-project-updates>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Linear updates 是项目或 initiative 的结构化报告，包含健康指示器和富文本描述，可表达进度、状态、挑战和下一步。
- project update 聚焦单个项目；页面说明可以在 Linear 查看，也可以发送到 Slack。
- 健康状态选项包括 `On track`、`At risk` 和 `Off track`；updates 可以按时间顺序查看历史，内容可包含延误、目标日期变化、负责人变化和 milestone 进度。
- 管理员可以设置 workspace 或单个 project 的提醒；更新也可以发送到 Linear Inbox，Slack 评论在启用集成时可以双向同步。

**可用于哪一课**

- 第 4 课：把里程碑进度和阻塞状态转化为面向利益相关者的短报告。
- 第 5 课：区分风险/状态信号与风险本身，并记录下一步动作。
- 第 6 课：评估团队是否重视结构化状态汇报和 Slack/Inbox 通知。

**不能从本来源推断**

- `At risk` 是 Linear 的状态指示器，不等于 PMI 对风险事件、概率、影响和响应的完整定义。
- 能发布 update 不证明内容准确、及时或能替代利益相关者讨论。
- Slack 通知、提醒和评论同步需要相应配置和权限，不能据此推断所有工作区默认可用。

### LINEAR-6：GitHub

- 发布者：Linear Docs。
- URL：<https://linear.app/docs/github>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Linear 支持链接 GitHub pull request、根据 pull request 或 commit 自动更新 issue 状态，以及在 GitHub 和 Linear 之间同步 issue。
- 官方页面说明可以使用分支名、PR 标题/描述或 commit message 中的 Linear issue ID / magic word 建立关联。
- GitHub Issues Sync 可以配置单向或双向同步；页面特别说明同步功能只同步之后新建的 issue，历史 issue 需要导入。
- pull request 状态可以触发团队 workflow 中配置的状态变化；标准 GitHub 集成与 GitHub Enterprise Server 的功能存在差异。

**可用于哪一课**

- 第 5 课：把代码事件作为工作状态的证据来源之一，但仍需要人为确认完成定义。
- 第 6 课：如果团队的计划和代码主要在 GitHub 中，评估 Linear 与 GitHub 的联动方式。

**不能从本来源推断**

- 集成不等于两个系统的所有字段、权限或历史数据完全一致。
- 自动状态更新不等于代码审查通过、部署成功或产品验收完成。
- 页面没有支持 Linear 相对其他工具的流行度、迁移成本或普适最佳性。

## GitHub Projects 官方资料

### GITHUB-1：About Projects

- 发布者：GitHub Docs。
- URL：<https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects>
- 访问日期：`2026-09-02`。

**资料实际支持**

- GitHub Project 是可适配的 table、board 和 roadmap，和 GitHub issues、pull requests 集成，可以在用户或组织层面计划和跟踪工作。
- Projects 支持多个视图、过滤、排序、分组、可配置图表、自定义字段、模板、状态更新和自动化。
- GitHub 明确说明 Projects 不强制某种方法论，团队可以按自己的方法和流程定制功能。
- 加入 Project 的 issue 和 pull request 与项目直接关联；信息会自动同步，且从项目修改 issue 或 pull request 的信息会反映回工作项。
- 页面说明内置 workflow 可以在项目项新增或变化时自动设置字段、归档或从仓库自动加入符合条件的项；也可以使用 GraphQL API 和 GitHub Actions。

**可用于哪一课**

- 第 3 课：把 issue、pull request、自定义字段和视图作为已定义工作结构的载体。
- 第 4 课和第 6 课：比较 roadmap、board、表格、字段和自动化是否符合团队已有 GitHub 工作方式。

**不能从本来源推断**

- “不强制方法论”不等于项目已经有清晰的方法、范围或治理。
- Project 的自定义字段不自动构成 PMI WBS、风险登记册、估算标准或验收模型。
- issue/PR 与 Project 的同步不证明代码质量、交付价值或项目成功。
- 页面没有提供 GitHub Projects 的市场排名、永久免费承诺或跨工具迁移成本。

### GITHUB-2：Customizing the roadmap layout

- 发布者：GitHub Docs。
- URL：<https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout>
- 访问日期：`2026-09-02`。

**资料实际支持**

- roadmap layout 将 Project 项目项放在可配置时间范围的时间线上，并可以通过拖动影响 start date、target date 或选定 iteration。
- roadmap 使用自定义 date 和 iteration 字段定位 issue、pull request 和 draft issue。
- 可以用垂直标记突出 iteration、项目项日期和与项目项关联的 milestone。
- 官方页面提供 Month、Quarter 和 Year 三种缩放选项，并允许选择 Start date 和 Target date 字段。

**可用于哪一课**

- 第 4 课：练习用日期字段和 milestone 标记构造第一版路线图。
- 第 6 课：检查团队是否希望把规划、issue、pull request 和代码上下文放在同一生态中。

**不能从本来源推断**

- roadmap 的拖动和标记不等于自动关键路径、资源容量或风险分析。
- GitHub 的 milestone 标记不自动等于 PMI milestone 的完成定义或发布批准。
- 页面没有说明 roadmap 会自动识别所有依赖或自动为依赖项重排日期。

### GITHUB-3：Creating issue dependencies

- 发布者：GitHub Docs。
- URL：<https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies>
- 访问日期：`2026-09-02`。

**资料实际支持**

- GitHub issue dependencies 用来定义一个 issue 被其他工作阻塞，或它正在阻塞其他工作。
- 可以在 issue 的 Relationships 中选择 `Mark as blocked by` 或 `Mark as blocking`；被阻塞的 issue 会在 project board 或仓库 Issues 页面显示 Blocked 图标。
- 官方页面还说明 GitHub CLI 可以用 `--blocked-by` 和 `--blocking` 创建、编辑和查询依赖关系。

**可用于哪一课**

- 第 4 课：用明确的 blocked-by/blocking 语句写依赖关系，并观察工具中的阻塞信号。
- 第 6 课：如果团队的基本工作项就是 GitHub issue，评估是否需要额外的项目依赖产品。

**不能从本来源推断**

- 这是 issue 级关系，不能据此声称 GitHub Projects 提供完整的项目级依赖网络、关键路径或自动排程。
- Blocked 图标表达关系，不证明阻塞原因已解决、风险已量化或完成质量已验证。
- 页面没有定义跨仓库、跨组织、日期自动平移或资源冲突的处理方式。

### GITHUB-4：About parent issue and sub-issue progress fields

- 发布者：GitHub Docs。
- URL：<https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-parent-issue-and-sub-issue-progress-fields>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Projects 可以启用 `Parent issue` 和 `Sub-issue progress` 字段来显示 issue 的父项关系和子 issue 完成进度。
- Parent issue 字段可以用于分组和过滤，从而按已有 sub-issue 层级展示工作分解。
- Sub-issue progress 字段可以显示已完成的子 issue 数量。

**可用于哪一课**

- 第 3 课：示范父项/子项如何表达一个工作分解的层级。
- 第 4 课和第 6 课：比较层级进度字段与依赖关系、日期和验收标准的区别。

**不能从本来源推断**

- parent/sub-issue 层级不自动满足 PMI 对交付物导向 WBS、工作包或 100% 覆盖的要求。
- “已完成子 issue 数量”不等于交付物质量、价值或项目总体完成度。
- 页面没有说明子 issue 是否可以替代复杂项目的完整范围、时间、资源和风险计划。

## Notion 官方资料：文档/通用工作区候选

### NOTION-1：Getting started with projects and tasks

- 发布者：Notion Help Center（Notion Labs, Inc.）。
- URL：<https://www.notion.com/help/guides/getting-started-with-projects-and-tasks>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Notion 把项目和任务管理放在文档、笔记和公司知识旁边；官方 Projects & Tasks 模板使用两个相互关联的数据库。
- 页面说明 project 是 task 的父项，一个 project 可以有多个 task，一个 task 应只关联一个 project；project 可有 status、people、related tasks 和完成百分比属性，task 可有 assignee、due date 和 status。
- 项目完成进度可以按已完成相关任务的比例显示；页面把这作为数据库的 completion 属性计算方式。
- 官方模板提供 board、table、timeline 等多种数据库视图；timeline 可按项目的开始和结束日期观察承诺重叠和团队容量。
- 页面也说明可使用 Projects, tasks & sprints 模板，把 task 关联到 time-boxed sprint。

**可用于哪一课**

- 第 2 课：把项目描述、任务、负责人、日期和状态放到同一工作区语境中。
- 第 3 课：比较 project/task 父子模型与课程的交付物树。
- 第 4 课和第 6 课：观察不同数据库视图如何服务于项目概览、任务列表和时间线。

**不能从本来源推断**

- 官方模板的父子关系不等于 PMI WBS，也不说明所有任务必须只属于一个项目。
- “完成任务比例”不等于交付物验收、质量完成或业务价值完成。
- 模板和视图不证明 Notion 有完整关键路径、资源平衡、风险登记或适合任何团队规模。

### NOTION-2：Sub-items & dependencies

- 发布者：Notion Help Center（Notion Labs, Inc.）。
- URL：<https://www.notion.com/help/tasks-and-dependencies>
- 访问日期：`2026-09-02`。

**资料实际支持**

- sub-item 用来把任务分成更小、彼此区分的工作，可以进行范围说明、分配和跟踪，并可在数据库视图中显示。
- dependency 可以把 task 以线性关系连接起来，用来向团队表达相关任务。
- Notion 提供三种依赖日期设置：仅在日期重叠时平移、平移并保持项目间时间间隔、或不自动平移；还可设置是否避开周末。

**可用于哪一课**

- 第 3 课：用 sub-item 示范把过大的工作项拆成更小的可执行部分。
- 第 4 课：观察任务级依赖和日期联动，练习验证平移后是否仍符合实际计划。

**不能从本来源推断**

- sub-item 不是自动生成的 WBS，dependency 也不是关键路径分析。
- 自动日期平移是产品行为，不证明原始日期、任务持续时间或依赖逻辑正确。
- 页面没有给出风险概率、资源容量、跨项目依赖或客户验收能力。

### NOTION-3：Timeline view databases in Notion

- 发布者：Notion Help Center（Notion Labs, Inc.）。
- URL：<https://www.notion.com/help/timelines>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Notion timeline 是数据库的一种视图，用来按时间显示项目进展；要显示内容，数据库至少需要包含一个有日期范围的 date property。
- 时间尺度可以从小时到年份；可以调节项目长度、显示表格、显示属性和按不同日期属性绘制。
- timeline 可以与同一数据库的其他视图共存，用户可以在 timeline 旁边查看项目表格和属性。

**可用于哪一课**

- 第 4 课：把明确的开始/结束日期或日期范围映射到路线图。
- 第 6 课：评估文档型工作区是否足以承载团队需要的时间线和项目上下文。

**不能从本来源推断**

- timeline 是可视化，不是自动排程、关键路径、容量规划或风险预测引擎。
- 没有日期范围的项目不会被绘制，不能把空白视图理解为没有工作或项目不重要。
- 页面没有定义独立的 milestone、版本发布或代码集成语义。

### NOTION-4：Connect projects and docs to get more done, faster

- 发布者：Notion Help Center（Notion Labs, Inc.）。
- URL：<https://www.notion.com/help/guides/accomplish-more-with-connected-project-management>
- 访问日期：`2026-09-02`。

**资料实际支持**

- Notion 的 Projects & Tasks 数据库可用 board、timeline 等视图；可以用 `Blocking` 属性标记一个项目必须在另一个项目开始前完成。
- project 和 task 可通过 Relation 关联；可以把项目与会议记录、需求文档、PRD 或 RFC 数据库关联。
- 官方指南说明可为 task 增加 Estimates 属性，使用 T 恤尺码、点数或团队自定义评分来描述工作量。
- Notion 提供 repeating templates、buttons、database automations、嵌入内容和 synced databases；指南举例说明可把 Jira 或 GitHub 的工作接入页面。

**可用于哪一课**

- 第 2 课：比较文档、项目上下文和任务记录是否需要在同一工作区关联。
- 第 4 课和第 5 课：观察阻塞属性、估算属性和相关文档如何补充路线图与风险讨论。
- 第 6 课：把“文档上下文优先、结构可自定义、需要自动化”作为条件性适配场景。

**不能从本来源推断**

- T 恤尺码、点数和自定义评分没有统一的跨团队含义，也不能自动转为时长或成本。
- Relation、Blocking 或 synced database 不证明数据同步完整、实时或适合所有权限边界。
- 指南中的模板、自动化和 AI/集成功能不等于完整的项目治理、质量验证或风险控制。

## 已核验的工具能力快照

下表只列“本次一手资料明确支持”的能力。空白或限制项不是对产品全部功能的断言，而是本次选定来源没有确认的内容。

| 能力维度 | Jira | Linear | GitHub Projects | Notion |
| --- | --- | --- | --- | --- |
| 工作项与工作流 | board 卡片、状态列、workflow 的 statuses/transitions；JIRA-1、JIRA-2 | issue 是基础工作单元，team 拥有 workflow；project 组织 issues；LINEAR-1、LINEAR-2 | issue、pull request、draft issue；自定义字段和自动化；GITHUB-1 | project/task 相关数据库、status、assignee、due date、sub-item；NOTION-1、NOTION-2 |
| 任务层级 | epic 父项和子工作项在 timeline 中嵌套；JIRA-3 | project、issue、milestone 的产品层级；LINEAR-1、LINEAR-2 | parent issue/sub-issue 字段和子项完成计数；GITHUB-4 | project/task 父子关系和 sub-item；NOTION-1、NOTION-2 |
| 看板、列表、时间线 | board；Gantt timeline；版本和 Sprint 可显示；JIRA-1、JIRA-3、JIRA-7 | project list、board、timeline；LINEAR-2 | table、board、roadmap；GITHUB-1、GITHUB-2 | table、board、timeline 等数据库视图；NOTION-1、NOTION-3 |
| 依赖 | timeline 的 `Blocks` work item link；单一 space，需管理员启用；JIRA-4 | project 级 blocked/blocking，当前确认的关系为 end-to-start；LINEAR-3 | issue 级 blocked-by/blocking，board 显示 Blocked 图标；GITHUB-3 | task dependency，可选择日期自动平移策略；NOTION-2 |
| 里程碑、版本或路线图 | version 是一起发布的功能/修复集合；timeline 可显示 releases；不是 PMI milestone 的直接同义词；JIRA-3、JIRA-7 | project milestones 和 timeline；LINEAR-1、LINEAR-2、LINEAR-3 | roadmap 用 date/iteration 字段定位项目项，可显示 milestone 标记；GITHUB-2 | 本次来源确认了 timeline 和日期属性，未确认独立 milestone 对象；NOTION-3 |
| 估算 | story points 或 time；可用团队 Sprint 平均完成量推断日期；JIRA-5、JIRA-6 | team 级 estimates，多种尺度；用于 cycle/project effort 统计；LINEAR-4 | 可用 number custom field 记录复杂度示例，但本次来源未确认统一估算语义；GITHUB-1 | 可添加 Estimates 属性，评分方式可自定义；NOTION-1、NOTION-4 |
| 文档、讨论、代码与自动化 | Confluence 页面与 work item 关联；开发工具可带回分支、commit、PR、构建和部署信息；可用 workflow 响应开发事件；JIRA-8、JIRA-9 | project documents、updates、Slack；GitHub PR/commit 关联与 issue 同步；LINEAR-2、LINEAR-5、LINEAR-6 | issue/PR 与项目双向关联；built-in workflows、GraphQL API、GitHub Actions；GITHUB-1 | docs、notes、wikis、relations、embeds、synced databases、templates、buttons、automations；NOTION-1、NOTION-4 |
| 状态汇报 | board/timeline 状态和开发信息已确认；本次未以专门 status-update 页面确认统一健康报告模型；JIRA-1、JIRA-3、JIRA-8 | project/initiative updates，`On track`、`At risk`、`Off track`，可发 Slack；LINEAR-5 | status updates、start/target dates、Markdown 消息；GITHUB-1 | status、rollup、完成百分比和自定义视图；NOTION-1、NOTION-4 |
| 权限、团队规模、迁移成本、价格 | 本次未系统核验 | 本次未系统核验 | 本次未系统核验 | 本次未系统核验 |

## 基于能力的条件性适配场景

这些是用于第 6 课的教学假设，不是厂商背书、独立测评或排名。

- Jira：当团队需要明确的工作项 workflow、board、估算、单空间 timeline 依赖、版本发布，并且已有 Confluence 或代码工具关联时，Jira 的已核验能力可以覆盖较多计划承载需求；需要先核对空间类型、管理员配置和跨空间依赖。
- Linear：当团队以 issue 为日常工作单元，需要 project、milestone、估算、project timeline、end-to-start project dependency、健康更新，并希望关联 GitHub/Slack 时，Linear 的对象模型和集成文档提供了直接候选；需要确认团队是否接受单 issue 单 project 关联及依赖关系限制。
- GitHub Projects：当工作已经主要存在于 GitHub issues 和 pull requests，团队希望计划、roadmap、自定义字段、自动化与代码上下文相邻时，Projects 的已核验能力较合适；如果需要复杂项目级依赖或传统 WBS，不能只根据 Projects 的父子字段假设已经满足。
- Notion：当团队优先需要项目数据与 brief、会议记录、需求文档、知识库和自定义数据库视图放在同一工作区，且能接受自行设计字段与治理时，Notion 的文档/数据库/任务能力可作为候选；需要另行验证规模、权限、迁移、审计和工程集成要求。

## 尚未能由一手资料确认的内容

- 没有一手资料支持 Jira、Linear、GitHub Projects 或 Notion 的永久流行度排名、市场份额排名或“当前最常用”排序；本研究因此不提供排名。
- 没有在本次来源集中系统确认各工具截至 `2026-09-02` 的完整价格、免费层人数/字段/自动化限制、不同地区价格或计划变更；课程不应把这些写成稳定事实。
- 没有用这些来源确认各工具的完整权限矩阵、数据保留、数据驻留、审计、服务等级、团队规模上限或从另一工具迁移的实际成本。
- 没有用厂商文档确认任何工具完整实现 PMI WBS、范围基线、风险登记册、假设日志、关键路径、资源平衡或正式客户验收。
- 没有由 Agile Manifesto 或 Scrum Guide 确认所有软件项目应采用 Agile 或 Scrum；它们也不能替代项目背景、团队约束和利益相关者判断。
- 没有由这些来源确认课程时长、回忆练习、本地存储、即时反馈或学习记录会改善学习效果；这些属于课程设计和验证问题，不应伪装成项目管理标准事实。
- 没有独立基准资料确认某个工具相较其他工具的生产率、交付成功率、学习成本或迁移后收益。

## 研究结论

一手资料共同支持的最小教学主线是：先定义临时且独特的项目结果和范围，再用交付物导向的分解形成工作包，随后显式记录依赖、里程碑、估算、假设和风险，最后根据团队工作方式选择承载这些信息的工具。工具文档能证明“产品提供了什么”，不能单独证明“团队应该如何管理项目”或“哪个工具最好”。
