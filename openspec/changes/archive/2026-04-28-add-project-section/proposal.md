## Why

个人品牌站当前 Projects section 仅为占位文字，无法向访客展示实际作品，导致站点缺乏说服力。用卡片式项目展示区替换占位内容，是建立专业形象的核心步骤。

## What Changes

- **新增** `ProjectSection` 组件，卡片式布局展示 ≥ 4 个项目
- **新增** 项目卡片：包含截图、项目名称、一句话见解、GitHub 链接
- **新增** 鼠标悬浮微特效（卡片上浮 + 阴影增强）
- **替换** `App.tsx` 中 `id="projects"` 的占位 section，改为真实 `ProjectSection` 组件
- **保持** Hero Section CTA 按钮锚点不变（仍跳转 `#projects`，现在指向真实内容）

**Out-of-scope（严禁实现）：**
- 项目详情页（无路由跳转）
- 项目搜索功能
- 后端 / CMS 数据源（项目数据硬编码在组件内）

## Capabilities

### New Capabilities

- `project-section`：卡片式项目展示区，展示项目截图、名称、见解与 GitHub 链接，支持悬浮微特效与暗色模式

### Modified Capabilities

（无：hero-section CTA 目标 `#projects` ID 不变，无 spec 级行为变更）

## Impact

- **新增文件**：`src/components/ProjectSection.tsx`
- **新增资源**：`src/assets/projects/` 目录，存放项目截图（≥ 4 张）
- **修改文件**：`src/App.tsx`（import `ProjectSection`，替换占位 section）
- **样式**：Tailwind CSS v4，`dark:` 前缀暗色模式，所有图片 `loading="lazy"`
- **无新增依赖**：悬浮特效使用 Tailwind `hover:` 工具类 + `transition`，无需额外动画库
- **性能**：截图图片使用 lazy loading，不影响首屏 < 2 秒目标
