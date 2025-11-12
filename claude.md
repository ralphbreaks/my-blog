# 个人博客搭建过程记录

## 项目背景

**需求：** 搭建一个简单的个人博客作为 AI coding 练手项目

**用户情况：**
- 完全小白，希望从简单操作的角度出发
- 想做静态站点，功能简单
- 主要用于练手，跑通整个流程
- 不需要用户登录等复杂后端功能

## 技术方案选择

### 为什么选择 Next.js + Vercel？

经过分析，为小白推荐了最简单的方案：

**技术栈：**
- **Next.js 14** - React 框架，支持静态网站生成
- **TypeScript** - 类型安全（但对小白来说也容易上手）
- **Markdown** - 简洁的写作格式
- **Vercel** - 免费托管平台

**优势：**
1. ✅ **不需要买服务器**（Vercel 免费托管）
2. ✅ **不需要配置服务器**（一键部署）
3. ✅ **免费 SSL 证书**（自动配置 HTTPS）
4. ✅ **自动部署**（Git push 就更新网站）
5. ✅ **可以先用免费域名**，之后再绑定自己买的域名

### 其他方案对比

**方案 A - 静态网站生成器（推荐）：**
- 框架：Next.js、Hugo、Gatsby、Astro
- 托管：Vercel、Netlify、GitHub Pages（免费）
- 优点：成本低、速度快、维护简单

**方案 B - 全栈应用（不推荐小白）：**
- 前端：React/Vue + 框架
- 后端：Node.js/Python
- 数据库：PostgreSQL/MySQL
- 优点：功能完整但复杂

## 项目搭建过程

### 环境检查

```bash
node --version
# v22.14.0 ✅
```

### 创建的文件结构

```
build_my_own_website/
├── app/                          # Next.js App Router
│   ├── blog/                     # 博客页面目录
│   │   ├── page.tsx             # 博客列表页
│   │   └── [slug]/              # 动态路由
│   │       └── page.tsx         # 单篇文章页
│   ├── layout.tsx                # 全局布局（导航栏、页脚）
│   ├── page.tsx                  # 首页
│   └── globals.css               # 全局样式
├── lib/                          # 工具函数
│   └── posts.ts                  # Markdown 文件处理逻辑
├── posts/                        # Markdown 博客文章
│   ├── hello-world.md            # 示例：第一篇博客
│   ├── learn-nextjs.md           # 示例：Next.js 学习笔记
│   └── markdown-guide.md         # 示例：Markdown 语法指南
├── package.json                  # 项目配置和依赖
├── next.config.js                # Next.js 配置
├── tsconfig.json                 # TypeScript 配置
├── .gitignore                    # Git 忽略文件
└── README.md                     # 项目说明文档
```

### 核心依赖

```json
{
  "dependencies": {
    "next": "^14.2.0",          // Next.js 框架
    "react": "^18.3.0",         // React 库
    "react-dom": "^18.3.0",     // React DOM
    "gray-matter": "^4.0.3",    // 解析 Markdown Front Matter
    "marked": "^12.0.0"         // Markdown 转 HTML
  }
}
```

### 关键功能实现

#### 1. Markdown 文章处理（lib/posts.ts）

```typescript
// 核心功能：
- getAllPosts() - 获取所有博客文章并按日期排序
- getPostBySlug() - 根据文章标识获取单篇文章
- 使用 gray-matter 解析 Front Matter（标题、日期、摘要）
- 使用 marked 将 Markdown 转换为 HTML
```

#### 2. 页面结构

**首页（app/page.tsx）：**
- Hero 区域：欢迎标语
- 最新文章：显示最近 3 篇文章
- 卡片式布局，hover 效果

**博客列表页（app/blog/page.tsx）：**
- 显示所有文章
- 按日期排序

**文章详情页（app/blog/[slug]/page.tsx）：**
- 动态路由，根据文章 slug 显示内容
- 返回按钮
- Markdown 内容渲染为 HTML

#### 3. 样式设计（globals.css）

特点：
- 响应式设计（支持手机、平板、电脑）
- 渐变色 Hero 区域
- 卡片式文章展示
- Hover 动画效果
- 代码高亮样式
- 引用块、列表等 Markdown 元素样式

## 完整操作步骤

### 第 1 步：安装依赖

```bash
npm install
```

结果：成功安装 347 个包

### 第 2 步：启动开发服务器

```bash
npm run dev
```

然后访问：http://localhost:3000

### 第 3 步：写新文章

在 `posts/` 目录下创建 `.md` 文件：

```markdown
---
title: "文章标题"
date: "2025-01-15"
excerpt: "文章摘要"
---

# 正文标题

文章内容...
```

保存后刷新页面即可看到。

### 第 4 步：上传到 GitHub

```bash
git init
git add .
git commit -m "Initial commit: My blog"
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

### 第 5 步：部署到 Vercel

1. 访问 https://vercel.com
2. 用 GitHub 账号登录
3. 点击 "New Project"
4. 导入你的 GitHub 仓库
5. 点击 "Deploy"

**完成！** 你会获得免费域名，例如：`your-blog.vercel.app`

## Markdown 文章格式说明

### Front Matter（文章元数据）

必须在文章开头添加：

```yaml
---
title: "文章标题"         # 必填：文章标题
date: "2025-01-15"       # 必填：发布日期（格式：YYYY-MM-DD）
excerpt: "文章摘要"       # 必填：显示在列表页的摘要
---
```

### 正文格式

支持完整的 Markdown 语法：

```markdown
# 一级标题
## 二级标题
### 三级标题

**粗体** *斜体* ~~删除线~~

- 无序列表
1. 有序列表

[链接文字](URL)

