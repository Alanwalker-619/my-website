## Context

项目从 Vite 默认模板起步，`src/App.tsx` 当前是计数器示例页面，无任何品牌内容。需要替换为具有科技感的全屏 Hero Section，同时引入用户可控的明暗模式切换能力。

技术约束：首屏加载 < 2 秒，禁止引入新的生产依赖，部署至 GitHub Pages（`/my-website/` base path）。

## Goals / Non-Goals

**Goals:**
- 全屏 Hero Section，居中展示个人信息，含粒子动画背景
- 鼠标斥力交互：粒子靠近鼠标时自动回避
- 明暗模式手动切换，持久化至 localStorage，系统偏好作为 fallback
- Tailwind v4 `dark:` 前缀在 class-based 策略下正常工作
- `vite.config.ts` 配置 GitHub Pages base path

**Non-Goals:**
- 不引入任何新生产依赖（无 tsparticles、Framer Motion 等）
- 不实现路由、导航栏、页脚等其他区块
- 不做 SSR / 服务端渲染适配

## Decisions

### 决策 1：粒子效果使用 Canvas API 自实现，不引入第三方库

**选择**：Canvas API 原生实现（~150 行 TypeScript）

**备选方案**：
- `@tsparticles/slim`：功能完善，但 ~60KB gzip，增加首屏 JS 解析时间，违反性能约束
- CSS-only 动画：零依赖，但无法实现鼠标斥力交互，科技感不足

**理由**：Canvas 自实现包体积增量为零，`requestAnimationFrame` 性能与库方案一致，且可精确控制性能策略（离屏暂停、移动端减少粒子数）。

---

### 决策 2：Tailwind v4 使用 `@custom-variant` 实现 class-based 暗色模式

**选择**：在 `index.css` 中声明 `@custom-variant dark (&:where(.dark, .dark *))`，同时新增 `.dark {}` CSS 变量块

**备选方案**：
- 纯 `@media (prefers-color-scheme: dark)`：已存在，但无法响应手动 toggle
- 在 `tailwind.config.js` 中配置 `darkMode: 'class'`：Tailwind v4 已废弃配置文件方式

**理由**：Tailwind v4 的官方推荐方式是 `@custom-variant`，与 CSS 变量系统天然兼容，无需额外配置文件。

---

### 决策 3：主题状态用 `useTheme` hook + props 传递，不使用 Context

**选择**：`App.tsx` 顶层调用 `useTheme()`，通过 props 将 `isDark` 和 `toggle` 向下传递

**备选方案**：React Context + `ThemeProvider`

**理由**：当前组件树深度只有两层（App → HeroSection / ThemeToggle），Context 是过度设计。Props 传递更明确，无隐式依赖。若后续页面区块增多再提取 Context。

---

### 决策 4：ParticleCanvas 使用 `position: fixed` 而非 `position: absolute`

**选择**：`position: fixed; inset: 0`

**原因**：`#root` 元素有 `width: 1126px; border-inline` 约束，`absolute` 定位会被限制在内容宽度内，粒子无法铺满真实视口。`fixed` 定位相对视口，绕过此限制。

---

### 决策 5：粒子颜色从 CSS 变量 `--accent` 动态读取

**选择**：每次 `isDark` prop 变化时，用 `getComputedStyle(document.documentElement).getPropertyValue('--accent')` 重新读取颜色

**理由**：与现有 CSS 变量系统保持单一数据源，亮/暗模式下粒子颜色自动适配，无需在组件内硬编码颜色值。

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| React 19 StrictMode 下 `useEffect` 双执行，导致两个 RAF 循环并行 | `useEffect` cleanup 必须 `cancelAnimationFrame` 并清除所有 observer 和事件监听 |
| `localStorage` 在隐私模式/特殊环境下不可用，抛出异常 | 所有 localStorage 读写包裹 `try/catch`，静默降级 |
| Canvas API 在极老浏览器不支持 | `getContext('2d')` 返回 null 时直接 return，Hero 仍正常渲染，仅无粒子背景 |
| 移动端无 `mousemove` 事件，斥力逻辑无法触发 | 无需特殊处理，粒子退化为纯漂浮，不影响视觉和功能 |
| `vite.config.ts` 新增 `base` 后，本地开发资源路径变化 | 本地开发访问 `http://localhost:5175/my-website/`，需告知用户路径变化 |

## Migration Plan

1. 在 `index.css` 新增 dark variant 声明（向后兼容，不影响现有样式）
2. 在 `vite.config.ts` 新增 `base`（影响本地开发路径，需重启 dev server）
3. 重写 `App.tsx`，删除 `App.css`（破坏性变更，Vite 模板内容全部移除）
4. 新建四个文件（无破坏性）

回滚：`git revert` 即可，无数据库/基础设施变更。

## Open Questions

- Hero 内容（姓名、职业、介绍、CTA 文字）：当前用占位符，用户自行替换
- 粒子数量和速度参数是否需要可配置：当前硬编码（桌面 80，移动端 40），后续可抽取为 props
