## Context

站点当前结构为 Navbar → Hero → Projects → About → Contact 占位。ContactSection 是站点的最后一个区域，承担"品牌收口"与"建立连接"的双重职责。由于部署在 GitHub Pages（纯静态），表单提交必须依赖第三方服务。

## Goals / Non-Goals

**Goals:**
- 左右两栏：左侧品牌 slogan，右侧表单 + 社交图标
- 联系表单（姓名 / 邮箱 / 留言）通过 Formspree 提交
- 提交成功后原位显示成功反馈，表单字段消失
- 输入框聚焦时底部边框渐变高亮（accent 色）
- 社交图标悬停弹性缩放（`hover:scale-110`）
- 整个模块入视口时淡入上移（IntersectionObserver）
- 全覆盖暗色模式

**Non-Goals:**
- 自建后端 / 邮件服务器
- 表单数据持久化
- 文件上传、验证码

## Decisions

### 1. 表单提交：Formspree

GitHub Pages 不支持服务端逻辑。Formspree 提供免费静态表单接收服务，`fetch` POST 到 `https://formspree.io/f/{FORM_ID}`，响应 JSON，无需页面跳转。

> 备选：EmailJS — 需初始化 SDK，配置更复杂；mailto: — 不支持自定义字段，用户体验差。

**集成方式：** 组件内 `FORMSPREE_ID` 常量占位，用户替换为自己的 Form ID 即可激活。

### 2. 表单状态机：`idle → submitting → success | error`

组件内维护 `status: 'idle' | 'submitting' | 'success' | 'error'` state：
- `idle`：正常表单
- `submitting`：按钮 loading 态（禁用 + spinner 文字）
- `success`：表单区域替换为成功反馈动画
- `error`：按钮下方显示错误提示，表单可重试

### 3. 输入框聚焦高亮：CSS transition + `focus:` 伪类

使用 Tailwind `focus:border-[var(--accent)]` + `transition-colors duration-200`，去掉默认 `outline`，用底部边框（`border-b-2`）替代，视觉上形成渐变高亮感。

> 备选：box-shadow glow — 对科技感风格适合，但 `border-b` 更简洁且与整体卡片风格一致。

### 4. 滚动淡入：IntersectionObserver + CSS class 切换

组件挂载时注册 IntersectionObserver，目标为 section 根元素。进入视口时添加 `is-visible` class，CSS 定义 `opacity-0 translate-y-6` → `opacity-100 translate-y-0` 过渡（`transition-all duration-700`）。

> 备选：Framer Motion — 引入额外依赖，对此需求过重。

### 5. 社交图标：内联 SVG，弹性缩放

使用内联 SVG（GitHub / Email / LinkedIn / Twitter），`hover:scale-110 active:scale-95 transition-transform duration-200`，无需图标库。

### 6. 左右布局比例：`flex`，左栏 `flex-1`，右栏 `flex-[1.2]`

左侧 slogan 区域与右侧表单区域按比约 1:1.2 分配，表单略宽，视觉重心偏右（操作区）。

## Risks / Trade-offs

- **[风险] Formspree FORM_ID 未配置** → 表单提交返回 404；组件内以醒目注释标注，提交前需替换
- **[风险] Formspree 免费额度限制** → 每月 50 次提交；个人品牌站完全可接受
- **[风险] IntersectionObserver 重复触发** → `once: true` 选项确保动画只触发一次，observer 触发后立即 disconnect
- **[Trade-off] 无表单客户端验证** → 依赖 HTML5 原生 `required` 和 `type="email"` 验证，无需额外逻辑
