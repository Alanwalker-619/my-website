## Why

个人品牌站的 Contact 区域目前仅为占位文字，访客无法通过站点直接联系站主，削弱了品牌站作为对外连接入口的核心价值。替换为真实的联系区域，完成站点叙事的最后一环。

## What Changes

- **替换** `App.tsx` 中 `id="contact"` 的占位 section，改为真实 `ContactSection` 组件
- **新增** 左右两栏布局：左侧品牌 slogan，右侧联系表单 + 社交图标
- **新增** 联系表单：姓名、邮箱、留言三个字段，通过 Formspree 提交
- **新增** 提交按钮 hover 动效
- **新增** 输入框获焦时底部边框渐变高亮
- **新增** 表单提交成功后简洁反馈动画
- **新增** 社交图标（GitHub / Email / LinkedIn / Twitter），悬停弹性缩放动画
- **新增** 模块滚动进入视口时淡入上移动效（IntersectionObserver）

**Out-of-scope（严禁实现）：**
- 后端服务器 / 自建邮件发送服务
- 表单数据存储 / 数据库
- 多语言表单
- 文件附件上传

## Capabilities

### New Capabilities

- `contact-section`：联系我区域，包含品牌 slogan、联系表单（Formspree）、社交图标、交互动效与视口淡入动画

### Modified Capabilities

（无：`top-navigation` 中"联系我"链接目标 `id="contact"` 不变，无 spec 级行为变更）

## Impact

- **新增文件**：`src/components/ContactSection.tsx`
- **修改文件**：`src/App.tsx`（import `ContactSection`，替换占位 section）
- **新增外部依赖**：Formspree（免费静态表单服务，无需后端）— 用户需在 formspree.io 注册并获取 Form ID
- **样式**：Tailwind CSS v4，CSS transitions，`dark:` 前缀全覆盖
- **动画**：IntersectionObserver（原生 API）实现滚动淡入，`scale` transform 实现图标弹性，均无需额外动画库
