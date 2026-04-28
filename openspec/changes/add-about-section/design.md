## Context

站点当前结构为：Navbar → Hero → ProjectSection → Contact 占位。`AboutSection` 将插入 ProjectSection 与 Contact 之间，形成"展示作品 → 认识本人"的自然叙事顺序。照片资源初始以占位图提供，后续替换为真实照片即可。

## Goals / Non-Goals

**Goals:**
- 左右两栏布局：左侧圆形/圆角照片，右侧三段式个人简介
- 品牌标签"赋范空间"展示在两栏下方
- 支持亮/暗色模式，照片 `loading="lazy"`
- 与站点整体科技感视觉风格一致

**Non-Goals:**
- 联系表单、邮件发送、社交链接
- Navbar 新增"关于我"链接（本次不改导航）
- 简历下载

## Decisions

### 1. 布局：`flex` 左右两栏，固定比例

使用 `flex gap-12 items-start`，左栏固定宽度 `w-64`（照片），右栏 `flex-1`（文字）。

> 备选：CSS Grid — flex 对此两栏结构更直观，无需定义 grid-template-columns。

### 2. 照片形状：圆角矩形（`rounded-2xl`）

与站点卡片风格（`rounded-xl`）保持一致，比正圆更具科技感。照片使用 `object-cover` 确保裁切比例正确。

> 备选：`rounded-full` 圆形 — 更传统的头像风格，但与整体科技感卡片设计不协调。

### 3. 简介内容：三段占位文字，组件内硬编码

三段 `<p>` 标签，内容直接写在组件中。与项目数据策略一致：个人站内容更新极少，硬编码最简。

### 4. 品牌标签：`inline-block` pill 样式

"赋范空间"使用 `font-mono tracking-widest uppercase` 配合 `border border-[var(--accent-border)]` 和 `text-[var(--accent)]`，与 Navbar 品牌名及 Section 小标题风格一致，形成视觉呼应。

### 5. 照片资源：`src/assets/avatar.jpg` + Vite 静态 import

与项目截图策略一致，享受 Vite 构建时的 hash 和压缩优化。

## Risks / Trade-offs

- **[风险] 真实照片未提供** → 使用 SVG 占位图，`onError` 降级为灰色色块，与 ProjectSection 策略一致
- **[Trade-off] 简介内容硬编码** → 更新需改代码，但对个人站完全可接受，零运行时依赖
