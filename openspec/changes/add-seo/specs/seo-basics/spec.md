## ADDED Requirements

### Requirement: HTML 页面 Meta 标签

`index.html` SHALL 包含有意义的 `<title>`、`<meta name="description">` 标签，内容描述站点主题与站主身份。

#### Scenario: title 和 description 正确设置

- **GIVEN** 浏览器或爬虫请求站点首页
- **WHEN** 解析 `index.html` 的 `<head>` 部分
- **THEN** `<title>` 非空且包含站主姓名，`<meta name="description">` 非空且描述站点主题（长度 50–160 字符）

#### Scenario: 空 title 不存在（边界场景）

- **GIVEN** 构建产物 `dist/index.html`
- **WHEN** 检查 `<title>` 标签内容
- **THEN** 内容不为 "Vite + React + TS" 等默认占位值

---

### Requirement: Open Graph 基础标签

`index.html` SHALL 包含 `og:title`、`og:description`、`og:type`、`og:url` 四个 Open Graph meta 标签，支持社交平台链接预览。

#### Scenario: OG 标签完整存在

- **GIVEN** 解析 `index.html` 的 `<head>`
- **WHEN** 检查 Open Graph meta 标签
- **THEN** 存在 `og:title`、`og:description`、`og:type`（值为 `website`）、`og:url` 四个标签，且值非空

#### Scenario: og:url 包含正确 base path（边界场景）

- **GIVEN** 站点部署于 GitHub Pages `/my-website/` 路径
- **WHEN** 检查 `og:url` 内容
- **THEN** URL 包含 `/my-website/` 路径段，不指向根域名

---

### Requirement: robots.txt 允许爬虫索引

`public/robots.txt` SHALL 存在，内容声明允许所有爬虫访问全站（`User-agent: * / Allow: /`）。

#### Scenario: robots.txt 可访问且内容正确

- **GIVEN** 站点部署完成
- **WHEN** 爬虫请求 `/robots.txt`
- **THEN** 响应状态 200，内容包含 `User-agent: *` 和 `Allow: /`

#### Scenario: robots.txt 不阻止 Google 爬虫（安全边界场景）

- **GIVEN** robots.txt 文件存在
- **WHEN** 检查文件内容
- **THEN** 不存在 `Disallow: /` 全站禁止规则，不存在针对 Googlebot 的屏蔽规则

---

### Requirement: 语义 HTML 合规

站点主要 HTML 结构 SHALL 使用正确的语义元素：`<nav>` 用于导航、`<main>` 包裹主内容区、`<section>` 用于内容分区。

#### Scenario: 导航使用 nav 元素

- **GIVEN** 页面渲染完成
- **WHEN** 检查导航栏 DOM 结构
- **THEN** Navbar 根元素为 `<nav>`（已实现）

#### Scenario: 主内容区包裹在 main 元素中（边界场景）

- **GIVEN** 页面渲染完成
- **WHEN** 检查 App 根容器 DOM 结构
- **THEN** Hero、ProjectSection、AboutSection、Contact 等内容区被包裹在单一 `<main>` 元素内
