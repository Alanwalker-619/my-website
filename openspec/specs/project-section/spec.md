## ADDED Requirements

### Requirement: 项目卡片展示

ProjectSection SHALL 以卡片网格形式展示 ≥ 4 个项目，每张卡片包含项目截图、名称、一句话见解、GitHub 链接，所有图片使用 lazy loading。

#### Scenario: 项目列表正常渲染

- **GIVEN** 用户打开站点并滚动至 Projects 区域
- **WHEN** ProjectSection 完成渲染
- **THEN** 页面显示 ≥ 4 张项目卡片，每张卡片均包含截图、项目名称、见解文字、可点击的 GitHub 链接

#### Scenario: 图片懒加载（性能边界场景）

- **GIVEN** 用户首屏加载页面，Projects 区域在视口外
- **WHEN** 页面初始渲染
- **THEN** 项目截图的 `<img>` 元素带有 `loading="lazy"` 属性，不在首屏发起图片请求

#### Scenario: 截图加载失败（异常场景）

- **GIVEN** 某个项目截图资源无法加载（404 或网络错误）
- **WHEN** 图片请求失败
- **THEN** 该卡片显示占位色块（灰色背景），不出现破损图片图标，其他卡片不受影响

---

### Requirement: 鼠标悬浮微特效

鼠标悬浮于项目卡片时，卡片 SHALL 产生上浮位移与阴影增强效果，动画持续时间不超过 300ms。

#### Scenario: 悬浮时卡片上浮

- **GIVEN** ProjectSection 已渲染，项目卡片可见
- **WHEN** 用户将鼠标移入某张卡片
- **THEN** 该卡片向上位移约 8px，阴影增强（带有 accent 色调），过渡动画流畅

#### Scenario: 移出时恢复原位（边界场景）

- **GIVEN** 用户已将鼠标移入某张卡片（悬浮态）
- **WHEN** 用户将鼠标移出该卡片
- **THEN** 卡片平滑还原至初始位置，阴影恢复默认，过渡动画不跳变

---

### Requirement: GitHub 链接安全跳转

每张项目卡片 SHALL 包含一个 GitHub 链接，点击后在新标签页安全打开，不影响当前页面。

#### Scenario: GitHub 链接正常跳转

- **GIVEN** 用户浏览项目卡片
- **WHEN** 用户点击 GitHub 链接
- **THEN** 浏览器在新标签页打开对应 GitHub 仓库页面，当前页面不跳转

#### Scenario: 链接安全属性（安全边界场景）

- **GIVEN** 项目卡片 GitHub 链接渲染完成
- **WHEN** 检查链接元素属性
- **THEN** `<a>` 元素包含 `target="_blank"` 和 `rel="noopener noreferrer"` 属性

---

### Requirement: 暗色模式适配

ProjectSection 及所有项目卡片 SHALL 响应全局暗色/亮色主题切换，卡片背景、边框、文字颜色均使用 Tailwind `dark:` 前缀或 CSS 变量实现。

#### Scenario: 暗色模式下卡片样式正确

- **GIVEN** 用户已切换至暗色模式
- **WHEN** ProjectSection 渲染
- **THEN** 卡片背景为深色系、文字颜色符合暗色模式规范，悬浮特效在暗色模式下同样生效

#### Scenario: 主题切换时卡片即时响应（边界场景）

- **GIVEN** 用户正在浏览 Projects 区域
- **WHEN** 用户点击主题切换按钮
- **THEN** 所有卡片颜色即时切换，无需刷新页面，无闪烁
