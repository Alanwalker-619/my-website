## Context

站点部署于 GitHub Pages，base path 为 `/my-website/`。当前 `index.html` 仅有 Vite 默认的空 title，无 description，无 OG 标签，无 robots.txt。搜索引擎爬取时无有效元数据可索引。

## Goals / Non-Goals

**Goals:**
- 在 `index.html` 设置有意义的 `<title>` 和 `<meta name="description">`
- 添加 Open Graph 基础标签（`og:title`、`og:description`、`og:type`、`og:url`）
- 新增 `public/robots.txt`，声明允许所有爬虫索引（`User-agent: * / Allow: /`）
- 审查现有组件的语义 HTML，确认 `<nav>`、`<section>`、`<main>` 正确使用

**Non-Goals:**
- sitemap.xml、JSON-LD、hreflang、GA/GTM

## Decisions

### 1. meta 标签直接写入 `index.html`

Vite 构建的 SPA 使用静态 `index.html`。title 和 description 在构建时内联，无需运行时 document.title 操作，SEO 爬虫可直接读取。

> 备选：`react-helmet` / `@vite-plugin-html` — 引入额外依赖，对单页个人站无必要。

### 2. canonical URL 指向 GitHub Pages 完整路径

`<link rel="canonical" href="https://username.github.io/my-website/">` 避免爬虫将根路径与 base path 路径视为重复内容。

### 3. robots.txt 放在 `public/` 目录

Vite 构建时将 `public/` 内容原样复制到 `dist/`，`robots.txt` 会出现在 `dist/robots.txt`，满足 GitHub Pages 部署需求。

### 4. 语义 HTML 审查策略：逐组件检查

按组件逐一检查：
- `App.tsx` 根容器是否有 `<main>` 包裹内容区
- `Navbar.tsx` 使用 `<nav>` ✓（已实现）
- 各 section 组件是否带有有意义的 `aria-label` 或 heading 层级

## Risks / Trade-offs

- **[风险] GitHub Pages 用户名未知** → canonical URL 中 username 使用占位符，部署前需替换
- **[Trade-off] SPA 的 SEO 天然局限** → JS 渲染内容爬虫可能无法完整索引；当前规模的个人站可接受，后续可考虑 SSG
