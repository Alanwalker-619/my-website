## Why

个人品牌站当前缺少基础 SEO 配置，页面无有意义的 title/description，部分 HTML 结构语义不清晰，且没有 robots.txt，导致搜索引擎无法有效索引该站点。完成 SEO 基础层，是个人品牌站获得搜索曝光的必要前提。

## What Changes

- **新增** `<title>` 与 `<meta name="description">` 标签（`index.html`）
- **新增** Open Graph 基础标签（`og:title`、`og:description`、`og:type`）
- **新增** `public/robots.txt`，允许 Google 爬虫索引全站
- **审查并修正** 现有 HTML 语义结构（确认 `<nav>`、`<section>`、`<main>` 等语义元素正确使用）

**Out-of-scope（严禁实现）：**
- sitemap.xml 自动生成
- 结构化数据（JSON-LD / Schema.org）
- 多语言 hreflang
- 性能分析工具集成（GA / GTM）

## Capabilities

### New Capabilities

- `seo-basics`：基础 SEO 配置，包含 HTML meta 标签、Open Graph、robots.txt 与语义 HTML 审查

### Modified Capabilities

（无：现有 spec 的行为要求不变，仅在 index.html / public 层新增配置）

## Impact

- **修改文件**：`index.html`（title、meta description、OG 标签）
- **新增文件**：`public/robots.txt`
- **审查文件**：`src/App.tsx`、`src/components/*.tsx`（语义 HTML 合规性）
- **无新增依赖**：全部使用原生 HTML meta 标签，无需第三方 SEO 库
- **部署注意**：GitHub Pages base path 为 `/my-website/`，canonical URL 需相应配置
