## 1. 设置 HTML Meta 标签

- [ ] 1.1 在 `index.html` 的 `<head>` 中设置 `<title>Charles · 赋范空间</title>`
- [ ] 1.2 在 `index.html` 中添加 `<meta name="description" content="...">`（50–160 字符，描述个人品牌与专业方向）
- [ ] 1.3 在 `index.html` 中添加 `<link rel="canonical" href="https://[username].github.io/my-website/">`

## 2. 添加 Open Graph 标签

- [ ] 2.1 在 `index.html` 中添加 `<meta property="og:title" content="Charles · 赋范空间">`
- [ ] 2.2 在 `index.html` 中添加 `<meta property="og:description" content="...">`（与 meta description 一致）
- [ ] 2.3 在 `index.html` 中添加 `<meta property="og:type" content="website">`
- [ ] 2.4 在 `index.html` 中添加 `<meta property="og:url" content="https://[username].github.io/my-website/">`

## 3. 添加 robots.txt

- [ ] 3.1 新建 `public/robots.txt`，内容：`User-agent: *`、`Allow: /`

## 4. 语义 HTML 审查与修正

- [ ] 4.1 审查 `src/App.tsx`：将 Hero、ProjectSection、AboutSection、Contact 等内容区包裹在 `<main>` 元素内
- [ ] 4.2 确认 `Navbar.tsx` 根元素已为 `<nav>`（已实现，验证即可）
- [ ] 4.3 确认各 section 组件根元素均为 `<section>` 且带有 `id` 锚点（验证即可）

## 5. 验证

- [ ] 5.1 构建产物（`npm run build`），检查 `dist/index.html` 中 title 和 meta 标签正确
- [ ] 5.2 确认 `dist/robots.txt` 存在且内容正确
- [ ] 5.3 使用浏览器开发者工具检查页面 `<head>`，确认所有 meta 标签渲染正确
