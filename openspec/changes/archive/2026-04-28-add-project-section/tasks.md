## 1. 准备项目数据与资源

- [x] 1.1 在 `src/assets/projects/` 目录下准备 ≥ 4 张项目截图（支持占位图作为 fallback）
- [x] 1.2 在 `src/components/ProjectSection.tsx` 中定义 `ProjectItem` TypeScript 类型（字段：`title`、`insight`、`image`、`github`）
- [x] 1.3 定义 `projects: ProjectItem[]` 常量数组，填入 ≥ 4 个项目数据（名称、见解、截图 import、GitHub URL）

## 2. 创建 ProjectSection 组件

- [x] 2.1 新建 `src/components/ProjectSection.tsx`，定义函数式组件骨架（TypeScript，无 props）
- [x] 2.2 实现 Section 标题区：`font-mono tracking-widest uppercase text-[var(--accent)]` 小标题 + 主标题，支持 `dark:` 颜色
- [x] 2.3 实现卡片网格容器：`grid grid-cols-2 gap-6`，渲染 `projects` 数组

## 3. 实现项目卡片

- [x] 3.1 实现卡片外层：圆角、边框（`border border-[var(--border)]`）、背景（`bg-[var(--code-bg)] dark:bg-[var(--code-bg)]`）
- [x] 3.2 实现悬浮微特效：`hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(170,59,255,0.15)] transition-all duration-300`
- [x] 3.3 实现截图区域：`<img loading="lazy" />` + `onError` 降级为占位灰色色块
- [x] 3.4 实现卡片信息区：项目名称（加粗标题）+ 一句话见解（次级文字颜色）
- [x] 3.5 实现 GitHub 链接：`<a target="_blank" rel="noopener noreferrer">`，带图标或文字标签，hover 显示 accent 颜色

## 4. 挂载到 App 并验证

- [x] 4.1 在 `src/App.tsx` 中 import `ProjectSection` 组件
- [x] 4.2 将占位 `<section id="projects">` 替换为 `<ProjectSection />`（保留 `id="projects"` 锚点在组件内部根元素上）
- [x] 4.3 手动验证：点击 Hero CTA 按钮，确认平滑滚动至 ProjectSection
- [x] 4.4 手动验证：切换亮/暗色模式，确认卡片颜色正确响应
- [x] 4.5 手动验证：鼠标悬浮卡片，确认上浮动效流畅；移出后恢复原位
- [x] 4.6 手动验证：点击 GitHub 链接，确认新标签页安全打开
