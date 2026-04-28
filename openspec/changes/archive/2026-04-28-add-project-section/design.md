## Context

个人品牌站已有 Navbar、Hero Section、粒子背景、主题切换等组件，整体为 React 19 + Tailwind CSS v4 单页应用。Projects 区域目前是一个无内容的占位 section（`id="projects"`）。本次以 `ProjectSection` 组件替换占位，引入卡片式布局与悬浮微特效，数据直接硬编码在组件内。

## Goals / Non-Goals

**Goals:**
- 实现卡片式项目展示区，替换现有 `id="projects"` 占位 section
- 卡片含项目截图（lazy loading）、名称、一句话见解、GitHub 链接
- 展示 ≥ 4 个项目，支持响应式网格（桌面双列）
- 鼠标悬浮时卡片微上浮 + 阴影增强动效
- 全面支持亮/暗色模式

**Non-Goals:**
- 项目详情页、搜索功能
- 后端或 CMS 数据源
- 移动端响应式折叠布局（与 Navbar 一致，本期只做桌面版）

## Decisions

### 1. 数据结构：组件内硬编码常量数组

项目数据定义为 `ProjectItem[]` 类型的常量数组，字段：`title`、`insight`、`image`、`github`。

> 备选：JSON 文件 / 外部 API。个人品牌站项目数量少且更新不频繁，硬编码最简单，零依赖，构建时内联无运行时请求。

### 2. 布局：CSS Grid 双列

使用 `grid grid-cols-2 gap-6` 实现桌面双列卡片布局，最多 2 列对齐。

> 备选：Flexbox wrap — Grid 对齐控制更精确，gap 语义更清晰。

### 3. 悬浮特效：纯 Tailwind `hover:` 工具类

```
hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(170,59,255,0.15)] transition-all duration-300
```

上浮 8px + accent 色调阴影，与站点紫色科技感一致。

> 备选：Framer Motion — 引入额外依赖，对此需求过重；CSS `@keyframes` — 可读性差于 Tailwind 工具类组合。

### 4. 图片：`src/assets/projects/` + Vite 静态导入 + `loading="lazy"`

截图存放于 `src/assets/projects/`，通过 Vite 静态 import 处理（hash 文件名、优化）。所有 `<img>` 使用 `loading="lazy"`，满足性能要求。

> 备选：`public/` 目录直接引用路径 — Vite import 方式可享受构建时 hash 和压缩，更优。

### 5. GitHub 链接：`<a target="_blank" rel="noopener noreferrer">`

外链安全打开新标签页，`rel="noopener noreferrer"` 防止 window.opener 安全风险。

### 6. Section 标题区：统一 section header 风格

与站点整体风格一致：`font-mono tracking-widest uppercase text-[var(--accent)]` 小标题 + 大号 section 主标题。

## Risks / Trade-offs

- **[风险] 截图资源缺失** → 使用占位图（灰色色块）作为 fallback，通过 `onError` 降级；截图后续可随时替换
- **[风险] 卡片数量扩展** → 硬编码数组需手动维护，但对个人站来说可接受；后续可提取为独立数据文件
- **[Trade-off] 无移动端适配** → 双列网格在极窄屏会压缩，本期接受，与 Navbar 决策一致
