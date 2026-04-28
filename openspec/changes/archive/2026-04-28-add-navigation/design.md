## Context

个人品牌站目前由 `App.tsx` 统一编排各 section，已有 `HeroSection`、`ParticleCanvas`、`ThemeToggle` 三个组件。站点是纯静态单页应用（SPA），无路由跳转需求，section 间切换依赖锚点滚动。Navbar 需与现有 `dark:` 主题系统和粒子背景视觉风格保持一致。

## Goals / Non-Goals

**Goals:**
- 新增固定顶部导航栏，不遮挡正文主体内容（`padding-top` 补偿）
- 左侧展示品牌名/logo，右侧展示三个 section 跳转链接
- 点击链接执行原生平滑滚动（`scrollIntoView`）
- 页面向下滚动超过阈值后，导航栏背景切换为毛玻璃效果（`backdrop-blur`）
- 支持亮色/暗色模式（`dark:` Tailwind 前缀）

**Non-Goals:**
- 搜索、多级下拉菜单、用户登录/注册
- 路由跳转（React Router 等）
- 当前激活 section 高亮（可后续迭代）
- 移动端汉堡菜单（本期不做响应式折叠）

## Decisions

### 1. 定位策略：`fixed` + `top-0`

选用 `position: fixed` 而非 `sticky`，确保导航栏在任意滚动深度下始终可见。`z-50` 确保浮于粒子 Canvas 之上。

> 备选：`sticky` — 但 sticky 在父容器高度受限时会失效，fixed 更可靠。

### 2. 毛玻璃效果：scroll 事件 + state 切换

在 `Navbar` 内部使用 `useEffect` 监听 `window.scroll` 事件，当 `scrollY > 20` 时将组件 state `scrolled` 置为 `true`，并通过条件 class 切换背景：

- 未滚动：`bg-transparent`
- 已滚动：`bg-white/70 dark:bg-gray-900/70 backdrop-blur-md`

> 备选：IntersectionObserver 监听 Hero Section — 实现更复杂，且依赖 DOM 结构；scroll 事件简单直接，性能开销可接受（节流优化）。

### 3. 平滑滚动：原生 `scrollIntoView`

使用 `document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })` 实现跳转，无需引入第三方库。

> 备选：`window.scrollTo` + 手动计算偏移 — 维护成本高；`react-scroll` 库 — 引入额外依赖，本需求不需要。

### 4. section 锚点：在 `App.tsx` 中为各 section 根元素添加 `id`

| 链接文字 | `id`       |
|----------|------------|
| 首页     | `home`     |
| 项目     | `projects` |
| 联系我   | `contact`  |

### 5. 顶部偏移补偿

Navbar 高度约 `64px`（`h-16`），通过 `scroll-margin-top` CSS 属性或在 `App.tsx` 根容器添加 `pt-16` 来避免跳转后内容被 Navbar 遮挡。

## Risks / Trade-offs

- **[风险] scroll 事件频繁触发** → 使用简单阈值判断（无动画帧节流），对纯 UI 切换影响可忽略；如需优化，后续可加 `requestAnimationFrame` 节流
- **[风险] 固定高度假设** → Navbar 高度硬编码为 `h-16`（64px），若后续改变 Navbar 高度，需同步更新 `scroll-margin-top`
- **[Trade-off] 无移动端折叠菜单** → 移动端三个链接水平排列，在极窄屏（< 320px）可能溢出；本期接受此限制，后续可迭代汉堡菜单

## Open Questions

（无——所有技术选型已明确）
