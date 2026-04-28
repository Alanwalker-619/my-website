## ADDED Requirements

### Requirement: 固定顶部导航栏

Navbar 组件 SHALL 固定在页面顶部（`position: fixed`，`top: 0`），始终可见，z-index 高于页面其他所有元素（包括粒子 Canvas）。Navbar 高度 SHALL 为 64px（`h-16`）。

#### Scenario: 页面加载后 Navbar 始终可见

- **GIVEN** 用户打开站点
- **WHEN** 页面完成初始渲染
- **THEN** Navbar 固定在视口顶部，浮于粒子背景之上，初始背景透明

#### Scenario: 向下滚动后 Navbar 背景激活（边界场景）

- **GIVEN** 用户正在浏览页面
- **WHEN** 页面纵向滚动距离超过 20px
- **THEN** Navbar 背景切换为毛玻璃效果（`backdrop-blur`），亮色模式下为半透明白色，暗色模式下为半透明深灰

#### Scenario: 回滚到顶部后背景复原（边界场景）

- **GIVEN** Navbar 已处于毛玻璃背景状态
- **WHEN** 用户将页面滚动回顶部（scrollY ≤ 20px）
- **THEN** Navbar 背景恢复为透明

---

### Requirement: 左侧品牌标识

Navbar SHALL 在左侧区域展示个人品牌名（文字形式），作为站点身份标识。

#### Scenario: 品牌名正常渲染

- **GIVEN** 用户打开站点
- **WHEN** Navbar 渲染完成
- **THEN** 左侧显示品牌名文字，字体风格与整体科技感设计一致，支持亮/暗色模式下的文字颜色切换

---

### Requirement: 右侧导航链接

Navbar SHALL 在右侧展示三个导航链接：首页、项目、联系我，链接水平排列。

#### Scenario: 导航链接正常渲染

- **GIVEN** 用户打开站点
- **WHEN** Navbar 渲染完成
- **THEN** 右侧依次显示「首页」「项目」「联系我」三个可点击链接，支持 hover 样式反馈

#### Scenario: 极窄屏链接不折叠（边界场景）

- **GIVEN** 用户在宽度 ≥ 320px 的设备上访问
- **WHEN** Navbar 渲染完成
- **THEN** 三个链接仍水平排列，不触发折叠或换行（本期不实现汉堡菜单）

---

### Requirement: 点击链接平滑滚动到对应 section

点击导航链接时，页面 SHALL 以平滑动画方式滚动到对应 section，且跳转后 section 标题不被 Navbar 遮挡。

#### Scenario: 点击「首页」跳转到 Hero Section

- **GIVEN** 用户处于页面任意滚动位置
- **WHEN** 用户点击导航链接「首页」
- **THEN** 页面以平滑动画滚动至 `id="home"` 的元素顶部，Navbar 不遮挡内容

#### Scenario: 点击「项目」跳转到 Projects Section

- **GIVEN** 用户处于页面任意滚动位置
- **WHEN** 用户点击导航链接「项目」
- **THEN** 页面以平滑动画滚动至 `id="projects"` 的元素顶部

#### Scenario: 点击「联系我」跳转到 Contact Section

- **GIVEN** 用户处于页面任意滚动位置
- **WHEN** 用户点击导航链接「联系我」
- **THEN** 页面以平滑动画滚动至 `id="contact"` 的元素顶部

#### Scenario: 目标 section 不存在时不报错（边界场景）

- **GIVEN** 某个 section 的 `id` 在 DOM 中不存在
- **WHEN** 用户点击对应导航链接
- **THEN** 页面不发生错误或崩溃，滚动操作静默跳过

---

### Requirement: 暗色模式适配

Navbar SHALL 响应全局暗色/亮色主题切换，所有颜色使用 Tailwind `dark:` 前缀实现。

#### Scenario: 暗色模式下 Navbar 样式正确

- **GIVEN** 用户已切换到暗色模式
- **WHEN** 页面滚动超过阈值，Navbar 背景激活
- **THEN** Navbar 背景呈现深色半透明毛玻璃效果，文字和链接颜色符合暗色模式设计
