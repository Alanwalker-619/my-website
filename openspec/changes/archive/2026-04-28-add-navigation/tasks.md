## 1. 准备 App 层锚点

- [x] 1.1 在 `src/App.tsx` 中，为 Hero section 根元素添加 `id="home"`
- [x] 1.2 在 `src/App.tsx` 中，为 Projects section 根元素添加 `id="projects"`（若该 section 尚不存在，添加占位 `<section id="projects" />`）
- [x] 1.3 在 `src/App.tsx` 中，为 Contact section 根元素添加 `id="contact"`（若该 section 尚不存在，添加占位 `<section id="contact" />`）
- [x] 1.4 在 `src/App.tsx` 根容器或 `index.css` 中，为所有 section 添加 `scroll-margin-top: 64px`，防止跳转后内容被 Navbar 遮挡

## 2. 创建 Navbar 组件

- [x] 2.1 新建 `src/components/Navbar.tsx`，定义函数式组件骨架（TypeScript，无 props）
- [x] 2.2 实现 `useEffect` 监听 `window.scroll` 事件，维护 `scrolled: boolean` state，当 `scrollY > 20` 时置为 `true`
- [x] 2.3 根据 `scrolled` state 条件切换 Navbar 背景 class：透明 vs. `bg-white/70 dark:bg-gray-900/70 backdrop-blur-md`
- [x] 2.4 实现左侧品牌名区域（文字，科技感样式，支持 `dark:` 颜色切换）
- [x] 2.5 实现右侧导航链接列表（首页、项目、联系我），使用 `<button>` 或 `<a>` 元素
- [x] 2.6 为每个导航链接绑定点击事件，调用 `document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })`，目标 id 不存在时静默跳过

## 3. 挂载 Navbar 到 App

- [x] 3.1 在 `src/App.tsx` 中 import `Navbar` 组件
- [x] 3.2 将 `<Navbar />` 作为第一个子元素挂载到 App 根容器，确保其渲染在所有 section 之上

## 4. 样式收尾与暗色模式验证

- [x] 4.1 为导航链接添加 hover 样式（如 `hover:text-blue-400` 或下划线动画），与站点科技感风格一致
- [x] 4.2 切换暗色模式，验证 Navbar 背景、文字、链接颜色均正确响应
- [x] 4.3 手动验证：在亮色 + 暗色模式下分别滚动页面，确认毛玻璃背景在 scrollY > 20 时激活、回滚时复原
- [x] 4.4 手动验证：点击三个导航链接，确认平滑滚动到对应 section 且内容不被 Navbar 遮挡
