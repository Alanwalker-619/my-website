## 1. 基础设施配置

- [x] 1.1 `src/index.css`：在 `@import "tailwindcss"` 后添加 `@custom-variant dark (&:where(.dark, .dark *))` 声明
- [x] 1.2 `src/index.css`：新增 `.dark {}` 选择器，复制暗色 CSS 变量，新增 `color-scheme: dark`
- [x] 1.3 `vite.config.ts`：新增 `base: '/my-website/'` 配置
- [x] 1.4 新建 `src/hooks/useTheme.ts`：lazy init 读取 localStorage → 系统偏好，`useEffect` 同步 `<html>` class 和 localStorage，暴露 `{ isDark, toggle }`

## 2. ThemeToggle 组件

- [x] 2.1 新建 `src/components/ThemeToggle.tsx`：`fixed top-4 right-4 z-50` 定位，接收 `isDark: boolean` 和 `onToggle: () => void` props
- [x] 2.2 实现内联 SVG 图标切换：亮色模式显示 Moon，暗色模式显示 Sun，`transition-colors` 过渡

## 3. ParticleCanvas 组件

- [x] 3.1 新建 `src/components/ParticleCanvas.tsx`：Canvas `position: fixed; inset: 0; z-index: 0; pointer-events: none`，`ResizeObserver` 监听视口变化并同步 Canvas 尺寸
- [x] 3.2 实现粒子初始化：桌面 80 个粒子、移动端（`< 768px`）40 个，随机位置/速度/半径，边缘回弹逻辑
- [x] 3.3 实现粒子连线：两粒子距离 < 120px 时绘制半透明线，透明度随距离线性衰减
- [x] 3.4 实现鼠标斥力：`mousemove` 更新 `mouseRef`，每帧计算与鼠标距离，< 100px 时向反方向施加推力
- [x] 3.5 实现离屏暂停：`IntersectionObserver` 监听 Canvas 可见性，不可见时 `cancelAnimationFrame`，重新可见时恢复
- [x] 3.6 实现 `useEffect` cleanup：取消 RAF、移除 `mousemove` 监听、断开 ResizeObserver 和 IntersectionObserver

## 4. HeroSection 组件

- [x] 4.1 新建 `src/components/HeroSection.tsx`：`relative h-screen overflow-hidden` 外层，`relative z-10 flex flex-col items-center justify-center h-full` 内容层
- [x] 4.2 实现文字层：姓名（`h1`，`text-[var(--text-h)]`）、职业标签（`p`，`text-[var(--accent)]` + monospace）、一句话介绍（`p`，`text-[var(--text)]`），均使用占位内容
- [x] 4.3 实现 CTA 按钮：`accent` 色描边样式，`onClick` 使用可选链 `document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })`
- [x] 4.4 在 `HeroSection` 中引入 `ParticleCanvas`，作为绝对定位背景层传入（Canvas 自身 `fixed` 定位）

## 5. App.tsx 集成与清理

- [x] 5.1 重写 `src/App.tsx`：顶层调用 `useTheme()`，渲染 `<ThemeToggle>`、`<HeroSection>`、`<section id="projects">` 占位区块
- [x] 5.2 删除 `src/App.css`，从 `App.tsx` 中移除对 `App.css` 的 import
- [x] 5.3 更新 `index.html`：将 `<title>` 改为个人姓名或站点名称
- [x] 5.4 运行 `npm run build`，确认 TypeScript 无报错，构建产物路径包含 `/my-website/` 前缀
