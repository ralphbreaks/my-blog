---
title: "Next.js 学习笔记"
date: "2025-01-10"
excerpt: "记录学习 Next.js 框架的过程，包括路由、数据获取、静态生成等核心概念。"
---

# Next.js 学习笔记

最近开始学习 Next.js，这个框架真的很强大！

## 什么是 Next.js？

Next.js 是一个基于 React 的全栈框架，它提供了：

- **服务端渲染 (SSR)**
- **静态网站生成 (SSG)**
- **API 路由**
- **自动代码分割**
- **内置 CSS 支持**

## 为什么选择 Next.js？

作为初学者，我选择 Next.js 的原因：

1. **开箱即用** - 不需要复杂配置
2. **性能优秀** - 自动优化
3. **部署简单** - Vercel 一键部署
4. **生态丰富** - 大量教程和资源

## App Router vs Pages Router

Next.js 14 引入了新的 App Router，主要特点：

```javascript
// app/page.tsx
export default function Home() {
  return <h1>Hello World</h1>
}
```

相比旧的 Pages Router，App Router 支持：
- 服务端组件
- 流式渲染
- 更灵活的布局系统

## 学习资源

推荐的学习资源：

- [Next.js 官方文档](https://nextjs.org/docs)
- [Next.js 官方教程](https://nextjs.org/learn)
- 各类 YouTube 视频教程

继续加油学习！
