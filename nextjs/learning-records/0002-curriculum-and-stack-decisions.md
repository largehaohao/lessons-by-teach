# 课程设计与 2026 技术选型已确定

为"上线全栈应用"使命生成完整课程（0001–0010），并基于 2026-09 调研锁定技术选型：Next.js 16 App Router + Server Components；Prisma + SQLite（本地）→ Postgres（生产）；Server Actions 做数据写入；认证用 Auth.js v5（`next-auth@beta`）。

非平凡事实（影响后续教学正确性）：
- Next.js 16 将 `middleware.ts` 改名 `proxy.ts`（函数名 `middleware`→`proxy`，默认 Node 运行时），且官方明确 proxy 是路由层、**非安全边界**，授权必须在数据层——课程 07/08 按此设计。
- Auth.js v5 已并入 Better Auth（接班人），v5 仍是当前主流标准，资料最多。
- `params`/`searchParams` 在 Next 15+ 是 Promise 必须 await；写操作后必须 `revalidatePath` 才能刷新页面。
- Prisma 8 已进入 RC（经典 schema.prisma 工作流仍为主流教程写法），生产迁移用 `migrate deploy` 而非 `migrate dev`。

Implications: 后续会话按课程推进，用户做完某课即以该课 quiz 与动手成果为证据；若用户提到"老教程写法"（params 不带 await、middleware.ts、getServerSession），按本记录纠正。教学示例应用为"笔记应用"（User↔Note 关系，适合演示 CRUD、认证、授权、部署全链路）。