> 引用块

​```javascript
代码块
​```

`行内代码`
```

## 自定义博客

### 修改博客名称和描述

编辑 `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: '你的博客名称',
  description: '你的博客描述',
};
```

同时修改导航栏标题：

```tsx
<Link href="/" className="logo">
  你的博客名称
</Link>
```

### 修改配色

编辑 `app/globals.css`：

```css
/* Hero 区域渐变色 */
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* 主题色（链接、按钮等） */
.logo, .nav-links a:hover, .read-more {
  color: #0070f3;  /* 修改为你喜欢的颜色 */
}
```

### 常用配色推荐

```css
/* 科技蓝 */
#0070f3

/* 优雅紫 */
#667eea

/* 清新绿 */
#10b981

/* 温暖橙 */
#f59e0b
```

## 绑定自定义域名

### 第 1 步：购买域名

推荐平台：
- 阿里云（万网）
- 腾讯云
- GoDaddy
- Namecheap

### 第 2 步：在 Vercel 添加域名

1. 进入 Vercel 项目设置
2. 点击 "Domains"
3. 输入你的域名（如 myblog.com）
4. Vercel 会提供 DNS 配置信息

### 第 3 步：配置 DNS

在域名提供商的控制台添加记录：

**方式一：使用 A 记录**
```
类型: A
主机: @
值: 76.76.21.21
```

**方式二：使用 CNAME 记录**
```
类型: CNAME
主机: www
值: cname.vercel-dns.com
```

### 第 4 步：等待生效

通常需要 10-60 分钟，DNS 生效后：
- Vercel 会自动配置 SSL 证书
- 你的网站就可以通过自定义域名访问了

## 后续扩展计划

### 可以添加的功能

1. **标签系统**
   - 在 Front Matter 添加 tags 字段
   - 创建标签页面和筛选功能

2. **搜索功能**
   - 使用 Algolia 或本地搜索
   - 添加搜索框

3. **评论系统**
   - Giscus（基于 GitHub Discussions）
   - Utterances（基于 GitHub Issues）

4. **RSS 订阅**
   - 生成 RSS feed
   - 方便读者订阅

5. **Analytics 分析**
   - Google Analytics
   - Vercel Analytics
   - Umami（开源）

6. **SEO 优化**
   - 添加 sitemap.xml
   - 优化 meta 标签
   - 添加 Open Graph 标签

## 常见问题 FAQ

### Q1: npm install 时出现警告怎么办？

A: 看到 `deprecated` 警告是正常的，这些是依赖包的兼容性警告，不影响使用。只要没有 ERROR 就可以。

### Q2: 本地运行正常，部署后出错？

A: 检查以下几点：
1. 确保所有文件都已提交到 Git
2. 检查 Vercel 部署日志
3. 确保 `posts` 目录存在且有文章

### Q3: 如何修改文章排序？

A: 编辑 `lib/posts.ts` 中的排序逻辑：

```typescript
// 按日期倒序（最新在前）
return allPosts.sort((a, b) => (a.date < b.date ? 1 : -1));

// 按日期正序（最早在前）
return allPosts.sort((a, b) => (a.date > b.date ? 1 : -1));
```

### Q4: 文章图片如何处理？

A: 三种方式：
1. 使用外部图床（如 Imgur）
2. 放在 `public/images` 目录，引用：`![](/images/photo.jpg)`
3. 使用 CDN 服务

### Q5: 可以使用其他框架吗？

A: 可以，但 Next.js 是最适合小白的：
- Hugo（更简单但功能少）
- Gatsby（类似但配置复杂）
- Astro（新框架，生态较小）

### Q6: Vercel 免费版有限制吗？

A: 免费版完全够用：
- 无限网站
- 100GB 带宽/月
- 自动 SSL
- 自动 CDN
- 唯一限制：商业项目需付费

## 学习资源

### 官方文档
- [Next.js 文档](https://nextjs.org/docs)
- [Next.js 中文文档](https://nextjs.org/zh-CN/docs)
- [Vercel 文档](https://vercel.com/docs)
- [Markdown 指南](https://www.markdownguide.org/)

### 推荐教程
- [Next.js 官方教程](https://nextjs.org/learn)
- YouTube: Fireship - Next.js in 100 Seconds
- YouTube: Web Dev Simplified - Next.js Tutorial

### 社区资源
- [Next.js GitHub](https://github.com/vercel/next.js)
- [Next.js Discord](https://discord.gg/nextjs)
- Stack Overflow

## 项目总结

### 完成的功能
- ✅ Next.js 项目搭建
- ✅ TypeScript 配置
- ✅ Markdown 文章系统
- ✅ 响应式布局
- ✅ 首页 + 博客列表 + 文章详情页
- ✅ 导航栏和页脚
- ✅ 3 篇示例文章
- ✅ 优雅的 UI 设计
- ✅ README 文档

### 项目特点
- 🚀 零配置部署
- 💰 完全免费
- 📱 移动端适配
- ⚡ 性能优秀
- 🎨 简洁美观
- 📝 Markdown 写作
- 🔒 自动 HTTPS

### 适用人群
- 编程初学者
- 想要个人博客的开发者
- 需要作品集的学生
- 想要练手项目的学习者

---

## 下一步行动

1. ✅ **已完成：** 安装依赖（npm install）
2. **待执行：** 运行开发服务器（npm run dev）
3. **待执行：** 查看本地效果
4. **待执行：** 尝试写一篇自己的文章
5. **待执行：** 上传到 GitHub
6. **待执行：** 部署到 Vercel

---

*文档创建时间：2025-01-12*
*技术支持：Claude Code*
*祝你搭建愉快！有问题随时问我。*
