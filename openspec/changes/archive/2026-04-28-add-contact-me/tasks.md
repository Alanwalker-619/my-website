## 1. 组件骨架与布局

- [x] 1.1 新建 `src/components/ContactSection.tsx`，根元素 `<section id="contact">`，定义 `FORMSPREE_ID` 占位常量
- [x] 1.2 实现 Section 标题区（`font-mono` 小标题 + "联系我"主标题，居中）
- [x] 1.3 实现左右两栏容器：`flex gap-12 items-start max-w-5xl mx-auto`，左栏 `flex-1`，右栏 `flex-[1.2]`
- [x] 1.4 实现左侧 slogan 区：标题文字 "Let's build something cool together." + 副文字，支持 `dark:` 颜色

## 2. 滚动淡入动效

- [x] 2.1 在 `ContactSection` 中使用 `useRef` + `useEffect` 注册 IntersectionObserver，进入视口时为根 section 添加 `is-visible` class
- [x] 2.2 在 `index.css` 或组件内联样式中定义：初始态 `opacity-0 translate-y-6`，`is-visible` 态 `opacity-100 translate-y-0 transition-all duration-700`

## 3. 联系表单

- [x] 3.1 实现表单状态机：`useState<'idle' | 'submitting' | 'success' | 'error'>`
- [x] 3.2 实现三个输入字段（姓名 `<input>`、邮箱 `<input type="email">`、留言 `<textarea>`），每个字段底部边框样式 `border-b-2 border-[var(--border)] focus:border-[var(--accent)] transition-colors duration-200 outline-none`
- [x] 3.3 实现提交按钮：`submitting` 时禁用并显示"发送中…"，`idle`/`error` 时可点击，hover 动效 `hover:bg-[var(--accent)] hover:text-white transition-all duration-200`
- [x] 3.4 实现 `handleSubmit`：`fetch` POST 到 `https://formspree.io/f/${FORMSPREE_ID}`，成功设 `success`，失败设 `error`
- [x] 3.5 实现成功态 UI：表单替换为成功图标 + "消息已发送，期待与你连接！"文字
- [x] 3.6 实现错误态 UI：按钮下方显示红色提示文字 "发送失败，请稍后重试"

## 4. 社交图标

- [x] 4.1 实现四个社交图标（GitHub / Email / LinkedIn / Twitter）内联 SVG，整齐水平排列
- [x] 4.2 为每个图标 `<a>` 添加 `hover:scale-110 active:scale-95 transition-transform duration-200`，`target="_blank" rel="noopener noreferrer"`

## 5. 挂载到 App 并验证

- [x] 5.1 在 `src/App.tsx` 中 import `ContactSection`，替换 `<section id="contact">` 占位
- [x] 5.2 `npm run build` 确认编译零错误
- [x] 5.3 手动验证：滚动至 Contact 区域，确认淡入动效触发一次
- [x] 5.4 手动验证：输入框聚焦，底部边框高亮；失焦后复原
- [x] 5.5 手动验证：提交按钮 hover 动效、loading 态、成功/错误反馈
- [x] 5.6 手动验证：社交图标悬停弹性缩放，点击新标签页打开
- [x] 5.7 手动验证：切换暗色模式，所有颜色正确响应
