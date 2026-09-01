# Next.js 学习资源

## Knowledge

- [官方文档：Next.js Docs (App Router)](https://nextjs.org/docs/app)
  权威参考，随版本更新。用 `https://nextjs.org/docs/llms.txt` 可拿到全站文档索引。用场景：任何 API/约定的权威确认，以它为准。
- [官方免费课程：Learn Next.js](https://nextjs.org/learn)
  官方项目式入门课（从 0 到部署一个全栈仪表盘应用，含数据库/认证）。用场景：每节课的**首要阅读/观看来源**，与我们的动手练习互补。
- [React 官方文档](https://react.dev)
  React 心智模型（JSX、组件、hooks、渲染）的权威来源。用场景：补 React 基础时查它，别去看零散博客。
- [Next.js 官方博客（Release Notes）](https://nextjs.org/blog)
  版本发布、破坏性变更、安全公告。用场景：升级时、看到不认识的语法时确认版本行为（如 `params` 是 Promise、`middleware.ts`→`proxy.ts` 等 15/16 变更）。
- [Next.js 数据安全指南（Data Security）](https://nextjs.org/docs/app/guides/data-security)
  Server Components / Actions 的安全模型与最佳实践。用场景：授权、校验、密钥管理的权威参考。
- [Auth.js 官方文档（v5）](https://authjs.dev)
  认证配置的权威来源（安装、providers、适配器）。注意官方已并入 Better Auth（接班人），学 v5、迁移时看官方迁移指南。
- [Prisma 官方文档](https://www.prisma.io/docs)
  ORM 的权威参考，含 [Next.js 集成指南](https://www.prisma.io/docs/guides/frameworks/nextjs)。用场景：schema、迁移、种子数据的任何疑问。
- [Vercel 官方文档](https://vercel.com/docs)
  部署、环境变量、域名、构建配置。用场景：部署排错。
- [create-next-app 官方仓库示例](https://github.com/vercel/next.js/tree/canary/examples)
  官方维护的大量示例项目。用场景：某功能不知道怎么写时，先看官方示例。

## Wisdom (Communities)

- [r/nextjs (Reddit)](https://www.reddit.com/r/nextjs/)
  活跃度高、Vercel 团队常驻答疑。用场景：卡住时发帖、看他人踩坑。注意优先查官方文档再提问。
- [Next.js 官方 Discord](https://nextjs.org/discord)
  官方社区，频道按主题划分（server components、data fetching 等）。用场景：实时求助、跟着别人讨论加深理解。
- [Next.js tag on Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)
  历史问答沉淀多。用场景：搜具体报错信息。

## Gaps

- **中文母语的高质量全栈 Next.js 资源/社区**：目前首选仍是英文官方文档，后续值得找 1-2 个高口碑的中文资源（录播课/社区）降低理解成本，同时警惕以营销为主的低质内容。待补充。
- **Better Auth（Auth.js 的接班人）**：2026 年 Auth.js 官方并入 Better Auth，核心课程先用 v5（资料最全），完成后再评估迁移；届时需要一份高信任度的迁移教程。
- **进阶方向资料**（测试、i18n、Cache Components/"use cache"）：课程主线外的延伸，等用户提出兴趣再定向补充。