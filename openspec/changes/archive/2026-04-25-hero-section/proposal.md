## Why

个人品牌站当前只有 Vite 默认模板，访客打开页面没有任何个人信息或品牌印象。Hero Section 是站点的门面，直接决定第一印象和留存率，且是后续所有页面区块（项目展示、关于我等）的视觉基调参照。

## What Changes

- **新增**全屏 Hero Section 组件，展示姓名、职业标签、一句话介绍
- **新增**动态粒子背景（Canvas API 实现，无新依赖），支持鼠标斥力交互
- **新增**明暗模式手动切换按钮（ThemeToggle），持久化到 localStorage，首次访问跟随系统偏好
- **新增** CTA 按钮，点击平滑滚动至 `#projects` 区块
- **移除** Vite 默认模板内容（计数器、文档链接、logo 动画）
- **修改** `vite.config.ts`：新增 `base: '/my-website/'`，适配 GitHub Pages 部署
- **修改** `src/index.css`：新增 `@custom-variant dark` 声明和 `.dark {}` 变量块，支持 class-based 暗色模式

## Out-of-Scope

- **不做**路由系统（无 React Router，仍为单页锚点滚动）
- **不做**导航栏（属于独立变更）
- **不做**Projects / About 等内容区块的实现（仅留 `#projects` 空占位）
- **不做**动画库引入（不安装 Framer Motion、tsparticles 等）
- **不做**移动端触摸粒子交互（触摸设备退化为纯漂浮，无斥力）
- **不做**多语言支持
- **不做**SEO meta 标签优化

## Capabilities

### New Capabilities

- `hero-section`：全屏 Hero 区域，包含粒子背景、个人信息文字层、CTA 按钮，支持明暗模式
- `theme-toggle`：明暗模式切换器，读取/写入 localStorage，同步 `<html>` class，跟随系统偏好 fallback

### Modified Capabilities

（无现有 spec 需要变更）

## Impact

| 受影响范围 | 具体内容 |
|-----------|----------|
| `src/App.tsx` | 完全重写，移除 Vite 模板，集成新组件 |
| `src/App.css` | 删除，样式全部迁移至 Tailwind |
| `src/index.css` | 新增 dark variant 声明和 `.dark` 选择器 |
| `vite.config.ts` | 新增 `base` 配置 |
| 新增文件 | `src/hooks/useTheme.ts`、`src/components/HeroSection.tsx`、`src/components/ParticleCanvas.tsx`、`src/components/ThemeToggle.tsx` |
| 依赖变更 | 无新增生产依赖 |
| 现有功能影响 | Vite 默认页面内容全部移除，无其他现有业务功能受影响 |
