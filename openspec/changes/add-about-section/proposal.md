## Why

个人品牌站目前缺少"关于我"区域，访客无法了解站主的个人形象与品牌主张。在项目展示之后增加 About 区域，完善站点的叙事结构，建立更强的个人品牌认知。

## What Changes

- **新增** `AboutSection` 组件，插入 ProjectSection 下方、Contact 占位之上
- **新增** 左右两栏布局：左侧展示个人照片，右侧展示三段式个人简介
- **新增** 区域下方品牌标签："赋范空间"
- **修改** `App.tsx`：import 并挂载 `AboutSection`，添加 `id="about"` 锚点

**Out-of-scope（严禁实现）：**
- 联系我表单（任何 form 元素、邮件发送功能）
- 社交媒体链接列表
- 简历下载按钮

## Capabilities

### New Capabilities

- `about-section`：关于我区域，包含个人照片、三段式简介与品牌标签展示

### Modified Capabilities

（无：Navbar 链接不在本次变更范围，hero-section 行为不变）

## Impact

- **新增文件**：`src/components/AboutSection.tsx`
- **新增资源**：`src/assets/avatar.jpg`（个人照片，初始用占位图）
- **修改文件**：`src/App.tsx`（import `AboutSection`，挂载在 `<ProjectSection />` 之后）
- **样式**：Tailwind CSS v4，`dark:` 前缀暗色适配，照片使用 `loading="lazy"`
- **无新增依赖**
