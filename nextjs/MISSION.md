# Mission: 用 Next.js 上线一个全栈 Web 应用

## Why

用户要把一个**真实的全栈 Web 应用**上线。包含登录认证、数据库、CRUD 和业务逻辑，不是纯展示站。学会 Next.js（App Router + Server Components）是达成这个目标的技术路径。

## Success looks like

- 能独立用 `create-next-app` 搭建项目并理解 `app/` 目录结构
- 能区分 Server Components 与 Client Components，知道什么时候用哪个
- 能用动态路由 + 数据库读取渲染数据页面
- 能用 Server Actions 处理表单/数据写入（无需单独写 API 路由）
- 能接入认证（如 Auth.js / NextAuth）保护页面
- 最终有一个部署上线的真实应用（如 Vercel）

## Constraints

- 每周只能投入几小时，采用"边做边学"节奏，一节课一个可完成的小目标
- 已有 Vue/Angular 前端经验，JS/TS 基础扎实，**React 是全新的**——需要先打通 React 心智模型，但不要从头教编程
- 学习过程中使用中文交流，技术术语保留英文
- 使用最新稳定版 Next.js（16.x，App Router），不学已维护模式的 Pages Router

## Out of scope

- 不学 Pages Router（除非迁移存量代码时才提）
- 不学 CSS 框架选型细节（Tailwind 跟随默认，不深入）
- 不深入 React 生态其他库（Redux 等状态管理不涉及，Server Components 优先）
- 不做多语言(i18n)、复杂微前端等进阶方向，等核心目标达成后再议
