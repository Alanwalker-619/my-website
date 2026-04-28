## 1. 准备照片资源

- [x] 1.1 创建 `src/assets/avatar.svg` 占位图（灰色色块 + 提示文字，与项目截图占位风格一致）

## 2. 创建 AboutSection 组件

- [x] 2.1 新建 `src/components/AboutSection.tsx`，定义函数式组件骨架（TypeScript，无 props），根元素使用 `<section id="about">`
- [x] 2.2 实现 Section 标题区：`font-mono tracking-widest uppercase text-[var(--accent)]` 小标题 + 主标题"关于我"
- [x] 2.3 实现左右两栏容器：`flex gap-12 items-start`，左栏 `w-64 shrink-0`，右栏 `flex-1`
- [x] 2.4 实现左侧照片：`<img loading="lazy" />` + `rounded-2xl object-cover`，`onError` 降级为灰色色块
- [x] 2.5 实现右侧三段式简介：三个 `<p>` 标签，段间 `space-y-4`，颜色使用 `text-[var(--text)]`

## 3. 实现品牌标签

- [x] 3.1 在两栏下方实现"Charles的个人空间"品牌标签：`font-mono tracking-widest uppercase`，`border border-[var(--accent-border)] text-[var(--accent)]`，`px-4 py-1.5 rounded-full inline-block`

## 4. 挂载到 App 并验证

- [x] 4.1 在 `src/App.tsx` 中 import `AboutSection` 组件
- [x] 4.2 将 `<AboutSection />` 挂载在 `<ProjectSection />` 之后、Contact 占位 section 之前
- [x] 4.3 手动验证：两栏布局正常，照片与文字水平对齐
- [x] 4.4 手动验证：切换亮/暗色模式，文字和品牌标签颜色正确响应
- [x] 4.5 手动验证：品牌标签"Charles的个人空间"样式与 Navbar 品牌名视觉一致
