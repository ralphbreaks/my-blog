# 我的个人博客

一个使用 Next.js 构建的简洁个人博客，支持 Markdown 写作。

## 技术栈

- **Next.js 14** - React 框架
- **TypeScript** - 类型安全
- **Markdown** - 文章格式
- **CSS** - 样式

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看效果。

### 3. 写新文章

在 `posts` 目录下创建新的 `.md` 文件：

```markdown
---
title: "文章标题"
date: "2025-01-15"
excerpt: "文章摘要"
---

# 文章内容

这里是你的文章内容...
```

保存后刷新页面即可看到新文章。

## 项目结构

```
my-blog/
├── app/                    # Next.js App Router
│   ├── blog/              # 博客页面
│   ├── layout.tsx         # 全局布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── lib/                   # 工具函数
│   └── posts.ts           # 读取 Markdown 文件
├── posts/                 # Markdown 博客文章
│   ├── hello-world.md
│   ├── learn-nextjs.md
│   └── markdown-guide.md
├── package.json
└── next.config.js
```

## 部署到 Vercel（推荐）

### 方法一：通过 Vercel 网站部署（最简单）

1. **上传代码到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

2. **在 Vercel 部署**
   - 访问 [vercel.com](https://vercel.com)
   - 用 GitHub 账号登录
   - 点击 "New Project"
   - 导入你的 GitHub 仓库
   - 点击 "Deploy"

3. **完成！**
   - Vercel 会自动检测这是 Next.js 项目
   - 部署完成后你会获得一个免费域名（如：your-blog.vercel.app）
   - 每次 git push 都会自动重新部署

### 方法二：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录并部署
vercel
```

## 绑定自定义域名

1. 在域名提供商（如阿里云、腾讯云）购买域名
2. 在 Vercel 项目设置中添加域名
3. 按照提示配置 DNS 记录
4. 等待 DNS 生效（通常 10-60 分钟）

## 常用命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run start    # 运行生产版本
npm run lint     # 代码检查
```

## 自定义博客

### 修改博客标题和描述

编辑 `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: '你的博客名称',
  description: '你的博客描述',
};
```

### 修改配色

编辑 `app/globals.css` 中的颜色值。

### 添加更多功能

- 添加标签系统
- 添加搜索功能
- 添加评论系统（如 Giscus）
- 添加 RSS 订阅

## 学习资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Markdown 语法指南](https://www.markdownguide.org/)
- [Vercel 部署文档](https://vercel.com/docs)

## License

MIT
