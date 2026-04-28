## Why

个人品牌站目前缺少全局导航入口，访客无法快速定位到站内各个 section（首页、项目、联系方式），影响浏览体验和页面可发现性。添加固定顶部导航栏，是提升留存率与专业感的第一优先级改进。

## What Changes

- **新增** 固定在页面顶部的导航栏组件 `Navbar`
- **新增** 左侧 logo 区域（显示个人名字或 logo 图片）
- **新增** 右侧导航链接：首页（Home）、项目（Projects）、联系我（Contact）
- **新增** 点击导航链接平滑滚动到对应 section
- **新增** 滚动时导航栏背景切换为毛玻璃模糊效果（backdrop-blur）
- **修改** `App.tsx`：挂载 `Navbar` 组件，并为各 section 添加对应 `id` 锚点

**Out-of-scope（严禁实现）：**
- 搜索功能
- 多级下拉菜单
- 用户登录 / 注册

## Capabilities

### New Capabilities

- `top-navigation`：固定顶部导航栏，包含 logo 区域、section 跳转链接、滚动激活的毛玻璃背景效果

### Modified Capabilities

（无：现有 spec 的行为要求不变，仅在 App 层新增组件挂载）

## Impact

- **新增文件**：`src/components/Navbar.tsx`
- **修改文件**：`src/App.tsx`（添加 `<Navbar />`，为 Hero / Projects / Contact section 补充 `id` 属性）
- **样式**：全部使用 Tailwind CSS v4，使用 `backdrop-blur`、`sticky`/`fixed` 定位、`dark:` 前缀支持暗色模式
- **无新增依赖**：平滑滚动通过原生 `scrollIntoView({ behavior: 'smooth' })` 实现，无需引入第三方库
- **性能**：Navbar 为轻量纯 UI 组件，不影响首屏 < 2 秒目标
